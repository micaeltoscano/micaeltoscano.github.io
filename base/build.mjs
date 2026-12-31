import fs from 'fs'; import { parseFragment } from 'parse5'; import * as esbuild from 'esbuild';
const P='../prototipo/', O='site/'; fs.rmSync(O,{recursive:true,force:true}); fs.mkdirSync(O+'projetos',{recursive:true}); fs.mkdirSync(O+'fontes');
for (const [a,b] of [['pixelify-sans','pixelify'],['jetbrains-mono','jetbrains'],['instrument-sans','instrument']]) for (const w of a[0]=='p'?[600,700]:a[0]=='j'?[400,700]:[400,600]) fs.copyFileSync(`node_modules/@fontsource/${a}/files/${a}-latin-${w}-normal.woff2`,`${O}fontes/${b}-${w}.woff2`);
fs.copyFileSync('src/site.css',O+'site.css');
esbuild.buildSync({entryPoints:['src/passeio.js'],bundle:true,format:'esm',minify:true,outfile:O+'passeio.js',charset:'utf8'});
const parts=s=>{const r=s.split(/(\{\{[^}]*\}\})/).filter(x=>x!=='').map(x=>x.startsWith('{{')?{e:x.slice(2,-2).trim()}:x);return r};
// classes para o layout de celular, tiradas do próprio estilo de cada elemento
function klass(st,kids){const c=[];const w=+(st.match(/(?:^|;)\s*width: (\d+)px/)||[])[1],hh=+(st.match(/(?:^|;)\s*height: (\d+)px/)||[])[1],mh=+(st.match(/min-width: (\d+)px/)||[])[1];
 if(w>=260&&w<1600)c.push('m-full'); if(hh>=130&&!/border-radius: 50%/.test(st)&&!(w&&w<260))c.push('m-auto');
 const g=+(st.match(/repeat\((\d)[,)]/)||[])[1]; if(g===3||g===4)c.push('m-1'); return c}
function conv(n){ if(n.nodeName==='#text'){const v=n.value.replace(/\s+/g,' ');return v===' '?(n.value.includes('\n')?[]:[' ']):v?parts(v):[]} if(n.nodeName==='#comment')return [];
 const a={}; for(const t of n.attrs){ if(/^hint-|^data-/.test(t.name))continue; a[t.name]=t.value } let kids=n.childNodes.flatMap(conv);
 if(a.style&&!/^sc-/.test(n.tagName)){const c=klass(a.style,kids);
  const wide=k=>Array.isArray(k)&&(/^sc-/.test(k[0])?k[2].some(wide):/m-full/.test([].concat(k[1].class||'').map(x=>x.e?'':x).join('')));
  if(/display: flex/.test(a.style)&&!/flex-direction: column/.test(a.style)&&kids.some(wide))c.push('m-stack');
  else if(/display: flex/.test(a.style)&&!/flex-direction: column/.test(a.style)&&n.tagName==='div'&&kids.some(k=>Array.isArray(k)&&(k[0]==='a'||k[0]==='button'||(k[0]==='sc-for'&&k[2].some(z=>z[0]==='button')))))c.push('m-wrap');
  if(c.length)a.class=((a.class||'')+' '+c.join(' ')).trim() }
 for(const k in a){const p=parts(a[k]);a[k]=p.every(x=>typeof x==='string')?a[k]:p}
 return [[n.tagName,a,kids]] }
const {tours,extraCss}=await import('./tours.mjs');
const order=tours.map(t=>t.slug);
for(const [i,t] of tours.entries()){
 let src=fs.readFileSync(P+t.from+'.html','utf8'); const next=tours[i+1],prev=tours[i-1];
 src=t.edit(src);
 for(const [a,b,min=1] of t.rep||[]){const n=src.split(a).length-1;if(n<min)throw Error(t.slug+' não achei: '+a);src=src.split(a).join(b)}
 // cabeçalho e navegação
 src=src.replace(/<header[\s\S]*?<\/header>/,`<header class="topo" style="display: flex; align-items: center; justify-content: space-between; min-height: 44px; gap: 12px"><div style="display: flex; align-items: center; gap: 20px"><a class="bt" href="../index.html#projetos">← Projetos</a><span class="mono migalha">micael / projetos / <span style="color: #E8ECF7">${t.slug}</span></span></div><div style="display: flex; align-items: center; gap: 12px">${t.links.map(([n,u,c])=>`<a class="bt ${c||''}" href="${u}">${n} ↗</a>`).join('')}${prev?`<a class="bt sq" aria-label="Projeto anterior: ${prev.name}" href="${prev.slug}.html">←</a>`:''}${next?`<a class="bt sq" aria-label="Próximo projeto: ${next.name}" href="${next.slug}.html">→</a>`:''}</div></header>`);
 src=src.replace(/<svg role="img" aria-label="Avatar pixelado[\s\S]*?<\/svg>/,`<span aria-hidden="true" style="font-family: 'Pixelify Sans', sans-serif; font-weight: 700; font-size: 64px; line-height: 64px; color: #F4F6FC">M</span>`);
 src=src.replace(/href="Tour\d\d[^"]*"/g,`href="${next?next.slug+'.html':'../index.html#projetos'}"`).replace(/PRÓXIMO: [^<]*</g,next?`PRÓXIMO: ${next.name.toUpperCase()} <`:'VOLTAR AOS PROJETOS <').replace(/href="Main\.dc\.html"/g,'href="../index.html#projetos"');
 src=src.replace(/MINHAS CONTRIBUIÇÕES(<\/div>\s*<div[^>]*>)[^<]*/,`FORMATO$1${t.formato}`);
 src=src.replace(/<div style="width: 1600px/,'<div class="tela" style="width: 1600px').replace(/<section aria-label="Palco do passeio"/,'<section class="palco" aria-label="Palco do passeio"').replace(/<nav aria-label="Capítulos"/,'<nav class="caps" aria-label="Capítulos"').replace(/<!-- guia -->\s*<div /,'<div class="guia" ');
 src=src.replace(/<section aria-label="Sobre o projeto"([^>]*)>([\s\S]*?)<\/section>/,(_,attrs,inner)=>{
  const cor=(inner.match(/<span style="width: 10px; height: 10px; background: (#[0-9A-Fa-f]+)"><\/span>sobre\.md/)||[])[1]||'#5B7CFF';
  const attrsComCor=/style="/.test(attrs)?attrs.replace('style="',`style="--sobre-cor: ${cor}; `):attrs+` style="--sobre-cor: ${cor}"`;
  const corpo=inner.replace(/<div style="display: flex; align-items: center; gap: 10px; font-family: 'JetBrains Mono', monospace; font-size: 13px; color: #C5CBE0"><span style="width: 10px; height: 10px; background: #[0-9A-Fa-f]+"><\/span>sobre\.md<\/div>/,`<div class="sobre-topo" style="display: flex; align-items: center; gap: 10px; font-family: 'JetBrains Mono', monospace; font-size: 13px; color: #C5CBE0"><span class="sobre-cor" style="width: 10px; height: 10px; background: ${cor}"></span><span class="sobre-marca">sobre.md</span><button type="button" class="sobre-fechar" aria-label="Recolher sobre.md"><span aria-hidden="true">◂</span> FECHAR</button></div>`);
  return `<section class="sobre" id="sobre-painel" tabindex="-1" aria-label="Sobre o projeto"${attrsComCor}><button type="button" class="sobre-lombada" id="sobre-lombada" aria-expanded="false" aria-controls="sobre-corpo" aria-label="Abrir sobre.md"><span class="sobre-cabeca"><span class="sobre-cor" style="background: ${cor}" aria-hidden="true"></span><span class="sobre-txt">sobre.md</span></span><span class="sobre-acao sobre-acao-abrir" aria-hidden="true">ABRIR <span class="sobre-seta sobre-seta-desk">▸</span><span class="sobre-seta sobre-seta-mob">▾</span></span><span class="sobre-acao sobre-acao-fechar" aria-hidden="true">FECHAR <span class="sobre-seta">▴</span></span></button><div class="sobre-corpo" id="sobre-corpo">${corpo}</div></section>`;
 });
 // letras pequenas demais sobem um pouco
 const body=src.match(/<x-dc>([\s\S]*?)<\/x-dc>/)[1].replace(/font-size: (9|9\.5|10|10\.5|11|11\.5)px/g,(m,n)=>`font-size: ${(+n<10?11:12)}px`);
 const css=body.match(/<style>([\s\S]*?)<\/style>/)[1]; let html=body.replace(/<helmet>[\s\S]*?<\/helmet>/,'');
 const kinds=new Set([...src.matchAll(/"kind": ?"(\w+)"/g)].map(m=>m[1])); 
 let tpl=parseFragment(html).childNodes.flatMap(conv);
 const prune=n=>Array.isArray(n)&&n[0]==='sc-if'&&/^s\.is/.test(n[1].value[0]?.e||'')&&!kinds.has(n[1].value[0].e.slice(4).toLowerCase())?[]:Array.isArray(n)?[[n[0],n[1],n[2].flatMap(prune)]]:[n]; tpl=tpl.flatMap(prune);
 const js=src.match(/<script type="text\/x-dc"[^>]*>([\s\S]*?)<\/script>/)[1];
 fs.writeFileSync(`${O}projetos/${t.slug}.js`,`import { DCLogic, start } from '../passeio.js';\n${js}\nconst tela = ${JSON.stringify(tpl)};\nstart(Component, tela, document.getElementById('app'));\n`);
 fs.writeFileSync(`${O}projetos/${t.slug}.html`,`<!DOCTYPE html>
<html lang="pt-BR"><head><meta charset="utf-8"><title>${t.name} · Micael Toscano</title><meta name="description" content="${t.desc}"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="theme-color" content="#0A0D16">
<meta property="og:type" content="website"><meta property="og:locale" content="pt_BR"><meta property="og:title" content="${t.name} · Micael Toscano"><meta property="og:description" content="${t.desc}"><meta property="og:url" content="https://micaeltoscano.github.io/projetos/${t.slug}.html"><meta property="og:image" content="https://micaeltoscano.github.io/compartilhar.png"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="../icone.svg"><link rel="stylesheet" href="../site.css"><style>${css.replace(/body\{margin:0;background:#0A0D16\}/g,'')}${extraCss}</style>
<script>(function(){function f(){document.documentElement.style.setProperty('--z',Math.max(.76,Math.min(innerWidth/1600,innerHeight/920,1.7)))}f();addEventListener('resize',f)})()</script></head>
<body><div id="app"><main style="padding:40px;color:#E8ECF7;font:18px/1.6 'Instrument Sans',sans-serif"><h1>${t.name}</h1><p>${t.desc}</p><p><a href="../index.html">Voltar aos projetos</a></p></main></div>
<script type="module" src="${t.slug}.js"></script><script>(function(){var r=document.documentElement;function on(){return r.classList.contains('sobre-aberta')}function sync(){var b=document.getElementById('sobre-lombada'),a=on();if(b){var v=a?'true':'false';if(b.getAttribute('aria-expanded')!==v)b.setAttribute('aria-expanded',v);var l=a?'Recolher sobre.md':'Abrir sobre.md';if(b.getAttribute('aria-label')!==l)b.setAttribute('aria-label',l)}}function set(a,f){r.classList.toggle('sobre-aberta',a);sync();if(!f)return;var el=document.getElementById(a?'sobre-painel':'sobre-lombada');if(el)el.focus({preventScroll:true})}document.addEventListener('click',function(e){var t=e.target;if(!t||!t.closest)return;if(t.closest('#sobre-lombada')){set(!on(),true);return}if(t.closest('.sobre-fechar')){if(on())set(false,true)}});function init(){sync();var app=document.getElementById('app');if(app&&typeof MutationObserver!=='undefined')new MutationObserver(sync).observe(app,{childList:true,subtree:true,attributes:true,attributeFilter:['aria-expanded']})}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init()})()</script></body></html>`);
}
if(fs.existsSync('src/home.mjs')){const {pages}=await import('./src/home.mjs');for(const k in pages)fs.writeFileSync(O+k,pages[k])}
console.log('ok',order.length)
