// Página de trajetória profissional e acadêmica do Micael Toscano.
// Exporta trajetoria({ api }) retornando o HTML completo.
import { cabeca, botaoChat, rodape, EMAIL, LINKS } from './comum.mjs';

const GLIFOS = {
  cap: 'M8 14 L17 10 L26 14 L17 18 Z M12 16 V21 C14 23 20 23 22 21 V16',
  chip: 'M12 12 H22 V22 H12 Z M15 9 V12 M19 9 V12 M15 22 V25 M19 22 V25 M9 15 H12 M9 19 H12 M22 15 H25 M22 19 H25',
  up: 'M10 23 L15 17 L18 20 L24 12 M19 12 H24 V17',
  chat: 'M10 11 H24 V20 H16 L12 24 V20 H10 Z',
  scroll: 'M10 11 H24 V23 H10 Z M13 15 H21 M13 19 H18',
};

const MARCOS = [
  {
    id: 'ufpb',
    titulo: 'Graduação',
    org: 'UFPB · Ciência de Dados e Inteligência Artificial',
    quando: '2023',
    periodo: '2023 → dez/2027 (prevista)',
    cor: '#7FD6B2',
    tinta: 'rgba(127,214,178,0.14)',
    glifo: GLIFOS.cap,
    previsto: false,
    desc: 'Graduação em Ciência de Dados e Inteligência Artificial na UFPB, em João Pessoa, PB. Foco em recursos de IA que as pessoas usam: agentes com LLM, RAG e automação de documentos, com o backend em Python por trás.',
    detalhes: [
      'Início em 2023, com formatura prevista para dezembro de 2027.',
      'Português nativo e inglês avançado.',
    ],
    links: [],
  },
  {
    id: 'acellerai',
    titulo: 'AcellerAI',
    org: 'Desenvolvedor Full Stack e engenheiro de IA',
    quando: 'mai–dez/2026',
    periodo: 'mai/2026 → dez/2026',
    cor: '#F2C14E',
    tinta: 'rgba(242,193,78,0.14)',
    glifo: GLIFOS.chip,
    previsto: false,
    desc: 'Atuação como desenvolvedor Full Stack e engenheiro de IA na AcellerAI. Trabalhou no Conecta Paraíba (em equipe) e em um pipeline de IA que lê petições iniciais e resume o caso para um escritório de advocacia.',
    detalhes: [
      'Conecta Paraíba (em equipe, jun a nov/2026): canal no WhatsApp que transforma mensagens de cidadãos em pedidos organizados, com painel de mapas e indicadores.',
      'Pipeline de IA para leitura de petições iniciais e resumo de casos jurídicos.',
      'O código dessa experiência é privado.',
    ],
    links: [
      { rotulo: 'Ver passeio: Conecta Paraíba →', href: 'projetos/conecta-paraiba.html', primario: false },
    ],
  },
  {
    id: 'smartdocs',
    titulo: 'SmartDocs',
    org: 'UFPB · Bolsista em Desenvolvimento e IA',
    quando: 'out/2026',
    periodo: 'out/2026 → hoje',
    cor: '#7D97FF',
    tinta: 'rgba(91,124,255,0.16)',
    glifo: GLIFOS.up,
    previsto: false,
    desc: 'Principal desenvolvedor da ferramenta que transforma o número de um pregão em atas prontas: reúne dados de portais públicos, lê os editais em PDF, aponta pendências e gera DOCX.',
    detalhes: [
      'A leitura combina regras de negócio e LLM, com validação e a origem de cada dado à vista.',
      'O código desse projeto é privado.',
    ],
    links: [],
  },
  {
    id: 'diario',
    titulo: 'Diário Aberto',
    org: 'Projeto pessoal · Agente de IA com RAG',
    quando: 'dez/2026',
    periodo: 'dez/2026',
    cor: '#FF7A6A',
    tinta: 'rgba(255,90,71,0.14)',
    glifo: GLIFOS.chat,
    previsto: false,
    desc: 'Agente de IA com RAG que responde sobre diários oficiais citando data, página e link. Projeto no ar, em testes.',
    detalhes: [
      'Feito com Python, FastAPI, LangGraph, pgvector, TypeScript e AWS.',
      'Avaliação de 31/12/2026: 18 e 19 de 20 fontes certas em duas rodadas, e 10 de 10 "não encontrei".',
    ],
    links: [
      { rotulo: 'Ver o passeio →', href: 'projetos/diario-aberto.html', primario: true },
      { rotulo: 'Abrir o site ↗', href: 'https://micaeltoscano.github.io/diario-aberto/', primario: false, externo: true },
      { rotulo: 'Código no GitHub ↗', href: 'https://github.com/micaeltoscano/diario-aberto', primario: false, externo: true },
    ],
  },
  {
    id: 'diploma',
    titulo: 'Diploma UFPB',
    org: 'Conclusão da graduação',
    quando: 'dez/2027',
    periodo: 'previsto para dez/2027',
    cor: '#8A94B3',
    tinta: 'rgba(138,148,179,0.06)',
    glifo: GLIFOS.scroll,
    previsto: true,
    desc: 'Conclusão prevista da graduação em Ciência de Dados e Inteligência Artificial na Universidade Federal da Paraíba.',
    detalhes: [
      'Marco previsto para dezembro de 2027.',
    ],
    links: [],
  },
];

const ATIVO_INICIAL = 'smartdocs';

const hexSvg = (m, tamanho) =>
  `<svg aria-hidden="true" width="${tamanho}" height="${tamanho}" viewBox="0 0 34 34" fill="none" stroke-width="${tamanho > 80 ? '1.2' : '1.6'}" stroke-linejoin="round" stroke-linecap="square"><polygon points="17,2 31,10 31,24 17,32 3,24 3,10" fill="${m.tinta}" stroke="${m.cor}"${m.previsto ? ' stroke-dasharray="2.5 2"' : ''}></polygon><path d="${m.glifo}" stroke="${m.cor}"></path></svg>`;

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export function trajetoria({ api = '' } = {}) {
  const botoes = MARCOS.map(m => {
    const ativo = m.id === ATIVO_INICIAL;
    const status = m.previsto ? 'PREVISTO' : 'DESBLOQUEADO';
    const statusCor = m.previsto ? '#A8B0C9' : '#7FD6B2';
    return `<button type="button" class="marco" data-marco="${m.id}" aria-pressed="${ativo ? 'true' : 'false'}" aria-controls="painel-${m.id}" style="--cor:${m.cor}">
      <span class="marco-caixa">${hexSvg(m, 56)}</span>
      <span class="marco-texto">
        <span class="marco-titulo">${esc(m.titulo)}</span>
        <span class="marco-quando">${esc(m.quando)}</span>
        <span class="marco-status" style="color:${statusCor}">${status}</span>
      </span>
    </button>`;
  }).join('\n');

  const paineis = MARCOS.map(m => {
    const kicker = m.previsto ? 'MARCO PREVISTO' : 'MARCO DESBLOQUEADO';
    const kickerCor = m.previsto ? '#A8B0C9' : '#7FD6B2';
    const itens = m.detalhes.map(d => `<li class="det-item">${esc(d)}</li>`).join('\n');
    const linksHtml = m.links.length
      ? `<div class="det-links">${m.links.map(l => `<a class="det-link${l.primario ? ' primario' : ''}" href="${esc(l.href)}"${l.externo ? ' target="_blank" rel="noopener noreferrer"' : ''}>${esc(l.rotulo)}</a>`).join('')}</div>`
      : '';
    return `<article class="detalhe" id="painel-${m.id}" data-painel="${m.id}" style="--cor:${m.cor}">
      <span class="canto canto-tl" aria-hidden="true"></span>
      <span class="canto canto-br" aria-hidden="true"></span>
      <div class="det-icone">${hexSvg(m, 128)}</div>
      <div class="det-corpo">
        <span class="det-kicker" style="color:${kickerCor}">${kicker}</span>
        <h2 class="det-titulo">${esc(m.titulo)}</h2>
        <p class="det-org">${esc(m.org)} · ${esc(m.periodo)}</p>
        <p class="det-desc">${esc(m.desc)}</p>
        <h3 class="det-sub">DETALHES</h3>
        <ul class="det-lista">${itens}</ul>
        ${linksHtml}
      </div>
    </article>`;
  }).join('\n');

  return `<!DOCTYPE html>
<html lang="pt-BR">
<head>
${cabeca({
    titulo: 'Trajetória · Micael Toscano',
    descricao: 'Linha do tempo acadêmica e profissional de Micael Toscano: UFPB, AcellerAI, SmartDocs e Diário Aberto.',
    caminho: 'trajetoria.html',
    api,
  })}
<style>
  *, *::before, *::after { box-sizing: border-box; }
  html, body { margin: 0; padding: 0; min-height: 100%; background: #0A0D16; color: #E8ECF7; }
  body {
    font-family: 'Instrument Sans', sans-serif;
    background-color: #0A0D16;
    background-image: radial-gradient(rgba(138,148,179,0.13) 1px, transparent 1px);
    background-size: 24px 24px;
    -webkit-font-smoothing: antialiased;
  }
  a { color: #9DB0FF; }
  a:hover { color: #C2CEFF; }

  .pagina {
    width: 100%;
    max-width: 1320px;
    margin: 0 auto;
    min-height: 100vh;
    padding: 18px 28px 16px;
    display: flex;
    flex-direction: column;
    gap: 14px;
  }

  .topo {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    flex-wrap: wrap;
    min-height: 44px;
  }
  .topo-esq, .topo-dir {
    display: flex;
    align-items: center;
    gap: 12px;
    flex-wrap: wrap;
  }
  .migalha {
    font-family: 'JetBrains Mono', monospace;
    font-size: 13px;
    color: #A8B0C9;
  }
  .migalha strong { color: #E8ECF7; font-weight: 400; }

  .bt {
    height: 40px;
    padding: 0 16px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    border: 1px solid #2A3552;
    border-radius: 10px;
    background: #121829;
    color: #E8ECF7;
    font-family: 'JetBrains Mono', monospace;
    font-weight: 700;
    font-size: 12px;
    letter-spacing: 1.5px;
    text-transform: uppercase;
    text-decoration: none;
    cursor: pointer;
    transition: border-color .15s ease, background-color .15s ease;
  }
  .bt[hidden] { display: none; }
  .bt:hover { border-color: #5B7CFF; background: #18213A; color: #F4F6FC; }
  .bt-chat {
    border-color: #5B7CFF;
    background: #5B7CFF;
    color: #0A0D16;
  }
  .bt-chat:hover { background: #7D97FF; border-color: #7D97FF; color: #0A0D16; }

  .painel-principal {
    flex: 1;
    width: 100%;
    min-width: 0;
    display: flex;
    flex-direction: column;
    background: #121829;
    border: 1px solid #2A3552;
    border-radius: 16px;
    padding: 20px 26px 20px;
    gap: 14px;
  }
  .cabecalho-sec {
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    gap: 16px;
    flex-wrap: wrap;
    min-width: 0;
  }
  .cabecalho-sec > div { min-width: 0; }
  .arq {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    font-family: 'JetBrains Mono', monospace;
    font-size: 13px;
    color: #C5CBE0;
  }
  .arq-ponto { width: 10px; height: 10px; background: #F2C14E; display: inline-block; }
  .titulo-pag {
    margin: 6px 0 0;
    font-family: 'Pixelify Sans', sans-serif;
    font-weight: 700;
    font-size: 44px;
    line-height: 46px;
    letter-spacing: 1px;
    color: #F4F6FC;
  }
  .subtitulo-pag {
    margin: 6px 0 0;
    font-size: 15px;
    line-height: 22px;
    color: #A8B0C9;
    max-width: 680px;
  }
  .legenda {
    display: flex;
    align-items: center;
    gap: 18px;
    flex-wrap: wrap;
    font-family: 'JetBrains Mono', monospace;
    font-size: 12px;
    letter-spacing: 1px;
    color: #A8B0C9;
  }
  .leg-item { display: inline-flex; align-items: center; gap: 8px; }
  .leg-ok { width: 10px; height: 10px; background: #7FD6B2; display: inline-block; }
  .leg-prev { width: 10px; height: 10px; border: 1px dashed #A8B0C9; display: inline-block; }
  .leg-dica { color: #9DB0FF; }

  .linha-wrap {
    position: relative;
    padding-top: 2px;
    min-width: 0;
  }
  .linha-trilho {
    position: absolute;
    top: 39px;
    left: 10%;
    right: 10%;
    height: 2px;
    background: #2A3552;
    pointer-events: none;
  }
  .linha {
    position: relative;
    display: grid;
    grid-template-columns: repeat(5, minmax(0, 1fr));
    gap: 12px;
    min-width: 0;
  }
  .marco {
    background: transparent;
    border: none;
    padding: 0 4px 6px;
    color: #E8ECF7;
    cursor: pointer;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 8px;
    text-align: center;
    font-family: 'Instrument Sans', sans-serif;
    border-radius: 14px;
  }
  .marco-caixa {
    width: 76px;
    height: 76px;
    border-radius: 16px;
    border: 2px solid transparent;
    background: #121829;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: border-color .15s ease, background-color .15s ease, transform .15s ease;
  }
  .marco:hover .marco-caixa {
    background: #18213A;
    border-color: rgba(125,151,255,0.45);
  }
  .marco[aria-pressed="true"] .marco-caixa {
    border-color: var(--cor, #5B7CFF);
    background: #0E1322;
    transform: translateY(-2px);
  }
  .marco-texto {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 3px;
  }
  .marco-titulo { font-size: 15px; font-weight: 600; line-height: 20px; color: #F4F6FC; }
  .marco-quando { font-family: 'JetBrains Mono', monospace; font-size: 12px; color: #C5CBE0; }
  .marco-status { font-family: 'JetBrains Mono', monospace; font-size: 12px; letter-spacing: 1px; }

  .paineis {
    display: flex;
    flex-direction: column;
    gap: 14px;
    flex: 1;
  }
  .detalhe {
    position: relative;
    flex: 1;
    min-width: 0;
    background: #0E1322;
    border: 1px solid #2A3552;
    border-radius: 14px;
    padding: 20px 24px;
    display: flex;
    gap: 24px;
    align-items: flex-start;
  }
  .detalhe[hidden] { display: none; }
  .canto {
    position: absolute;
    width: 14px;
    height: 14px;
    pointer-events: none;
  }
  .canto-tl { top: 8px; left: 8px; border-top: 2px solid var(--cor, #5B7CFF); border-left: 2px solid var(--cor, #5B7CFF); }
  .canto-br { bottom: 8px; right: 8px; border-bottom: 2px solid var(--cor, #5B7CFF); border-right: 2px solid var(--cor, #5B7CFF); }
  .det-icone { flex-shrink: 0; padding-top: 4px; }
  .det-corpo { flex: 1; min-width: 0; display: flex; flex-direction: column; }
  .det-kicker {
    font-family: 'JetBrains Mono', monospace;
    font-size: 12px;
    letter-spacing: 2px;
  }
  .det-titulo {
    margin: 4px 0 0;
    font-family: 'Pixelify Sans', sans-serif;
    font-weight: 700;
    font-size: 34px;
    line-height: 36px;
    color: #F4F6FC;
  }
  .det-org {
    margin: 4px 0 0;
    font-family: 'JetBrains Mono', monospace;
    font-size: 13px;
    line-height: 19px;
    color: #A8B0C9;
  }
  .det-desc {
    margin: 10px 0 0;
    font-size: 15px;
    line-height: 23px;
    color: #DDE2F0;
    max-width: 780px;
  }
  .det-sub {
    margin: 12px 0 0;
    font-family: 'JetBrains Mono', monospace;
    font-size: 12px;
    font-weight: 700;
    letter-spacing: 2px;
    color: #A8B0C9;
  }
  .det-lista {
    margin: 6px 0 0;
    padding: 0;
    list-style: none;
    display: flex;
    flex-direction: column;
    gap: 6px;
  }
  .det-item {
    padding: 8px 12px;
    background: #121829;
    border: 1px solid #2A3552;
    border-radius: 8px;
    font-size: 14px;
    line-height: 20px;
    color: #DDE2F0;
  }
  .det-links {
    margin-top: 14px;
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
  }
  .det-link {
    display: inline-flex;
    align-items: center;
    height: 38px;
    padding: 0 14px;
    border-radius: 8px;
    border: 1px solid #2A3552;
    background: #121829;
    color: #9DB0FF;
    font-family: 'JetBrains Mono', monospace;
    font-size: 12px;
    font-weight: 700;
    text-decoration: none;
  }
  .det-link:hover { border-color: #5B7CFF; color: #F4F6FC; }
  .det-link.primario {
    background: #5B7CFF;
    border-color: #5B7CFF;
    color: #0A0D16;
  }
  .det-link.primario:hover { background: #7D97FF; border-color: #7D97FF; color: #0A0D16; }

  .rodape {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    flex-wrap: wrap;
    font-family: 'JetBrains Mono', monospace;
    font-size: 12px;
    color: #A8B0C9;
    padding: 0 4px;
  }
  .rodape-links { display: flex; gap: 18px; flex-wrap: wrap; }
  .rodape-links a { color: #C5CBE0; text-decoration: none; }
  .rodape-links a:hover { color: #F4F6FC; text-decoration: underline; }

  @media (max-width: 1099px) {
    .pagina { padding: 14px; gap: 12px; }
    .painel-principal { padding: 18px 14px; gap: 14px; }
    .cabecalho-sec > div, .legenda { width: 100%; }
    .titulo-pag { font-size: 36px; line-height: 40px; }
    .subtitulo-pag { font-size: 14px; line-height: 21px; }
    .legenda { gap: 10px 14px; }
    .linha-trilho { display: none; }
    .linha {
      grid-template-columns: minmax(0, 1fr);
      gap: 8px;
    }
    .marco {
      width: 100%;
      min-width: 0;
      flex-direction: row;
      align-items: center;
      text-align: left;
      padding: 8px 10px;
      border: 1px solid #2A3552;
      background: #0E1322;
      gap: 12px;
    }
    .marco[aria-pressed="true"] {
      border-color: var(--cor, #5B7CFF);
      background: #18213A;
    }
    .marco-caixa { width: 52px; height: 52px; border-radius: 12px; flex-shrink: 0; border: none; background: transparent; }
    .marco-caixa svg { width: 44px; height: 44px; }
    .marco:hover .marco-caixa,
    .marco[aria-pressed="true"] .marco-caixa { transform: none; background: transparent; border-color: transparent; }
    .marco-texto { align-items: flex-start; min-width: 0; }
    .detalhe {
      flex-direction: column;
      padding: 20px 18px;
      gap: 16px;
    }
    .det-icone svg { width: 72px; height: 72px; }
    .det-titulo { font-size: 30px; line-height: 34px; }
    .det-desc { font-size: 15px; line-height: 23px; }
  }

  @media (prefers-reduced-motion: reduce) {
    *, *::before, *::after {
      animation: none !important;
      transition: none !important;
      scroll-behavior: auto !important;
    }
  }
</style>
</head>
<body>
<div class="pagina">
  <header class="topo">
    <div class="topo-esq">
      <a class="bt" href="index.html">← Início</a>
      <span class="migalha">micael / <strong>trajetória</strong></span>
    </div>
    <div class="topo-dir">
      <a class="bt" href="index.html#projetos">Projetos</a>
      ${botaoChat('bt bt-chat')}
    </div>
  </header>

  <main class="painel-principal" aria-label="Linha do tempo">
    <div class="cabecalho-sec">
      <div>
        <div class="arq"><span class="arq-ponto" aria-hidden="true"></span>trajetoria.log</div>
        <h1 class="titulo-pag">Trajetória</h1>
        <p class="subtitulo-pag">Marcos acadêmicos e profissionais de Micael Toscano. Os detalhes técnicos de cada projeto ficam no respectivo passeio.</p>
      </div>
      <div class="legenda" aria-label="Legenda dos marcos">
        <span class="leg-item"><span class="leg-ok" aria-hidden="true"></span>DESBLOQUEADO</span>
        <span class="leg-item"><span class="leg-prev" aria-hidden="true"></span>PREVISTO</span>
        <span class="leg-dica">selecione um marco</span>
      </div>
    </div>

    <div class="linha-wrap">
      <div class="linha-trilho" aria-hidden="true"></div>
      <div class="linha" role="group" aria-label="Marcos da trajetória">
        ${botoes}
      </div>
    </div>

    <section class="paineis" aria-label="Detalhes do marco selecionado" aria-live="polite">
      ${paineis}
    </section>
  </main>

  <footer class="rodape">
    <span>Micael Toscano · João Pessoa, PB</span>
    <div class="rodape-links">
      <a href="${esc(LINKS.github)}" target="_blank" rel="noopener noreferrer">GitHub</a>
      <a href="${esc(LINKS.linkedin)}" target="_blank" rel="noopener noreferrer">LinkedIn</a>
      <a href="${esc(LINKS.email)}">${esc(EMAIL)}</a>
    </div>
  </footer>
</div>

<script>
(function () {
  var botoes = Array.prototype.slice.call(document.querySelectorAll('[data-marco]'));
  var paineis = Array.prototype.slice.call(document.querySelectorAll('[data-painel]'));
  if (!botoes.length || !paineis.length) return;

  function selecionar(id) {
    botoes.forEach(function (b) {
      b.setAttribute('aria-pressed', b.getAttribute('data-marco') === id ? 'true' : 'false');
    });
    paineis.forEach(function (p) {
      p.hidden = p.getAttribute('data-painel') !== id;
    });
  }

  botoes.forEach(function (b, idx) {
    b.addEventListener('click', function () {
      selecionar(b.getAttribute('data-marco'));
    });
    b.addEventListener('keydown', function (ev) {
      var alvo = -1;
      if (ev.key === 'ArrowRight' || ev.key === 'ArrowDown') alvo = (idx + 1) % botoes.length;
      else if (ev.key === 'ArrowLeft' || ev.key === 'ArrowUp') alvo = (idx - 1 + botoes.length) % botoes.length;
      else if (ev.key === 'Home') alvo = 0;
      else if (ev.key === 'End') alvo = botoes.length - 1;
      if (alvo >= 0) {
        ev.preventDefault();
        botoes[alvo].focus();
        selecionar(botoes[alvo].getAttribute('data-marco'));
      }
    });
  });

  selecionar('${ATIVO_INICIAL}');
})();
</script>
${rodape()}
</body>
</html>`;
}
