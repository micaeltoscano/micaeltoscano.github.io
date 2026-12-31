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
  width:480px;
  flex-shrink:0;
  min-height:0;
  background:#121829;
  border:1px solid #2A3552;
  border-radius:16px;
  padding:16px 18px;
  display:flex;
  flex-direction:column;
  justify-content:space-between;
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
  font-size:34px;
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
  width:116px;
  min-height:128px;
  flex-shrink:0;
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
  font-size:76px;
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
  padding:8px 11px;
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
  grid-auto-rows:auto;
  align-content:start;
  gap:8px;
  flex:none;
}
.attr{
  background:#0E1322;
  border:1px solid #2A3552;
  border-radius:10px;
  padding:8px 10px;
  display:flex;
  flex-direction:column;
  gap:2px;
  justify-content:flex-start;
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
.attr-stack span,.rodape-perfil span{white-space:nowrap}
.attr-stack span:not(:last-child)::after,.rodape-perfil span:not(:last-child)::after{content:" ·"}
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
  height:96px;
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
.ltile svg{width:28px;height:28px}
.ltile-nome{font-size:15px;font-weight:600;line-height:1.1}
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
  width:262px;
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
  font-size:27px;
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
.carrossel.tem-mais{
  -webkit-mask-image:linear-gradient(to right,#000 calc(100% - 32px),transparent);
  mask-image:linear-gradient(to right,#000 calc(100% - 32px),transparent);
}
.carrossel::-webkit-scrollbar{height:8px}
.carrossel::-webkit-scrollbar-track{background:#0A0D16;border-radius:999px}
.carrossel::-webkit-scrollbar-thumb{background:#2A3552;border-radius:999px}
.carrossel::-webkit-scrollbar-thumb:hover{background:#5B7CFF}

/* Cartões ESCUROS */
.pcard{
  width:272px;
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
  width:404px;
  background:#141C33;
  border:2px solid #5B7CFF;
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
  flex:1 1 auto;
  min-height:110px;
  border-radius:10px;
  background:#0E1322;
  border:1px solid #202944;
  overflow:hidden;
  display:flex;
  align-items:center;
  justify-content:center;
  padding:6px;
}
.arte svg{
  width:100%;
  height:100%;
  max-height:230px;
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
.pcard-desc{
  margin:0;
  font-size:13.5px;
  line-height:1.42;
  color:#C5CBE0;
  flex:none;
  min-height:calc(1.42em * 5);
}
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
.pkA{animation:pkA 4.2s ease-in-out infinite}
@keyframes pkA{0%{transform:translate(0,0);opacity:0}15%,80%{opacity:1}100%{transform:translate(64px,0);opacity:0}}
.orb1{animation:orb1 6s ease-in-out infinite}
@keyframes orb1{50%{transform:translate(4px,2px)}}
.draw2{stroke-dasharray:380;animation:draw2 7s ease-in-out infinite}
@keyframes draw2{0%,15%{stroke-dashoffset:380}55%,85%{stroke-dashoffset:0}100%{stroke-dashoffset:380}}
.onda{transform-origin:center;animation:onda 4.8s ease-in-out infinite}
@keyframes onda{50%{transform:scaleY(0.65)}}
.t0{animation:t0 5.4s ease-in-out infinite}
.t1{animation:t1 5.4s ease-in-out infinite;animation-delay:2.7s}
@keyframes t0{0%{transform:translate(0,0);opacity:0}12%{opacity:1}40%{transform:translate(52px,0);opacity:1}50%,60%{opacity:0}72%{transform:translate(126px,0);opacity:1}100%{transform:translate(158px,-34px);opacity:1}}
@keyframes t1{0%{transform:translate(0,0);opacity:0}12%{opacity:1}40%{transform:translate(52px,0);opacity:1}50%,60%{opacity:0}72%{transform:translate(126px,0);opacity:1}100%{transform:translate(158px,34px);opacity:1}}
.pulso-ponto{animation:pulsoPonto 4.4s ease-in-out infinite}
@keyframes pulsoPonto{50%{opacity:0.45}}
.varre-orc{animation:varreOrc 7.5s linear infinite}
@keyframes varreOrc{0%{transform:translateX(0);opacity:0.9}88%{transform:translateX(218px);opacity:0.9}100%{transform:translateX(218px);opacity:0}}
.cauda{animation:cauda 5.5s ease-in-out infinite}
@keyframes cauda{50%{opacity:0.25}}

/* Desenho compacto: usado quando a área útil (já descontada a escala) tem menos de 750px de altura */
@media (min-width:1100px){
  html.compacto .pagina{padding:12px 20px 14px;gap:10px}
  html.compacto .perfil{padding:12px 15px;gap:7px}
  html.compacto .nome{font-size:34px}
  html.compacto .avatar-m{width:96px;min-height:112px}
  html.compacto .avatar-m span{font-size:62px}
  html.compacto .mini-card{padding:6px 9px}
  html.compacto .mini-v{font-size:15px}
  html.compacto .bio{font-size:12.5px;line-height:1.35}
  html.compacto .attr{padding:6px 9px}
  html.compacto .attr-sigla{font-size:18px}
  html.compacto .attr-stack{font-size:12px;line-height:1.25}
  html.compacto .painel{padding:11px 14px;gap:8px}
  html.compacto .ltile{height:84px}
  html.compacto .pcard{padding:12px;gap:8px}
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
    height:170px;
    max-height:none;
  }
  .pcard-acoes{
    flex-wrap:wrap;
  }
  .btn-prim,.btn-sec{
    min-height:44px;
  }
}

@media (max-width:640px){
  .heroi-perfil{
    flex-direction:column;
  }
  .avatar-m{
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

@media (min-width:1100px){
  .pagina{zoom:var(--z,1);height:calc(100vh / var(--z,1))}
}

@media (min-width:1100px) and (max-width:1279px){
  .perfil{width:420px}
}

html.estreito .conversar-tit{display:none}
`;