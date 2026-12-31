(() => {
  'use strict';

  const LIMITE_PERGUNTA = 500;
  const LIMITE_HISTORICO_QTD = 6;
  const LIMITE_HISTORICO_TEXTO = 1000;
  const TIMEOUT_SAUDE_MS = 5000;
  const TIMEOUT_PERGUNTA_MS = 30000;

  const EN = (document.documentElement.lang || '').toLowerCase().startsWith('en');

  const T = {
    pt: {
      sugestoes: [
        'O que o Micael faz hoje?',
        'Qual é o projeto principal dele?',
        'Com quais ferramentas ele trabalha?',
        'Ele está procurando vaga?',
      ],
      avisoIA: 'Respostas geradas por IA a partir de documentos do Micael. Podem conter erros.',
      erroGenerico: 'Não consegui obter uma resposta agora. Tente novamente em instantes.',
      limitePadrao: 'O limite de perguntas foi atingido por agora. Tente novamente mais tarde.',
      papelAssistente: 'Assistente de IA',
      papelUsuario: 'Você',
      papelAviso: 'Aviso',
      papelErro: 'Erro',
      fontePrefixo: 'Fonte: ',
      tentarDeNovo: 'Tentar de novo',
      carregando: 'procurando nos documentos…',
      subtitulo: 'Assistente de IA do Micael',
      fecharChat: 'Fechar chat',
      sugestoesTitulo: 'Perguntas sugeridas:',
      suaPergunta: 'Sua pergunta',
      placeholder: 'Pergunte sobre projetos, experiência ou ferramentas…',
      enviar: 'Enviar',
      dica: 'Enter envia · Shift+Enter quebra linha',
    },
    en: {
      sugestoes: [
        'What does Micael do today?',
        'What is his main project?',
        'Which tools does he work with?',
        'Is he looking for a job?',
      ],
      avisoIA: "AI-generated answers based on Micael's documents. They may contain mistakes.",
      erroGenerico: "I couldn't get an answer right now. Please try again in a moment.",
      limitePadrao: 'The question limit has been reached for now. Please try again later.',
      papelAssistente: 'AI assistant',
      papelUsuario: 'You',
      papelAviso: 'Notice',
      papelErro: 'Error',
      fontePrefixo: 'Source: ',
      tentarDeNovo: 'Try again',
      carregando: 'searching the documents…',
      subtitulo: "Micael's AI assistant",
      fecharChat: 'Close chat',
      sugestoesTitulo: 'Suggested questions:',
      suaPergunta: 'Your question',
      placeholder: 'Ask about projects, experience or tools…',
      enviar: 'Send',
      dica: 'Enter sends · Shift+Enter adds a line',
    },
  };

  const TXT = T[EN ? 'en' : 'pt'];

  const historico = [];
  let apiBase = '';
  let elementos = null;
  let ultimoBotao = null;
  let aberto = false;
  let enviando = false;
  let jaPerguntou = false;

  function obterApiBase() {
    const meta = document.querySelector('meta[name="micael-api"]');
    if (!meta) return '';
    const valor = (meta.getAttribute('content') || '').trim().replace(/\/+$/, '');
    if (!valor) return '';
    if (!/^https?:\/\//i.test(valor)) return '';
    return valor;
  }

  function fetchComLimite(url, opcoes, tempoMs) {
    const controlador = typeof AbortController === 'function' ? new AbortController() : null;
    const timer = controlador ? setTimeout(() => controlador.abort(), tempoMs) : null;
    const cfg = Object.assign({}, opcoes);
    if (controlador) cfg.signal = controlador.signal;
    return fetch(url, cfg).finally(() => {
      if (timer) clearTimeout(timer);
    });
  }

  function criar(tag, classe, texto) {
    const el = document.createElement(tag);
    if (classe) el.className = classe;
    if (texto !== undefined && texto !== null) el.textContent = String(texto);
    return el;
  }

  function rolarParaFim() {
    if (!elementos) return;
    elementos.corpo.scrollTop = elementos.corpo.scrollHeight;
  }

  function atualizarContador() {
    if (!elementos) return;
    elementos.contador.textContent = elementos.campo.value.length + '/' + LIMITE_PERGUNTA;
  }

  function ajustarAlturaCampo() {
    if (!elementos) return;
    elementos.campo.style.height = 'auto';
    const prox = Math.min(Math.max(elementos.campo.scrollHeight, 44), 120);
    elementos.campo.style.height = prox + 'px';
  }

  function definirEnviando(ativo) {
    enviando = ativo;
    if (!elementos) return;
    elementos.enviar.disabled = ativo;
    elementos.enviar.setAttribute('aria-busy', ativo ? 'true' : 'false');
    elementos.campo.disabled = ativo;
    const botoesSugestao = elementos.sugestoes.querySelectorAll('button');
    for (let i = 0; i < botoesSugestao.length; i++) {
      botoesSugestao[i].disabled = ativo;
    }
    const botoesTentar = elementos.lista.querySelectorAll('.chat-tentar');
    for (let i = 0; i < botoesTentar.length; i++) {
      botoesTentar[i].disabled = ativo;
    }
  }

  function esconderSugestoes() {
    if (!jaPerguntou && elementos) {
      jaPerguntou = true;
      elementos.sugestoes.hidden = true;
    }
  }

  function adicionarMensagem(papel, texto, opcoes) {
    const opts = opcoes || {};
    let classe = 'chat-msg chat-msg-assistente';
    let rotulo = TXT.papelAssistente;

    if (papel === 'usuario') {
      classe = 'chat-msg chat-msg-usuario';
      rotulo = TXT.papelUsuario;
    } else if (papel === 'aviso') {
      classe = 'chat-msg chat-msg-aviso';
      rotulo = TXT.papelAviso;
    } else if (papel === 'erro') {
      classe = 'chat-msg chat-msg-erro';
      rotulo = TXT.papelErro;
    }

    const item = criar('div', classe);
    item.appendChild(criar('span', 'chat-papel', rotulo));
    item.appendChild(criar('p', 'chat-msg-texto', texto));

    if (Array.isArray(opts.fontes) && opts.fontes.length > 0) {
      const boxFontes = criar('div', 'chat-fontes');
      for (let i = 0; i < opts.fontes.length; i++) {
        const titulo = String(opts.fontes[i] || '').trim();
        if (titulo) {
          boxFontes.appendChild(criar('span', 'chat-fonte', TXT.fontePrefixo + titulo));
        }
      }
      if (boxFontes.childNodes.length > 0) {
        item.appendChild(boxFontes);
      }
    }

    if (typeof opts.aoTentar === 'function') {
      const btnTentar = criar('button', 'chat-tentar', TXT.tentarDeNovo);
      btnTentar.type = 'button';
      btnTentar.addEventListener('click', () => {
        if (enviando) return;
        item.remove();
        opts.aoTentar();
      });
      item.appendChild(btnTentar);
    }

    elementos.lista.appendChild(item);
    rolarParaFim();
    return item;
  }

  function mostrarCarregando() {
    const box = criar('div', 'chat-carregando');
    const pontos = criar('span', 'chat-pontos');
    pontos.setAttribute('aria-hidden', 'true');
    for (let i = 0; i < 3; i++) {
      pontos.appendChild(criar('span', 'chat-ponto'));
    }
    box.appendChild(pontos);
    box.appendChild(document.createTextNode(TXT.carregando));
    elementos.lista.appendChild(box);
    rolarParaFim();
    return box;
  }

  function montarHistoricoEnvio() {
    const recentes = historico.slice(-LIMITE_HISTORICO_QTD);
    return recentes.map((item) => ({
      papel: item.papel,
      texto: String(item.texto || '').slice(0, LIMITE_HISTORICO_TEXTO),
    }));
  }

  function registrarHistorico(papel, texto) {
    historico.push({
      papel: papel,
      texto: String(texto || '').slice(0, LIMITE_HISTORICO_TEXTO),
    });
    if (historico.length > LIMITE_HISTORICO_QTD * 2) {
      historico.splice(0, historico.length - LIMITE_HISTORICO_QTD * 2);
    }
  }

  async function enviarPergunta(textoBruto, opcoes) {
    if (enviando) return;
    const opts = opcoes || {};
    const pergunta = String(textoBruto || '').trim().slice(0, LIMITE_PERGUNTA);
    if (!pergunta) return;

    esconderSugestoes();

    if (!opts.reenvio) {
      adicionarMensagem('usuario', pergunta);
      if (elementos) {
        elementos.campo.value = '';
        atualizarContador();
        ajustarAlturaCampo();
      }
    }

    const historicoEnvio = montarHistoricoEnvio();
    const carregando = mostrarCarregando();
    definirEnviando(true);

    try {
      const resposta = await fetchComLimite(
        apiBase + '/perguntas',
        {
          method: 'POST',
          headers: {
            'content-type': 'application/json',
          },
          body: JSON.stringify({
            pergunta: pergunta,
            historico: historicoEnvio,
            idioma: EN ? 'en' : 'pt',
          }),
        },
        TIMEOUT_PERGUNTA_MS
      );

      let dados = null;
      try {
        dados = await resposta.json();
      } catch (_) {
        dados = null;
      }

      carregando.remove();

      if (resposta.status === 429) {
        const msgLimite =
          !EN && dados && typeof dados.erro === 'string' && dados.erro.trim()
            ? dados.erro.trim()
            : TXT.limitePadrao;
        adicionarMensagem('aviso', msgLimite);
        return;
      }

      if (!resposta.ok || !dados || typeof dados.resposta !== 'string') {
        adicionarMensagem('erro', TXT.erroGenerico, {
          aoTentar: () => enviarPergunta(pergunta, { reenvio: true }),
        });
        return;
      }

      const textoResposta = dados.resposta;
      const fontes = Array.isArray(dados.fontes) ? dados.fontes : [];

      adicionarMensagem('assistente', textoResposta, { fontes: fontes });
      registrarHistorico('usuario', pergunta);
      registrarHistorico('assistente', textoResposta);
    } catch (_) {
      carregando.remove();
      adicionarMensagem('erro', TXT.erroGenerico, {
        aoTentar: () => enviarPergunta(pergunta, { reenvio: true }),
      });
    } finally {
      definirEnviando(false);
      if (aberto && elementos && !elementos.campo.disabled) {
        elementos.campo.focus();
      }
    }
  }

  function elementosFocaveis() {
    if (!elementos) return [];
    const seletor = 'button:not([disabled]), textarea:not([disabled]), [href], input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';
    const todos = elementos.painel.querySelectorAll(seletor);
    const visiveis = [];
    for (let i = 0; i < todos.length; i++) {
      const el = todos[i];
      if (el.hidden) continue;
      if (el.offsetParent === null && el !== document.activeElement) continue;
      visiveis.push(el);
    }
    return visiveis;
  }

  function tratarTeclado(evento) {
    if (!aberto) return;

    if (evento.key === 'Escape') {
      evento.preventDefault();
      fecharChat();
      return;
    }

    if (evento.key === 'Tab') {
      const focaveis = elementosFocaveis();
      if (focaveis.length === 0) {
        evento.preventDefault();
        return;
      }
      const primeiro = focaveis[0];
      const ultimo = focaveis[focaveis.length - 1];
      const atual = document.activeElement;

      if (evento.shiftKey) {
        if (atual === primeiro || !elementos.painel.contains(atual)) {
          evento.preventDefault();
          ultimo.focus();
        }
      } else if (atual === ultimo || !elementos.painel.contains(atual)) {
        evento.preventDefault();
        primeiro.focus();
      }
    }
  }

  function construirInterface() {
    if (elementos) return;

    const fundo = criar('div', 'chat-fundo');
    fundo.hidden = true;

    const painel = criar('div', 'chat-painel');
    painel.setAttribute('role', 'dialog');
    painel.setAttribute('aria-modal', 'true');
    painel.setAttribute('aria-labelledby', 'chat-titulo');

    // Cabeçalho
    const cabecalho = criar('div', 'chat-cabecalho');
    const tituloGrupo = criar('div', 'chat-titulo-grupo');
    const titulo = criar('h2', 'chat-titulo', 'chat.sh');
    titulo.id = 'chat-titulo';
    const subtitulo = criar('p', 'chat-subtitulo', TXT.subtitulo);
    tituloGrupo.appendChild(titulo);
    tituloGrupo.appendChild(subtitulo);

    const btnFechar = criar('button', 'chat-fechar', '×');
    btnFechar.type = 'button';
    btnFechar.setAttribute('aria-label', TXT.fecharChat);
    btnFechar.addEventListener('click', fecharChat);

    cabecalho.appendChild(tituloGrupo);
    cabecalho.appendChild(btnFechar);

    // Aviso fixo
    const aviso = criar('p', 'chat-aviso', TXT.avisoIA);

    // Corpo com lista aria-live e sugestões
    const corpo = criar('div', 'chat-corpo');
    const lista = criar('div', 'chat-lista');
    lista.setAttribute('aria-live', 'polite');
    lista.setAttribute('aria-relevant', 'additions text');

    const sugestoes = criar('div', 'chat-sugestoes');
    sugestoes.appendChild(criar('p', 'chat-sugestoes-titulo', TXT.sugestoesTitulo));
    for (let i = 0; i < TXT.sugestoes.length; i++) {
      const textoSug = TXT.sugestoes[i];
      const btnSug = criar('button', 'chat-sugestao', textoSug);
      btnSug.type = 'button';
      btnSug.addEventListener('click', () => {
        enviarPergunta(textoSug);
      });
      sugestoes.appendChild(btnSug);
    }

    corpo.appendChild(lista);
    corpo.appendChild(sugestoes);

    // Formulário
    const form = criar('form', 'chat-form');
    const rotuloLinha = criar('div', 'chat-rotulo-linha');
    const rotulo = criar('label', 'chat-rotulo', TXT.suaPergunta);
    rotulo.setAttribute('for', 'chat-campo');
    const contador = criar('span', 'chat-contador', '0/' + LIMITE_PERGUNTA);
    contador.setAttribute('aria-live', 'off');
    rotuloLinha.appendChild(rotulo);
    rotuloLinha.appendChild(contador);

    const entradaLinha = criar('div', 'chat-entrada-linha');
    const campo = criar('textarea', 'chat-campo');
    campo.id = 'chat-campo';
    campo.name = 'pergunta';
    campo.rows = 2;
    campo.maxLength = LIMITE_PERGUNTA;
    campo.placeholder = TXT.placeholder;

    const enviar = criar('button', 'chat-enviar', TXT.enviar);
    enviar.type = 'submit';

    entradaLinha.appendChild(campo);
    entradaLinha.appendChild(enviar);

    const dica = criar('p', 'chat-dica', TXT.dica);

    form.appendChild(rotuloLinha);
    form.appendChild(entradaLinha);
    form.appendChild(dica);

    campo.addEventListener('input', () => {
      atualizarContador();
      ajustarAlturaCampo();
    });

    campo.addEventListener('keydown', (evento) => {
      if (evento.key === 'Enter' && !evento.shiftKey && !evento.isComposing) {
        evento.preventDefault();
        enviarPergunta(campo.value);
      }
    });

    form.addEventListener('submit', (evento) => {
      evento.preventDefault();
      enviarPergunta(campo.value);
    });

    painel.appendChild(cabecalho);
    painel.appendChild(aviso);
    painel.appendChild(corpo);
    painel.appendChild(form);
    fundo.appendChild(painel);

    fundo.addEventListener('click', (evento) => {
      if (evento.target === fundo) fecharChat();
    });

    document.body.appendChild(fundo);

    elementos = {
      fundo: fundo,
      painel: painel,
      corpo: corpo,
      lista: lista,
      sugestoes: sugestoes,
      campo: campo,
      contador: contador,
      enviar: enviar,
      fechar: btnFechar,
    };

    document.addEventListener('keydown', tratarTeclado);
  }

  function abrirChat(botao) {
    construirInterface();
    ultimoBotao = botao || document.activeElement;
    aberto = true;
    elementos.fundo.hidden = false;
    document.body.classList.add('chat-aberto');
    // Força reflow para a transição de entrada funcionar
    void elementos.fundo.offsetWidth;
    elementos.fundo.classList.add('chat-visivel');
    elementos.campo.focus();
  }

  function fecharChat() {
    if (!aberto || !elementos) return;
    aberto = false;
    elementos.fundo.classList.remove('chat-visivel');
    elementos.fundo.hidden = true;
    document.body.classList.remove('chat-aberto');
    if (ultimoBotao && typeof ultimoBotao.focus === 'function' && ultimoBotao.isConnected) {
      ultimoBotao.focus();
    }
  }

  async function inicializar() {
    try {
      const botoes = document.querySelectorAll('[data-abrir-chat]');
      if (!botoes.length) return;

      apiBase = obterApiBase();
      if (!apiBase) return;

      const resposta = await fetchComLimite(
        apiBase + '/saude',
        { method: 'GET' },
        TIMEOUT_SAUDE_MS
      );
      if (!resposta.ok) return;

      const dados = await resposta.json();
      if (!dados || dados.ok !== true || typeof dados.documentos !== 'number' || dados.documentos < 1) {
        return;
      }

      for (let i = 0; i < botoes.length; i++) {
        const btn = botoes[i];
        btn.hidden = false;
        btn.addEventListener('click', () => abrirChat(btn));
      }
    } catch (_) {
      // Falha silenciosa: botões permanecem escondidos.
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', inicializar);
  } else {
    inicializar();
  }
})();
