"""Testes do servidor do chat (api/principal.py) com moto (S3 + DynamoDB) e Bedrock falso."""

from __future__ import annotations

import base64
import io
import json
import sys
import time
from pathlib import Path
from typing import Any

import boto3
import pytest
from moto import mock_aws

sys.path.insert(0, str(Path(__file__).resolve().parent))
import principal  # noqa: E402

BALDE = "balde-teste-micael"
TABELA = "tabela-limites-teste"
SAL_IP = "sal-fixo-de-teste"
REGIAO = "us-east-1"


class BedrockFalso:
    """Fake para bedrock-runtime com invoke_model e converse."""

    def __init__(
        self,
        resposta_texto: str = "O assistente de IA do Micael informa que ele estuda na UFPB.",
        vetor: list[float] | None = None,
        erro_titan: Exception | None = None,
        erro_converse: Exception | None = None,
        input_tokens: int = 200,
        output_tokens: int = 40,
    ) -> None:
        self.resposta_texto = resposta_texto
        self.vetor = vetor if vetor is not None else [1.0, 0.0, 0.0, 0.0]
        self.erro_titan = erro_titan
        self.erro_converse = erro_converse
        self.input_tokens = input_tokens
        self.output_tokens = output_tokens
        self.chamadas_titan: list[dict[str, Any]] = []
        self.chamadas_converse: list[dict[str, Any]] = []

    def invoke_model(self, **kwargs: Any) -> dict[str, Any]:
        self.chamadas_titan.append(kwargs)
        if self.erro_titan is not None:
            raise self.erro_titan
        payload = json.dumps({"embedding": self.vetor}).encode("utf-8")
        return {"body": io.BytesIO(payload)}

    def converse(self, **kwargs: Any) -> dict[str, Any]:
        self.chamadas_converse.append(kwargs)
        if self.erro_converse is not None:
            raise self.erro_converse
        return {
            "output": {
                "message": {
                    "role": "assistant",
                    "content": [{"text": self.resposta_texto}],
                }
            },
            "usage": {
                "inputTokens": self.input_tokens,
                "outputTokens": self.output_tokens,
            },
        }


def _evento(
    metodo: str,
    caminho: str,
    corpo: Any = None,
    ip: str = "198.51.100.10",
    headers: dict[str, str] | None = None,
    base64_encoded: bool = False,
) -> dict[str, Any]:
    evt: dict[str, Any] = {
        "rawPath": caminho,
        "requestContext": {
            "http": {
                "method": metodo,
                "sourceIp": ip,
            }
        },
        "headers": headers or {},
        "isBase64Encoded": base64_encoded,
    }
    if corpo is not None:
        if isinstance(corpo, str):
            evt["body"] = corpo
        else:
            evt["body"] = json.dumps(corpo, ensure_ascii=False)
    return evt


def _indice_exemplo(com_vetores: bool = True) -> dict[str, Any]:
    return {
        "versao": 1,
        "atualizado": "2026-12-31T15:00:00Z",
        "hash": "abc123",
        "vetores": {"modelo": "amazon.titan-embed-text-v2:0", "dimensoes": 4}
        if com_vetores
        else None,
        "documentos": ["Fatos sobre o Micael", "Projetos"],
        "trechos": [
            {
                "id": "base-0",
                "fonte": "Fatos sobre o Micael",
                "secao": "Quem é",
                "texto": "Micael estuda Ciência de Dados e Inteligência Artificial na UFPB em João Pessoa.",
                "vetor": [0.9, 0.1, 0.0, 0.0] if com_vetores else None,
            },
            {
                "id": "base-1",
                "fonte": "Projetos",
                "secao": "Diário Aberto",
                "texto": "Diário Aberto é um agente de IA com RAG sobre diários oficiais.",
                "vetor": [0.0, 0.9, 0.1, 0.0] if com_vetores else None,
            },
            {
                "id": "base-2",
                "fonte": "Fatos sobre o Micael",
                "secao": "Experiência",
                "texto": "Bolsista no projeto SmartDocs na UFPB trabalhando com editais e PDFs.",
                "vetor": [0.1, 0.0, 0.9, 0.0] if com_vetores else None,
            },
        ],
    }


def _sem_cors(resp: dict[str, Any]) -> None:
    for chave in (resp.get("headers") or {}):
        assert "access-control" not in chave.lower()


@pytest.fixture
def ambiente(monkeypatch: pytest.MonkeyPatch):
    monkeypatch.setenv("BALDE", BALDE)
    monkeypatch.setenv("TABELA", TABELA)
    monkeypatch.setenv("SAL_IP", SAL_IP)
    monkeypatch.setenv("LIMITE_IP_HORA", "20")
    monkeypatch.setenv("LIMITE_DIA", "300")
    monkeypatch.setenv("TETO_DIARIO_USD", "0.10")

    principal._CACHE_INDICE = None
    principal._CACHE_EM = 0.0

    with mock_aws():
        s3 = boto3.client("s3", region_name=REGIAO)
        s3.create_bucket(Bucket=BALDE)
        ddb = boto3.resource("dynamodb", region_name=REGIAO)
        ddb.create_table(
            TableName=TABELA,
            KeySchema=[{"AttributeName": "chave", "KeyType": "HASH"}],
            AttributeDefinitions=[{"AttributeName": "chave", "AttributeType": "S"}],
            BillingMode="PAY_PER_REQUEST",
        )
        bedrock = BedrockFalso()

        principal._s3 = s3
        principal._dynamodb = ddb
        principal._bedrock = bedrock
        try:
            yield {
                "s3": s3,
                "ddb": ddb,
                "tabela": ddb.Table(TABELA),
                "bedrock": bedrock,
                "monkeypatch": monkeypatch,
            }
        finally:
            principal._s3 = None
            principal._dynamodb = None
            principal._bedrock = None
            principal._CACHE_INDICE = None
            principal._CACHE_EM = 0.0


def _gravar_indice(s3: Any, indice: dict[str, Any]) -> None:
    s3.put_object(
        Bucket=BALDE,
        Key="indice.json",
        Body=json.dumps(indice, ensure_ascii=False).encode("utf-8"),
        ContentType="application/json",
    )


def test_saude_sem_indice(ambiente: dict[str, Any]) -> None:
    resp = principal.handler(_evento("GET", "/saude"), None)
    assert resp["statusCode"] == 200
    _sem_cors(resp)
    corpo = json.loads(resp["body"])
    assert corpo == {"ok": True, "documentos": 0, "atualizado": ""}
    assert not ambiente["bedrock"].chamadas_converse
    assert not ambiente["bedrock"].chamadas_titan


def test_saude_com_indice(ambiente: dict[str, Any]) -> None:
    _gravar_indice(ambiente["s3"], _indice_exemplo())
    resp = principal.handler(_evento("GET", "/saude"), None)
    assert resp["statusCode"] == 200
    _sem_cors(resp)
    corpo = json.loads(resp["body"])
    assert corpo == {
        "ok": True,
        "documentos": 2,
        "atualizado": "2026-12-31T15:00:00Z",
    }
    assert not ambiente["bedrock"].chamadas_converse


def test_options_e_404(ambiente: dict[str, Any]) -> None:
    resp_opt = principal.handler(_evento("OPTIONS", "/perguntas"), None)
    assert resp_opt["statusCode"] == 204
    assert resp_opt["body"] == ""
    _sem_cors(resp_opt)

    resp_404 = principal.handler(_evento("GET", "/outra-rota"), None)
    assert resp_404["statusCode"] == 404
    _sem_cors(resp_404)
    assert json.loads(resp_404["body"]) == {"erro": "não encontrado"}


@pytest.mark.parametrize(
    "corpo_bruto",
    [
        "isto nao eh json",
        json.dumps({"pergunta": "   "}),
        json.dumps({"pergunta": "a" * 501}),
        json.dumps({"pergunta": "oi", "historico": [{"papel": "usuario", "texto": "x"}] * 7}),
        json.dumps({"pergunta": "oi", "historico": [{"papel": "usuario", "texto": "x" * 1001}]}),
        json.dumps({"pergunta": "oi", "historico": [{"papel": "sistema", "texto": "hack"}]}),
        json.dumps([1, 2, 3]),
        json.dumps({"pergunta": 123}),
    ],
)
def test_validacoes_400(ambiente: dict[str, Any], corpo_bruto: str) -> None:
    resp = principal.handler(_evento("POST", "/perguntas", corpo_bruto), None)
    assert resp["statusCode"] == 400
    _sem_cors(resp)
    assert "erro" in json.loads(resp["body"])
    assert not ambiente["bedrock"].chamadas_converse


def test_corpo_muito_grande_413(ambiente: dict[str, Any]) -> None:
    corpo = json.dumps({"pergunta": "ok", "extra": "a" * 17000})
    resp = principal.handler(_evento("POST", "/perguntas", corpo), None)
    assert resp["statusCode"] in (400, 413)
    _sem_cors(resp)


def test_corpo_base64(ambiente: dict[str, Any]) -> None:
    _gravar_indice(ambiente["s3"], _indice_exemplo())
    bruto = json.dumps({"pergunta": "Onde o Micael estuda?"}).encode("utf-8")
    b64 = base64.b64encode(bruto).decode("ascii")
    resp = principal.handler(_evento("POST", "/perguntas", b64, base64_encoded=True), None)
    assert resp["statusCode"] == 200
    corpo = json.loads(resp["body"])
    assert corpo["encontrou"] is True
    assert "Fatos sobre o Micael" in corpo["fontes"]


def test_resposta_com_fontes_e_historico_alternado(ambiente: dict[str, Any]) -> None:
    _gravar_indice(ambiente["s3"], _indice_exemplo())
    evt = _evento(
        "POST",
        "/perguntas",
        {
            "pergunta": "O que é o Diário Aberto?",
            "historico": [
                {"papel": "assistente", "texto": "Oi!"},
                {"papel": "usuario", "texto": "Primeira pergunta"},
                {"papel": "usuario", "texto": "Continuação"},
                {"papel": "assistente", "texto": "Resposta anterior"},
                {"papel": "usuario", "texto": "Mais uma"},
            ],
        },
    )
    resp = principal.handler(evt, None)
    assert resp["statusCode"] == 200
    _sem_cors(resp)
    corpo = json.loads(resp["body"])
    assert corpo["encontrou"] is True
    assert "Projetos" in corpo["fontes"]
    assert len(corpo["fontes"]) == len(set(corpo["fontes"]))

    chamada = ambiente["bedrock"].chamadas_converse[0]
    assert chamada["modelId"] == "amazon.nova-lite-v1:0"
    assert chamada["inferenceConfig"] == {"temperature": 0.2, "maxTokens": 400}
    mensagens = chamada["messages"]
    assert mensagens[0]["role"] == "user"
    for a, b in zip(mensagens, mensagens[1:]):
        assert a["role"] != b["role"]
    assert mensagens[-1]["role"] == "user"
    assert "<trechos>" in mensagens[-1]["content"][0]["text"]


def test_resposta_nao_encontrei_zera_fontes(ambiente: dict[str, Any]) -> None:
    _gravar_indice(ambiente["s3"], _indice_exemplo())
    ambiente["bedrock"].resposta_texto = (
        "Não encontrei isso nos documentos do Micael. Escreva para micael.toscano@gmail.com."
    )
    resp = principal.handler(_evento("POST", "/perguntas", {"pergunta": "Micael estuda na UFPB?"}), None)
    assert resp["statusCode"] == 200
    corpo = json.loads(resp["body"])
    assert corpo["encontrou"] is False
    assert corpo["fontes"] == []


def test_sem_acerto_nao_chama_ia(ambiente: dict[str, Any]) -> None:
    _gravar_indice(ambiente["s3"], _indice_exemplo(com_vetores=False))
    resp = principal.handler(
        _evento("POST", "/perguntas", {"pergunta": "xyzqwerty astronauta"}),
        None,
    )
    assert resp["statusCode"] == 200
    corpo = json.loads(resp["body"])
    assert corpo["encontrou"] is False
    assert corpo["fontes"] == []
    assert "Não encontrei" in corpo["resposta"]
    assert len(ambiente["bedrock"].chamadas_converse) == 0


def test_busca_hibrida_e_queda_para_bm25(ambiente: dict[str, Any]) -> None:
    _gravar_indice(ambiente["s3"], _indice_exemplo(com_vetores=True))

    # 1. Busca híbrida chama Titan e Converse
    resp = principal.handler(_evento("POST", "/perguntas", {"pergunta": "UFPB SmartDocs"}), None)
    assert resp["statusCode"] == 200
    assert len(ambiente["bedrock"].chamadas_titan) == 1
    assert len(ambiente["bedrock"].chamadas_converse) == 1

    # 2. Quando Titan falha, cai para BM25 e ainda responde
    ambiente["bedrock"].erro_titan = RuntimeError("Titan fora do ar")
    resp2 = principal.handler(_evento("POST", "/perguntas", {"pergunta": "UFPB SmartDocs"}), None)
    assert resp2["statusCode"] == 200
    assert len(ambiente["bedrock"].chamadas_converse) == 2

    # 3. Quando índice não tem vetores, nem chama Titan
    principal._CACHE_INDICE = None
    principal._CACHE_EM = 0.0
    ambiente["bedrock"].erro_titan = None
    ambiente["bedrock"].chamadas_titan.clear()
    _gravar_indice(ambiente["s3"], _indice_exemplo(com_vetores=False))
    resp3 = principal.handler(_evento("POST", "/perguntas", {"pergunta": "UFPB SmartDocs"}), None)
    assert resp3["statusCode"] == 200
    assert len(ambiente["bedrock"].chamadas_titan) == 0


def test_cache_indice_5_minutos(ambiente: dict[str, Any], monkeypatch: pytest.MonkeyPatch) -> None:
    _gravar_indice(ambiente["s3"], _indice_exemplo())
    relogio = {"t": 1_700_000_000.0}
    monkeypatch.setattr(time, "time", lambda: relogio["t"])

    chamadas_s3 = {"n": 0}
    get_object_real = ambiente["s3"].get_object

    def get_object_espiado(**kwargs: Any) -> Any:
        chamadas_s3["n"] += 1
        return get_object_real(**kwargs)

    monkeypatch.setattr(ambiente["s3"], "get_object", get_object_espiado)

    assert principal.handler(_evento("GET", "/saude"), None)["statusCode"] == 200
    relogio["t"] += 120.0
    assert principal.handler(_evento("GET", "/saude"), None)["statusCode"] == 200
    assert chamadas_s3["n"] == 1

    relogio["t"] += 200.0  # total 320s > 300s
    assert principal.handler(_evento("GET", "/saude"), None)["statusCode"] == 200
    assert chamadas_s3["n"] == 2

    # Se falhar na releitura, mantém índice antigo
    def get_object_falha(**kwargs: Any) -> Any:
        raise RuntimeError("S3 indisponível")

    relogio["t"] += 350.0
    monkeypatch.setattr(ambiente["s3"], "get_object", get_object_falha)
    resp = principal.handler(_evento("GET", "/saude"), None)
    assert resp["statusCode"] == 200
    assert json.loads(resp["body"])["documentos"] == 2


def test_limite_por_ip_e_privacidade(ambiente: dict[str, Any], monkeypatch: pytest.MonkeyPatch) -> None:
    monkeypatch.setenv("LIMITE_IP_HORA", "3")
    _gravar_indice(ambiente["s3"], _indice_exemplo())

    ip_a = "203.0.113.42"
    for _ in range(3):
        evt = _evento(
            "POST",
            "/perguntas",
            {"pergunta": "UFPB"},
            ip=ip_a,
            headers={"x-forwarded-for": "10.0.0.1"},
        )
        assert principal.handler(evt, None)["statusCode"] == 200

    # 4ª do mesmo IP (mesmo mudando X-Forwarded-For) -> 429 e não chama IA
    chamadas_antes = len(ambiente["bedrock"].chamadas_converse)
    evt_bloqueado = _evento(
        "POST",
        "/perguntas",
        {"pergunta": "UFPB"},
        ip=ip_a,
        headers={"x-forwarded-for": "10.9.9.9"},
    )
    resp_429 = principal.handler(evt_bloqueado, None)
    assert resp_429["statusCode"] == 429
    assert "micael.toscano@gmail.com" in json.loads(resp_429["body"])["erro"]
    assert len(ambiente["bedrock"].chamadas_converse) == chamadas_antes

    # Outro IP passa
    resp_outro = principal.handler(_evento("POST", "/perguntas", {"pergunta": "UFPB"}, ip="203.0.113.99"), None)
    assert resp_outro["statusCode"] == 200

    # IP nunca aparece em claro e expira existe
    itens = ambiente["tabela"].scan()["Items"]
    assert len(itens) >= 3
    for item in itens:
        assert ip_a not in json.dumps(item, default=str)
        assert "203.0.113.99" not in json.dumps(item, default=str)
        assert "expira" in item
        assert int(item["expira"]) > 0


def test_limite_por_dia(ambiente: dict[str, Any], monkeypatch: pytest.MonkeyPatch) -> None:
    monkeypatch.setenv("LIMITE_DIA", "2")
    _gravar_indice(ambiente["s3"], _indice_exemplo())

    assert principal.handler(_evento("POST", "/perguntas", {"pergunta": "UFPB"}, ip="198.51.100.1"), None)["statusCode"] == 200
    assert principal.handler(_evento("POST", "/perguntas", {"pergunta": "UFPB"}, ip="198.51.100.2"), None)["statusCode"] == 200
    resp_3 = principal.handler(_evento("POST", "/perguntas", {"pergunta": "UFPB"}, ip="198.51.100.3"), None)
    assert resp_3["statusCode"] == 429


def test_teto_diario_usd(ambiente: dict[str, Any], monkeypatch: pytest.MonkeyPatch) -> None:
    # Reserva ~457 microdólares; teto 0.0005 = 500 microdólares.
    # Após consumo simulado (ex.: 4000 in -> 240 + 400 out -> 96 = 336 micro),
    # 336 <= 500 - 457 (43) é falso -> 2ª pergunta já bloqueia com 429!
    monkeypatch.setenv("TETO_DIARIO_USD", "0.0005")
    ambiente["bedrock"].input_tokens = 4000
    ambiente["bedrock"].output_tokens = 400
    _gravar_indice(ambiente["s3"], _indice_exemplo())

    resp1 = principal.handler(_evento("POST", "/perguntas", {"pergunta": "UFPB"}), None)
    assert resp1["statusCode"] == 200
    resp2 = principal.handler(_evento("POST", "/perguntas", {"pergunta": "UFPB"}), None)
    assert resp2["statusCode"] == 429


def test_filtro_limpar_dados_pessoais(ambiente: dict[str, Any]) -> None:
    texto_sujo = (
        "CPF 123.456.789-00 e puro 12345678901, "
        "RG 12.345.678-9 e RG: 9876543, "
        "tel +55 (83) 98888-7777 e 83 99999-1111, "
        "CEP 58000-000, "
        "terceiro pessoa.falsa@exemplo.com, "
        "oficial micael.toscano@gmail.com, "
        "nascido em 01/02/1999, "
        "matrícula 20230012345."
    )
    limpo = principal.limpar(texto_sujo)
    assert "123.456.789-00" not in limpo
    assert "12345678901" not in limpo
    assert "12.345.678-9" not in limpo
    assert "9876543" not in limpo
    assert "98888-7777" not in limpo
    assert "99999-1111" not in limpo
    assert "58000-000" not in limpo
    assert "pessoa.falsa@exemplo.com" not in limpo
    assert "01/02/1999" not in limpo
    assert "20230012345" not in limpo
    assert "micael.toscano@gmail.com" in limpo
    assert "[removido]" in limpo


def test_hash_bloqueado_real_presente() -> None:
    assert len(principal.HASHES_BLOQUEADOS) >= 1
    assert not principal._contem_termo_bloqueado("O Micael fez o Diário Aberto.")


def test_resposta_projeto_bloqueado_vira_nao_encontrei(ambiente: dict[str, Any]) -> None:
    _gravar_indice(ambiente["s3"], _indice_exemplo())
    # O termo real não aparece no repositório: o teste usa um termo de exemplo com o mesmo mecanismo.
    termo = "Projeto Sigiloso Exemplo"
    import hashlib
    monkeypatch_hash = hashlib.sha256("projeto sigiloso exemplo".encode()).hexdigest()
    ambiente["monkeypatch"].setattr(principal, "HASHES_BLOQUEADOS", frozenset({monkeypatch_hash}))
    ambiente["bedrock"].resposta_texto = f"Ele participou do {termo}."
    resp = principal.handler(_evento("POST", "/perguntas", {"pergunta": "UFPB"}), None)
    assert resp["statusCode"] == 200
    corpo = json.loads(resp["body"])
    assert termo.lower() not in corpo["resposta"].lower()
    assert corpo["encontrou"] is False
    assert corpo["fontes"] == []


def test_erro_interno_generico(ambiente: dict[str, Any]) -> None:
    _gravar_indice(ambiente["s3"], _indice_exemplo())
    ambiente["bedrock"].erro_converse = RuntimeError("SEGREDO_INTERNO_DO_SERVIDOR_XYZ")
    resp = principal.handler(_evento("POST", "/perguntas", {"pergunta": "UFPB"}), None)
    assert resp["statusCode"] == 500
    corpo = json.loads(resp["body"])
    assert corpo == {"erro": "Algo deu errado. Tente de novo em instantes."}
    assert "SEGREDO_INTERNO_DO_SERVIDOR_XYZ" not in resp["body"]


def test_nao_loga_pergunta_nem_resposta(
    ambiente: dict[str, Any],
    capsys: pytest.CaptureFixture[str],
    caplog: pytest.LogCaptureFixture,
) -> None:
    _gravar_indice(ambiente["s3"], _indice_exemplo())
    pergunta_secreta = "PERGUNTA_UNICA_NAO_LOGAR_98765 UFPB"
    resposta_secreta = "RESPOSTA_UNICA_NAO_LOGAR_54321"
    ambiente["bedrock"].resposta_texto = resposta_secreta

    resp = principal.handler(_evento("POST", "/perguntas", {"pergunta": pergunta_secreta}), None)
    assert resp["statusCode"] == 200

    capturado = capsys.readouterr()
    tudo = capturado.out + capturado.err + caplog.text
    assert pergunta_secreta not in tudo
    assert resposta_secreta not in tudo


def test_instrucao_sistema_regras_chave() -> None:
    sis = principal.INSTRUCAO_SISTEMA.lower()
    assert "assistente de ia do micael" in sis
    assert "terceira pessoa" in sis
    assert "120 palavras" in sis
    assert "cpf" in sis
    assert "rg" in sis
    assert "telefone" in sis
    assert "micael.toscano@gmail.com" in sis


def test_citar_nao_encontrei_entre_aspas_conta_como_encontrado() -> None:
    assert principal._resposta_indica_nao_encontrei("Não encontrei isso nos documentos do Micael.")
    assert principal._resposta_indica_nao_encontrei("I couldn't find that in Micael's documents.")
    assert principal._resposta_indica_nao_encontrei(principal.MSG_NAO_ENCONTREI_EN)
    assert not principal._resposta_indica_nao_encontrei('A avaliação teve 10 de 10 "não encontrei" corretos.')


@pytest.mark.parametrize(
    ("payload", "esperado"),
    [
        ({"pergunta": "oi"}, "pt"),
        ({"pergunta": "hi", "idioma": "en"}, "en"),
        ({"pergunta": "oi", "idioma": "pt"}, "pt"),
        ({"pergunta": "oi", "idioma": "fr"}, "pt"),
        ({"pergunta": "oi", "idioma": 3}, "pt"),
        ({"pergunta": "oi", "idioma": None}, "pt"),
    ],
)
def test_validar_idioma(payload: dict[str, Any], esperado: str) -> None:
    dados = json.dumps(payload).encode("utf-8")
    pergunta, historico, idioma, erro = principal._validar_requisicao_pergunta(dados)
    assert erro is None
    assert pergunta == payload["pergunta"]
    assert historico == []
    assert idioma == esperado


def test_converse_system_idioma_en_e_pt(ambiente: dict[str, Any]) -> None:
    _gravar_indice(ambiente["s3"], _indice_exemplo())
    linha_en = "Idioma da resposta: inglês. Responda sempre em inglês (English), mesmo que os trechos estejam em português."

    resp_en = principal.handler(
        _evento("POST", "/perguntas", {"pergunta": "Where does Micael study at UFPB?", "idioma": "en"}),
        None,
    )
    assert resp_en["statusCode"] == 200
    system_en = ambiente["bedrock"].chamadas_converse[-1]["system"][0]["text"]
    assert linha_en in system_en

    resp_pt = principal.handler(
        _evento("POST", "/perguntas", {"pergunta": "Onde o Micael estuda na UFPB?", "idioma": "pt"}),
        None,
    )
    assert resp_pt["statusCode"] == 200
    system_pt = ambiente["bedrock"].chamadas_converse[-1]["system"][0]["text"]
    assert linha_en not in system_pt


def test_sem_acerto_em_ingles_retorna_msg_en(ambiente: dict[str, Any]) -> None:
    _gravar_indice(ambiente["s3"], _indice_exemplo(com_vetores=False))
    resp = principal.handler(
        _evento("POST", "/perguntas", {"pergunta": "xyzqwerty astronaut", "idioma": "en"}),
        None,
    )
    assert resp["statusCode"] == 200
    corpo = json.loads(resp["body"])
    assert corpo["encontrou"] is False
    assert corpo["fontes"] == []
    assert corpo["resposta"] == principal.MSG_NAO_ENCONTREI_EN
    assert corpo["resposta"].startswith("I couldn't find")
    assert principal.EMAIL_PUBLICO in corpo["resposta"]
    assert len(ambiente["bedrock"].chamadas_converse) == 0


def test_bloqueado_em_ingles_retorna_msg_en(ambiente: dict[str, Any]) -> None:
    _gravar_indice(ambiente["s3"], _indice_exemplo())
    termo = "Projeto Sigiloso Exemplo"
    import hashlib
    monkeypatch_hash = hashlib.sha256("projeto sigiloso exemplo".encode()).hexdigest()
    ambiente["monkeypatch"].setattr(principal, "HASHES_BLOQUEADOS", frozenset({monkeypatch_hash}))
    ambiente["bedrock"].resposta_texto = f"He worked on {termo}."
    resp = principal.handler(
        _evento("POST", "/perguntas", {"pergunta": "UFPB", "idioma": "en"}),
        None,
    )
    assert resp["statusCode"] == 200
    corpo = json.loads(resp["body"])
    assert corpo["resposta"] == principal.MSG_NAO_ENCONTREI_EN
    assert corpo["encontrou"] is False
    assert corpo["fontes"] == []
