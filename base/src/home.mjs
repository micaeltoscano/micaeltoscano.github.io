// O build (build.mjs) grava cada chave de `pages` em site/. API_URL vem do fluxo de publicação; vazio = chat desligado.
import fs from 'fs';
import { inicio } from './inicio.mjs';
import { trajetoria } from './trajetoria.mjs';
const api = (process.env.API_URL || '').trim().replace(/\/+$/, '');
const ler = f => fs.readFileSync(new URL(f, import.meta.url));
// Se o Micael puser base/src/foto.jpg, a foto entra no lugar do "M".
const foto = fs.existsSync(new URL('foto.jpg', import.meta.url));
export const pages = {
  'index.html': inicio({ api, foto }),
  'trajetoria.html': trajetoria({ api }),
  'icone.svg': ler('icone.svg'),
  'compartilhar.png': ler('compartilhar.png'),
  'chat.js': ler('chat.js'),
  'chat.css': ler('chat.css'),
  ...(foto ? { 'foto.jpg': ler('foto.jpg') } : {}),
};
