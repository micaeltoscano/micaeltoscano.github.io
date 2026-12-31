import fs from 'fs';
const s=fs.readFileSync('src/cena-diario.svg','utf8');
const a=s.indexOf('<path d="M31 70h76'),b=s.indexOf('</g>',s.indexOf('class="ans"'))+4;
export const diario=(w,hh)=>`<svg role="img" aria-label="Uma pergunta, o diário sendo lido e a resposta com data e página" ${w?`width="${w}" height="${hh}"`:''} viewBox="18 40 394 112" style="display: block" font-family="JetBrains Mono, monospace">${s.slice(a,b).replace('date + page','data + pág.').replace(/ class="" style=""/g,'')}</svg>`;
export const cenaCss=`.flow{animation:flow 2.4s linear infinite}@keyframes flow{to{stroke-dashoffset:-20}}.read{animation:read 9s ease-in-out infinite}@keyframes read{0%,6%{transform:none}40%,100%{transform:translateY(33px)}}.hit{animation:hit 9s ease infinite both}@keyframes hit{0%,38%{opacity:0}44%,94%{opacity:1}100%{opacity:0}}.ans{animation:ans 9s ease infinite both}@keyframes ans{0%,50%{opacity:0;transform:translateX(-6px)}58%,94%{opacity:1;transform:none}100%{opacity:0}}`;
