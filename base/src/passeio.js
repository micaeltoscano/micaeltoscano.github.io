// Motor dos passeios: transforma o modelo de cada projeto em tela e cuida do estado.
import { h, render, Fragment } from 'preact';
export const DCLogic = class { constructor() { this.state = {}; } setState(p) { Object.assign(this.state, p); this._draw && this._draw(); } };
const ATTR = { onclick: 'onClick', onchange: 'onInput' };
const get = (path, scopes) => {
  const ks = path.split('.');
  for (let i = scopes.length - 1; i >= 0; i--) if (ks[0] in scopes[i]) { let v = scopes[i]; for (const k of ks) v = v == null ? undefined : v[k]; return v; }
};
const val = (v, s) => typeof v === 'string' ? v : v.length === 1 ? get(v[0].e, s) : v.map(p => typeof p === 'string' ? p : (get(p.e, s) ?? '')).join('');
export function draw(node, s) {
  if (typeof node === 'string') return node;
  if (node.e) { const v = get(node.e, s); return v == null || v === false ? '' : String(v); }
  const [tag, attrs, kids] = node;
  if (tag === 'sc-if') return val(attrs.value, s) ? kids.map(k => draw(k, s)) : null;
  if (tag === 'sc-for') return (val(attrs.list, s) || []).map((it, i) => h(Fragment, { key: i }, kids.map(k => draw(k, [...s, { [attrs.as]: it }]))));
  const p = {};
  for (const k in attrs) { const v = val(attrs[k], s); if (v === undefined) continue; p[ATTR[k] || k] = (k.startsWith('aria-') && typeof v === 'boolean') ? String(v) : v; }
  return h(tag, p, kids.map(k => draw(k, s)));
}
export function start(Component, tpl, el) {
  el.innerHTML = '';
  const c = new Component();
  c._draw = () => render(tpl.map(n => draw(n, [c.renderVals()])), el);
  c._draw(); c.componentDidMount && c.componentDidMount();
  // setas do teclado, fora de campos de digitação
  addEventListener('keydown', e => { if (/INPUT|TEXTAREA/.test(e.target.tagName)) return; if (e.key === 'ArrowRight') c.go(c.state.ch + 1); if (e.key === 'ArrowLeft') c.go(c.state.ch - 1); });
  const n = +(location.hash.match(/^#parada-(\d)$/) || [])[1]; if (n) c.go(n - 1);
  window.passeio = c;
  const go = c.go.bind(c); c.go = i => { const a = c.state.ch; go(i); if (c.state.ch !== a && matchMedia('(max-width:1099px)').matches) document.querySelector('.palco')?.scrollIntoView({ block: 'start' }); };
}
