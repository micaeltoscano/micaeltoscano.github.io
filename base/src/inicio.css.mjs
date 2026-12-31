// CSS da página inicial (embutido em <style> no index.html).
export const inicioCss = `
*,*::before,*::after{box-sizing:border-box}
html,body{height:100%;background:#0A0D16;color:#E8ECF7;font-family:'Instrument Sans',sans-serif;font-size:14px;line-height:1.45}
body{margin:0;background-image:radial-gradient(rgba(138,148,179,0.12) 1px,transparent 1px);background-size:24px 24px}
a{color:#8FA5FF}
a:hover{color:#BAC9FF}
button{font-family:inherit}
:focus-visible{outline:2px solid #F4F6FC;outline-offset:3px}

/* Layout desktop: cabe inteiro em 1440x780 (e 1280x720) sem rolar a página */
.pagina{
  height:100vh;
  max-width:1680px;
  margin:0 auto;
  padding:16px 24px 18px;
  display:flex;
  flex-direction:column;
  gap:14px;
  overflow:hidden;
}

/* Topo */
.topo{
  height:44px;
  flex-shrink:0;
  display:flex;
  align-items:center;
  justify-content:space-between;
  gap:12px;
}
.nav{
  display:flex;
  border:1px solid #2A3552;
  border-radius:10px;
  overflow:hidden;
  background:#121829;
}
.nav a{
  display:inline-flex;
  align-items:center;
  height:42px;
  padding:0 18px;
  font-family:'JetBrains Mono',monospace;
  font-size:12.5px;
  font-weight:700;
  letter-spacing:1.5px;
  text-decoration:none;
  color:#C5CBE0;
  white-space:nowrap;
}
.nav a[aria-current="page"]{
  background:#5B7CFF;
  color:#0A0D16;
}
.nav a:not([aria-current="page"]):hover{
  background:#1B243D;
  color:#F4F6FC;
}
.topo-dir{
  display:flex;
  align-items:center;
  gap:12px;
  min-width:0;
}
.idioma{display:flex;border:1px solid #2A3552;border-radius:8px;overflow:hidden;flex-shrink:0}
.idioma a{font-family:'JetBrains Mono',monospace;font-size:12px;font-weight:700;letter-spacing:1px;color:#A8B0C9;text-decoration:none;padding:5px 9px;line-height:1.2}
.idioma a:hover{color:#F4F6FC;background:#1A223A}
.idioma a[aria-current]{background:#5B7CFF;color:#0A0D16}
.idioma a:focus-visible{outline:2px solid #8FA5FF;outline-offset:-2px}
.local{
  font-family:'JetBrains Mono',monospace;
  font-size:12.5px;
  color:#A8B0C9;
  letter-spacing:0.6px;
  white-space:nowrap;
}
.bt-chat{
  height:40px;
  padding:0 14px;
  border:1px solid #5B7CFF;
  border-radius:10px;
  background:rgba(91,124,255,0.14);
  color:#E8ECF7;
  font-family:'JetBrains Mono',monospace;
  font-size:12px;
  font-weight:700;
  letter-spacing:0.8px;
  cursor:pointer;
  white-space:nowrap;
  transition:background .2s ease,border-color .2s ease;
}
.bt-chat:hover{
  background:#5B7CFF;
  color:#0A0D16;
}
.bt-chat[hidden]{display:none}

/* Grade principal */
.grade{
  flex:1;
  min-height:0;
  display:flex;
  gap:18px;
}

/* Painel esquerdo: stats.md */
.perfil{
  width:clamp(330px,33vw,500px);
  flex-shrink:0;
  min-height:0;
  background:#121829;
  border:1px solid #2A3552;
  border-radius:16px;
  padding:16px 18px;
  display:flex;
  flex-direction:column;
  gap:10px;
  overflow:hidden;
}
.etiqueta-painel{
  display:flex;
  align-items:center;
  gap:8px;
  font-family:'JetBrains Mono',monospace;
  font-size:12.5px;
  color:#C5CBE0;
  flex-shrink:0;
}
.quadrado{
  width:9px;
  height:9px;
  flex-shrink:0;
}
.titulo-wrap{display:flex;flex-direction:column;gap:4px;flex-shrink:0}
.nome{
  margin:0;
  font-family:'Pixelify Sans',sans-serif;
  font-weight:700;
  font-size:clamp(30px,2.5vw,38px);
  line-height:1.05;
  letter-spacing:1px;
  color:#F4F6FC;
}
.subtitulo{
  margin:0;
  font-family:'JetBrains Mono',monospace;
  font-size:12.5px;
  letter-spacing:2.4px;
  color:#8FA5FF;
}
.divisor{
  height:1px;
  background:#2A3552;
  flex-shrink:0;
}

/* Bloco do M em pixel + status */
.heroi-perfil{
  display:flex;
  gap:14px;
  align-items:stretch;
  flex-shrink:0;
}
.avatar-m{
  position:relative;
  flex:0 0 44%;
  min-height:clamp(118px,10vw,146px);
  background:#0E1322;
  border:2px solid #2A3552;
  border-radius:12px;
  background-image:radial-gradient(rgba(91,124,255,0.2) 1px,transparent 1px);
  background-size:10px 10px;
  display:flex;
  align-items:center;
  justify-content:center;
}
.avatar-foto{padding:0;overflow:hidden}
.avatar-foto img{display:block;width:100%;height:100%;object-fit:cover}
.avatar-m span{
  font-family:'Pixelify Sans',sans-serif;
  font-weight:700;
  font-size:clamp(76px,7vw,104px);
  line-height:1;
  color:#F4F6FC;
  text-shadow:3px 3px 0 #3D52A8;
}
.avatar-m::before,.avatar-m::after{
  content:"";
  position:absolute;
  width:12px;
  height:12px;
  border-color:#5B7CFF;
  border-style:solid;
}
.avatar-m::before{top:-4px;left:-4px;border-width:3px 0 0 3px}
.avatar-m::after{bottom:-4px;right:-4px;border-width:0 3px 3px 0}

.status-col{
  flex:1;
  min-width:0;
  display:flex;
  flex-direction:column;
  gap:8px;
}
.selo-aberto{
  align-self:flex-start;
  display:inline-flex;
  align-items:center;
  gap:7px;
  padding:5px 10px;
  border:1px solid #3F8A6E;
  border-radius:999px;
  background:rgba(127,214,178,0.1);
  color:#7FD6B2;
  font-family:'JetBrains Mono',monospace;
  font-size:12px;
  font-weight:700;
  line-height:1.2;
}
.ponto-verde{
  width:7px;
  height:7px;
  border-radius:50%;
  background:#7FD6B2;
  flex-shrink:0;
}
.mini-card{
  background:#0E1322;
  border:1px solid #2A3552;
  border-radius:10px;
  padding:7px 10px;
}
.mini-k{
  font-family:'JetBrains Mono',monospace;
  font-size:12px;
  letter-spacing:1.1px;
  color:#A8B0C9;
}
.mini-v{
  font-family:'Pixelify Sans',sans-serif;
  font-weight:600;
  font-size:17px;
  line-height:1.15;
  color:#F4F6FC;
  margin-top:2px;
}
.mini-d{
  font-size:12.5px;
  color:#C5CBE0;
  margin-top:2px;
}

.bio{
  margin:0;
  font-size:13.5px;
  line-height:1.45;
  color:#DDE2F0;
  flex-shrink:0;
}

/* Ficha de atributos */
.ficha-titulo{
  display:flex;
  align-items:center;
  gap:8px;
  margin-top:2px;
  flex-shrink:0;
}
.ficha-titulo span:nth-child(2){
  font-family:'JetBrains Mono',monospace;
  font-size:12px;
  letter-spacing:2px;
  color:#A8B0C9;
  white-space:nowrap;
}
.losango{
  width:6px;
  height:6px;
  transform:rotate(45deg);
  flex-shrink:0;
}
.linha-flex{flex:1;height:1px;background:#2A3552}

.atributos{
  display:grid;
  grid-template-columns:repeat(2,minmax(0,1fr));
  grid-auto-rows:minmax(0,1fr);
  gap:8px;
  flex:1;
  min-height:0;
}
.attr{
  background:#0E1322;
  border:1px solid #2A3552;
  border-radius:10px;
  padding:8px 10px;
  display:flex;
  flex-direction:column;
  gap:2px;
  justify-content:center;
  min-height:0;
  overflow:hidden;
  transition:border-color .2s ease;
}
.attr:hover{border-color:#5B7CFF}
.attr-topo{
  display:flex;
  align-items:center;
  gap:7px;
}
.attr-sigla{
  font-family:'Pixelify Sans',sans-serif;
  font-weight:700;
  font-size:20px;
  line-height:1;
}
.attr-nome{
  font-size:12.5px;
  font-weight:600;
  color:#F4F6FC;
  line-height:1.2;
}
.attr-stack{
  font-family:'JetBrains Mono',monospace;
  font-size:12px;
  line-height:1.35;
  color:#A8B0C9;
}
.c-int{color:#8FA5FF}
.c-eng{color:#FF8A7A}
.c-data{color:#7FD6B2}
.c-sys{color:#F2C14E}

.rodape-perfil{
  font-family:'JetBrains Mono',monospace;
  font-size:12px;
  color:#A8B0C9;
  padding-top:2px;
  flex-shrink:0;
}

/* Coluna direita */
.direita{
  flex:1;
  min-width:0;
  min-height:0;
  display:flex;
  flex-direction:column;
  gap:14px;
}

.linha-topo{
  display:flex;
  gap:14px;
  flex-shrink:0;
}

/* Painel links.sh */
.painel{
  background:#121829;
  border:1px solid #2A3552;
  border-radius:16px;
  padding:14px 18px;
  display:flex;
  flex-direction:column;
  gap:10px;
}
.links-painel{flex:1;min-width:0}
.links-grade{
  display:grid;
  grid-template-columns:repeat(3,minmax(0,1fr));
  gap:10px;
}
.ltile{
  height:74px;
  border:1px solid #2A3552;
  border-radius:10px;
  background:#0E1322;
  display:flex;
  flex-direction:column;
  align-items:center;
  justify-content:center;
  gap:4px;
  text-decoration:none;
  color:#E8ECF7;
  transition:transform .2s ease,border-color .2s ease;
}
.ltile:hover{transform:translateY(-2px);border-color:#5B7CFF;color:#F4F6FC}
.ltile-nome{font-size:13px;font-weight:600;line-height:1.1}
.ltile-sub{font-family:'JetBrains Mono',monospace;font-size:12px;color:#A8B0C9;line-height:1.1}

.conversar{
  min-height:40px;
  border:1px dashed #6B4A4D;
  border-radius:10px;
  background:rgba(255,90,71,0.07);
  display:flex;
  align-items:center;
  gap:10px;
  padding:5px 5px 5px 12px;
}
.conversar-tit{
  font-family:'Pixelify Sans',sans-serif;
  font-weight:700;
  font-size:15px;
  color:#FF8A7A;
  letter-spacing:0.6px;
  white-space:nowrap;
  flex-shrink:0;
}
.conversar-mail{
  font-family:'JetBrains Mono',monospace;
  font-size:12px;
  color:#DDE2F0;
  flex:1;
  min-width:0;
  overflow:hidden;
  text-overflow:ellipsis;
  white-space:nowrap;
}
.conversar-btn{
  height:32px;
  display:inline-flex;
  align-items:center;
  padding:0 12px;
  border-radius:8px;
  background:#FF5A47;
  color:#0A0D16;
  font-family:'JetBrains Mono',monospace;
  font-weight:700;
  font-size:12px;
  letter-spacing:1px;
  text-decoration:none;
  white-space:nowrap;
}
.conversar-btn:hover{background:#FF7A6A;color:#0A0D16}

/* Painel agora.log */
.agora-painel{
  width:clamp(250px,22vw,360px);
  flex-shrink:0;
}
.log-lista{
  display:flex;
  flex-direction:column;
  gap:8px;
  font-family:'JetBrains Mono',monospace;
  font-size:12.5px;
  line-height:1.35;
  color:#DDE2F0;
  flex:1;
  justify-content:center;
}
.log-linha{display:flex;gap:8px;align-items:flex-start}
.log-tag{color:#A8B0C9;flex-shrink:0}
.log-seta{color:#7FD6B2;flex-shrink:0}
.cursor{
  display:inline-block;
  width:7px;
  height:14px;
  background:#7FD6B2;
  vertical-align:-2px;
  margin-left:3px;
  animation:blink 1.4s steps(1) infinite;
}

/* Projetos + carrossel horizontal */
.projetos{
  flex:1;
  min-height:0;
  display:flex;
  flex-direction:column;
  gap:10px;
}
.projetos-topo{
  display:flex;
  align-items:center;
  justify-content:space-between;
  gap:12px;
  flex-shrink:0;
}
.projetos-tit-wrap{display:flex;align-items:baseline;gap:14px;min-width:0}
.projetos-tit{
  margin:0;
  font-family:'Pixelify Sans',sans-serif;
  font-weight:700;
  font-size:clamp(24px,2.1vw,30px);
  line-height:1;
  letter-spacing:2px;
  padding-bottom:3px;
  border-bottom:3px solid #FF5A47;
  color:#F4F6FC;
}
.projetos-dica{
  font-family:'JetBrains Mono',monospace;
  font-size:12px;
  color:#A8B0C9;
  white-space:nowrap;
}
.controles{
  display:flex;
  align-items:center;
  gap:8px;
  flex-shrink:0;
}
.contador{
  font-family:'JetBrains Mono',monospace;
  font-size:12.5px;
  color:#A8B0C9;
  margin-right:4px;
  white-space:nowrap;
}
.seta-btn{
  width:40px;
  height:40px;
  border-radius:10px;
  border:1px solid #2A3552;
  background:#121829;
  color:#E8ECF7;
  display:inline-flex;
  align-items:center;
  justify-content:center;
  cursor:pointer;
  transition:border-color .2s ease,background .2s ease;
}
.seta-btn:hover:not(:disabled){border-color:#5B7CFF;background:#1A223A}
.seta-btn:disabled{opacity:0.4;cursor:not-allowed}

.carrossel{
  flex:1;
  min-height:0;
  display:flex;
  gap:14px;
  overflow-x:auto;
  overflow-y:hidden;
  scroll-snap-type:x mandatory;
  scroll-behavior:smooth;
  padding-bottom:6px;
  scrollbar-color:#2A3552 #0A0D16;
  scrollbar-width:thin;
}
.carrossel::-webkit-scrollbar{height:8px}
.carrossel::-webkit-scrollbar-track{background:#0A0D16;border-radius:999px}
.carrossel::-webkit-scrollbar-thumb{background:#2A3552;border-radius:999px}
.carrossel::-webkit-scrollbar-thumb:hover{background:#5B7CFF}

/* Cartões ESCUROS */
.pcard{
  width:clamp(268px,20vw,310px);
  flex-shrink:0;
  height:100%;
  scroll-snap-align:start;
  background:#121829;
  border:1px solid #2A3552;
  border-radius:16px;
  padding:14px;
  display:flex;
  flex-direction:column;
  gap:10px;
  color:#E8ECF7;
  transition:border-color .2s ease,transform .2s ease;
}
.pcard:hover{
  border-color:#5B7CFF;
  transform:translateY(-2px);
}
.pcard-destaque{
  width:clamp(390px,31vw,470px);
  background:#141C33;
  border:1px solid #5B7CFF;
  box-shadow:inset 0 0 0 1px #5B7CFF;
}
.pcard-meta{
  display:flex;
  justify-content:space-between;
  align-items:center;
  gap:8px;
  font-family:'JetBrains Mono',monospace;
  font-size:12px;
  letter-spacing:0.5px;
  flex-shrink:0;
}
.pcard-num{font-weight:700;color:#FF8A7A;white-space:nowrap;flex-shrink:0}
.pcard-fmt{color:#A8B0C9;text-align:right;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0}
.pcard-destaque .pcard-num{color:#7FD6B2}

.arte{
  flex:0 0 auto;
  aspect-ratio:394/150;
  min-height:0;
  border-radius:10px;
  background:#0E1322;
  border:1px solid #202944;
  overflow:hidden;
  display:flex;
  align-items:center;
  justify-content:center;
  padding:4px;
}
.arte svg{
  width:100%;
  height:100%;
  display:block;
}

.pcard-tit{
  margin:0;
  font-family:'Pixelify Sans',sans-serif;
  font-weight:700;
  font-size:22px;
  line-height:1.15;
  color:#F4F6FC;
  flex-shrink:0;
}
.pcard-destaque .pcard-tit{
  font-size:25px;
}
.pcard-frase{
  margin:0;
  font-size:13.5px;
  line-height:1.42;
  color:#C5CBE0;
  flex-shrink:0;
}
/* Ficha de RPG: rótulo em mono à esquerda, texto curto à direita */
.pcard-ficha{
  margin:0;
  display:grid;
  gap:5px;
  flex-shrink:0;
  border-top:1px dashed #2A3552;
  padding-top:8px;
}
.pcard-ficha div{display:grid;grid-template-columns:76px minmax(0,1fr);gap:6px;align-items:baseline}
.pcard-ficha dt{font-family:'JetBrains Mono',monospace;font-size:12px;letter-spacing:.6px;color:#8FA5FF;white-space:nowrap}
.pcard-ficha dd{margin:0;font-size:12.5px;line-height:1.3;color:#E8ECF7}
.pcard-tags{list-style:none;margin:0;padding:0;display:flex;flex-wrap:wrap;gap:4px;flex-shrink:0}
.pcard-tags li{font-family:'JetBrains Mono',monospace;font-size:12px;line-height:1;padding:3px 6px;border:1px solid #2A3552;border-radius:6px;color:#A8B0C9;background:#0E1322}
.pcard-corpo{display:flex;flex-direction:column;gap:inherit;min-width:0}
.pcard-acoes{
  display:flex;
  gap:8px;
  flex-shrink:0;
  margin-top:auto;
}
.btn-prim{
  flex:1;
  height:40px;
  border-radius:10px;
  background:#5B7CFF;
  color:#0A0D16;
  font-family:'JetBrains Mono',monospace;
  font-weight:700;
  font-size:12px;
  letter-spacing:0.8px;
  text-decoration:none;
  display:inline-flex;
  align-items:center;
  justify-content:center;
  padding:0 12px;
  white-space:nowrap;
  transition:background .2s ease;
}
.btn-prim:hover{background:#7D97FF;color:#0A0D16}
.btn-sec{
  flex:1;
  height:40px;
  border-radius:10px;
  border:1px solid #3D52A8;
  background:#0E1322;
  color:#E8ECF7;
  font-family:'JetBrains Mono',monospace;
  font-weight:700;
  font-size:12px;
  letter-spacing:0.8px;
  text-decoration:none;
  display:inline-flex;
  align-items:center;
  justify-content:center;
  padding:0 12px;
  white-space:nowrap;
  transition:border-color .2s ease,background .2s ease;
}
.btn-sec:hover{border-color:#5B7CFF;background:#1A223A;color:#F4F6FC}

/* Animações calmas (uma por cartão) */
svg *{transform-box:fill-box}
@keyframes blink{50%{opacity:0}}
/* Cenas dos projetos, no mesmo padrão do README (classes cn-) */
.cn{display:block;width:100%;height:100%}
.cn text{font-family:'JetBrains Mono',ui-monospace,Menlo,Consolas,monospace;font-size:var(--fs,10.5px)}
.cn-fluxo{animation:cn-fluxo 2.4s linear infinite}
.cn-gira{transform-box:fill-box;transform-origin:center;animation:cn-gira 9s linear infinite}
.cn-surge{animation:cn-surge .9s ease-out both}
.cn-varre{animation:cn-varre 7s linear infinite}
.cn-marca{animation:cn-marca 7s steps(2) infinite both}
.cn-leitura{animation:cn-leitura 9s ease-in-out infinite}
.cn-achado{animation:cn-achado 9s ease infinite both}
.cn-resposta{animation:cn-resposta 9s ease infinite both}
@keyframes cn-fluxo{to{stroke-dashoffset:-20}}
@keyframes cn-gira{to{transform:rotate(360deg)}}
@keyframes cn-surge{from{opacity:0}}
@keyframes cn-varre{0%,5%{transform:none}75%,100%{transform:translateX(372px)}}
@keyframes cn-marca{0%,8%{opacity:0}16%,92%{opacity:1}100%{opacity:0}}
@keyframes cn-leitura{0%,6%{transform:none}40%,100%{transform:translateY(33px)}}
@keyframes cn-achado{0%,38%{opacity:0}44%,94%{opacity:1}100%{opacity:0}}
@keyframes cn-resposta{0%,50%{opacity:0;transform:translateX(-6px)}58%,94%{opacity:1;transform:none}100%{opacity:0}}
.cn-e1{animation:cn-e1 9s ease infinite both}
.cn-e2{animation:cn-e2 9s ease infinite both}
.cn-e3{animation:cn-e3 9s ease infinite both}
.cn-desliza{animation:cn-desliza 9s ease infinite both}
.cn-testa{animation:cn-testa 9s steps(1) infinite both}
.cn-enche{transform-box:fill-box;transform-origin:left;animation:cn-enche 9s ease infinite both}
.cn-pousa{animation:cn-pousa 9s ease infinite both}
.cn-moeda{animation:cn-moeda 9s ease-out infinite both}
.cn-moedinha{transform-box:fill-box;transform-origin:center;animation:cn-moedinha 9s ease-in-out infinite}
.cn-cai{animation:cn-cai 9s ease-in infinite both}
@keyframes cn-e1{0%,2%{opacity:0}8%,94%{opacity:1}100%{opacity:0}}
@keyframes cn-e2{0%,28%{opacity:0}35%,94%{opacity:1}100%{opacity:0}}
@keyframes cn-e3{0%,54%{opacity:0}61%,94%{opacity:1}100%{opacity:0}}
@keyframes cn-desliza{0%,52%{opacity:0;transform:translateX(-8px)}62%,94%{opacity:1;transform:none}100%{opacity:0}}
@keyframes cn-testa{0%{transform:none}20%{transform:translateY(14.5px)}27%{transform:translateY(29px)}34%{transform:translateY(43.5px)}41%{transform:translateY(58px)}48%,100%{transform:translateY(29px)}}
@keyframes cn-enche{0%,28%{transform:scaleX(0);opacity:1}42%,94%{transform:none;opacity:1}100%{transform:none;opacity:0}}
@keyframes cn-pousa{0%,54%{opacity:0;transform:translate(-40px,-6px)}64%,94%{opacity:1;transform:none}100%{opacity:0}}
@keyframes cn-moeda{0%,2%{opacity:0;transform:translateY(-14px)}9%,94%{opacity:1;transform:none}100%{opacity:0}}
@keyframes cn-moedinha{0%,4%{transform:none}12%{transform:scaleX(.08)}20%,100%{transform:none}}
@keyframes cn-cai{0%,36%{opacity:0;transform:translateY(-14px)}42%{opacity:1}50%,94%{opacity:1;transform:translateY(47px)}100%{opacity:0;transform:translateY(47px)}}
@media (prefers-reduced-motion:reduce){.cn *{animation:none!important}.cn-testa{transform:translateY(29px)}.cn-cai{transform:translateY(47px)}}

/* Encaixe no cartão */
.arte{background:#0E1424;border-color:#2A3552}
.attr-tags{list-style:none;margin:0;padding:0;display:flex;flex-wrap:wrap;gap:4px}
.attr-tags li{font-family:'JetBrains Mono',monospace;font-size:12px;line-height:1;padding:4px 6px;border:1px solid #2A3552;border-radius:6px;color:#C5CBE0;background:#121829}

/* Computador: as duas colunas começam e terminam na mesma linha; os cartões ficam com toda a altura que sobra */
@media (min-width:1100px){
  .direita{gap:24px}
  .projetos{gap:12px}
  /* Largura dos cartões pela largura do carrossel: sempre aparece um pedaço do próximo */
  .projetos{container-type:inline-size}
  .carrossel{
    --w:calc((100cqw - 28px) / 2.45);
    --pad:14px;
    flex:1 1 auto;
    display:grid;
    grid-auto-flow:column;
    grid-template-columns:calc(var(--w) * 1.25);
    grid-auto-columns:var(--w);
    /* Linhas comuns a todos os cartões (meta, cena, texto, botões): cenas da mesma altura, títulos e botões alinhados.
       A cena cresce até o limite; o que ainda sobrar se divide entre as linhas. */
    grid-template-rows:auto minmax(84px, calc((var(--w) - 2 * var(--pad)) * var(--ar, .44))) auto auto;
    align-content:space-between;
    column-gap:14px;
    row-gap:10px;
    /* a barra de rolagem fica no respiro de baixo da página, para os cartões terminarem junto com o stats.md */
    padding-bottom:10px;
    margin-bottom:-10px;
  }
  .pcard,.pcard-destaque{
    width:auto;
    min-width:0;
    height:auto;
    padding:var(--pad);
    display:grid;
    grid-row:1 / span 4;
    grid-template-rows:subgrid;
    row-gap:inherit;
  }
  .pcard > *{margin:0}
  .pcard-meta{grid-row:1;align-self:start}
  .arte{grid-row:2;align-self:stretch;height:auto;aspect-ratio:auto;min-height:0}
  .pcard-corpo{grid-row:3;align-self:stretch}
  .pcard-acoes{grid-row:4;align-self:end}
  /* Cartão com menos texto: a sobra se divide entre os blocos, em vez de ficar toda antes dos botões */
  .pcard-corpo > *{margin:0 0 auto}
  .pcard-corpo{gap:8px}
  .pcard-ficha div{grid-template-columns:72px minmax(0,1fr)}
  .pcard-ficha dd{line-height:1.27}

  /* Coluna esquerda: caixas de atributos com o conteúdo no topo e só a altura do conteúdo */
  /* A sobra de altura vai primeiro para a área da foto (até um limite); o resto vira vãos iguais entre os blocos */
  .perfil{justify-content:space-between}
  .heroi-perfil{flex:1 1 auto;min-height:auto;max-height:250px}
  .atributos{flex:0 0 auto;grid-auto-rows:auto}
  .attr{justify-content:flex-start;gap:8px;padding:10px 11px}
  .attr-sigla{font-size:21px}
  .attr-nome{font-size:13.5px}
}
@container (min-width:1300px){
  .carrossel{--w:calc((100cqw - 42px) / 3.4)}
}
/* Carrossel estreito (telas de 1100 a 1300px): cartões maiores, para a cena não ficar miúda */
@container (max-width:860px){
  .carrossel{--w:calc((100cqw - 14px) / 1.6);grid-template-columns:var(--w)}
}

/* Ajuste fino para telas de menor altura como 1280x720 */
@media (min-width:1100px) and (max-height:750px){
  .pagina{padding:12px 20px 14px;gap:10px}
  .perfil{padding:12px 15px;gap:7px}
  .nome{font-size:34px}
  .avatar-m{min-height:112px}
  .avatar-m span{font-size:62px}
  .mini-card{padding:6px 9px}
  .mini-v{font-size:15px}
  .bio{font-size:12.5px;line-height:1.35}
  .attr{padding:6px 9px}
  .attr-sigla{font-size:18px}
  .attr-stack{font-size:12px;line-height:1.25}
  .painel{padding:11px 14px;gap:8px}
  .ltile{height:64px}
  .pcard{padding:12px;gap:7px}
  .pcard-tit{font-size:20px}
  .pcard-destaque .pcard-tit{font-size:22px}
  .pcard-frase{font-size:12.5px;line-height:1.35}
  .pcard-ficha{padding-top:6px;gap:3px}
  .pcard-ficha dd{font-size:12px}
  .btn-prim,.btn-sec{height:36px}
  /* Abaixo de 750px de altura a página pode rolar um pouco: a cena nunca fica minúscula */
  .pagina{height:auto;min-height:100vh;overflow:visible}
  .arte{min-height:112px}
}

/* Responsivo: abaixo de 1100px vira coluna normal com rolagem vertical */
@media (max-width:1099px){
  html,body{height:auto;overflow-x:clip;overflow-y:visible}
  .pagina{
    height:auto;
    max-width:100%;
    padding:14px;
    overflow:visible;
    gap:14px;
  }
  .topo{
    height:auto;
    flex-wrap:wrap;
    gap:10px;
  }
  .topo-dir{
    width:100%;
    justify-content:space-between;
    flex-wrap:wrap;
  }
  .grade{
    flex-direction:column;
    min-width:0;
  }
  .perfil{
    width:100%;
    max-width:100%;
    min-width:0;
    overflow:visible;
  }
  .linha-topo{
    flex-direction:column;
    min-width:0;
  }
  .agora-painel{
    width:100%;
    min-width:0;
  }
  .links-grade{
    grid-template-columns:repeat(3,minmax(0,1fr));
  }
  .conversar{
    flex-wrap:wrap;
    padding:10px 12px;
  }
  .conversar-mail{
    flex:1 0 100%;
    order:2;
    overflow-wrap:anywhere;
    white-space:normal;
  }
  .conversar-btn{
    order:3;
  }
  .projetos-dica,.controles{
    display:none;
  }
  .carrossel{
    flex-direction:column;
    overflow:visible;
    scroll-snap-type:none;
  }
  .pcard,.pcard-destaque{
    width:100%;
    max-width:100%;
    height:auto;
  }
  .arte{
    flex:none;
    height:auto;
    min-height:0;
    aspect-ratio:394/124;
  }
  .pcard-acoes{
    flex-wrap:wrap;
  }
  /* No celular, as tecnologias dos atributos ficam como texto corrido, como antes */
  .attr-tags{gap:0 6px}
  .attr-tags li{border:0;background:none;padding:0;line-height:1.35;color:#A8B0C9}
  .attr-tags li+li::before{content:"· ";color:#A8B0C9}
  .btn-prim,.btn-sec{
    min-height:44px;
  }
}

@media (max-width:640px){
  .heroi-perfil{
    flex-direction:column;
  }
  .avatar-m{
    flex:none;
    width:100%;
    min-height:110px;
  }
  .atributos{
    grid-template-columns:minmax(0,1fr);
    grid-auto-rows:auto;
  }
  .links-grade{
    grid-template-columns:minmax(0,1fr);
  }
  .ltile{
    height:56px;
    flex-direction:row;
    justify-content:flex-start;
    padding:0 14px;
    gap:10px;
  }
  .ltile-sub{margin-left:auto}
}

@media (prefers-reduced-motion:reduce){
  *{animation:none!important;transition:none!important;scroll-behavior:auto!important}
}

@media (min-width:1100px) and (max-width:1279px){
  .conversar-tit{display:none}
}

/* Telas de 861px de altura para cima (1440x900): links.sh e agora.log ~20% mais altos, tudo proporcional */
@media (min-width:1100px) and (min-height:861px){
  .painel{padding:17px 20px;gap:13px}
  .etiqueta-painel{font-size:13.5px}
  .links-grade{gap:12px}
  .ltile{height:90px;gap:6px}
  .ltile svg{width:27px;height:27px}
  .ltile-nome{font-size:15px}
  .ltile-sub{font-size:13px}
  .conversar{min-height:50px;padding:6px 6px 6px 14px;gap:11px}
  .conversar-tit{font-size:16.5px}
  .conversar-mail{font-size:13px}
  .conversar-btn{height:38px;padding:0 14px;font-size:13px}
  .log-lista{font-size:13.5px;gap:10px}
  .cursor{height:16px;width:8px}
  .agora-painel{width:clamp(250px,23.5vw,380px)}
  /* Coluna esquerda */
  .bio{font-size:14.5px;line-height:1.5}
  .attr-tags li{font-size:12.5px}
}
/* Telas altas (1920x1080): cena e textos maiores */
@media (min-width:1600px) and (min-height:1000px){
  .carrossel{--pad:18px;--ar:.5;row-gap:12px}
  .pcard-corpo{gap:11px}
  .pcard-tit{font-size:28px}
  .pcard-destaque .pcard-tit{font-size:30px}
  .pcard-frase{font-size:17px}
  .pcard-ficha{gap:8px;padding-top:11px}
  .pcard-ficha div{grid-template-columns:104px minmax(0,1fr)}
  .pcard-ficha dt{font-size:14px}
  .pcard-ficha dd{font-size:16px}
  .pcard-tags li{font-size:14px;padding:5px 9px}
  .btn-prim,.btn-sec{height:48px;font-size:14.5px}
  .bio{font-size:16px}
  .attr{padding:12px 13px}
  .attr-sigla{font-size:24px}
  .attr-nome{font-size:15px}
  .attr-tags li{font-size:13.5px;padding:5px 8px}
}
/* 2560x1440 (e maiores): a mesma composição de 1920x1080, ampliada por inteiro */
@media (min-width:2400px) and (min-height:1300px){
  .pagina{zoom:1.3333;height:calc(100vh / 1.3333)}
}

/* Telas de até 860px de altura (1440x780): textos dos cartões mais compactos, para caber sem rolar */
@media (min-width:1100px) and (max-height:860px){
  .carrossel{--pad:12px;--ar:.34;row-gap:7px}
  .pcard-tit{font-size:20px}
  .pcard-destaque .pcard-tit{font-size:22px}
  .pcard-frase{font-size:12.5px;line-height:1.35}
  .pcard-ficha{padding-top:6px;gap:3px}
  .pcard-ficha dd{font-size:12px;line-height:1.28}
  .pcard-tags li{padding:2px 5px}
  .btn-prim,.btn-sec{height:36px}
  .direita{gap:16px}
}
`;