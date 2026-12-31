// Página inicial do site: exporta inicio({ api }) retornando o HTML completo.
import { cabeca, botaoChat, rodape, EMAIL, LINKS } from './comum.mjs';
import { diario, cenaCss } from '../cena.mjs';
import { inicioCss } from './inicio.css.mjs';

const URL_DIARIO_SITE = 'https://micaeltoscano.github.io/diario-aberto/';

const arteConecta = () => `<svg role="img" aria-label="Mensagens saindo do cidadão para triagem, classificação e busca" viewBox="0 0 288 164" font-family="JetBrains Mono, monospace">
<g stroke="#3D52A8" stroke-width="2" stroke-dasharray="4 4">
  <path d="M54 82 H122"/>
  <path d="M166 82 L234 32"/>
  <path d="M166 82 H234"/>
  <path d="M166 82 L234 132"/>
</g>
<rect x="24" y="67" width="30" height="30" rx="4" fill="#1E2754" stroke="#7FD6B2" stroke-width="2"/>
<rect x="31" y="74" width="16" height="12" rx="2" fill="none" stroke="#7FD6B2" stroke-width="1.5"/>
<path d="M34 86 L34 90 L38 86" fill="none" stroke="#7FD6B2" stroke-width="1.5"/>
<rect x="122" y="64" width="44" height="36" rx="6" fill="#5B7CFF"/>
<path d="M132 100 L132 110 L142 100 Z" fill="#5B7CFF"/>
<circle cx="134" cy="82" r="2.5" fill="#0A0D16"/>
<circle cx="144" cy="82" r="2.5" fill="#0A0D16"/>
<circle cx="154" cy="82" r="2.5" fill="#0A0D16"/>
<rect x="234" y="17" width="30" height="30" rx="4" fill="#1E2754" stroke="#7D97FF" stroke-width="2"/>
<rect x="234" y="67" width="30" height="30" rx="4" fill="#1E2754" stroke="#7D97FF" stroke-width="2"/>
<rect x="234" y="117" width="30" height="30" rx="4" fill="#1E2754" stroke="#7D97FF" stroke-width="2"/>
<g fill="#7D97FF">
  <rect x="244" y="27" width="10" height="2"/>
  <rect x="244" y="31" width="6" height="2"/>
  <rect x="243" y="77" width="4" height="10"/>
  <rect x="249" y="80" width="4" height="7"/>
  <rect x="255" y="74" width="4" height="13"/>
  <circle cx="249" cy="132" r="5" fill="none" stroke="#7D97FF" stroke-width="2"/>
</g>
<rect class="pkA" x="51" y="79" width="6" height="6" fill="#7FD6B2"/>
<g font-size="12" fill="#A8B0C9" text-anchor="middle">
  <text x="39" y="116">ZAP</text>
  <text x="249" y="60">TRI</text>
  <text x="249" y="110">CLS</text>
  <text x="249" y="160">MAPA</text>
</g>
</svg>`;

const arteVibe = () => `<svg role="img" aria-label="Círculos de gosto musical de um grupo se cruzando" viewBox="0 0 288 164" font-family="JetBrains Mono, monospace">
<circle class="orb1" cx="118" cy="68" r="42" fill="rgba(91,124,255,0.12)" stroke="#7D97FF" stroke-width="2"/>
<circle cx="170" cy="68" r="42" fill="rgba(255,90,71,0.12)" stroke="#FF8A7A" stroke-width="2"/>
<circle cx="144" cy="110" r="42" fill="rgba(127,214,178,0.1)" stroke="#7FD6B2" stroke-width="2"/>
<g fill="#F2C14E" shape-rendering="crispEdges">
  <rect x="146" y="74" width="4" height="22"/>
  <rect x="138" y="92" width="10" height="8"/>
  <rect x="150" y="74" width="8" height="4"/>
  <rect x="154" y="78" width="4" height="6"/>
</g>
<g font-size="12" fill="#A8B0C9" text-anchor="middle">
  <text x="64" y="42">P1</text>
  <text x="224" y="42">P2</text>
  <text x="144" y="160">P3</text>
</g>
</svg>`;

const arteEnem = () => `<svg role="img" aria-label="Barras de distribuição de notas e curva ajustada" viewBox="0 0 288 164" font-family="JetBrains Mono, monospace">
<g fill="#3D52A8" shape-rendering="crispEdges">
  <rect x="24" y="132" width="13" height="8"/>
  <rect x="39" y="128" width="13" height="12"/>
  <rect x="54" y="120" width="13" height="20"/>
  <rect x="69" y="108" width="13" height="32"/>
  <rect x="84" y="92" width="13" height="48"/>
  <rect x="99" y="72" width="13" height="68"/>
  <rect x="114" y="54" width="13" height="86"/>
  <rect x="129" y="40" width="13" height="100"/>
  <rect x="144" y="36" width="13" height="104"/>
  <rect x="159" y="46" width="13" height="94"/>
  <rect x="174" y="64" width="13" height="76"/>
  <rect x="189" y="84" width="13" height="56"/>
  <rect x="204" y="102" width="13" height="38"/>
  <rect x="219" y="118" width="13" height="22"/>
  <rect x="234" y="126" width="13" height="14"/>
  <rect x="249" y="132" width="13" height="8"/>
</g>
<polyline class="draw2" points="30,132 45,128 60,120 75,108 90,92 105,72 120,54 135,40 150,36 165,46 180,64 195,84 210,102 225,118 240,126 255,132" fill="none" stroke="#FF5A47" stroke-width="2.5" stroke-linejoin="round"/>
<path d="M18 140 H270" stroke="#2A3552" stroke-width="2"/>
<text x="18" y="24" font-size="12" fill="#A8B0C9">2019–2023</text>
<text x="270" y="157" font-size="12" fill="#A8B0C9" text-anchor="end">71,08%</text>
</svg>`;

const arteMusica = () => `<svg role="img" aria-label="Letras e som virando oito medidas numéricas" viewBox="0 0 288 164" font-family="JetBrains Mono, monospace">
<g fill="#7D97FF" shape-rendering="crispEdges">
  <rect class="onda" x="26" y="70" width="12" height="24"/>
  <rect class="onda" x="48" y="52" width="12" height="60" style="animation-delay:.3s"/>
  <rect class="onda" x="70" y="64" width="12" height="36" style="animation-delay:.6s"/>
  <rect class="onda" x="92" y="42" width="12" height="80" style="animation-delay:.9s"/>
</g>
<path d="M118 82 H148 M142 76 L148 82 L142 88" stroke="#A8B0C9" stroke-width="2" fill="none"/>
<g fill="#7FD6B2" shape-rendering="crispEdges">
  <rect x="164" y="44" width="10" height="88"/>
  <rect x="178" y="66" width="10" height="66"/>
  <rect x="192" y="52" width="10" height="80"/>
  <rect x="206" y="78" width="10" height="54"/>
  <rect x="220" y="38" width="10" height="94"/>
  <rect x="234" y="60" width="10" height="72"/>
  <rect x="248" y="84" width="10" height="48"/>
  <rect x="262" y="70" width="10" height="62"/>
</g>
<text x="26" y="26" font-size="12" fill="#A8B0C9">5.726 músicas</text>
<text x="272" y="154" font-size="12" fill="#A8B0C9" text-anchor="end">8 medidas</text>
</svg>`;

// Alzheimer: DUAS classes (sem e com diagnóstico), seguindo base/tours.mjs e fatos.md
const arteAlzheimer = () => `<svg role="img" aria-label="Amostras passando pelo modelo e indo para duas classes: sem e com diagnóstico" viewBox="0 0 288 164" font-family="JetBrains Mono, monospace" shape-rendering="crispEdges">
<g fill="#3D52A8">
  <rect x="20" y="54" width="10" height="10" fill="#5B7CFF"/>
  <rect x="34" y="54" width="10" height="10" fill="#FF5A47"/>
  <rect x="48" y="54" width="10" height="10" fill="#5B7CFF"/>
  <rect x="20" y="68" width="10" height="10" fill="#FF5A47"/>
  <rect x="34" y="68" width="10" height="10" fill="#5B7CFF"/>
  <rect x="48" y="68" width="10" height="10" fill="#FF5A47"/>
  <rect x="20" y="82" width="10" height="10" fill="#5B7CFF"/>
  <rect x="34" y="82" width="10" height="10" fill="#5B7CFF"/>
  <rect x="48" y="82" width="10" height="10" fill="#FF5A47"/>
  <rect x="20" y="96" width="10" height="10" fill="#FF5A47"/>
  <rect x="34" y="96" width="10" height="10" fill="#5B7CFF"/>
  <rect x="48" y="96" width="10" height="10" fill="#5B7CFF"/>
</g>
<path d="M68 82 H112 M106 76 L112 82 L106 88" stroke="#A8B0C9" stroke-width="2" fill="none"/>
<rect x="118" y="62" width="62" height="40" rx="4" fill="#1E2754" stroke="#7D97FF" stroke-width="2"/>
<text x="149" y="86" font-size="12" fill="#E8ECF7" text-anchor="middle">MODELO</text>
<path d="M182 82 H198 M198 48 V116 M198 48 H206 M198 116 H206" stroke="#A8B0C9" stroke-width="2" fill="none"/>
<rect x="206" y="32" width="64" height="32" rx="4" fill="none" stroke="#5B7CFF" stroke-width="1.5"/>
<rect x="256" y="44" width="8" height="8" fill="#5B7CFF"/>
<rect x="206" y="100" width="64" height="32" rx="4" fill="none" stroke="#FF5A47" stroke-width="1.5"/>
<rect x="256" y="112" width="8" height="8" fill="#FF5A47"/>
<rect class="t0" x="62" y="78" width="8" height="8" fill="#5B7CFF"/>
<rect class="t1" x="62" y="78" width="8" height="8" fill="#FF5A47"/>
<g font-size="12" fill="#E8ECF7">
  <text x="214" y="52">SEM</text>
  <text x="214" y="120">COM</text>
</g>
<text x="144" y="154" font-size="12" fill="#A8B0C9" text-anchor="middle">OASIS · 2 classes</text>
</svg>`;

const arteMnist = () => `<svg role="img" aria-label="Dígito escrito à mão mapeado em duas características" viewBox="0 0 288 164" font-family="JetBrains Mono, monospace" shape-rendering="crispEdges">
<g fill="#E8ECF7">
  <rect x="28" y="34" width="12" height="12"/>
  <rect x="64" y="34" width="12" height="12"/>
  <rect x="28" y="48" width="12" height="12"/>
  <rect x="64" y="48" width="12" height="12"/>
  <rect x="28" y="62" width="12" height="12"/>
  <rect x="42" y="62" width="12" height="12"/>
  <rect x="56" y="62" width="12" height="12"/>
  <rect x="64" y="62" width="12" height="12"/>
  <rect x="64" y="76" width="12" height="12"/>
  <rect x="64" y="90" width="12" height="12"/>
</g>
<path d="M92 68 H128 M122 62 L128 68 L122 74" stroke="#A8B0C9" stroke-width="2" fill="none"/>
<path d="M148 24 V134 H266" stroke="#2A3552" stroke-width="2" fill="none"/>
<line x1="158" y1="120" x2="254" y2="38" stroke="#5B7CFF" stroke-width="2" stroke-dasharray="5 4"/>
<circle cx="176" cy="54" r="6" fill="#7FD6B2"/>
<circle cx="192" cy="70" r="6" fill="#7FD6B2"/>
<circle class="pulso-ponto" cx="222" cy="94" r="7" fill="#FF8A7A"/>
<circle cx="238" cy="112" r="6" fill="#F2C14E"/>
<text x="52" y="134" font-size="12" fill="#A8B0C9" text-anchor="middle">0 · 1 · 4 · 5</text>
<text x="208" y="156" font-size="12" fill="#A8B0C9" text-anchor="middle">2 características</text>
</svg>`;

const arteOrcamento = () => `<svg role="img" aria-label="Série de barras de receitas e despesas da Paraíba de 2014 a 2023" viewBox="0 0 288 164" font-family="JetBrains Mono, monospace" shape-rendering="crispEdges">
<g>
  <rect x="28" y="88" width="10" height="44" fill="#7FD6B2"/>
  <rect x="40" y="96" width="10" height="36" fill="#FF8A7A"/>
  <rect x="70" y="78" width="10" height="54" fill="#7FD6B2"/>
  <rect x="82" y="86" width="10" height="46" fill="#FF8A7A"/>
  <rect x="112" y="70" width="10" height="62" fill="#7FD6B2"/>
  <rect x="124" y="76" width="10" height="56" fill="#FF8A7A"/>
  <rect x="154" y="54" width="10" height="78" fill="#7FD6B2"/>
  <rect x="166" y="64" width="10" height="68" fill="#FF8A7A"/>
  <rect x="196" y="42" width="10" height="90" fill="#7FD6B2"/>
  <rect x="208" y="52" width="10" height="80" fill="#FF8A7A"/>
  <rect x="238" y="34" width="10" height="98" fill="#7FD6B2"/>
  <rect x="250" y="46" width="10" height="86" fill="#FF8A7A"/>
</g>
<rect class="varre-orc" x="28" y="24" width="2" height="110" fill="#F2C14E"/>
<path d="M20 132 H270" stroke="#2A3552" stroke-width="2"/>
<text x="24" y="154" font-size="12" fill="#A8B0C9">2014</text>
<text x="268" y="154" font-size="12" fill="#A8B0C9" text-anchor="end">2023</text>
</svg>`;

const arteTestes = () => `<svg role="img" aria-label="Curva normal com regiões de rejeição nas caudas" viewBox="0 0 288 164" font-family="JetBrains Mono, monospace">
<path class="cauda" d="M20 132 L20 128 Q42 126 62 110 L62 132 Z" fill="rgba(255,90,71,0.35)"/>
<path class="cauda" d="M226 110 Q246 126 268 128 L268 132 L226 132 Z" fill="rgba(255,90,71,0.35)"/>
<path d="M20 128 Q64 124 92 78 T144 30 T196 78 Q224 124 268 128" fill="none" stroke="#7D97FF" stroke-width="3"/>
<path d="M144 26 V132" stroke="#F2C14E" stroke-width="1.5" stroke-dasharray="4 4"/>
<path d="M16 132 H272" stroke="#2A3552" stroke-width="2"/>
<text x="144" y="154" font-size="12" fill="#A8B0C9" text-anchor="middle">SciPy · Statsmodels</text>
</svg>`;

const PROJETOS = [
  {
    slug: 'diario-aberto',
    num: 'PROJ-01',
    fmt: 'NO AR · DEZ/2026',
    nome: 'Diário Aberto',
    desc: 'Agente de IA com RAG que responde sobre diários oficiais citando data, página e link. Projeto próprio, em testes. Python, FastAPI, LangGraph, pgvector, TypeScript e AWS.',
    arte: () => diario().replace('font-size="10.5"', 'font-size="12"'),
    destaque: true,
    siteUrl: URL_DIARIO_SITE,
  },
  {
    slug: 'conecta-paraiba',
    num: 'PROJ-02',
    fmt: 'EM EQUIPE · ACELLERAI',
    nome: 'Conecta Paraíba',
    desc: 'Em equipe (jun a nov/2026): canal no WhatsApp que transforma mensagens de cidadãos em pedidos organizados, com painel de mapas e indicadores. Código privado.',
    arte: arteConecta,
  },
  {
    slug: 'vibe-check',
    num: 'PROJ-03',
    fmt: 'EM EQUIPE · JUN–AGO/2026',
    nome: 'Vibe Check',
    desc: 'Em equipe: playlists do Spotify para grupos, com peso igual para cada pessoa. FastAPI, PostgreSQL, React e Ollama.',
    arte: arteVibe,
  },
  {
    slug: 'enem',
    num: 'PROJ-04',
    fmt: 'EM DUPLA · MAR–ABR/2026',
    nome: 'ENEM em dados',
    desc: 'Em dupla: microdados de 2019 a 2023 com Pandas. Melhor experimento: 71,08%. Treinado em outros anos e testado em 2023: 69,06%.',
    arte: arteEnem,
  },
  {
    slug: 'musica-e-mente',
    num: 'PROJ-05',
    fmt: 'EM GRUPO',
    nome: 'Música e mente',
    desc: 'Em grupo: hábitos musicais, bem-estar e letras. 5.726 músicas e 8 medidas por letra. É associação, não causa.',
    arte: arteMusica,
  },
  {
    slug: 'alzheimer',
    num: 'PROJ-06',
    fmt: 'EM GRUPO · FEV–ABR/2026',
    nome: 'Alzheimer em dados',
    desc: 'Em grupo: 5 modelos em dados OASIS (duas classes: com e sem diagnóstico). Melhor: regressão logística, 97%. Relatório de disciplina.',
    arte: arteAlzheimer,
  },
  {
    slug: 'mnist',
    num: 'PROJ-07',
    fmt: 'EM DUPLA',
    nome: 'MNIST na mão',
    desc: 'Em dupla: 3 modelos programados do zero, com 2 características por imagem, para os dígitos 0, 1, 4 e 5.',
    arte: arteMnist,
  },
  {
    slug: 'orcamento-paraiba',
    num: 'PROJ-08',
    fmt: 'EM GRUPO',
    nome: 'Orçamento da Paraíba',
    desc: 'Em grupo: receitas e despesas públicas da Paraíba de 2014 a 2023.',
    arte: arteOrcamento,
  },
  {
    slug: 'testes-de-hipoteses',
    num: 'PROJ-09',
    fmt: 'EM DUPLA',
    nome: 'Testes de hipóteses',
    desc: 'Em dupla: testes estatísticos programados do zero e comparados com SciPy e Statsmodels.',
    arte: arteTestes,
  },
];

const renderCartao = (p) => `
<article class="pcard${p.destaque ? ' pcard-destaque' : ''}">
  <div class="pcard-meta">
    <span class="pcard-num">${p.num}</span>
    <span class="pcard-fmt">${p.fmt}</span>
  </div>
  <div class="arte">${p.arte()}</div>
  <h3 class="pcard-tit">${p.nome}</h3>
  <p class="pcard-desc">${p.desc}</p>
  <div class="pcard-acoes">
    ${p.siteUrl ? `<a class="btn-prim" href="${p.siteUrl}" target="_blank" rel="noopener noreferrer">Abrir o site</a>` : ''}
    <a class="${p.siteUrl ? 'btn-sec' : 'btn-prim'}" href="projetos/${p.slug}.html">Ver o passeio</a>
  </div>
</article>`;

const scriptCarrossel = `
(function(){
  var trilha = document.getElementById('carrossel-projetos');
  var prev = document.getElementById('btn-prev');
  var next = document.getElementById('btn-next');
  var cont = document.getElementById('contador-projetos');
  if(!trilha || !prev || !next || !cont) return;
  var cards = trilha.querySelectorAll('.pcard');
  var total = cards.length;
  function passo(){
    var w = cards[1] ? cards[1].getBoundingClientRect().width : 300;
    return Math.round(w + 14);
  }
  function atualizar(){
    var max = Math.max(0, trilha.scrollWidth - trilha.clientWidth);
    prev.disabled = trilha.scrollLeft <= 2;
    next.disabled = trilha.scrollLeft >= max - 2;
    trilha.classList.toggle('tem-mais', !next.disabled);
    var tl = trilha.getBoundingClientRect().left;
    var tr = trilha.getBoundingClientRect().right;
    var pri = total, ult = 1;
    for(var i=0;i<total;i++){
      var r = cards[i].getBoundingClientRect();
      if(r.right > tl + 24 && r.left < tr - 24){
        if(i+1 < pri) pri = i+1;
        if(i+1 > ult) ult = i+1;
      }
    }
    if(pri > ult) { pri = 1; ult = Math.min(3, total); }
    cont.textContent = pri + '–' + ult + ' de ' + total;
  }
  prev.addEventListener('click', function(){ trilha.scrollBy({ left: -passo(), behavior: 'smooth' }); });
  next.addEventListener('click', function(){ trilha.scrollBy({ left: passo(), behavior: 'smooth' }); });
  trilha.addEventListener('keydown', function(e){
    if(e.key === 'ArrowRight'){ e.preventDefault(); trilha.scrollBy({ left: passo(), behavior: 'smooth' }); }
    else if(e.key === 'ArrowLeft'){ e.preventDefault(); trilha.scrollBy({ left: -passo(), behavior: 'smooth' }); }
  });
  trilha.addEventListener('scroll', atualizar, { passive: true });
  window.addEventListener('resize', atualizar);
  atualizar();
})();
`;

export const inicio = ({ api = '', foto = false } = {}) => `<!DOCTYPE html>
<html lang="pt-BR">
<head>
${cabeca({
  titulo: 'Micael Toscano · IA, dados e software',
  descricao: 'Portfólio de Micael Toscano: agentes com LLM, RAG, automação de documentos e backend em Python. Estudante de Ciência de Dados e IA na UFPB.',
  caminho: '',
  api,
})}
<script>(function(){var r=document.documentElement;function f(){var w=innerWidth,h=innerHeight,z=w<1100?1:Math.max(1,Math.min(w/1280,h/720,2.4));r.style.setProperty('--z',z);r.classList.toggle('compacto',w>=1100&&h/z<750);var m=document.querySelector('.conversar-mail');r.classList.remove('estreito');if(m&&w>=1100&&m.scrollWidth>m.clientWidth+1)r.classList.add('estreito')}f();addEventListener('resize',f);addEventListener('DOMContentLoaded',f);document.fonts&&document.fonts.ready.then(f)})()</script>
<style>${inicioCss}
${cenaCss}</style>
</head>
<body>
<div class="pagina">
  <header class="topo">
    <span class="local">micael / profissional</span>
    <div class="topo-dir">
      <span class="local">João Pessoa, PB · UFPB</span>
      ${botaoChat('bt-chat')}
    </div>
  </header>

  <main class="grade">
    <section class="perfil" aria-label="Perfil">
      <div class="etiqueta-painel"><span class="quadrado" style="background:#5B7CFF" aria-hidden="true"></span>stats.md</div>
      <div class="titulo-wrap">
        <h1 class="nome">Micael Toscano</h1>
        <p class="subtitulo">IA · DADOS · SOFTWARE</p>
      </div>
      <div class="divisor" aria-hidden="true"></div>

      <div class="heroi-perfil">
        ${foto ? `<div class="avatar-m avatar-foto"><img src="foto.jpg" alt="Foto de Micael Toscano" width="160" height="200"></div>` : `<div class="avatar-m" aria-label="Inicial M"><span aria-hidden="true">M</span></div>`}
        <div class="status-col">
          <div class="selo-aberto"><span class="ponto-verde" aria-hidden="true"></span>Aberto a estágio e vaga júnior</div>
          <div class="mini-card">
            <div class="mini-k">MISSÃO ATUAL</div>
            <div class="mini-v">SmartDocs</div>
            <div class="mini-d">bolsista na UFPB</div>
          </div>
          <div class="mini-card">
            <div class="mini-k">BOSS FINAL</div>
            <div class="mini-v">Diploma UFPB</div>
            <div class="mini-d">previsto dez/2027</div>
          </div>
        </div>
      </div>

      <p class="bio">Estudante de Ciência de Dados e IA na UFPB. Construo recursos de IA que as pessoas usam: agentes com LLM, RAG e automação de documentos, com backend em Python.</p>

      <div class="ficha-titulo">
        <span class="losango" style="background:#5B7CFF" aria-hidden="true"></span>
        <span>FICHA DE ATRIBUTOS</span>
        <span class="linha-flex" aria-hidden="true"></span>
        <span class="losango" style="background:#FF5A47" aria-hidden="true"></span>
      </div>

      <div class="atributos">
        <div class="attr">
          <div class="attr-topo"><span class="attr-sigla c-int">INT</span><span class="attr-nome">IA Aplicada</span></div>
          <div class="attr-stack"><span>LangGraph</span> <span>LangChain</span> <span>Ollama</span></div>
        </div>
        <div class="attr">
          <div class="attr-topo"><span class="attr-sigla c-eng">ENG</span><span class="attr-nome">Software</span></div>
          <div class="attr-stack"><span>Python</span> <span>FastAPI</span> <span>TypeScript</span> <span>React</span></div>
        </div>
        <div class="attr">
          <div class="attr-topo"><span class="attr-sigla c-data">DATA</span><span class="attr-nome">Dados &amp; ML</span></div>
          <div class="attr-stack"><span>Pandas</span> <span>Scikit-learn</span> <span>Keras</span> <span>Neo4j</span></div>
        </div>
        <div class="attr">
          <div class="attr-topo"><span class="attr-sigla c-sys">SYS</span><span class="attr-nome">Sistemas</span></div>
          <div class="attr-stack"><span>PostgreSQL</span> <span>Redis</span> <span>Celery</span> <span>Docker</span> <span>AWS</span></div>
        </div>
      </div>

      <div class="rodape-perfil"><span>PT nativo</span> <span>EN avançado</span> <span>Remoto ou João Pessoa</span></div>
    </section>

    <div class="direita">
      <div class="linha-topo">
        <section class="painel links-painel" aria-label="Links e contato">
          <div class="etiqueta-painel"><span class="quadrado" style="background:#FF5A47" aria-hidden="true"></span>links.sh</div>
          <div class="links-grade">
            <a class="ltile" href="${LINKS.github}" target="_blank" rel="noopener noreferrer">
              <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#8FA5FF" stroke-width="2" stroke-linecap="round"><circle cx="6" cy="5" r="2"/><circle cx="6" cy="19" r="2"/><circle cx="18" cy="7" r="2"/><path d="M6 7 V17 M18 9 C18 13.5 9 12.5 7 17"/></svg>
              <span class="ltile-nome">GitHub</span>
              <span class="ltile-sub">código</span>
            </a>
            <a class="ltile" href="${LINKS.linkedin}" target="_blank" rel="noopener noreferrer">
              <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#8FA5FF" stroke-width="2" stroke-linecap="round"><rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="11" r="2.2"/><path d="M5.5 16.5 C6.5 14.5 11.5 14.5 12.5 16.5 M15 10 H19 M15 13.5 H19"/></svg>
              <span class="ltile-nome">LinkedIn</span>
              <span class="ltile-sub">perfil</span>
            </a>
            <a class="ltile" href="${LINKS.email}">
              <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#8FA5FF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="6" width="18" height="13" rx="2"/><path d="M3.5 7 L12 13 L20.5 7"/></svg>
              <span class="ltile-nome">E-mail</span>
              <span class="ltile-sub">contato</span>
            </a>
          </div>
          <div class="conversar">
            <span class="conversar-tit">VAMOS CONVERSAR</span>
            <span class="conversar-mail">${EMAIL}</span>
            <a class="conversar-btn" href="${LINKS.email}">ESCREVER →</a>
          </div>
        </section>

        <section class="painel agora-painel" aria-label="Status atual">
          <div class="etiqueta-painel"><span class="quadrado" style="background:#7FD6B2" aria-hidden="true"></span>agora.log</div>
          <div class="log-lista">
            <div class="log-linha"><span class="log-tag">[UFPB]</span><span class="log-seta">&gt;</span><span>Bolsista no SmartDocs (out/2026–hoje)</span></div>
            <div class="log-linha"><span class="log-tag">[BUSCA]</span><span class="log-seta">&gt;</span><span>Estágio ou vaga júnior em IA, dados ou software</span></div>
            <div class="log-linha"><span class="log-tag">[META]</span><span class="log-seta">&gt;</span><span>Formatura prevista dez/2027<span class="cursor" aria-hidden="true"></span></span></div>
          </div>
        </section>
      </div>

      <section id="projetos" class="projetos" aria-label="Projetos">
        <div class="projetos-topo">
          <div class="projetos-tit-wrap">
            <h2 class="projetos-tit">PROJETOS</h2>
            <span class="projetos-dica">passeios interativos</span>
          </div>
          <div class="controles">
            <span class="contador" id="contador-projetos">1–3 de 9</span>
            <button type="button" class="seta-btn" id="btn-prev" aria-label="Projetos anteriores" disabled>
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 12 H5 M11 6 L5 12 L11 18"/></svg>
            </button>
            <button type="button" class="seta-btn" id="btn-next" aria-label="Próximos projetos">
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12 H19 M13 6 L19 12 L13 18"/></svg>
            </button>
          </div>
        </div>

        <div class="carrossel" id="carrossel-projetos" role="region" aria-label="Lista de projetos em carrossel horizontal" tabindex="0">
          ${PROJETOS.map(renderCartao).join('')}
        </div>
      </section>
    </div>
  </main>
</div>
<script>${scriptCarrossel}</script>
${rodape()}
</body>
</html>`;
