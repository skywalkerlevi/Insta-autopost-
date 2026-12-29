// Loads images and packed meshes. The build embeds everything as data URIs in
// assets.js so the game also runs by opening index.html from disk.
import * as T from 'three';
import { LITE } from './shading.js';
export const assets = { img: {}, geo: {} };

export async function loadAssets(tick) {
  const src = window.FD_ASSETS, names = Object.keys(src.tex); let n = 0;
  await Promise.all(names.map(async k => { const i = new Image(); i.src = src.tex[k]; await i.decode(); assets.img[k] = i; tick(++n / names.length); }));
  const raw = atob(src.bin), buf = new Uint8Array(raw.length); for (let i = 0; i < raw.length; i++) buf[i] = raw.charCodeAt(i);
  for (const [name, parts] of Object.entries(src.meta)) {
    assets.geo[name] = {};
    for (const [part, m] of Object.entries(parts)) {
      const q = new Uint16Array(buf.buffer, m.p, m.n * 3), nr = new Int8Array(buf.buffer, m.nr, m.n * 4), qu = new Uint16Array(buf.buffer, m.uv, m.n * 2);
      const p = new Float32Array(m.n * 3), nn = new Float32Array(m.n * 3), uv = new Float32Array(m.n * 2);
      for (let i = 0; i < m.n; i++) {
        for (let k = 0; k < 3; k++) { p[i * 3 + k] = m.mn[k] + q[i * 3 + k] / 65535 * (m.mx[k] - m.mn[k]); nn[i * 3 + k] = nr[i * 4 + k] / 127; }
        uv[i * 2] = m.ul + qu[i * 2] / 65535 * (m.uh - m.ul); uv[i * 2 + 1] = m.ul + qu[i * 2 + 1] / 65535 * (m.uh - m.ul);
      }
      const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(p, 3)); g.setAttribute('normal', new T.BufferAttribute(nn, 3)); g.setAttribute('uv', new T.BufferAttribute(uv, 2));
      g.setIndex(new T.BufferAttribute((m.w === 2 ? new Uint16Array(buf.buffer, m.ix, m.i) : new Uint32Array(buf.buffer, m.ix, m.i)).slice(), 1));
      assets.geo[name][part] = g;
    }
  }
  delete src.bin; return assets;
}
const cache = new Map();
/** glTF-convention texture (v runs down). */
export function tex(name, srgb = true, repeat = true) {
  if (cache.has(name)) return cache.get(name);
  const t = new T.Texture(assets.img[name]); t.flipY = false; t.colorSpace = srgb ? T.SRGBColorSpace : T.NoColorSpace; if (repeat) t.wrapS = t.wrapT = T.RepeatWrapping;
  t.anisotropy = LITE.on ? 1 : 4; t.needsUpdate = true; cache.set(name, t); return t;
}
