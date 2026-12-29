// The forest as data: heights, trails, river, zones and surface maps.
// Physics, rendering, planting and the minimap all read this one source.
import { clamp, lerp, smooth, noise, fbm, ridged, spline, nextFrame, mod } from './util.js';

export const SIZE = 1536, N = 1025, CELL = 1.5, HALF = 768;
export const H = new Float32Array(N * N);          // ground height, metres
export const NRM = new Uint8Array(N * N * 4);      // packed normal xz, slope
export const A = new Uint8Array(N * N * 4);        // road distance /12 m, mud, rock, puddle basin
export const B = new Uint8Array(N * N * 4);        // canopy, gravel, grass, trail half width /6 m

const RIVER_PTS = [[-160, -800], [-90, -640], [-105, -500], [-30, -360], [30, -200], [55, -30], [20, 130], [70, 290], [125, 440], [230, 580], [250, 800]];
export const river = spline(RIVER_PTS, 6);
export const riverLevel = i => lerp(17, 2.5, i / (river.length - 1));
export const riverWidth = i => 7.6 + 2.2 * noise(i * .13, 4.2);

export const ZONES = [
  { id: 'forest', name: 'Dense Forest' }, { id: 'mountain', name: 'Mountain Trail' }, { id: 'river', name: 'River Crossing' },
  { id: 'mud', name: 'Muddy Forest' }, { id: 'meadow', name: 'Open Meadow' }];
export const maskMountain = (x, z) => smooth(560, 170, Math.hypot(x + 500, z + 540) + 60 * noise(x / 160, z / 160));
export const maskMeadow = (x, z) => smooth(400, 250, Math.hypot(x - 390, (z + 130) * .95) + 60 * noise(x / 120, z / 120 + 9));
export const maskMud = (x, z) => smooth(330, 200, Math.hypot(x - 420, z - 480) + 40 * noise(x / 120 + 5, z / 120));

/** Trails. hw = half width; kind sets the surface character. */
export const ROADS = [
  { id: 'loop', closed: true, hw: 3.3, pts: [[-470, 330], [-500, 180], [-430, 60], [-510, -60], [-590, -170], [-560, -300], [-440, -330], [-360, -420], [-420, -540], [-300, -600], [-185, -530], [-60, -478], [40, -470], [190, -540], [340, -480], [420, -340], [330, -210], [400, -70], [530, 40], [500, 190], [560, 330], [450, 450], [300, 400], [200, 458], [55, 432], [-20, 400], [-110, 470], [-240, 400], [-350, 460]] },
  { id: 'ridge', hw: 2.7, kind: 'rock', pts: [[-560, -300], [-640, -390], [-590, -470], [-650, -560], [-560, -610], [-500, -670], [-545, -700]] },
  { id: 'bog', hw: 3, kind: 'mud', pts: [[560, 330], [610, 440], [545, 575], [430, 612], [345, 545], [385, 480], [300, 400]] },
  { id: 'ford', hw: 2.8, pts: [[330, -210], [205, -150], [100, -50], [10, -15], [-70, 45], [-190, 0], [-300, 75], [-430, 60]] },
  { id: 'hay', hw: 3.4, kind: 'grass', pts: [[400, -70], [265, 5], [225, 140], [330, 240], [500, 190]] },
  { id: 'deer', hw: 2.2, pts: [[-190, 0], [-150, 130], [-235, 255], [-180, 330], [-240, 400]] },
];
export const CABIN = { x: -492, z: 372 };
export const SPAWN = { road: 'loop', i: 4 };
export const BRIDGE = { hw: 2.6, a: null, b: null, h: 0 };
export const FORDS = []; // where trails cross through the water, filled by generate()
/** Places worth finding. */
export const PLACES = [
  { id: 'cabin', name: 'Ranger Cabin', x: -478, z: 352, camp: true },
  { id: 'summit', name: 'Summit Lookout', x: -543, z: -698 },
  { id: 'bridge', name: 'Timber Bridge', x: -106, z: -497 },
  { id: 'ford', name: 'Middle Ford', x: 48, z: -28 },
  { id: 'oak', name: 'Lone Oak', x: 300, z: 82 },
  { id: 'camp', name: 'Meadow Camp', x: 512, z: 118, camp: true },
  { id: 'bog', name: 'Black Bog', x: 505, z: 598 },
  { id: 'glade', name: 'Deer Glade', x: -205, z: 215 },
];

const idx = (i, j) => j * N + i;
const cellOf = v => (v + HALF) / CELL;

/** Exact height of the drawn ground (same triangles as the mesh). */
export function groundAt(x, z) {
  let u = clamp(cellOf(x), 0, N - 1.001), v = clamp(cellOf(z), 0, N - 1.001);
  const i = u | 0, j = v | 0; u -= i; v -= j;
  const o = idx(i, j), a = H[o], b = H[o + 1], c = H[o + N], d = H[o + N + 1];
  return u + v < 1 ? a + (b - a) * u + (c - a) * v : d + (c - d) * (1 - u) + (b - d) * (1 - v);
}
const chan = (T, k, x, z) => {
  let u = clamp(cellOf(x), 0, N - 1.001), v = clamp(cellOf(z), 0, N - 1.001);
  const i = u | 0, j = v | 0; u -= i; v -= j; const o = idx(i, j) * 4 + k, q = N * 4;
  return lerp(lerp(T[o], T[o + 4], u), lerp(T[o + q], T[o + q + 4], u), v) / 255;
};
export const roadDist = (x, z) => chan(A, 0, x, z) * 12;
export const mudAt = (x, z) => chan(A, 1, x, z);
export const rockAt = (x, z) => chan(A, 2, x, z);
export const basinAt = (x, z) => chan(A, 3, x, z);
export const canopyAt = (x, z) => chan(B, 0, x, z);
export const gravelAt = (x, z) => chan(B, 1, x, z);
export const grassAt = (x, z) => chan(B, 2, x, z);
export const halfWidthAt = (x, z) => chan(B, 3, x, z) * 6;
export function slopeAt(x, z) { const e = 1.5; return Math.hypot(groundAt(x + e, z) - groundAt(x - e, z), groundAt(x, z + e) - groundAt(x, z - e)) / (2 * e); }

/** Nearest river sample: distance to the centre line, surface level, half width, flow direction. */
export function riverAt(x, z, out = {}) {
  let best = 1e9, k = 0;
  for (let i = 0; i < river.length; i += 4) { const d = (river[i][0] - x) ** 2 + (river[i][1] - z) ** 2; if (d < best) { best = d; k = i; } }
  best = 1e9; let s = k, tt = 0;
  for (let i = Math.max(0, k - 5); i < Math.min(river.length - 1, k + 5); i++) {
    const a = river[i], b = river[i + 1], ex = b[0] - a[0], ez = b[1] - a[1], t = clamp(((x - a[0]) * ex + (z - a[1]) * ez) / (ex * ex + ez * ez));
    const d = (a[0] + ex * t - x) ** 2 + (a[1] + ez * t - z) ** 2; if (d < best) { best = d; s = i; tt = t; }
  }
  const a = river[s], b = river[Math.min(s + 1, river.length - 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
  out.d = Math.sqrt(best); out.level = lerp(riverLevel(s), riverLevel(s + 1), tt); out.w = riverWidth(s + tt); out.fx = (b[0] - a[0]) / l; out.fz = (b[1] - a[1]) / l; out.s = s + tt;
  return out;
}
export function zoneAt(x, z) {
  if (riverAt(x, z).d < 26) return 2;
  const m = maskMountain(x, z), e = maskMeadow(x, z), u = maskMud(x, z);
  return m > .45 && m > e ? 1 : u > .5 ? 3 : e > .5 ? 4 : 0;
}

export async function generate(tick) {
  /* base relief on a coarse grid */
  const S = 4, M = 257, base = new Float32Array(M * M), rd = new Float32Array(M * M), rl = new Float32Array(M * M), r = {};
  for (let j = 0; j < M; j++) {
    if (j % 40 === 0) { tick(.02 + .2 * j / M); await nextFrame(); }
    for (let i = 0; i < M; i++) {
      const x = i * CELL * S - HALF, z = j * CELL * S - HALF, o = j * M + i;
      riverAt(x, z, r); rd[o] = r.d; rl[o] = r.level;
      const m = maskMountain(x, z), e = maskMeadow(x, z), u = maskMud(x, z), calm = 1 - .72 * e - .55 * u;
      const wx = x + 40 * noise(x / 210, z / 210), wz = z + 40 * noise(x / 210 + 7, z / 210 - 3);
      let h = 17 + calm * (30 * fbm(wx / 330, wz / 330, 3) + 10 * fbm(wx / 95 + 3, wz / 95, 3)) + 2.2 * fbm(x / 34, z / 34, 2);
      h += m * (34 + 92 * ridged(wx / 380 + 1.7, wz / 380 + .4, 4) * smooth(0, 1, m)) - u * 4;
      const edge = smooth(610, 790, Math.max(Math.abs(x), Math.abs(z)) + 30 * noise(x / 90, z / 90));
      h += edge * (52 + 40 * noise(x / 170, z / 170)) * smooth(14, 150, r.d);
      const bank = r.level + 1.1;
      base[o] = lerp(bank, Math.max(h, bank + 1.5 * smooth(20, 60, r.d)), smooth(12, 95, r.d));
    }
  }
  /* smooth upsample plus fine relief */
  const g = (i, j) => base[clamp(j, 0, M - 1) * M + clamp(i, 0, M - 1)], cr = (a, b, c, d, t) => b + .5 * t * (c - a + t * (2 * a - 5 * b + 4 * c - d + t * (3 * (b - c) + d - a)));
  for (let j = 0; j < N; j++) {
    if (j % 100 === 0) { tick(.22 + .2 * j / N); await nextFrame(); }
    const fj = j / S, J = Math.min(fj | 0, M - 2), v = fj - J, row = [0, 0, 0, 0];
    for (let i = 0; i < N; i++) {
      const fi = i / S, I = Math.min(fi | 0, M - 2), u = fi - I;
      for (let k = 0; k < 4; k++) row[k] = cr(g(I - 1, J - 1 + k), g(I, J - 1 + k), g(I + 1, J - 1 + k), g(I + 2, J - 1 + k), u);
      const x = i * CELL - HALF, z = j * CELL - HALF;
      H[idx(i, j)] = cr(row[0], row[1], row[2], row[3], v) + .42 * noise(x / 11, z / 11) + .13 * noise(x / 4.1, z / 4.1);
    }
  }
  /* river channel */
  const RD = new Float32Array(N * N).fill(99), RL = new Float32Array(N * N), RW = new Float32Array(N * N).fill(8), FD = new Float32Array(N * N);
  const bridge = [-100, -495], cross = (id, far) => spline(ROADS.find(q => q.id === id).pts, 2, id === 'loop').filter(q => Math.hypot(q[0] - bridge[0], q[1] - bridge[1]) > far).reduce((a, q) => { const d = riverAt(q[0], q[1]).d; return d < a[2] ? [q[0], q[1], d] : a; }, [0, 0, 1e9]);
  const fords = FORDS; fords.push(cross('ford', 0), cross('loop', 60));
  stamp(river.map((p, i) => [p[0], p[1], riverLevel(i), riverWidth(i)]), 24, (o, d, h, w) => { if (d < RD[o]) { RD[o] = d; RL[o] = h; RW[o] = w; } });
  for (let o = 0; o < N * N; o++) if (RD[o] < 24) {
    const d = RD[o], w = RW[o], x = (o % N) * CELL - HALF, z = (o / N | 0) * CELL - HALF;
    const f = Math.max(...fords.map(p => smooth(24, 11, Math.hypot(x - p[0], z - p[1])))); FD[o] = f;
    H[o] = d < w ? RL[o] - riverDepth(d, w, f) : lerp(RL[o] + (d - w) * .14, H[o], smooth(w + .5, w + 13, d));
  }
  tick(.46); await nextFrame();
  /* trails, each blended into the ground the earlier ones left behind */
  const best = new Float32Array(N * N).fill(99), HW = new Float32Array(N * N).fill(3), MUD = new Float32Array(N * N), KIND = new Uint8Array(N * N);
  for (const road of ROADS) {
    const p = road.path = spline(road.pts, 2, road.closed), n = p.length, on = p.map(q => riverAt(q[0], q[1])), h = p.map(q => groundAt(q[0], q[1]));
    const br = p.map((q, i) => on[i].d < on[i].w + 5 && Math.hypot(q[0] - bridge[0], q[1] - bridge[1]) < 45), w = road.kind === 'rock' ? 9 : 14;
    let prof = h.slice();
    p.forEach((q, i) => { if (br[i]) prof[i] = on[i].level + 3; else if (on[i].d < on[i].w + 4) prof[i] = on[i].level - .3; });
    for (let pass = 0; pass < 3; pass++) prof = prof.map((_, i) => { let s = 0, c = 0; for (let k = -w; k <= w; k++) { const t = road.closed ? mod(i + k, n) : clamp(i + k, 0, n - 1), g = w + 1 - Math.abs(k); s += prof[t] * g; c += g; } return s / c; });
    /* limit the grade: midpoint of the tightest envelopes, then hold river crossings at their level */
    const gm = road.kind === 'rock' ? .27 : .17, seg = i => Math.hypot(p[mod(i + 1, n)][0] - p[i][0], p[mod(i + 1, n)][1] - p[i][1]) * gm, T = road.closed ? 2 * n : n - 1;
    const envelope = (up, lo) => {
      for (let k = 0; k < T; k++) { const i = k % n, q = (i + 1) % n; up[q] = Math.min(up[q], up[i] + seg(i)); lo[q] = Math.max(lo[q], lo[i] - seg(i)); }
      for (let k = T; k-- > 0;) { const i = k % n, q = (i + 1) % n; up[i] = Math.min(up[i], up[q] + seg(i)); lo[i] = Math.max(lo[i], lo[q] - seg(i)); }
      return [up, lo];
    };
    const [u1, l1] = envelope(prof.slice(), prof.slice()), pin = i => br[i] ? on[i].level + 3 : on[i].d < on[i].w + 3 ? on[i].level - .3 : null;
    const [u2, l2] = envelope(p.map((_, i) => pin(i) ?? 1e9), p.map((_, i) => pin(i) ?? -1e9));
    prof = prof.map((_, i) => clamp((u1[i] + l1[i]) / 2, l2[i], u2[i]));
    if (!road.closed) { // side trails leave the trail they join at its height
      let s1 = 0, s2 = 0; const g2 = Math.max(gm, .2);
      for (let i = 0; i < n; i++) { const w1 = g2 * Math.max(0, s1 - 4); prof[i] = clamp(prof[i], h[0] - w1, h[0] + w1); s1 += seg(i % (n - 1)) / gm; }
      if (road.id !== 'ridge') for (let i = n - 1; i >= 0; i--) { const w2 = g2 * Math.max(0, s2 - 4); prof[i] = clamp(prof[i], h[n - 1] - w2, h[n - 1] + w2); s2 += seg(Math.max(i - 1, 0)) / gm; }
    }
    road.h = prof;
    const mud = p.map((q, i) => {
      const u = maskMud(q[0], q[1]), nn = noise(i * .043 + road.hw * 9, 3.3), low = maskMountain(q[0], q[1]) < .2 ? 1 : 0;
      return road.kind === 'mud' ? smooth(-.25, .2, nn) : u > .3 ? smooth(.05, .4, nn) * .9 : low * smooth(.42, .62, nn) * .75;
    });
    const pts = p.map((q, i) => [q[0], q[1], prof[i], mud[i], br[i] ? 1 : 0]); if (road.closed) pts.push(pts[0]);
    const near = new Map(), R = road.hw + (road.id === 'loop' || road.kind === 'rock' ? 34 : 13);
    stamp(pts, R, (o, d, rh, m, skip) => { const c = near.get(o); if (!c || d < c[0]) near.set(o, [d, rh, m, skip]); });
    for (const [o, [d, rh, m, skip]] of near) {
      if (skip > .5) { if (d < best[o] && d < road.hw) best[o] = Math.max(d, 5); continue; }
      H[o] = lerp(rh - .06 * smooth(road.hw, 0, d), H[o], smooth(road.hw + .8, road.hw + clamp(Math.abs(H[o] - rh) * 1.9, 11, 33), d));
      if (d < best[o]) { best[o] = d; HW[o] = road.hw; KIND[o] = road.kind === 'rock' ? 1 : road.kind === 'grass' ? 2 : 0; }
      MUD[o] = Math.max(MUD[o], m * smooth(road.hw + 2.2, road.hw - .6, d));
    }
    tick(.46 + .3 * (ROADS.indexOf(road) + 1) / ROADS.length); await nextFrame();
    if (road.id === 'loop') { const k = br.map((v, i) => v ? i : -1).filter(i => i >= 0), a = k[0] - 2, b = k[k.length - 1] + 2; BRIDGE.a = [...p[a], prof[a]]; BRIDGE.b = [...p[b], prof[b]]; }
  }
  /* cabin clearing, then the river again so trails never dam it */
  const flat = (x, z, rad) => { const h = groundAt(x, z); for (let j = Math.floor(cellOf(z - rad * 1.8)); j < cellOf(z + rad * 1.8); j++) for (let i = Math.floor(cellOf(x - rad * 1.8)); i < cellOf(x + rad * 1.8); i++) { const o = idx(i, j), d = Math.hypot(i * CELL - HALF - x, j * CELL - HALF - z); H[o] = lerp(h, H[o], Math.max(smooth(rad, rad * 1.8, d), smooth(4.5, 1, best[o]))); } };
  flat(CABIN.x, CABIN.z, 13); flat(524, 126, 10);
  for (let o = 0; o < N * N; o++) if (RD[o] < RW[o]) H[o] = Math.min(H[o], RL[o] - riverDepth(RD[o], RW[o], FD[o]));

  /* surface maps */
  for (let j = 0; j < N; j++) {
    if (j % 128 === 0) { tick(.77 + .13 * j / N); await nextFrame(); }
    for (let i = 0; i < N; i++) {
      const o = idx(i, j), q = o * 4, x = i * CELL - HALF, z = j * CELL - HALF;
      const l = H[j * N + Math.max(i - 1, 0)], rr = H[j * N + Math.min(i + 1, N - 1)], u = H[Math.max(j - 1, 0) * N + i], d = H[Math.min(j + 1, N - 1) * N + i];
      const nx = (l - rr) / (2 * CELL), nz = (u - d) / (2 * CELL), k = 1 / Math.hypot(nx, 1, nz), slope = Math.hypot(nx, nz);
      NRM[q] = (nx * k * .5 + .5) * 255; NRM[q + 1] = (nz * k * .5 + .5) * 255; NRM[q + 2] = clamp(slope) * 255; NRM[q + 3] = 255;
      const mt = maskMountain(x, z), me = maskMeadow(x, z), mu = maskMud(x, z), road = smooth(HW[o] + 1, HW[o] - .8, best[o]), rn = noise(x / 23, z / 23) + .5 * noise(x / 9, z / 9);
      let mud = Math.max(MUD[o], mu * smooth(.35, .75, rn + .15) * smooth(.3, .1, slope) * .9 * (best[o] > HW[o] + 2 ? 1 : 0));
      const gravel = smooth(RW[o] + 9, RW[o] + 1.5, RD[o] + 3 * noise(x / 6, z / 6)), rock = clamp(mt * smooth(.42, .8, slope + .3 * rn) + (KIND[o] === 1 ? road * .75 : 0) + mt * road * .3 + smooth(.75, 1.1, slope) * .8);
      mud *= 1 - gravel; const basin = clamp((.5 + .75 * noise(x / 5.2, z / 5.2) + .3 * noise(x / 13, z / 13)) * (.3 + .7 * Math.max(road, mud)) + mud * .22) * smooth(.2, .07, slope) * (1 - rock * .7);
      A[q] = clamp(best[o] / 12) * 255; A[q + 1] = mud * 255; A[q + 2] = rock * 255; A[q + 3] = basin * 255;
      const patch = smooth(-.35, .25, noise(x / 19 + 40, z / 19)), grass = clamp(Math.max(me, .22 + .7 * patch) * (1 - road * (KIND[o] === 2 ? .55 : .97)) * (1 - mud) * (1 - rock) * (1 - gravel * .85) * smooth(1, .5, slope));
      B[q + 1] = gravel * 255; B[q + 2] = grass * 255; B[q + 3] = HW[o] / 6 * 255;
    }
  }
  /* mud pits really are lower and rougher */
  for (let o = 0; o < N * N; o++) if (MUD[o] > .02) { const x = (o % N) * CELL - HALF, z = (o / N | 0) * CELL - HALF; H[o] -= MUD[o] * (.16 + .2 * noise(x / 3.7, z / 3.7)); }
  tick(.9); await nextFrame();
}
const riverDepth = (d, w, ford) => lerp(1.25, .4, ford) * (1 - (d / w) ** 2) ** .7 + .02;

/** Visits every cell within R of a polyline: cb(cell, distance, ...interpolated extras). */
function stamp(p, R, cb) {
  for (let s = 0; s < p.length - 1; s++) {
    const a = p[s], b = p[s + 1], ex = b[0] - a[0], ez = b[1] - a[1], L = ex * ex + ez * ez || 1;
    const i0 = Math.max(0, Math.ceil(cellOf(Math.min(a[0], b[0]) - R))), i1 = Math.min(N - 1, Math.floor(cellOf(Math.max(a[0], b[0]) + R)));
    const j0 = Math.max(0, Math.ceil(cellOf(Math.min(a[1], b[1]) - R))), j1 = Math.min(N - 1, Math.floor(cellOf(Math.max(a[1], b[1]) + R)));
    for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) {
      const x = i * CELL - HALF, z = j * CELL - HALF, t = clamp(((x - a[0]) * ex + (z - a[1]) * ez) / L), d = Math.hypot(a[0] + ex * t - x, a[1] + ez * t - z);
      if (d < R) cb(idx(i, j), d, a[2] + (b[2] - a[2]) * t, a[3] + (b[3] - a[3]) * t, a[4] + (b[4] - a[4]) * t);
    }
  }
}

/** Bridge deck height at a point, or -Infinity off the deck. */
export function deckAt(x, z) {
  const { a, b, hw } = BRIDGE, ex = b[0] - a[0], ez = b[1] - a[1], L = Math.hypot(ex, ez), t = ((x - a[0]) * ex + (z - a[1]) * ez) / L, s = ((x - a[0]) * ez - (z - a[1]) * ex) / L;
  return t < -.4 || t > L + .4 || Math.abs(s) > hw ? -Infinity : lerp(a[2], b[2], clamp(t / L)) + .12;
}
