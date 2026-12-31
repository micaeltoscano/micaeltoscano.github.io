// Peças comuns às páginas próprias do site (início e trajetória).
// Contrato entre os módulos: cada página chama cabeca() no <head> e rodape() antes de </body>.
export const SITE = 'https://micaeltoscano.github.io/';
export const EMAIL = 'micael.toscano@gmail.com';
export const LINKS = {
  github: 'https://github.com/micaeltoscano',
  linkedin: 'https://linkedin.com/in/micael-toscano',
  email: 'mailto:' + EMAIL,
};
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// <head> completo: título, descrição, imagem de compartilhamento, ícone, fontes do site e o endereço da API (se houver).
export function cabeca({ titulo, descricao, caminho = '', api = '' }) {
  return `<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(titulo)}</title>
<meta name="description" content="${esc(descricao)}">
<meta name="theme-color" content="#0A0D16">
<link rel="canonical" href="${SITE}${caminho}">
<meta property="og:type" content="website">
<meta property="og:locale" content="pt_BR">
<meta property="og:title" content="${esc(titulo)}">
<meta property="og:description" content="${esc(descricao)}">
<meta property="og:url" content="${SITE}${caminho}">
<meta property="og:image" content="${SITE}compartilhar.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="icone.svg" type="image/svg+xml">
<link rel="preload" href="fontes/pixelify-700.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="site.css">
<link rel="stylesheet" href="chat.css">${api ? `\n<meta name="micael-api" content="${esc(api)}">` : ''}`;
}

// Botão que abre o chat. Começa escondido; chat.js mostra se a API responder em /saude.
export const botaoChat = (classe = '') => `<button type="button" class="${classe}" data-abrir-chat hidden>Pergunte sobre mim</button>`;

// Antes de </body>.
export const rodape = () => `<script src="chat.js" defer></script>`;
