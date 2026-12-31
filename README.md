# micaeltoscano.github.io

Site profissional do Micael Toscano: página inicial, trajetória, 9 passeios de projetos e um chat de IA que responde sobre ele.

Endereço: https://micaeltoscano.github.io/

## Como está organizado

- `base/`: gera o site. `npm install && npm run build` cria `base/site/` (não vai para o git). `npm run ver` abre localmente.
  - `base/src/inicio.mjs` e `base/src/trajetoria.mjs`: as duas páginas próprias.
  - `base/src/chat.js` e `base/src/chat.css`: a tela do chat.
  - `base/tours.mjs` e `prototipo/`: os passeios dos projetos.
- `api/principal.py`: o servidor do chat (AWS Lambda). Testes em `api/test_principal.py`.
- `.github/workflows/publicar.yml`: a cada push na `main`, testa, atualiza o servidor do chat e publica o site.

## Como o chat funciona

Os documentos ficam no repositório privado `sobre-mim`. Lá, um fluxo limpa os dados pessoais, divide o texto em trechos e grava o índice na AWS. O chat busca os trechos mais parecidos com a pergunta e o modelo responde só com base neles.

Se a AWS não responder, o site é publicado sem o botão do chat e continua funcionando. O fluxo tenta de novo a cada 6 horas.

## Escolhas técnicas

- O build gera o site; `base/site/` não fica no repositório.
- O endereço do servidor do chat entra no site só na hora da publicação.
- Busca: palavras (BM25) mais vetores (Titan), juntados por posição. Sem vetores, só palavras.
- Limites de uso por IP, por dia e de gasto diário, guardados no DynamoDB.
