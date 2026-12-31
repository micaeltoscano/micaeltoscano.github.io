import {diario,cenaCss} from './cena.mjs';
const G='https://github.com/micaeltoscano/';
const semContrib=s=>s.replace(/\{"v": \d+, "label": "contribuições minhas no código"[^}]*\}, /,'').replace(/repeat\(3(, minmax\(0, 1fr\)\); gap: 14px; ">\s*<sc-for list="\{\{ cv\.stats \}\}")/g,'repeat(2$1');
const id=s=>s;
export const extraCss=`
.bt{height:44px;box-sizing:border-box;display:inline-flex;align-items:center;padding:0 16px;border:1px solid #2A3552;border-radius:10px;background:#121829;color:#E8ECF7!important;font:700 13px 'JetBrains Mono',monospace;text-decoration:none;white-space:nowrap}.bt:hover{border-color:#5B7CFF}.bt.sq{width:44px;padding:0;justify-content:center;font-size:18px}.bt.forte{background:#5B7CFF;border-color:#5B7CFF;color:#0A0D16!important}
.tela{width:1400px!important;transition:width .25s ease}
html.sobre-aberta .tela{width:1600px!important}
.sobre{position:relative;width:150px!important;padding:0!important;overflow:hidden!important;transition:width .25s ease,border-color .15s ease}
html.sobre-aberta .sobre{width:470px!important}
html:not(.sobre-aberta) .sobre:hover{border-color:var(--sobre-cor,#5B7CFF)!important}
.sobre-lombada{width:100%;height:100%;box-sizing:border-box;display:flex;flex-direction:column;align-items:flex-start;justify-content:flex-start;gap:18px;padding:28px 16px 28px 28px;border:0;background:transparent;color:#C5CBE0;font:400 13px 'JetBrains Mono',monospace;cursor:pointer;text-align:left}
.sobre-lombada:focus-visible{outline:2px solid #F4F6FC;outline-offset:-3px;border-radius:15px}
.sobre-cabeca{display:inline-flex;align-items:center;gap:10px;min-height:18px;white-space:nowrap;font:400 13px 'JetBrains Mono',monospace;color:#C5CBE0}
.sobre-cor{width:10px;height:10px;flex-shrink:0}
.sobre-txt{letter-spacing:0;line-height:1}
.sobre-acao,.sobre-fechar{box-sizing:border-box;display:inline-flex;align-items:center;justify-content:center;gap:6px;min-height:36px;padding:0 12px;border:1px solid var(--sobre-cor,#5B7CFF);border-radius:8px;background:#0E1322;color:var(--sobre-cor,#5B7CFF);font:700 12px 'JetBrains Mono',monospace;letter-spacing:1px;line-height:1;white-space:nowrap;transition:background .15s ease,box-shadow .15s ease,border-color .15s ease}
html:not(.sobre-aberta) .sobre:hover .sobre-acao-abrir,.sobre-lombada:focus-visible .sobre-acao-abrir{background:color-mix(in srgb,var(--sobre-cor,#5B7CFF) 16%,#0E1322);box-shadow:0 0 0 1px var(--sobre-cor,#5B7CFF)}
.sobre-acao-fechar{display:none}
.sobre-seta{display:inline-block;font-size:12px;line-height:1}
.sobre-seta-mob{display:none}
html.sobre-aberta .sobre-lombada{display:none}
.sobre-corpo{display:none;width:468px;min-height:100%;box-sizing:border-box;padding:28px;flex-direction:column;opacity:0;transition:opacity .15s ease}
html.sobre-aberta .sobre-corpo{display:flex;flex:1;opacity:1;overflow-y:auto;transition:opacity .2s ease .08s}
.sobre-topo{min-height:36px;margin:-9px 0 -9px}
.sobre-fechar{margin-left:auto;cursor:pointer}
.sobre-fechar:hover{background:color-mix(in srgb,var(--sobre-cor,#5B7CFF) 16%,#0E1322);box-shadow:0 0 0 1px var(--sobre-cor,#5B7CFF)}
.sobre-fechar:focus-visible{outline:2px solid #F4F6FC;outline-offset:2px}
@media (prefers-reduced-motion:reduce){.tela,.sobre,.sobre-corpo,.sobre-acao,.sobre-fechar{transition:none!important}}
.mono{font:13px 'JetBrains Mono',monospace;color:#A8B0C9}
@media (max-width:1099px){.migalha{display:none}.topo{flex-wrap:wrap}
.tela,html.sobre-aberta .tela{width:auto!important;transition:none!important}
.sobre,html.sobre-aberta .sobre{order:2;width:100%!important;height:auto!important;padding:0!important;transition:none!important}
.sobre-lombada,html.sobre-aberta .sobre-lombada{display:flex;flex-direction:row;align-items:center;justify-content:space-between;gap:12px;width:100%;height:auto;min-height:56px;padding:6px 12px 6px 18px}
.sobre-acao{min-height:44px;padding:0 14px}
.sobre-seta-desk{display:none}
.sobre-seta-mob{display:inline-block}
html:not(.sobre-aberta) .sobre-acao-abrir{display:inline-flex}
html:not(.sobre-aberta) .sobre-acao-fechar{display:none}
html.sobre-aberta .sobre-lombada{border-bottom:1px solid #2A3552}
html.sobre-aberta .sobre-acao-abrir{display:none}
html.sobre-aberta .sobre-acao-fechar{display:inline-flex}
.sobre-corpo{width:100%;min-height:0;padding:18px 20px 22px}
html.sobre-aberta .sobre-corpo{display:flex;opacity:1;overflow:visible}
.sobre-corpo>div[style*="margin-top: auto"]{padding-top:16px}
.sobre-topo{display:none!important}
.sobre h1{font-size:38px!important}.palco{padding:18px!important;overflow:hidden!important;min-height:0}.palco h2{font-size:30px!important;line-height:34px!important}
.caps{height:auto!important;gap:6px!important}.caps>div>div:first-child{display:none!important}.caps button{padding:0!important;text-align:center!important;font-size:0!important;height:44px!important}.caps button b{font-size:14px}
.guia{height:auto!important;flex-wrap:wrap;gap:10px!important;position:sticky;bottom:0;background:#0A0D16;padding:10px 0;z-index:5}.guia>div:first-child{display:none!important}.guia>div:nth-child(2){flex:1 0 100%!important;padding:12px 16px!important}.guia>div:nth-child(2)>span{display:none}.guia p{font-size:15px!important;line-height:21px!important}.guia>div:last-child{width:100%!important;flex-direction:row-reverse!important}.guia button{flex:1;height:48px!important}
.palco button{min-height:44px}}`;
const chs=[
{label:'Oi',speech:'Oi! Esse é o Diário Aberto: você pergunta, ele procura nos diários oficiais e mostra de onde tirou a resposta. Aperta PRÓXIMO!',scene:{kind:'hero',titleA:'Bem-vindo ao ',titleB:'Diário Aberto.',lead:'Um agente de IA que responde perguntas sobre diários oficiais de municípios brasileiros, sempre com a data, a página e o link da fonte.',stops:['Por que ele existe','Os três chefões','Teste você mesmo','O caminho da pergunta','O que a avaliação mostrou'],chips:[{t:'No ar, em versão de testes',c:'#7FD6B2'},{t:'Projeto pessoal, código aberto',c:'#FF9A8C'},{t:'Publicado na AWS',c:'#8AB8FF'}]}},
{label:'A ideia',speech:'Concurso, licitação, decreto: tudo sai no diário oficial. O difícil é achar.',scene:{kind:'story',title:'Está tudo lá, mas quem lê?',lead:'O diário oficial é público. Encontrar uma informação dentro dele é outra história.',quote:'Se não está no diário, ele diz que não encontrou.',beats:[{ic:'M5 3 H15 L19 7 V21 H5 Z M8 10 H16 M8 14 H16 M8 18 H13',t:'PDFs compridos',d:'Cada edição tem muitas páginas, e o texto não foi feito para ser pesquisado.'},{ic:'M4 5 H20 V16 H11 L6 20 V16 H4 Z',t:'Pergunta normal',d:'A pessoa escreve do jeito dela, com erro de digitação e tudo.'},{ic:'M4 12 L9 17 L20 6',t:'Fonte à vista',d:'Toda resposta traz a data, a página e o link, para conferir no original.'}]}},
{label:'Os desafios',speech:'Três chefões entre a pergunta e uma resposta confiável. Enfrenta cada um!',scene:{kind:'boss',title:'Três chefões',lead:'O maior risco de uma IA aqui é inventar. Quase tudo no projeto existe para impedir isso.',bosses:[{name:'A Invenção',c:'#FF5A47',prob:'Um modelo de linguagem pode escrever algo convincente que não está em documento nenhum.',win:'O modelo precisa copiar a frase do diário que apoia a resposta, e o código confere se ela existe mesmo no trecho.'},{name:'O Lugar Errado',c:'#5B9BFF',prob:'Cidade com erro de digitação, apelido, duas cidades com o mesmo nome.',win:'Quem resolve o lugar é o código, antes de o modelo entrar na conversa.'},{name:'A Conta',c:'#F2C14E',prob:'Cada pergunta feita ao modelo custa dinheiro, e o site é aberto.',win:'Existe um teto de gasto por dia. Quando ele acaba, o site avisa e responde só com a lista de editais feita pelo código.'}]}},
{label:'Na prática',speech:'Você é o código que confere. Escolhe uma frase que a IA disse ter copiado e vê se ela está mesmo no diário.',scene:{kind:'sim',title:'Teste você mesmo: a frase existe?',lead:'Escolhe a frase que a IA diz ter copiado. O código procura ela no trecho, letra por letra.'}},
{label:'O caminho',speech:'Da pergunta até a resposta são cinco passos. Clica em cada um.',scene:{kind:'flow',title:'Como funciona, sem jargão',lead:'Cinco passos entre a pergunta e a resposta com fonte.',steps:[{t:'Pergunta',d:'A pessoa pergunta no site. O sistema entende a cidade, o estado e a data.'},{t:'Busca',d:'Ele procura nos trechos guardados por significado e por palavra, ao mesmo tempo (pgvector no PostgreSQL).'},{t:'Leitura',d:'O agente, feito com LangGraph, lê os trechos e copia a frase que responde à pergunta.'},{t:'Conferência',d:'O código confere se a frase existe, e uma segunda leitura confirma se ela traz o dado pedido.'},{t:'Resposta',d:'Sai a resposta com data, página e link. Sem apoio no texto, ele diz que não encontrou.'}]}},
{label:'A avaliação',speech:'Fiz 30 perguntas ao site publicado e conferi com o PDF na mão. Clica em cada linha.',scene:{kind:'metrics',title:'O que a avaliação mostrou',lead:'30 perguntas com gabarito conferido no PDF: 20 com resposta e 10 sem.',rows:[{label:'Achou a fonte certa',display:'18 de 20',value:.9,note:'Foram duas rodadas seguidas, com 18 e 19 acertos em 20. Aqui está a menor.',c:'#FF9A8C'},{label:'Disse "não encontrei" quando não havia resposta',display:'10 de 10',value:1,note:'Nas dez perguntas sem resposta nos diários, ele não inventou nenhuma.',c:'#7FD6B2'}],caveat:'As melhorias foram feitas olhando os erros destas mesmas perguntas. Em perguntas novas, o acerto tende a ser menor: medir isso é o próximo passo. Resultado de 31/12/2026.'}},
{label:'Fim',speech:'Valeu por chegar até aqui! O site está no ar: faz uma pergunta sobre a sua cidade.',scene:{kind:'end',title:'Agora é a sua vez.',lead:'O projeto em três linhas.',tiles:[{k:'O PROBLEMA',v:'O diário oficial é público, mas achar algo nele é difícil.',c:'#FF9A8C'},{k:'O QUE EU FIZ',v:'Coleta, busca, agente de IA, API, site e publicação na nuvem.',c:'#8AB8FF'},{k:'O RESULTADO',v:'Um site no ar que responde com data, página e link da fonte.',c:'#7FD6B2'}]}}];
const simTpl=`<!-- SIM -->
<sc-if value="{{ s.isSim }}">
<div style="flex: 1; display: flex; gap: 22px; margin-top: 18px; min-height: 0">
<div style="width: 440px; flex-shrink: 0; display: flex; flex-direction: column; gap: 10px">
<div style="font-family: 'JetBrains Mono', monospace; font-size: 12px; color: #A8B0C9">A IA disse que copiou:</div>
<sc-for list="{{ dqBtns }}" as="b">
<button onClick="{{ b.pick }}" aria-pressed="{{ b.on }}" style="min-height: 76px; text-align: left; padding: 12px 16px; border-radius: 12px; border: 2px solid {{b.bd}}; background: {{b.bg}}; color: #E8ECF7; font-family: 'Instrument Sans', sans-serif; font-size: 16px; line-height: 23px; cursor: pointer">“{{ b.t }}”</button>
</sc-for>
<div aria-live="polite" style="margin-top: auto; border: 1px solid {{dqC}}; border-radius: 12px; padding: 14px 16px; background: #0E1322"><div style="font-family: 'Pixelify Sans', sans-serif; font-weight: 700; font-size: 22px; color: {{dqC}}">{{ dqT }}</div><p style="margin: 4px 0 0; font-size: 15px; line-height: 21px; color: #DDE2F0">{{ dqD }}</p></div>
</div>
<div style="flex: 1; min-width: 0; box-sizing: border-box; background: #E9ECF5; border-radius: 6px; padding: 24px 28px; color: #1B2033; display: flex; flex-direction: column; gap: 14px">
<div style="display: flex; justify-content: space-between; border-bottom: 3px solid #1B2033; padding-bottom: 10px; font-family: 'Pixelify Sans', sans-serif; font-weight: 700; font-size: 22px"><span>DIÁRIO OFICIAL</span><span>pág. 7</span></div>
<p style="margin: 0; font-size: 19px; line-height: 31px">{{ dqA }}<mark style="background: #FFC857; color: #1B2033; padding: 2px 0">{{ dqM }}</mark>{{ dqZ }}</p>
<div style="margin-top: auto; font-family: 'JetBrains Mono', monospace; font-size: 12px; line-height: 18px; color: #4A5068">Trecho e cidade inventados para esta demonstração. A regra é a mesma do projeto.</div>
</div>
</div>
</sc-if>

`;
const simJs=`simVals() {
    var self = this, st = this.state;
    var doc = 'O Município de Vila Exemplo torna público o Edital nº 12, para contratação de professores. São oferecidas 40 vagas. As inscrições vão de 5 a 20 de março, somente pela internet. A prova será aplicada no dia 14 de abril.';
    var ops = ['As inscrições vão de 5 a 20 de março, somente pela internet.', 'As inscrições custam R$ 50,00 para nível superior.', 'São oferecidas 40 vagas.'];
    var q = ops[st.dq], at = q ? doc.indexOf(q) : -1, nada = st.dq < 0, ok = at >= 0;
    return {
      dqBtns: ops.map(function (t, i) { var on = i === st.dq; return { t: t, on: on, bd: on ? '#5B9BFF' : '#2A3552', bg: on ? '#1A1F3F' : '#0E1322', pick: function () { self.setState({ dq: i }); } }; }),
      dqA: ok ? doc.slice(0, at) : doc, dqM: ok ? q : '', dqZ: ok ? doc.slice(at + q.length) : '',
      dqC: nada ? '#A8B0C9' : ok ? '#7FD6B2' : '#FF8A7A', dqT: nada ? 'Esperando uma frase' : ok ? 'Frase encontrada' : 'Frase não existe',
      dqD: nada ? 'Clica em uma das três frases acima.' : ok ? 'Ela está no trecho. A resposta pode seguir, com a página 7 como fonte.' : 'O diário não fala em valor. A resposta é barrada antes de chegar à pessoa.'
    };
  }
`;
const sobre=(o)=>s=>{const li=[...s.matchAll(/<li style="display: flex; gap: 10px; font-size: 13\.5px[\s\S]*?<\/li>/g)].map(m=>m[0]);
 const sp=s.match(/<span style="height: 26px; display: inline-flex[^>]*>Python<\/span>/)[0];
 const ini=s.indexOf(li[0]),fim=s.indexOf(li.at(-1))+li.at(-1).length;
 s=s.slice(0,ini)+o.fiz.map(t=>li[0].replace(/<span>[^<]*<\/span><\/li>/,`<span>${t}</span></li>`)).join('\n')+s.slice(fim);
 return s.replace(/(<span style="height: 26px; display: inline-flex[^>]*>[^<]*<\/span>\s*)+/,o.stack.map(t=>sp.replace('Python',t)).join('\n'))};
export const tours=[
{slug:'diario-aberto',from:'Enem',name:'Diário Aberto',formato:'pessoal',desc:'Agente de IA que responde perguntas sobre diários oficiais e mostra data, página e link da fonte.',links:[['Abrir o site','https://micaeltoscano.github.io/diario-aberto/','forte'],['Código',G+'diario-aberto']],
 edit(s){ s=sobre({fiz:['Coleta diária dos diários e divisão em trechos','Busca que junta significado e palavra exata','Agente que confere a própria citação','API, site e publicação na AWS'],stack:['Python','FastAPI','LangGraph','pgvector','PostgreSQL','AWS Bedrock','TypeScript','Docker']})(s);
  s=s.replace(/chapters\(\) \{ return \[.*\]; \}/,()=>`chapters() { return ${JSON.stringify(chs).replace(/"kind":/g,'"kind": ')}; }`);
  s=s.replace(/<!-- SIM -->[\s\S]*?(?=<!-- END -->)/,()=>simTpl).replace(/simVals\(\) \{[\s\S]*?\n  \}\n/,()=>simJs).replace("{ sp: 'rand' }",'{ dq: -1 }');
  s=s.replace(/<!-- CUSTOM -->[\s\S]*?(?=<!-- SIM -->)/,'');
  s=s.replace(/<svg role="img" aria-label="Distribuição de notas[\s\S]*?<\/svg>/,()=>diario(560,160));
  for(const [a,b] of [['#F2C14E','#FF7A6A'],['#9A7A28','#A8423A'],['#F7D27E','#FF9A8C'],['#3A2F12','#33191E'],['#7D6320','#7A2A20']]) s=s.replace(new RegExp(a,'gi'),b);
  return s.replace(/"c":"#FF7A6A","prob":"Cada/,'"c":"#F2C14E","prob":"Cada').replace('</style>',cenaCss+'</style>') },
 rep:[['>ENEM em dados<','>Diário Aberto<'],['O que a realidade de cada estudante diz sobre o desempenho e a presença no ENEM.','Perguntas em português comum, respostas com a fonte do diário oficial.'],['mar → abr/2026','dez/2026'],['Renda, escola, família: dá pra prever o desempenho no ENEM a partir disso? Estudei cinco anos de dados oficiais para entender essa relação e testar se a previsão funciona até num ano novo.','Concursos, licitações e decretos saem no diário oficial, em PDFs difíceis de pesquisar. O Diário Aberto deixa qualquer pessoa perguntar e conferir a resposta na página original.'],['github.com/micaeltoscano/ENEM-Classification-Performance-Absenteeism','micaeltoscano.github.io/diario-aberto']]},
{slug:'conecta-paraiba',from:'Conecta',name:'Conecta Paraíba',formato:'equipe, AcellerAI',desc:'Canal no WhatsApp em que o cidadão faz um pedido e acompanha pelo protocolo.',links:[],edit:semContrib},
{slug:'vibe-check',from:'Vibe',name:'Vibe Check',formato:'equipe',desc:'Playlists do Spotify em que o gosto do grupo inteiro conta.',links:[['Código',G+'group-music-recommender']],edit:semContrib,rep:[['Projeto pessoal, código aberto','Projeto em equipe, código aberto']]},
{slug:'enem',from:'Enem',name:'ENEM em dados',formato:'dupla',desc:'O que a realidade de cada estudante diz sobre desempenho e presença no ENEM.',links:[['Código',G+'ENEM-Classification-Performance-Absenteeism']],edit:id,rep:[['Projeto acadêmico, código aberto','Projeto acadêmico em dupla, código aberto']]},
{slug:'musica-e-mente',from:'Musica',name:'Música e mente',formato:'grupo',desc:'Hábitos musicais, bem-estar e letras de música transformadas em números.',links:[['Código',G+'Music-and-Mental-Health-Analysis']],edit:s=>s.replace(/\{"v": \d+, "label": "contribuições minhas no código"/,'{"v": 5726, "label": "músicas analisadas"').replace(/"v": 6, "label": "medidas diferentes/,'"v": 8, "label": "medidas diferentes'),rep:[['Projeto acadêmico, código aberto','Projeto acadêmico em grupo, código aberto'],['"v": 5726'],['"v": 8, "label": "medidas']].map(([a,b])=>[a,b??a])},
{slug:'alzheimer',from:'Alz',name:'Alzheimer em dados',formato:'grupo',desc:'Cinco modelos e quatro métodos de ajuste comparados em dados de pesquisa.',links:[['Código',G+'Alzheimer-ML-Optimization-Study']],edit:id,rep:[['O estudo virou artigo! Olha o resumo e os destaques.','O relatório ficou pronto! Olha o resumo e os destaques.'],['O estudo virou artigo','O relatório do estudo'],['O artigo','O relatório'],['indo para quatro classes','indo para duas classes'],[' M212 71 H218 M212 105 H218',''],['<rect x="218" y="58" width="54" height="26" rx="3" fill="none" stroke="#7FD6B2" stroke-width="1.5"></rect><rect x="258" y="67" width="8" height="8" fill="#7FD6B2"></rect>',''],['<rect x="218" y="92" width="54" height="26" rx="3" fill="none" stroke="#F2C14E" stroke-width="1.5"></rect><rect x="258" y="101" width="8" height="8" fill="#F2C14E"></rect>',''],['<rect class="t1" x="76" y="84" width="8" height="8" fill="#7FD6B2" style="animation-delay: 0.8s"></rect><rect class="t2" x="76" y="84" width="8" height="8" fill="#F2C14E" style="animation-delay: 1.6s"></rect>',''],['<text x="224" y="74">C1</text><text x="224" y="108">C2</text>',''],['>C0<','>SEM<'],['>C3<','>COM<']]},
{slug:'mnist',from:'Mnist',name:'MNIST na mão',formato:'dupla',desc:'Três modelos programados do zero para reconhecer números escritos à mão.',links:[['Código',G+'MNIST-Digit-Classification-Linear-Models']],edit:id,rep:[['Projeto acadêmico, código aberto','Projeto acadêmico em dupla, código aberto']]},
{slug:'orcamento-paraiba',from:'Orc',name:'Orçamento da Paraíba',formato:'grupo',desc:'Dez anos de receitas e despesas públicas em gráficos fáceis de ler.',links:[['Código',G+'Paraiba-Public-Budget-Analysis']],edit:id},
{slug:'testes-de-hipoteses',from:'Test',name:'Testes de hipóteses',formato:'dupla',desc:'Seis testes estatísticos programados do zero e comparados com o SciPy.',links:[['Código',G+'Statistical-Hypothesis-Testing']],edit:id,rep:[['Projeto acadêmico, código aberto','Projeto acadêmico em dupla, código aberto']]}
];
