export const clamp = (v, a = 0, b = 1) => v < a ? a : v > b ? b : v;
export const lerp = (a, b, t) => a + (b - a) * t;
export const smooth = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
/** Frame-rate independent approach. */
export const damp = (a, b, rate, dt) => lerp(a, b, 1 - Math.exp(-rate * dt));
export const move = (a, b, step) => a < b ? Math.min(b, a + step) : Math.max(b, a - step);
export const mod = (a, n) => ((a % n) + n) % n;

export function rng(seed) {
  let s = seed >>> 0;
  return () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
}

const perm = new Uint8Array(512), GX = new Float32Array(256), GY = new Float32Array(256);
{
  const r = rng(90210), p = Array.from({ length: 256 }, (_, i) => i);
  for (let i = 255; i > 0; i--) { const j = r() * (i + 1) | 0; [p[i], p[j]] = [p[j], p[i]]; }
  for (let i = 0; i < 512; i++) perm[i] = p[i & 255];
  for (let i = 0; i < 256; i++) { const a = r() * Math.PI * 2; GX[i] = Math.cos(a) * 1.5; GY[i] = Math.sin(a) * 1.5; }
}
/** 2D gradient noise, about -1..1. */
export function noise(x, y) {
  const xi = Math.floor(x), yi = Math.floor(y), fx = x - xi, fy = y - yi, X = xi & 255, Y = yi & 255;
  const u = fx * fx * fx * (fx * (fx * 6 - 15) + 10), v = fy * fy * fy * (fy * (fy * 6 - 15) + 10);
  const a = perm[X] + Y, b = perm[X + 1] + Y, g1 = perm[a], g2 = perm[b], g3 = perm[a + 1], g4 = perm[b + 1];
  const n1 = GX[g1] * fx + GY[g1] * fy, n2 = GX[g2] * (fx - 1) + GY[g2] * fy, n3 = GX[g3] * fx + GY[g3] * (fy - 1), n4 = GX[g4] * (fx - 1) + GY[g4] * (fy - 1);
  return lerp(lerp(n1, n2, u), lerp(n3, n4, u), v);
}
export function fbm(x, y, o = 4) { let s = 0, a = .5; for (let i = 0; i < o; i++) { s += a * noise(x, y); x = x * 2.03 + 17.1; y = y * 2.03 - 9.7; a *= .5; } return s; }
export function ridged(x, y, o = 4) { let s = 0, a = .5; for (let i = 0; i < o; i++) { const n = 1 - Math.abs(noise(x, y)) * 1.4; s += a * n * n; x = x * 2.07 + 31.7; y = y * 2.07 + 11.3; a *= .5; } return s; }

/** Catmull-Rom through points [x, z, ...], sampled about every `step` metres. */
export function spline(pts, step, closed = false) {
  const n = pts.length, out = [], g = i => closed ? pts[mod(i, n)] : pts[clamp(i, 0, n - 1)];
  for (let i = 0; i < (closed ? n : n - 1); i++) {
    const a = g(i - 1), b = g(i), c = g(i + 1), d = g(i + 2), k = Math.max(2, Math.ceil(Math.hypot(c[0] - b[0], c[1] - b[1]) / step));
    for (let j = 0; j < k; j++) {
      const t = j / k, t2 = t * t, t3 = t2 * t, f = m => .5 * (2 * b[m] + (c[m] - a[m]) * t + (2 * a[m] - 5 * b[m] + 4 * c[m] - d[m]) * t2 + (3 * b[m] - a[m] - 3 * c[m] + d[m]) * t3);
      out.push([f(0), f(1)]);
    }
  }
  if (!closed) out.push([...pts[n - 1]]);
  return out;
}
export const nextFrame = () => new Promise(r => setTimeout(r, 0));
