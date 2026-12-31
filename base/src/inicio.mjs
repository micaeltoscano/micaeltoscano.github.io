// Página inicial do site: exporta inicio({ api }) retornando o HTML completo.
import { cabeca, botaoChat, rodape, EMAIL, LINKS, SITE } from './comum.mjs';
import { inicioCss } from './inicio.css.mjs';
import { ingles } from './ingles.mjs';
import { createHash } from 'node:crypto';

const URL_DIARIO_SITE = 'https://micaeltoscano.github.io/diario-aberto/';

const arteDiario = () => `<svg class="cn" role="img" aria-label="Uma pergunta, o diário sendo lido e a resposta com data e página" viewBox="18 40 394 112">
<path d="M31 70h76v34h-58l-8 9v-9h-10z" fill="#182036" stroke="#5B7CFF"/><path d="M47.2 90.8V85.1H51.8V82H45.9V86.4H42.6V80.6H44.9V78.4H52.8V80.6H55.1V86.4H52.8V88.6H50.5V90.8ZM47.2 95.3V91.8H50.5V95.3Z" fill="#5B7CFF"/><rect x="61" y="80" width="36" height="5" fill="#8AA2FF"/><rect x="61" y="90" width="24" height="5" fill="#8AA2FF"/><path class="cn-fluxo" d="M112 88H124" fill="none" stroke="#3A4A7A" stroke-width="2" stroke-dasharray="4 6"/><path class="cn-fluxo" d="M226 96H242" fill="none" stroke="#3A4A7A" stroke-width="2" stroke-dasharray="4 6"/><g transform="translate(-22 0)">
<rect x="164" y="48" width="80" height="88" fill="#141C33" stroke="#2A3552"/><rect x="159" y="51" width="80" height="88" fill="#141C33" stroke="#2A3552"/><rect x="154" y="54" width="80" height="88" fill="#E9ECF5"/><rect x="162" y="61" width="64" height="7" fill="#14182B"/><rect x="162" y="75" width="30" height="4" fill="#A9B2C9"/><rect x="196" y="75" width="30" height="4" fill="#A9B2C9"/><rect x="162" y="84" width="30" height="4" fill="#A9B2C9"/><rect x="196" y="84" width="26" height="4" fill="#A9B2C9"/><rect x="162" y="93" width="26" height="4" fill="#A9B2C9"/><rect x="196" y="93" width="30" height="4" fill="#A9B2C9"/><rect x="162" y="102" width="30" height="4" fill="#A9B2C9"/><rect x="196" y="102" width="30" height="4" fill="#A9B2C9"/><rect x="162" y="111" width="30" height="4" fill="#A9B2C9"/><rect x="196" y="111" width="22" height="4" fill="#A9B2C9"/><rect x="162" y="120" width="22" height="4" fill="#A9B2C9"/><rect x="196" y="120" width="30" height="4" fill="#A9B2C9"/><rect x="162" y="129" width="30" height="4" fill="#A9B2C9"/><rect x="196" y="129" width="30" height="4" fill="#A9B2C9"/><rect class="cn-achado" x="193" y="99" width="37" height="16" fill="#FFC857"/><rect x="196" y="102" width="30" height="4" fill="#14182B"/><rect x="196" y="108.5" width="22" height="4" fill="#14182B"/><rect class="cn-leitura" x="150" y="72" width="88" height="3" fill="#FF5A47"/></g>
<g class="cn-resposta"><rect x="248" y="58" width="158" height="76" rx="8" fill="#182036" stroke="#7BE0B5"/><rect x="260" y="70" width="118" height="5" fill="#C9D1E8"/><rect x="260" y="81" width="96" height="5" fill="#C9D1E8"/><rect x="260" y="92" width="66" height="5" fill="#C9D1E8"/><rect x="256" y="104" width="142" height="22" rx="4" fill="#FFC857"/><text x="327" y="120" font-size="10.5" fill="#0A0D16" letter-spacing="-0.4" font-weight="700" text-anchor="middle">data + página</text></g>
</svg>`;

const arteConecta = () => `<svg class="cn" role="img" aria-label="Uma mensagem de cidadão vira um pedido com protocolo e aparece no mapa da prefeitura" viewBox="18 40 394 112">
<path d="M31 66h76v40h-58l-8 9v-9h-10z" fill="#182036" stroke="#7BE0B5"/>
<rect class="cn-e1" x="41" y="76" width="54" height="5" fill="#7BE0B5"/>
<rect class="cn-e1" x="41" y="86" width="40" height="5" fill="#7BE0B5" style="animation-delay:0.3s"/>
<rect class="cn-e1" x="41" y="96" width="26" height="4" fill="#3A4A7A" style="animation-delay:0.6s"/>
<path class="cn-fluxo" d="M112 88H122" fill="none" stroke="#3A4A7A" stroke-width="2" stroke-dasharray="4 6"/>
<rect x="128" y="54" width="116" height="84" fill="#E9ECF5"/>
<rect x="137" y="61" width="98" height="7" fill="#14182B"/>
<rect x="137" y="77" width="7" height="7" fill="#A9B2C9"/>
<g class="cn-e2">
<rect x="137" y="77" width="7" height="7" fill="#5B7CFF"/><rect x="150" y="78.5" width="62" height="4" fill="#A9B2C9"/>
</g>
<rect x="137" y="88" width="7" height="7" fill="#A9B2C9"/>
<g class="cn-e2" style="animation-delay:0.35s">
<rect x="137" y="88" width="7" height="7" fill="#5B7CFF"/><rect x="150" y="89.5" width="50" height="4" fill="#A9B2C9"/>
</g>
<rect x="137" y="99" width="7" height="7" fill="#A9B2C9"/>
<g class="cn-e2" style="animation-delay:0.7s">
<rect x="137" y="99" width="7" height="7" fill="#5B7CFF"/><rect x="150" y="100.5" width="70" height="4" fill="#A9B2C9"/>
</g>
<g class="cn-e2" style="animation-delay:1.1s">
<rect x="134" y="111" width="104" height="22" rx="4" fill="#FFC857"/><text x="186" y="127" font-size="10.5" fill="#0A0D16" letter-spacing="-0.4" text-anchor="middle" font-weight="700">protocolo</text>
</g>
<path class="cn-fluxo" d="M250 96H282" fill="none" stroke="#3A4A7A" stroke-width="2" stroke-dasharray="4 6"/>
<rect x="288" y="58" width="112" height="76" rx="8" fill="#182036" stroke="#2A3552"/>
<rect x="296" y="66" width="28" height="18" rx="2" fill="#2A3552"/>
<rect x="330" y="66" width="34" height="18" rx="2" fill="#2A3552"/>
<rect x="370" y="66" width="22" height="18" rx="2" fill="#2A3552"/>
<rect x="296" y="90" width="20" height="16" rx="2" fill="#2A3552"/>
<rect x="322" y="90" width="30" height="16" rx="2" fill="#2A3552"/>
<rect x="358" y="90" width="34" height="16" rx="2" fill="#2A3552"/>
<rect x="296" y="112" width="34" height="14" rx="2" fill="#2A3552"/>
<rect x="336" y="112" width="24" height="14" rx="2" fill="#2A3552"/>
<rect x="366" y="112" width="26" height="14" rx="2" fill="#2A3552"/>
<path class="cn-e3" style="animation-delay:0.00s" d="M306 68h9v3h3v6h-3v3h-3v3h-3v-3h-3v-3h-3v-6h3zM309 72v4h3v-4z" fill="#FF5A47" fill-rule="evenodd"/>
<path class="cn-e3" style="animation-delay:0.45s" d="M371 91h9v3h3v6h-3v3h-3v3h-3v-3h-3v-3h-3v-6h3zM374 95v4h3v-4z" fill="#FFC857" fill-rule="evenodd"/>
<path class="cn-e3" style="animation-delay:0.90s" d="M343 111h9v3h3v6h-3v3h-3v3h-3v-3h-3v-3h-3v-6h3zM346 115v4h3v-4z" fill="#7BE0B5" fill-rule="evenodd"/>
</svg>`;

const arteVibe = () => `<svg class="cn" role="img" aria-label="Cinco pessoas com gostos diferentes entram num disco e saem numa playlist com um pouco de cada uma" viewBox="18 40 394 112">
<rect x="37.4" y="55" width="4.8" height="4.8" fill="#5B7CFF"/><path d="M35 67.0v-2.4h2.4v-2.4h4.8v2.4h2.4v2.4z" fill="#5B7CFF"/><path class="cn-fluxo" d="M56 61H92L128 96H152" fill="none" stroke="#3A4A7A" stroke-width="2" stroke-dasharray="4 6"/><rect x="37.4" y="73" width="4.8" height="4.8" fill="#FF5A47"/><path d="M35 85.0v-2.4h2.4v-2.4h4.8v2.4h2.4v2.4z" fill="#FF5A47"/><path class="cn-fluxo" d="M56 79H92L128 96H152" fill="none" stroke="#3A4A7A" stroke-width="2" stroke-dasharray="4 6"/><rect x="37.4" y="91" width="4.8" height="4.8" fill="#FFC857"/><path d="M35 103.0v-2.4h2.4v-2.4h4.8v2.4h2.4v2.4z" fill="#FFC857"/><path class="cn-fluxo" d="M56 97H92L128 96H152" fill="none" stroke="#3A4A7A" stroke-width="2" stroke-dasharray="4 6"/><rect x="37.4" y="109" width="4.8" height="4.8" fill="#7BE0B5"/><path d="M35 121.0v-2.4h2.4v-2.4h4.8v2.4h2.4v2.4z" fill="#7BE0B5"/><path class="cn-fluxo" d="M56 115H92L128 96H152" fill="none" stroke="#3A4A7A" stroke-width="2" stroke-dasharray="4 6"/><rect x="37.4" y="127" width="4.8" height="4.8" fill="#C58BFF"/><path d="M35 139.0v-2.4h2.4v-2.4h4.8v2.4h2.4v2.4z" fill="#C58BFF"/><path class="cn-fluxo" d="M56 133H92L128 96H152" fill="none" stroke="#3A4A7A" stroke-width="2" stroke-dasharray="4 6"/><circle cx="196" cy="96" r="40" fill="#05070D" stroke="#2A3552"/><circle cx="196" cy="96" r="34" fill="none" stroke="#1C2540"/><circle cx="196" cy="96" r="28" fill="none" stroke="#1C2540"/><circle cx="196" cy="96" r="22" fill="none" stroke="#1C2540"/><g class="cn-gira"><path d="M196 62A34 34 0 0 1 225 78" fill="none" stroke="#3A4A7A" stroke-width="3"/><path d="M196 130A34 34 0 0 1 167 114" fill="none" stroke="#3A4A7A" stroke-width="3"/><circle cx="196" cy="96" r="14" fill="#5B7CFF"/><rect x="194" y="84" width="4" height="6" fill="#E9ECF5"/></g><circle cx="196" cy="96" r="3" fill="#0A0D16"/><path class="cn-fluxo" d="M242 96H276" fill="none" stroke="#3A4A7A" stroke-width="2" stroke-dasharray="4 6"/><g class="cn-surge" style="animation-delay:0.4s"><rect x="290" y="57" width="10" height="10" fill="#5B7CFF"/><rect x="308" y="59" width="84" height="6" fill="#3A4A7A"/></g><g class="cn-surge" style="animation-delay:1.1s"><rect x="290" y="74" width="10" height="10" fill="#FFC857"/><rect x="308" y="76" width="62" height="6" fill="#3A4A7A"/></g><g class="cn-surge" style="animation-delay:1.8s"><rect x="290" y="91" width="10" height="10" fill="#C58BFF"/><rect x="308" y="93" width="92" height="6" fill="#3A4A7A"/></g><g class="cn-surge" style="animation-delay:2.5s"><rect x="290" y="108" width="10" height="10" fill="#FF5A47"/><rect x="308" y="110" width="70" height="6" fill="#3A4A7A"/></g><g class="cn-surge" style="animation-delay:3.2s"><rect x="290" y="125" width="10" height="10" fill="#7BE0B5"/><rect x="308" y="127" width="54" height="6" fill="#3A4A7A"/></g>
</svg>`;

const arteEnem = () => `<svg class="cn" role="img" aria-label="Uma linha percorre um grupo de estudantes e marca quem está em risco" viewBox="18 40 394 112">
<defs><path id="cn-pessoa" d="M4 54h8v8h-8zM0 74v-4h4v-4h8v4h4v4z"/></defs>
<use href="#cn-pessoa" x="33" y="0" fill="#3A4A7A"/><use href="#cn-pessoa" x="67" y="0" fill="#3A4A7A"/><use href="#cn-pessoa" x="101" y="0" fill="#3A4A7A"/><use href="#cn-pessoa" x="135" y="0" fill="#3A4A7A"/><use class="cn-marca" style="animation-delay:0.96s" href="#cn-pessoa" x="135" y="0" fill="#FF5A47"/><use href="#cn-pessoa" x="169" y="0" fill="#3A4A7A"/><use href="#cn-pessoa" x="203" y="0" fill="#3A4A7A"/><use href="#cn-pessoa" x="237" y="0" fill="#3A4A7A"/><use href="#cn-pessoa" x="271" y="0" fill="#3A4A7A"/><use href="#cn-pessoa" x="305" y="0" fill="#3A4A7A"/><use href="#cn-pessoa" x="339" y="0" fill="#3A4A7A"/><use class="cn-marca" style="animation-delay:2.28s" href="#cn-pessoa" x="339" y="0" fill="#FF5A47"/><use href="#cn-pessoa" x="373" y="0" fill="#3A4A7A"/><use href="#cn-pessoa" x="33" y="28" fill="#3A4A7A"/><use href="#cn-pessoa" x="67" y="28" fill="#3A4A7A"/><use href="#cn-pessoa" x="101" y="28" fill="#3A4A7A"/><use href="#cn-pessoa" x="135" y="28" fill="#3A4A7A"/><use class="cn-marca" style="animation-delay:0.96s" href="#cn-pessoa" x="135" y="28" fill="#FF5A47"/><use href="#cn-pessoa" x="169" y="28" fill="#3A4A7A"/><use href="#cn-pessoa" x="203" y="28" fill="#3A4A7A"/><use href="#cn-pessoa" x="237" y="28" fill="#3A4A7A"/><use href="#cn-pessoa" x="271" y="28" fill="#3A4A7A"/><use href="#cn-pessoa" x="305" y="28" fill="#3A4A7A"/><use href="#cn-pessoa" x="339" y="28" fill="#3A4A7A"/><use class="cn-marca" style="animation-delay:2.28s" href="#cn-pessoa" x="339" y="28" fill="#FF5A47"/><use href="#cn-pessoa" x="373" y="28" fill="#3A4A7A"/><use href="#cn-pessoa" x="33" y="56" fill="#3A4A7A"/><use href="#cn-pessoa" x="67" y="56" fill="#3A4A7A"/><use href="#cn-pessoa" x="101" y="56" fill="#3A4A7A"/><use class="cn-marca" style="animation-delay:0.74s" href="#cn-pessoa" x="101" y="56" fill="#FF5A47"/><use href="#cn-pessoa" x="135" y="56" fill="#3A4A7A"/><use href="#cn-pessoa" x="169" y="56" fill="#3A4A7A"/><use href="#cn-pessoa" x="203" y="56" fill="#3A4A7A"/><use href="#cn-pessoa" x="237" y="56" fill="#3A4A7A"/><use href="#cn-pessoa" x="271" y="56" fill="#3A4A7A"/><use href="#cn-pessoa" x="305" y="56" fill="#3A4A7A"/><use href="#cn-pessoa" x="339" y="56" fill="#3A4A7A"/><use class="cn-marca" style="animation-delay:2.28s" href="#cn-pessoa" x="339" y="56" fill="#FF5A47"/><use href="#cn-pessoa" x="373" y="56" fill="#3A4A7A"/><rect class="cn-varre" x="28" y="48" width="3" height="88" fill="#8AA2FF"/>
</svg>`;

const arteMusica = () => `<svg class="cn" role="img" aria-label="A letra de uma música é lida, trechos são marcados e viram oito medidas" viewBox="18 40 394 112">
<rect x="31" y="62" width="68" height="68" rx="8" fill="#182036" stroke="#5B7CFF"/>
<path d="M55 76h28v32h-4v4h-10v-4h-3v-7h3v-3h8v-14h-16v28h-4v4h-10v-4h-3v-7h3v-3h8z" fill="#5B7CFF"/>
<path class="cn-fluxo" d="M106 96H146" fill="none" stroke="#3A4A7A" stroke-width="2" stroke-dasharray="4 6"/>
<rect x="154" y="54" width="80" height="84" fill="#E9ECF5"/>
<rect x="162" y="62" width="22" height="4" fill="#A9B2C9"/>
<rect x="188" y="62" width="30" height="4" fill="#A9B2C9"/>
<rect x="162" y="72" width="34" height="4" fill="#A9B2C9"/>
<rect x="200" y="72" width="24" height="4" fill="#A9B2C9"/>
<rect x="162" y="82" width="18" height="4" fill="#A9B2C9"/>
<rect x="184" y="82" width="40" height="4" fill="#A9B2C9"/>
<rect x="162" y="96" width="28" height="4" fill="#A9B2C9"/>
<rect x="194" y="96" width="20" height="4" fill="#A9B2C9"/>
<rect x="162" y="106" width="40" height="4" fill="#A9B2C9"/>
<rect x="206" y="106" width="18" height="4" fill="#A9B2C9"/>
<rect x="162" y="116" width="16" height="4" fill="#A9B2C9"/>
<rect x="182" y="116" width="32" height="4" fill="#A9B2C9"/>
<rect x="162" y="126" width="30" height="4" fill="#A9B2C9"/>
<rect x="196" y="126" width="24" height="4" fill="#A9B2C9"/>
<rect class="cn-e2" x="186" y="60" width="34" height="8" rx="1" fill="#5B7CFF"/>
<rect class="cn-e2" x="182" y="80" width="44" height="8" rx="1" fill="#C58BFF" style="animation-delay:0.35s"/>
<rect class="cn-e2" x="160" y="104" width="44" height="8" rx="1" fill="#7BE0B5" style="animation-delay:0.7s"/>
<rect class="cn-e2" x="194" y="124" width="28" height="8" rx="1" fill="#FF5A47" style="animation-delay:1.05s"/>
<path class="cn-fluxo" d="M242 96H280" fill="none" stroke="#3A4A7A" stroke-width="2" stroke-dasharray="4 6"/>
<rect x="288" y="58" width="112" height="76" rx="8" fill="#182036" stroke="#2A3552"/>
<rect x="297" y="70" width="42" height="3" fill="#2A3552"/>
<rect class="cn-desliza" x="327" y="67" width="6" height="9" fill="#5B7CFF"/>
<rect x="349" y="70" width="42" height="3" fill="#2A3552"/>
<rect class="cn-desliza" x="361" y="67" width="6" height="9" fill="#C58BFF" style="animation-delay:0.12s"/>
<rect x="297" y="86" width="42" height="3" fill="#2A3552"/>
<rect class="cn-desliza" x="319" y="83" width="6" height="9" fill="#7BE0B5" style="animation-delay:0.24s"/>
<rect x="349" y="86" width="42" height="3" fill="#2A3552"/>
<rect class="cn-desliza" x="383" y="83" width="6" height="9" fill="#FF5A47" style="animation-delay:0.36s"/>
<rect x="297" y="102" width="42" height="3" fill="#2A3552"/>
<rect class="cn-desliza" x="313" y="99" width="6" height="9" fill="#5B7CFF" style="animation-delay:0.48s"/>
<rect x="349" y="102" width="42" height="3" fill="#2A3552"/>
<rect class="cn-desliza" x="377" y="99" width="6" height="9" fill="#C58BFF" style="animation-delay:0.6s"/>
<rect x="297" y="118" width="42" height="3" fill="#2A3552"/>
<rect class="cn-desliza" x="305" y="115" width="6" height="9" fill="#7BE0B5" style="animation-delay:0.72s"/>
<rect x="349" y="118" width="42" height="3" fill="#2A3552"/>
<rect class="cn-desliza" x="373" y="115" width="6" height="9" fill="#FF5A47" style="animation-delay:0.84s"/>
</svg>`;

const arteAlzheimer = () => `<svg class="cn" role="img" aria-label="Amostras passam por cinco modelos comparados lado a lado e são separadas em duas classes, sem e com diagnóstico" viewBox="18 40 394 112">
<rect x="35" y="64" width="11" height="11" fill="#3A4A7A"/>
<rect x="52" y="64" width="11" height="11" fill="#3A4A7A"/>
<rect x="69" y="64" width="11" height="11" fill="#3A4A7A"/>
<rect x="86" y="64" width="11" height="11" fill="#3A4A7A"/>
<rect x="35" y="81" width="11" height="11" fill="#3A4A7A"/>
<rect x="52" y="81" width="11" height="11" fill="#3A4A7A"/>
<rect x="69" y="81" width="11" height="11" fill="#3A4A7A"/>
<rect x="86" y="81" width="11" height="11" fill="#3A4A7A"/>
<rect x="35" y="98" width="11" height="11" fill="#3A4A7A"/>
<rect x="52" y="98" width="11" height="11" fill="#3A4A7A"/>
<rect x="69" y="98" width="11" height="11" fill="#3A4A7A"/>
<rect x="86" y="98" width="11" height="11" fill="#3A4A7A"/>
<rect x="35" y="115" width="11" height="11" fill="#3A4A7A"/>
<rect x="52" y="115" width="11" height="11" fill="#3A4A7A"/>
<rect x="69" y="115" width="11" height="11" fill="#3A4A7A"/>
<rect x="86" y="115" width="11" height="11" fill="#3A4A7A"/>
<path class="cn-fluxo" d="M108 96H146" fill="none" stroke="#3A4A7A" stroke-width="2" stroke-dasharray="4 6"/>
<rect x="154" y="54" width="80" height="84" rx="8" fill="#182036" stroke="#2A3552"/>
<rect x="163" y="62.0" width="62" height="10" rx="2" fill="#2A3552"/>
<rect x="163" y="76.5" width="62" height="10" rx="2" fill="#2A3552"/>
<rect x="163" y="91.0" width="62" height="10" rx="2" fill="#2A3552"/>
<rect x="163" y="105.5" width="62" height="10" rx="2" fill="#2A3552"/>
<rect x="163" y="120.0" width="62" height="10" rx="2" fill="#2A3552"/>
<rect class="cn-testa" x="163" y="62" width="62" height="10" rx="2" fill="none" stroke="#8AA2FF" stroke-width="2"/>
<rect class="cn-e2" x="167" y="65.0" width="38" height="4" fill="#3A4A7A"/>
<rect class="cn-e2" x="167" y="79.5" width="44" height="4" fill="#3A4A7A" style="animation-delay:0.3s"/>
<rect class="cn-e2" x="167" y="94.0" width="54" height="4" fill="#7BE0B5" style="animation-delay:0.6s"/>
<rect class="cn-e2" x="167" y="108.5" width="30" height="4" fill="#3A4A7A" style="animation-delay:0.9s"/>
<rect class="cn-e2" x="167" y="123.0" width="41" height="4" fill="#3A4A7A" style="animation-delay:1.2s"/>
<path class="cn-fluxo" d="M242 96H280" fill="none" stroke="#3A4A7A" stroke-width="2" stroke-dasharray="4 6"/>
<rect x="288" y="54" width="112" height="39" rx="8" fill="#182036" stroke="#5B7CFF"/>
<text x="296" y="77" font-size="10.5" fill="#C9D1E8" text-anchor="start">SEM</text>
<rect class="cn-e3" x="330" y="63" width="8" height="8" fill="#5B7CFF"/>
<rect class="cn-e3" x="343" y="63" width="8" height="8" fill="#5B7CFF" style="animation-delay:0.09s"/>
<rect class="cn-e3" x="356" y="63" width="8" height="8" fill="#5B7CFF" style="animation-delay:0.18s"/>
<rect class="cn-e3" x="369" y="63" width="8" height="8" fill="#5B7CFF" style="animation-delay:0.27s"/>
<rect class="cn-e3" x="382" y="63" width="8" height="8" fill="#5B7CFF" style="animation-delay:0.36s"/>
<rect class="cn-e3" x="330" y="76" width="8" height="8" fill="#5B7CFF" style="animation-delay:0.45s"/>
<rect class="cn-e3" x="343" y="76" width="8" height="8" fill="#5B7CFF" style="animation-delay:0.54s"/>
<rect class="cn-e3" x="356" y="76" width="8" height="8" fill="#5B7CFF" style="animation-delay:0.63s"/>
<rect class="cn-e3" x="369" y="76" width="8" height="8" fill="#5B7CFF" style="animation-delay:0.72s"/>
<rect class="cn-e3" x="382" y="76" width="8" height="8" fill="#5B7CFF" style="animation-delay:0.81s"/>
<rect x="288" y="99" width="112" height="39" rx="8" fill="#182036" stroke="#FFC857"/>
<text x="296" y="122" font-size="10.5" fill="#C9D1E8" text-anchor="start">COM</text>
<rect class="cn-e3" x="330" y="108" width="8" height="8" fill="#FFC857"/>
<rect class="cn-e3" x="343" y="108" width="8" height="8" fill="#FFC857" style="animation-delay:0.09s"/>
<rect class="cn-e3" x="356" y="108" width="8" height="8" fill="#FFC857" style="animation-delay:0.18s"/>
<rect class="cn-e3" x="369" y="108" width="8" height="8" fill="#FFC857" style="animation-delay:0.27s"/>
<rect class="cn-e3" x="382" y="108" width="8" height="8" fill="#FFC857" style="animation-delay:0.36s"/>
<rect class="cn-e3" x="330" y="121" width="8" height="8" fill="#FFC857" style="animation-delay:0.45s"/>
</svg>`;

const arteMnist = () => `<svg class="cn" role="img" aria-label="Um dígito desenhado em pixels vira duas pistas, tinta e simetria, e cai num gráfico com quatro grupos" viewBox="18 40 394 112">
<rect x="31" y="58" width="76" height="76" rx="4" fill="#182036" stroke="#2A3552"/>
<path d="M35 62h8v8h-8zM45 62h8v8h-8zM55 62h8v8h-8zM65 62h8v8h-8zM75 62h8v8h-8zM85 62h8v8h-8zM95 62h8v8h-8zM35 72h8v8h-8zM45 72h8v8h-8zM55 72h8v8h-8zM65 72h8v8h-8zM75 72h8v8h-8zM85 72h8v8h-8zM95 72h8v8h-8zM35 82h8v8h-8zM45 82h8v8h-8zM55 82h8v8h-8zM65 82h8v8h-8zM75 82h8v8h-8zM85 82h8v8h-8zM95 82h8v8h-8zM35 92h8v8h-8zM45 92h8v8h-8zM55 92h8v8h-8zM65 92h8v8h-8zM75 92h8v8h-8zM85 92h8v8h-8zM95 92h8v8h-8zM35 102h8v8h-8zM45 102h8v8h-8zM55 102h8v8h-8zM65 102h8v8h-8zM75 102h8v8h-8zM85 102h8v8h-8zM95 102h8v8h-8zM35 112h8v8h-8zM45 112h8v8h-8zM55 112h8v8h-8zM65 112h8v8h-8zM75 112h8v8h-8zM85 112h8v8h-8zM95 112h8v8h-8zM35 122h8v8h-8zM45 122h8v8h-8zM55 122h8v8h-8zM65 122h8v8h-8zM75 122h8v8h-8zM85 122h8v8h-8zM95 122h8v8h-8z" fill="#212B49"/>
<rect class="cn-e1" x="45" y="72" width="8" height="8" fill="#E9ECF5"/>
<rect class="cn-e1" x="45" y="82" width="8" height="8" fill="#E9ECF5" style="animation-delay:0.1s"/>
<rect class="cn-e1" x="45" y="92" width="8" height="8" fill="#E9ECF5" style="animation-delay:0.2s"/>
<rect class="cn-e1" x="55" y="92" width="8" height="8" fill="#E9ECF5" style="animation-delay:0.3s"/>
<rect class="cn-e1" x="65" y="92" width="8" height="8" fill="#E9ECF5" style="animation-delay:0.4s"/>
<rect class="cn-e1" x="75" y="92" width="8" height="8" fill="#E9ECF5" style="animation-delay:0.5s"/>
<rect class="cn-e1" x="85" y="92" width="8" height="8" fill="#E9ECF5" style="animation-delay:0.6s"/>
<rect class="cn-e1" x="75" y="72" width="8" height="8" fill="#E9ECF5" style="animation-delay:0.7s"/>
<rect class="cn-e1" x="75" y="82" width="8" height="8" fill="#E9ECF5" style="animation-delay:0.8s"/>
<rect class="cn-e1" x="75" y="102" width="8" height="8" fill="#E9ECF5" style="animation-delay:0.9s"/>
<rect class="cn-e1" x="75" y="112" width="8" height="8" fill="#E9ECF5" style="animation-delay:1.0s"/>
<path class="cn-fluxo" d="M114 96H146" fill="none" stroke="#3A4A7A" stroke-width="2" stroke-dasharray="4 6"/>
<text x="154" y="71" font-size="10.5" fill="#9AA6C2" text-anchor="start">tinta</text>
<rect x="154" y="78" width="80" height="8" fill="#212B49"/>
<rect class="cn-enche" x="154" y="78" width="46" height="8" fill="#8AA2FF"/>
<text x="154" y="111" font-size="10.5" fill="#9AA6C2" text-anchor="start">simetria</text>
<rect x="154" y="118" width="80" height="8" fill="#212B49"/>
<rect class="cn-enche" x="154" y="118" width="28" height="8" fill="#C58BFF"/>
<path class="cn-fluxo" d="M242 96H280" fill="none" stroke="#3A4A7A" stroke-width="2" stroke-dasharray="4 6"/>
<rect x="288" y="58" width="112" height="76" rx="8" fill="#182036" stroke="#2A3552"/>
<path d="M298 66V125H391" fill="none" stroke="#3A4A7A" stroke-width="2"/>
<rect x="362" y="70" width="6" height="6" fill="#5B7CFF"/>
<rect x="372" y="76" width="6" height="6" fill="#5B7CFF"/>
<rect x="380" y="69" width="6" height="6" fill="#5B7CFF"/>
<rect x="370" y="85" width="6" height="6" fill="#5B7CFF"/>
<rect x="308" y="70" width="6" height="6" fill="#FFC857"/>
<rect x="316" y="77" width="6" height="6" fill="#FFC857"/>
<rect x="306" y="82" width="6" height="6" fill="#FFC857"/>
<rect x="320" y="68" width="6" height="6" fill="#FFC857"/>
<rect x="326" y="98" width="6" height="6" fill="#7BE0B5"/>
<rect x="338" y="94" width="6" height="6" fill="#7BE0B5"/>
<rect x="332" y="109" width="6" height="6" fill="#7BE0B5"/>
<rect x="362" y="108" width="6" height="6" fill="#FF5A47"/>
<rect x="374" y="104" width="6" height="6" fill="#FF5A47"/>
<rect x="368" y="116" width="6" height="6" fill="#FF5A47"/>
<rect x="382" y="112" width="6" height="6" fill="#FF5A47"/>
<rect class="cn-pousa" x="343" y="102" width="9" height="9" fill="#7BE0B5" stroke="#E9ECF5"/>
</svg>`;

const arteOrcamento = () => `<svg class="cn" role="img" aria-label="Moedas empilhadas viram dez anos de contas organizadas por área, com 2020 e 2021 em destaque" viewBox="18 40 394 112">
<g class="cn-moeda">
<rect x="33" y="128" width="22" height="8" rx="2" fill="#FFC857"/><rect x="38" y="131" width="12" height="2" fill="#B8892F"/>
</g>
<g class="cn-moeda" style="animation-delay:0.12s">
<rect x="33" y="118" width="22" height="8" rx="2" fill="#FFC857"/><rect x="38" y="121" width="12" height="2" fill="#B8892F"/>
</g>
<g class="cn-moeda" style="animation-delay:0.24s">
<rect x="33" y="108" width="22" height="8" rx="2" fill="#FFC857"/><rect x="38" y="111" width="12" height="2" fill="#B8892F"/>
</g>
<g class="cn-moeda" style="animation-delay:0.36s">
<rect x="33" y="98" width="22" height="8" rx="2" fill="#FFC857"/><rect x="38" y="101" width="12" height="2" fill="#B8892F"/>
</g>
<g class="cn-moeda" style="animation-delay:0.48s">
<rect x="33" y="88" width="22" height="8" rx="2" fill="#FFC857"/><rect x="38" y="91" width="12" height="2" fill="#B8892F"/>
</g>
<g class="cn-moeda" style="animation-delay:0.3s">
<rect x="59" y="128" width="22" height="8" rx="2" fill="#FFC857"/><rect x="64" y="131" width="12" height="2" fill="#B8892F"/>
</g>
<g class="cn-moeda" style="animation-delay:0.42s">
<rect x="59" y="118" width="22" height="8" rx="2" fill="#FFC857"/><rect x="64" y="121" width="12" height="2" fill="#B8892F"/>
</g>
<g class="cn-moeda" style="animation-delay:0.54s">
<rect x="59" y="108" width="22" height="8" rx="2" fill="#FFC857"/><rect x="64" y="111" width="12" height="2" fill="#B8892F"/>
</g>
<g class="cn-moeda" style="animation-delay:0.66s">
<rect x="59" y="98" width="22" height="8" rx="2" fill="#FFC857"/><rect x="64" y="101" width="12" height="2" fill="#B8892F"/>
</g>
<g class="cn-moeda" style="animation-delay:0.78s">
<rect x="59" y="88" width="22" height="8" rx="2" fill="#FFC857"/><rect x="64" y="91" width="12" height="2" fill="#B8892F"/>
</g>
<g class="cn-moeda" style="animation-delay:0.9s">
<rect x="59" y="78" width="22" height="8" rx="2" fill="#FFC857"/><rect x="64" y="81" width="12" height="2" fill="#B8892F"/>
</g>
<g class="cn-moeda" style="animation-delay:1.02s">
<rect x="59" y="68" width="22" height="8" rx="2" fill="#FFC857"/><rect x="64" y="71" width="12" height="2" fill="#B8892F"/>
</g>
<g class="cn-moeda" style="animation-delay:0.6s">
<rect x="85" y="128" width="22" height="8" rx="2" fill="#FFC857"/><rect x="90" y="131" width="12" height="2" fill="#B8892F"/>
</g>
<g class="cn-moeda" style="animation-delay:0.72s">
<rect x="85" y="118" width="22" height="8" rx="2" fill="#FFC857"/><rect x="90" y="121" width="12" height="2" fill="#B8892F"/>
</g>
<g class="cn-moeda" style="animation-delay:0.84s">
<rect x="85" y="108" width="22" height="8" rx="2" fill="#FFC857"/><rect x="90" y="111" width="12" height="2" fill="#B8892F"/>
</g>
<g class="cn-moeda" style="animation-delay:0.96s">
<rect x="85" y="98" width="22" height="8" rx="2" fill="#FFC857"/><rect x="90" y="101" width="12" height="2" fill="#B8892F"/>
</g>
<rect x="29" y="138" width="82" height="2" fill="#3A4A7A"/>
<path class="cn-fluxo" d="M118 96H146" fill="none" stroke="#3A4A7A" stroke-width="2" stroke-dasharray="4 6"/>
<rect x="154" y="54" width="246" height="84" rx="8" fill="#182036" stroke="#2A3552"/>
<path d="M164 62h18v9h-18zM164 75h18v9h-18zM164 88h18v9h-18zM164 101h18v9h-18zM187 62h18v9h-18zM187 75h18v9h-18zM187 88h18v9h-18zM187 101h18v9h-18zM210 62h18v9h-18zM210 75h18v9h-18zM210 88h18v9h-18zM210 101h18v9h-18zM233 62h18v9h-18zM233 75h18v9h-18zM233 88h18v9h-18zM233 101h18v9h-18zM256 62h18v9h-18zM256 75h18v9h-18zM256 88h18v9h-18zM256 101h18v9h-18zM279 62h18v9h-18zM279 75h18v9h-18zM279 88h18v9h-18zM279 101h18v9h-18zM302 62h18v9h-18zM302 75h18v9h-18zM302 88h18v9h-18zM302 101h18v9h-18zM325 62h18v9h-18zM325 75h18v9h-18zM325 88h18v9h-18zM325 101h18v9h-18zM348 62h18v9h-18zM348 75h18v9h-18zM348 88h18v9h-18zM348 101h18v9h-18zM371 62h18v9h-18zM371 75h18v9h-18zM371 88h18v9h-18zM371 101h18v9h-18z" fill="#2A3552"/>
<g class="cn-e2">
<rect x="164" y="62" width="18" height="9" fill="#5B7CFF"/><rect x="164" y="75" width="18" height="9" fill="#7BE0B5"/><rect x="164" y="88" width="18" height="9" fill="#C58BFF"/><rect x="164" y="101" width="18" height="9" fill="#8AA2FF"/>
</g>
<g class="cn-e2" style="animation-delay:0.14s">
<rect x="187" y="62" width="18" height="9" fill="#5B7CFF"/><rect x="187" y="75" width="18" height="9" fill="#7BE0B5"/><rect x="187" y="88" width="18" height="9" fill="#C58BFF"/><rect x="187" y="101" width="18" height="9" fill="#8AA2FF"/>
</g>
<g class="cn-e2" style="animation-delay:0.28s">
<rect x="210" y="62" width="18" height="9" fill="#5B7CFF"/><rect x="210" y="75" width="18" height="9" fill="#7BE0B5"/><rect x="210" y="88" width="18" height="9" fill="#C58BFF"/><rect x="210" y="101" width="18" height="9" fill="#8AA2FF"/>
</g>
<g class="cn-e2" style="animation-delay:0.42s">
<rect x="233" y="62" width="18" height="9" fill="#5B7CFF"/><rect x="233" y="75" width="18" height="9" fill="#7BE0B5"/><rect x="233" y="88" width="18" height="9" fill="#C58BFF"/><rect x="233" y="101" width="18" height="9" fill="#8AA2FF"/>
</g>
<g class="cn-e2" style="animation-delay:0.56s">
<rect x="256" y="62" width="18" height="9" fill="#5B7CFF"/><rect x="256" y="75" width="18" height="9" fill="#7BE0B5"/><rect x="256" y="88" width="18" height="9" fill="#C58BFF"/><rect x="256" y="101" width="18" height="9" fill="#8AA2FF"/>
</g>
<g class="cn-e2" style="animation-delay:0.7s">
<rect x="279" y="62" width="18" height="9" fill="#5B7CFF"/><rect x="279" y="75" width="18" height="9" fill="#7BE0B5"/><rect x="279" y="88" width="18" height="9" fill="#C58BFF"/><rect x="279" y="101" width="18" height="9" fill="#8AA2FF"/>
</g>
<g class="cn-e2" style="animation-delay:0.84s">
<rect x="302" y="62" width="18" height="9" fill="#7BE0B5"/><rect x="302" y="75" width="18" height="9" fill="#C58BFF"/><rect x="302" y="88" width="18" height="9" fill="#8AA2FF"/><rect x="302" y="101" width="18" height="9" fill="#5B7CFF"/>
</g>
<g class="cn-e2" style="animation-delay:0.98s">
<rect x="325" y="62" width="18" height="9" fill="#7BE0B5"/><rect x="325" y="75" width="18" height="9" fill="#C58BFF"/><rect x="325" y="88" width="18" height="9" fill="#8AA2FF"/><rect x="325" y="101" width="18" height="9" fill="#5B7CFF"/>
</g>
<g class="cn-e2" style="animation-delay:1.12s">
<rect x="348" y="62" width="18" height="9" fill="#C58BFF"/><rect x="348" y="75" width="18" height="9" fill="#8AA2FF"/><rect x="348" y="88" width="18" height="9" fill="#5B7CFF"/><rect x="348" y="101" width="18" height="9" fill="#7BE0B5"/>
</g>
<g class="cn-e2" style="animation-delay:1.26s">
<rect x="371" y="62" width="18" height="9" fill="#C58BFF"/><rect x="371" y="75" width="18" height="9" fill="#8AA2FF"/><rect x="371" y="88" width="18" height="9" fill="#5B7CFF"/><rect x="371" y="101" width="18" height="9" fill="#7BE0B5"/>
</g>
<rect class="cn-e3" x="299" y="58" width="47" height="56" rx="3" fill="none" stroke="#FFC857" stroke-width="2"/>
<text x="164" y="130" font-size="10.5" fill="#9AA6C2" text-anchor="start">2014</text>
<text x="317" y="130" font-size="10.5" fill="#FFC857" letter-spacing="-0.5" text-anchor="middle">2020–21</text>
<text x="398" y="130" font-size="10.5" fill="#9AA6C2" letter-spacing="-0.5" text-anchor="end">2023</text>
</svg>`;

const arteTestes = () => `<svg class="cn" role="img" aria-label="Uma moeda é testada, o resultado cai na ponta da curva e um em cada vinte testes dá alarme falso" viewBox="18 40 394 112">
<g class="cn-moedinha">
<circle cx="69" cy="96" r="30" fill="#FFC857"/><circle cx="69" cy="96" r="23" fill="none" stroke="#B8892F" stroke-width="2"/><path d="M64 87h5v-4h5v22h5v5h-15v-5h5v-13h-5z" fill="#14182B"/>
</g>
<path class="cn-fluxo" d="M108 96H140" fill="none" stroke="#3A4A7A" stroke-width="2" stroke-dasharray="4 6"/>
<rect class="cn-e1" x="149" y="126" width="8" height="4" fill="#FF5A47" style="animation-delay:0.6s"/>
<rect class="cn-e1" x="158" y="121" width="8" height="9" fill="#FF5A47" style="animation-delay:0.48s"/>
<rect class="cn-e1" x="167" y="112" width="8" height="18" fill="#5B7CFF" style="animation-delay:0.36s"/>
<rect class="cn-e1" x="176" y="98" width="8" height="32" fill="#5B7CFF" style="animation-delay:0.24s"/>
<rect class="cn-e1" x="185" y="82" width="8" height="48" fill="#5B7CFF" style="animation-delay:0.12s"/>
<rect class="cn-e1" x="194" y="72" width="8" height="58" fill="#5B7CFF"/>
<rect class="cn-e1" x="203" y="82" width="8" height="48" fill="#5B7CFF" style="animation-delay:0.12s"/>
<rect class="cn-e1" x="212" y="98" width="8" height="32" fill="#5B7CFF" style="animation-delay:0.24s"/>
<rect class="cn-e1" x="221" y="112" width="8" height="18" fill="#5B7CFF" style="animation-delay:0.36s"/>
<rect class="cn-e1" x="230" y="121" width="8" height="9" fill="#FF5A47" style="animation-delay:0.48s"/>
<rect class="cn-e1" x="239" y="126" width="8" height="4" fill="#FF5A47" style="animation-delay:0.6s"/>
<rect x="146" y="131" width="104" height="2" fill="#3A4A7A"/>
<path d="M166.5 62V130M229.5 62V130" stroke="#8AA2FF" stroke-width="1.5" stroke-dasharray="3 4"/>
<rect class="cn-cai" x="233" y="66" width="8" height="8" fill="#E9ECF5"/>
<path class="cn-fluxo" d="M256 96H280" fill="none" stroke="#3A4A7A" stroke-width="2" stroke-dasharray="4 6"/>
<rect x="288" y="58" width="112" height="76" rx="8" fill="#182036" stroke="#2A3552"/>
<rect class="cn-e3" x="301" y="66" width="13" height="8" rx="1" fill="#3A4A7A"/>
<rect class="cn-e3" x="320" y="66" width="13" height="8" rx="1" fill="#3A4A7A" style="animation-delay:0.05s"/>
<rect class="cn-e3" x="339" y="66" width="13" height="8" rx="1" fill="#3A4A7A" style="animation-delay:0.1s"/>
<rect class="cn-e3" x="358" y="66" width="13" height="8" rx="1" fill="#3A4A7A" style="animation-delay:0.15s"/>
<rect class="cn-e3" x="377" y="66" width="13" height="8" rx="1" fill="#3A4A7A" style="animation-delay:0.2s"/>
<rect class="cn-e3" x="301" y="78" width="13" height="8" rx="1" fill="#3A4A7A" style="animation-delay:0.25s"/>
<rect class="cn-e3" x="320" y="78" width="13" height="8" rx="1" fill="#3A4A7A" style="animation-delay:0.3s"/>
<rect class="cn-e3" x="339" y="78" width="13" height="8" rx="1" fill="#3A4A7A" style="animation-delay:0.35s"/>
<rect class="cn-e3" x="358" y="78" width="13" height="8" rx="1" fill="#3A4A7A" style="animation-delay:0.4s"/>
<rect class="cn-e3" x="377" y="78" width="13" height="8" rx="1" fill="#3A4A7A" style="animation-delay:0.45s"/>
<rect class="cn-e3" x="301" y="90" width="13" height="8" rx="1" fill="#3A4A7A" style="animation-delay:0.5s"/>
<rect class="cn-e3" x="320" y="90" width="13" height="8" rx="1" fill="#3A4A7A" style="animation-delay:0.55s"/>
<rect class="cn-e3" x="339" y="90" width="13" height="8" rx="1" fill="#3A4A7A" style="animation-delay:0.6s"/>
<rect class="cn-e3" x="358" y="90" width="13" height="8" rx="1" fill="#FF5A47" style="animation-delay:0.65s"/>
<rect class="cn-e3" x="377" y="90" width="13" height="8" rx="1" fill="#3A4A7A" style="animation-delay:0.7s"/>
<rect class="cn-e3" x="301" y="102" width="13" height="8" rx="1" fill="#3A4A7A" style="animation-delay:0.75s"/>
<rect class="cn-e3" x="320" y="102" width="13" height="8" rx="1" fill="#3A4A7A" style="animation-delay:0.8s"/>
<rect class="cn-e3" x="339" y="102" width="13" height="8" rx="1" fill="#3A4A7A" style="animation-delay:0.85s"/>
<rect class="cn-e3" x="358" y="102" width="13" height="8" rx="1" fill="#3A4A7A" style="animation-delay:0.9s"/>
<rect class="cn-e3" x="377" y="102" width="13" height="8" rx="1" fill="#3A4A7A" style="animation-delay:0.95s"/>
<text x="344" y="127" font-size="10.5" fill="#C9D1E8" text-anchor="middle" font-weight="700">1 em 20</text>
</svg>`;

const PROJETOS = [
  {
    slug: 'diario-aberto',
    num: 'PROJ-01',
    fmt: 'NO AR · DEZ/2026',
    nome: 'Diário Aberto',
    frase: "Agente de IA com RAG que responde sobre diários oficiais citando data, página e link.",
    ficha: { problema: "Achar informação em diários oficiais, com a fonte.", papel: "Projeto pessoal, em testes.", resultado: "18 e 19 de 20 fontes certas; 10 de 10 “não encontrei”." },
    tags: ["Python", "FastAPI", "LangGraph", "pgvector", "TypeScript", "AWS"],
    arte: arteDiario,
    destaque: true,
    siteUrl: URL_DIARIO_SITE,
  },
  {
    slug: 'conecta-paraiba',
    num: 'PROJ-02',
    fmt: 'EM EQUIPE · ACELLERAI',
    nome: 'Conecta Paraíba',
    frase: "Canal no WhatsApp que transforma mensagens de cidadãos em pedidos organizados.",
    ficha: { problema: "Organizar os pedidos que cidadãos mandam por mensagem.", papel: "Atuei da IA ao painel web, com fluxos multiagentes e o painel de mapas e indicadores.", formato: "", resultado: "" },
    tags: ["Python", "Multiagentes", "GraphRAG", "LLM"],
    arte: arteConecta,
  },
  {
    slug: 'vibe-check',
    num: 'PROJ-03',
    fmt: 'EM EQUIPE · JUN–AGO/2026',
    nome: 'Vibe Check',
    frase: "Playlists do Spotify para grupos, com peso igual para o gosto de cada pessoa.",
    ficha: { problema: "Recomendações comuns atendem uma pessoa e ignoram o resto do grupo.", papel: "Projetei o motor que concilia os gostos e protege quem seria menos atendido.", formato: "", resultado: "Aplicação completa, do login à playlist criada no Spotify do anfitrião." },
    tags: ["Python", "FastAPI", "PostgreSQL", "React", "Docker", "Ollama"],
    arte: arteVibe,
  },
  {
    slug: 'enem',
    num: 'PROJ-04',
    fmt: 'EM DUPLA · MAR–ABR/2026',
    nome: 'ENEM em dados',
    frase: "Microdados do ENEM de 2019 a 2023, tratados com Pandas.",
    ficha: { problema: "Identificar cedo estudantes com risco de baixo desempenho.", papel: "", formato: "Em dupla.", resultado: "69% de acerto em 2023, ano que o modelo nunca viu." },
    tags: ["Python", "Pandas", "Scikit-learn", "Keras"],
    arte: arteEnem,
  },
  {
    slug: 'musica-e-mente',
    num: 'PROJ-05',
    fmt: 'EM GRUPO',
    nome: 'Música e mente',
    frase: "Hábitos musicais, bem-estar e letras de músicas.",
    ficha: { problema: "", papel: "", formato: "Em grupo.", resultado: "5.726 músicas analisadas, com 8 medidas por letra. É associação, não causa." },
    tags: ["Python", "Pandas", "Scikit-learn", "NLTK", "Gensim"],
    arte: arteMusica,
  },
  {
    slug: 'alzheimer',
    num: 'PROJ-06',
    fmt: 'EM GRUPO · FEV–ABR/2026',
    nome: 'Alzheimer em dados',
    frase: "Relatório de disciplina: 5 modelos em dados OASIS, com e sem diagnóstico.",
    ficha: { problema: "", papel: "", formato: "Em grupo.", resultado: "97% de acurácia com regressão logística, em base pequena. Estudo acadêmico, sem uso médico." },
    tags: ["Python", "Pandas", "Scikit-learn", "SciPy"],
    arte: arteAlzheimer,
  },
  {
    slug: 'mnist',
    num: 'PROJ-07',
    fmt: 'EM DUPLA',
    nome: 'MNIST na mão',
    frase: "3 modelos, 2 características por imagem, para os dígitos 0, 1, 4 e 5.",
    ficha: { problema: "Reconhecer dígitos com modelos programados do zero.", papel: "", formato: "Em dupla.", resultado: "96,86% de acurácia em 1.115 imagens de teste." },
    tags: ["Python", "NumPy", "Pandas", "Scikit-learn"],
    arte: arteMnist,
  },
  {
    slug: 'orcamento-paraiba',
    num: 'PROJ-08',
    fmt: 'EM GRUPO',
    nome: 'Orçamento da Paraíba',
    frase: "Receitas e despesas públicas da Paraíba, ano a ano.",
    ficha: { problema: "Entender para onde foi o dinheiro público de 2014 a 2023.", papel: "", formato: "Em grupo.", resultado: "Setores agrupados por trajetória de investimento e comparação entre anos eleitorais e não eleitorais." },
    tags: ["Python", "Pandas", "SciPy", "Scikit-learn"],
    arte: arteOrcamento,
  },
  {
    slug: 'testes-de-hipoteses',
    num: 'PROJ-09',
    fmt: 'EM DUPLA',
    nome: 'Testes de hipóteses',
    frase: "Implementação e conferência de testes estatísticos de hipóteses.",
    ficha: { problema: "", papel: "", formato: "Em dupla.", resultado: "Testes programados do zero e conferidos com SciPy e Statsmodels." },
    tags: ["Python", "NumPy", "SciPy", "Statsmodels"],
    arte: arteTestes,
  },
];

// Ficha de RPG: só as linhas com fato confirmado no fatos.md. Sem papel informado, mostra o formato (em dupla, em grupo).
const renderFicha = (f) => {
  const linhas = [['PROBLEMA', f.problema], f.papel ? ['MEU PAPEL', f.papel] : ['FORMATO', f.formato], ['RESULTADO', f.resultado]].filter(([, v]) => v);
  return linhas.length ? `<dl class="pcard-ficha">${linhas.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>` : '';
};

const renderCartao = (p) => `
<article class="pcard${p.destaque ? ' pcard-destaque' : ''}">
  <div class="pcard-meta">
    <span class="pcard-num">${p.num}</span>
    <span class="pcard-fmt">${p.fmt}</span>
  </div>
  <div class="arte">${p.arte()}</div>
  <div class="pcard-corpo">
    <h3 class="pcard-tit">${p.nome}</h3>
    <p class="pcard-frase">${p.frase}</p>
    ${renderFicha(p.ficha)}
    ${p.tags.length ? `<ul class="pcard-tags" aria-label="Tecnologias">${p.tags.map(t => `<li>${t}</li>`).join('')}</ul>` : ''}
  </div>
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
    var tl = trilha.getBoundingClientRect().left;
    var tr = trilha.getBoundingClientRect().right;
    var pri = total, ult = 1;
    for(var i=0;i<total;i++){
      var r = cards[i].getBoundingClientRect();
      if(r.left >= tl - 24 && r.right <= tr + 24){
        if(i+1 < pri) pri = i+1;
        if(i+1 > ult) ult = i+1;
      }
    }
    if(pri > ult) { pri = 1; ult = Math.min(2, total); }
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

const paginaPt = ({ api, foto }) => `<!DOCTYPE html>
<html lang="pt-BR">
<head>
${cabeca({
  titulo: 'Micael Toscano · IA, dados e software',
  descricao: 'Portfólio de Micael Toscano: agentes com LLM, RAG, automação de documentos e backend em Python. Estudante de Ciência de Dados e IA na UFPB.',
  caminho: '',
  api,
})}
<link rel="alternate" hreflang="pt-BR" href="${SITE}">
<link rel="alternate" hreflang="en" href="${SITE}en">
<link rel="alternate" hreflang="x-default" href="${SITE}">
<script>
/* Lembra o idioma escolhido. Quem nunca escolheu fica no português. */
(function(){try{var en=document.documentElement.lang==='en',q=localStorage.getItem('idioma');
if(!en&&q==='en'&&!/[?&]pt(=|&|$)/.test(location.search))location.replace('en?v=__V__');}catch(e){}
document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('.idioma a');if(a)try{localStorage.setItem('idioma',a.lang==='en'?'en':'pt')}catch(_){}});})();
</script>
<style>${inicioCss}</style>
</head>
<body>
<div class="pagina">
  <header class="topo">
    <span class="local">micael / profissional</span>
    <div class="topo-dir">
      <nav class="idioma" aria-label="Idioma"><a href="./?v=__V__" hreflang="pt-BR" lang="pt-BR" aria-current="page">PT</a><a href="en?v=__V__" hreflang="en" lang="en">EN</a></nav>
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
          <ul class="attr-tags" aria-label="Tecnologias"><li>LangGraph</li><li>LangChain</li><li>GraphRAG</li><li>Ollama</li></ul>
        </div>
        <div class="attr">
          <div class="attr-topo"><span class="attr-sigla c-eng">ENG</span><span class="attr-nome">Software</span></div>
          <ul class="attr-tags" aria-label="Tecnologias"><li>Python</li><li>FastAPI</li><li>NestJS</li><li>TypeScript</li><li>React</li><li>Pytest</li></ul>
        </div>
        <div class="attr">
          <div class="attr-topo"><span class="attr-sigla c-data">DATA</span><span class="attr-nome">Dados &amp; ML</span></div>
          <ul class="attr-tags" aria-label="Tecnologias"><li>Pandas</li><li>Scikit-learn</li><li>Keras</li><li>Neo4j</li></ul>
        </div>
        <div class="attr">
          <div class="attr-topo"><span class="attr-sigla c-sys">SYS</span><span class="attr-nome">Sistemas</span></div>
          <ul class="attr-tags" aria-label="Tecnologias"><li>PostgreSQL</li><li>SQLAlchemy</li><li>Redis</li><li>Celery</li><li>Docker</li><li>AWS</li><li>Git</li></ul>
        </div>
      </div>

      <div class="rodape-perfil">PT nativo · EN avançado · Remoto ou João Pessoa</div>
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
            <span class="contador" id="contador-projetos">1–2 de 9</span>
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
<script>
(function(){
  function ajustar(v){var r=v.getBoundingClientRect();if(!r.width)return;var s=Math.min(r.width/394,r.height/112);
    v.style.setProperty('--fs',Math.max(10.5,Math.min(16,12/s)).toFixed(2)+'px');}
  var cenas=document.querySelectorAll('svg.cn');
  cenas.forEach(ajustar);
  if(window.ResizeObserver){var ro=new ResizeObserver(function(es){es.forEach(function(e){ajustar(e.target)})});cenas.forEach(function(v){ro.observe(v)});}
})();
</script>
${rodape()}
</body>
</html>`;

const paginaLang = (html, lang) => lang !== 'en' ? html : ingles(html.split(`href="${SITE}"><meta property="og:type"`).join(`href="${SITE}en"><meta property="og:type"`)
  .replace(`<link rel="canonical" href="${SITE}">`, `<link rel="canonical" href="${SITE}en">`)
  .replace(`<meta property="og:url" content="${SITE}">`, `<meta property="og:url" content="${SITE}en">`));

// O seletor PT/EN aponta para "en?v=<versão>" e "./?v=<versão>": a versão muda quando as páginas mudam,
// então o navegador não mostra uma cópia antiga guardada (o GitHub Pages guarda por 10 minutos).
export const inicio = ({ api = '', foto = false, lang = 'pt' } = {}) => {
  const pt = paginaPt({ api, foto });
  const v = createHash('sha256').update(pt).update(paginaLang(pt, 'en')).digest('hex').slice(0, 10);
  return paginaLang(pt, lang).split('__V__').join(v);
};
