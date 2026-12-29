// Turns the CC0 Poly Haven source scans into the small game-ready set in assets/.
// Usage: node tools/pack-assets.mjs <folder with the scans> <waternormals.jpg>
import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { MeshoptSimplifier as Simplifier } from 'meshoptimizer';
import sharp from 'sharp';
import fs from 'node:fs';

const SRC = process.argv[2], WATER = process.argv[3];
const TEX = 'assets/textures/', MOD = 'assets/models/';
await Simplifier.ready;
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS);

/* ---------- ground layers, each pulled to a common look ---------- */
const layers = [
  // name, diffuse, normal, [saturation, brightness], size
  ['grass', 'leafy_grass/leafy_grass_diff_1k.jpg', 'leafy_grass/leafy_grass_nor_gl_1k.jpg', [1.0, .82]],
  ['forest', 'forest_ground_04/forest_ground_04_diff_1k.jpg', 'forest_ground_04/forest_ground_04_nor_gl_1k.jpg', [1.0, .92]],
  ['dirt', 'rocky_trail_02/rocky_trail_02_diff_1k.jpg', 'rocky_trail_02/rocky_trail_02_nor_gl_1k.jpg', [.72, .86]],
  ['mud', 'sand_01/sand_01_diff_1k.jpg', 'sand_01/sand_01_nor_gl_1k.jpg', [.9, .5]],
  ['rock', 'mossy_rock/mossy_rock_diff_1k.jpg', 'mossy_rock/mossy_rock_nor_gl_1k.jpg', [.7, .95]],
  ['gravel', 'river_small_rocks/river_small_rocks_diff_512.jpg', 'river_small_rocks/river_small_rocks_nor_gl_512.jpg', [.8, 1]],
  ['meadow', 'grass_ground/grass_ground_diff_1k.jpg', 'grass_ground/grass_ground_nor_gl_1k.jpg', [1.1, .95]],
];
for (const [n, d, nor, [saturation, brightness]] of layers) {
  await sharp(SRC + d).resize(1024, 1024).modulate({ saturation, brightness }).webp({ quality: 74 }).toFile(TEX + `ground_${n}_d.webp`);
  await sharp(SRC + nor).resize(1024, 1024).webp({ quality: 72 }).toFile(TEX + `ground_${n}_n.webp`);
}
await sharp(WATER).resize(512, 512).webp({ quality: 80 }).toFile(TEX + 'water_n.webp');

/* ---------- meshes ---------- */
const triCount = p => p.idx.length / 3;

function read(prim, matrix) {
  const P = prim.getAttribute('POSITION'), N = prim.getAttribute('NORMAL'), U = prim.getAttribute('TEXCOORD_0');
  const n = P.getCount(), pos = new Float32Array(n * 3), nor = new Float32Array(n * 3), uv = new Float32Array(n * 2), e = [];
  const m = matrix, s = Math.hypot(m[0], m[1], m[2]);
  for (let i = 0; i < n; i++) {
    P.getElement(i, e);
    for (let k = 0; k < 3; k++) pos[i * 3 + k] = m[k] * e[0] + m[4 + k] * e[1] + m[8 + k] * e[2] + m[12 + k];
    N.getElement(i, e);
    for (let k = 0; k < 3; k++) nor[i * 3 + k] = (m[k] * e[0] + m[4 + k] * e[1] + m[8 + k] * e[2]) / s;
    if (U) { U.getElement(i, e); uv[i * 2] = e[0]; uv[i * 2 + 1] = e[1]; }
  }
  return { pos, nor, uv, idx: new Uint32Array(prim.getIndices().getArray()) };
}
function compact(p) {
  const map = new Int32Array(p.pos.length / 3).fill(-1), pos = [], nor = [], uv = [], idx = new Uint32Array(p.idx.length);
  let c = 0;
  p.idx.forEach((v, i) => {
    if (map[v] < 0) { map[v] = c++; pos.push(...p.pos.subarray(v * 3, v * 3 + 3)); nor.push(...p.nor.subarray(v * 3, v * 3 + 3)); uv.push(...p.uv.subarray(v * 2, v * 2 + 2)); }
    idx[i] = map[v];
  });
  return { pos: new Float32Array(pos), nor: new Float32Array(nor), uv: new Float32Array(uv), idx };
}
function simplify(p, tris, sloppy) {
  if (triCount(p) <= tris) return p;
  let [idx] = Simplifier.simplifyWithAttributes(p.idx, p.pos, 3, p.uv, 2, [.4, .4], null, tris * 3, 1, []);
  if (idx.length > tris * 3 * 1.35 && sloppy) [idx] = Simplifier.simplifySloppy(p.idx, p.pos, 3, null, tris * 3, 1);
  return compact({ ...p, idx });
}
/** Keeps an even share of loose cards (needles) and enlarges the survivors to hold the silhouette. */
function thin(p, keep, grow) {
  const n = p.pos.length / 3, par = Int32Array.from({ length: n }, (_, i) => i), f = i => { while (par[i] !== i) i = par[i] = par[par[i]]; return i; };
  const seen = new Map();
  for (let i = 0; i < n; i++) { const k = [0, 1, 2].map(a => Math.round(p.pos[i * 3 + a] * 2e3)).join(); if (seen.has(k)) par[f(i)] = f(seen.get(k)); else seen.set(k, i); }
  for (let i = 0; i < p.idx.length; i += 3) { par[f(p.idx[i])] = f(p.idx[i + 1]); par[f(p.idx[i + 1])] = f(p.idx[i + 2]); }
  const groups = new Map();
  for (let i = 0; i < n; i++) { const r = f(i); if (!groups.has(r)) groups.set(r, []); groups.get(r).push(i); }
  const pos = p.pos.slice(), kept = new Set(); let acc = 0;
  for (const [r, v] of groups) {
    acc += keep; if (acc < 1) continue; acc -= 1; kept.add(r);
    const c = [0, 1, 2].map(a => v.reduce((s, i) => s + p.pos[i * 3 + a], 0) / v.length);
    for (const i of v) for (let a = 0; a < 3; a++) pos[i * 3 + a] = c[a] + (p.pos[i * 3 + a] - c[a]) * grow;
  }
  const idx = []; for (let i = 0; i < p.idx.length; i += 3) if (kept.has(f(p.idx[i]))) idx.push(p.idx[i], p.idx[i + 1], p.idx[i + 2]);
  console.log('   cards', groups.size, '->', kept.size);
  return compact({ ...p, pos, idx: new Uint32Array(idx) });
}

const chunks = [], meta = {}; let off = 0;
const put = a => { const b = Buffer.from(a.buffer, a.byteOffset, a.byteLength), o = off; chunks.push(b); off += b.length; const pad = (4 - off % 4) % 4; if (pad) { chunks.push(Buffer.alloc(pad)); off += pad; } return o; };
function save(name, part, p) {
  const n = p.pos.length / 3, mn = [1e9, 1e9, 1e9], mx = [-1e9, -1e9, -1e9]; let ul = 1e9, uh = -1e9;
  for (let i = 0; i < p.pos.length; i++) { mn[i % 3] = Math.min(mn[i % 3], p.pos[i]); mx[i % 3] = Math.max(mx[i % 3], p.pos[i]); }
  for (const u of p.uv) { ul = Math.min(ul, u); uh = Math.max(uh, u); }
  const q = new Uint16Array(n * 3), qn = new Int8Array(n * 4), qu = new Uint16Array(n * 2);
  for (let i = 0; i < n; i++) {
    for (let k = 0; k < 3; k++) { q[i * 3 + k] = Math.round((p.pos[i * 3 + k] - mn[k]) / (mx[k] - mn[k] || 1) * 65535); qn[i * 4 + k] = Math.round(Math.max(-1, Math.min(1, p.nor[i * 3 + k])) * 127); }
    for (let k = 0; k < 2; k++) qu[i * 2 + k] = Math.round((p.uv[i * 2 + k] - ul) / (uh - ul || 1) * 65535);
  }
  (meta[name] ??= {})[part] = { n, i: p.idx.length, mn, mx, ul, uh, p: put(q), nr: put(qn), uv: put(qu), ix: put(n < 65536 ? new Uint16Array(p.idx) : p.idx), w: n < 65536 ? 2 : 4 };
  console.log(name, part, 'tris', triCount(p), 'verts', n, 'size', mx.map((v, k) => (v - mn[k]).toFixed(2)).join(' x '));
}
async function load(file) {
  const doc = await io.read(SRC + file), out = {};
  for (const node of doc.getRoot().listNodes()) if (node.getMesh()) for (const p of node.getMesh().listPrimitives()) out[p.getMaterial()?.getName() ?? 'x'] = { ...read(p, node.getWorldMatrix()), mat: p.getMaterial() };
  return out;
}
async function tex(mat, slot, name, size, opt = {}) {
  const t = slot === 'd' ? mat.getBaseColorTexture() : mat.getNormalTexture();
  let s = sharp(Buffer.from(t.getImage())).resize(size, size, { fit: 'fill' });
  if (opt.mod) s = s.modulate(opt.mod);
  await s.webp({ quality: opt.q ?? 76, alphaQuality: 90 }).toFile(TEX + `${name}_${slot}.webp`);
  const m = await sharp(TEX + `${name}_${slot}.webp`).metadata(); console.log('tex', name, slot, m.width, 'alpha', m.hasAlpha);
}
for (const v of ['b', 'c']) {
  const f = await load(`fir_tree_01/fir-${v}-lod2.glb`), T = f['fir_tree_01_trunk_' + v], twig = f.fir_tree_01_twig, k = v === 'b' ? 1 : 2.6;
  save('fir_' + v, 'trunk', simplify(T, 1300, true)); save('fir_' + v, 'root', simplify(f.fir_tree_01_bark, 500, true));
  save('fir_' + v, 'twig', v === 'b' ? thin(twig, .55, 1.25) : thin(twig, 1, 1.35)); save('fir_' + v, 'dead', thin(f.fir_tree_01_dead_branches, .4, 1));
  save('fir_' + v, 'trunk_m', simplify(T, 160, true)); save('fir_' + v, 'twig_m', thin(twig, v === 'b' ? .13 : .42, v === 'b' ? 2.1 : 1.9));
  save('fir_' + v, 'trunk_l', simplify(T, 60, true)); save('fir_' + v, 'twig_l', thin(twig, v === 'b' ? .042 : .125, v === 'b' ? 3.3 : 3));
  if (v === 'b') { await tex(T.mat, 'd', 'fir_trunk', 512); await tex(T.mat, 'n', 'fir_trunk', 512); await tex(twig.mat, 'd', 'fir_twig', 1024, { q: 80, mod: { brightness: 1.5, saturation: .9 } }); await tex(f.fir_tree_01_bark.mat, 'd', 'fir_root', 512); await tex(f.fir_tree_01_dead_branches.mat, 'd', 'fir_dead', 512); }
}
for (const v of ['', '-b']) for (const l of ['near', 'mid']) {
  const f = await load(`tree_small_02/broadleaf${v}-${l}.glb`), w = Object.keys(f).find(k => /branches/.test(k)), n = 'leaf_' + (v ? 'b' : 'a'), s = l === 'mid' ? '_m' : '';
  save(n, 'trunk' + s, l === 'mid' ? simplify(f[w], 420, true) : simplify(f[w], 3200, true)); save(n, 'twig' + s, f.tree_small_02_leaf_cards);
  if (l === 'mid') { save(n, 'trunk_l', simplify(f[w], 130, true)); save(n, 'twig_l', thin(f.tree_small_02_leaf_cards, .4, 1.6)); }
  if (!v && l === 'near') { await tex(f[w].mat, 'd', 'leaf_trunk', 512); await tex(f[w].mat, 'n', 'leaf_trunk', 512); await tex(f.tree_small_02_leaf_cards.mat, 'd', 'leaf_twig', 1024, { q: 80 }); }
}
const one = async (file, name, near, far, size, o = {}) => {
  const f = await load(file), k = Object.keys(f)[0];
  save(name, 'near', simplify(f[k], near, true)); if (far) save(name, 'far', simplify(f[k], far, true));
  await tex(f[k].mat, 'd', name, size, o); if (!o.noN && f[k].mat.getNormalTexture()) await tex(f[k].mat, 'n', name, size);
};
await one('tree_stump_01/tree_stump_01.glb', 'stump', 900, 160, 512);
await one('dead_tree_trunk/dead_tree_trunk.glb', 'log', 700, 120, 512);
await one('dry_branches_medium_01/dry_branches_medium_01_a.glb', 'branch', 260, 0, 256, { noN: true });
await one('boulder_01/boulder-mid.glb', 'boulder', 2600, 260, 1024, { mod: { saturation: .25, brightness: 1.15 }, q: 70 });
await one('fern_02/fern-a.glb', 'fern', 999, 0, 512, { noN: true });
await one('grass_medium/tuft.glb', 'tuft', 999, 0, 1024, { noN: true });
const field = await load('grass_medium/field.glb'); save('field', 'near', Object.values(field)[0]);
const mat = await load('grass_medium/mat.glb'); save('mat', 'near', Object.values(mat)[0]);
const plant = async (file, name, part, keep, grow, tris, size) => { const f = Object.values(await load(file))[0]; save(name, part, simplify(thin(f, keep, grow), tris, true)); if (size) await tex(f.mat, 'd', name, size); };
await plant('shrub_02/shrub_02_a.glb', 'shrub', 'near', .34, 1.6, 480, 1024);
await plant('shrub_02/shrub_02_c.glb', 'shrub', 'b', .34, 1.6, 480);
await plant('nettle_plant/nettle_plant_tall_a.glb', 'nettle', 'near', 1, 1, 260, 512);
await plant('dandelion_01/dandelion_01_a.glb', 'dandelion', 'near', 1, 1, 170, 512);

fs.writeFileSync(MOD + 'nature.bin', Buffer.concat(chunks)); fs.writeFileSync(MOD + 'nature.json', JSON.stringify(meta));
console.log('bin', (off / 1e6).toFixed(2), 'MB');
