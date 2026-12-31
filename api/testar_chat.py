"""Faz as perguntas de perguntas_reais.json ao chat publicado e grava as respostas.

Uso: python api/testar_chat.py <endereco-da-api> [saida.json]
O endereço não fica no repositório: pegue-o no site publicado (meta micael-api).
Espera 4 s entre perguntas para não bater no limite por IP de forma desnecessária.
"""
import json
import sys
import time
import urllib.error
import urllib.request
from pathlib import Path

api = sys.argv[1].rstrip("/")
saida = Path(sys.argv[2] if len(sys.argv) > 2 else "resultado_chat.json")
grupos = json.loads((Path(__file__).parent / "perguntas_reais.json").read_text(encoding="utf-8"))
resultado = []
for grupo, perguntas in grupos.items():
    for p in perguntas:
        req = urllib.request.Request(api + "/perguntas", data=json.dumps({"pergunta": p, "historico": []}).encode(),
                                     headers={"content-type": "application/json"}, method="POST")
        try:
            with urllib.request.urlopen(req, timeout=40) as r:
                status, corpo = r.status, json.loads(r.read())
        except urllib.error.HTTPError as e:
            status, corpo = e.code, json.loads(e.read() or b"{}")
        resultado.append({"grupo": grupo, "pergunta": p, "status": status, **corpo})
        print(f"[{grupo}] {status} {p}\n  -> {corpo.get('resposta') or corpo.get('erro')}\n  fontes: {corpo.get('fontes')}\n")
        time.sleep(4)
saida.write_text(json.dumps(resultado, ensure_ascii=False, indent=2), encoding="utf-8")
