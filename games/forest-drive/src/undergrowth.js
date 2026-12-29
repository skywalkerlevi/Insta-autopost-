// Undergrowth for phones. Plants are placed on the CPU in 8 m squares as the car reaches them,
// and only squares in view are handed to the GPU, so no time goes on grass nobody can see.
import * as T from 'three';
import * as M from './map.js';
import { U, NOISE_VERT } from './shading.js';
import { LV, LF, liteUniforms } from './lite.js';
import { assets, tex } from './assets.js';
import { clamp, lerp, smooth } from './util.js';

const C = 8, road = p => smooth(p.hw + .1, p.hw + 1.3, p.rd), mix3 = (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];
/* n: plants tried per square metre and r: reach in metres, for low, medium and high */
const KINDS = [
  { geo: ['tuft', 'near'], map: 'tuft_d', cut: .4, size: [.55, 1.35], n: [2.2, 3, 3.6], r: [20, 27, 35], sway: .16, top: .4, d: p => p.grass * 1.15 * lerp(.35, 1, smooth(p.hw - .6, p.hw + .8, p.rd)), tint: (a, b) => mix3([.25, .35, .14], [.56, .57, .27], a * a) },
  { geo: ['mat', 'near'], map: 'tuft_d', cut: .4, size: [.5, 1.05], n: [1.2, 2, 2.8], r: [13, 17, 22], sway: .16, top: .4, d: p => (.2 + p.grass) * road(p), tint: (a, b) => mix3([.22, .33, .13], [.42, .47, .21], b) },
  { geo: ['fern', 'near'], map: 'fern_d', cut: .4, size: [.45, 1.25], n: [.08, .13, .2], r: [20, 26, 34], sway: .06, top: .4, d: p => smooth(.1, .6, p.can) * .75 * road(p) * (1 - p.rock) * (1 - p.mud * .7), tint: a => mix3([.6, .75, .5], [1.1, 1.05, .6], a) },
  { geo: ['shrub', 'b'], map: 'shrub_d', size: [.6, 1.4], n: [.02, .03, .045], r: [22, 28, 34], sway: .05, top: 1, d: p => p.rd > p.hw + 1.4 ? .4 * road(p) * (1 - p.rock * .8) : 0, tint: a => mix3([.55, .8, .4], [1.05, .95, .5], a) },
  { geo: ['nettle', 'near'], map: 'nettle_d', size: [1.6, 4.4], n: [0, .06, .16], r: [0, 11, 15], sway: .1, top: .4, d: p => .5 * road(p) * (1 - p.rock), tint: () => [1.9, 2.4, 1.6] },
  { geo: ['dandelion', 'near'], map: 'dandelion_d', size: [1, 2], n: [0, .15, .4], r: [0, 8, 11], sway: .16, top: .12, d: p => .55 * p.grass * (1 - p.can) * road(p), tint: () => [1.1, 1.1, 1.1] }];

function hash(x, z, k) { let h = Math.imul(x, 374761393) + Math.imul(z, 668265263) + Math.imul(k, 2147483629) | 0; h = Math.imul(h ^ h >>> 13, 1274126177); return ((h ^ h >>> 16) >>> 0) / 4294967296; }
const P = { hw: 0, rd: 0, mud: 0, rock: 0, can: 0, gravel: 0, grass: 0 };
function probe(x, z) { const i = clamp(Math.round((x + M.HALF) / M.CELL), 0, M.N - 1), j = clamp(Math.round((z + M.HALF) / M.CELL), 0, M.N - 1), o = (j * M.N + i) * 4, a = M.A, b = M.B; P.rd = a[o] / 255 * 12; P.mud = a[o + 1] / 255; P.rock = a[o + 2] / 255; P.can = b[o] / 255; P.gravel = b[o + 1] / 255; P.grass = b[o + 2] / 255; P.hw = b[o + 3] / 255 * 6; return P; }

export class Undergrowth {
  constructor(scene) {
    this.at = new T.Vector3(1e9); this.dir = new T.Vector3(); this.v = new T.Vector3(); this.s = new T.Sphere(new T.Vector3(), 7.2); this.m4 = new T.Matrix4(); this.fr = new T.Frustum(); this.age = 0; this.trim = 1;
    this.kinds = KINDS.map((o, id) => {
      const src = assets.geo[o.geo[0]][o.geo[1]], g = new T.InstancedBufferGeometry(); g.index = src.index; for (const a of ['position', 'normal', 'uv']) g.setAttribute(a, src.attributes[a]); const u = { value: 30 };
      const m = new T.ShaderMaterial({ name: 'under', side: T.DoubleSide, defines: o.cut ? { LAT: o.cut } : {}, uniforms: liteUniforms({ map: { value: tex(o.map) }, uR: u, uK: { value: new T.Vector2(o.sway, o.top) } }),
        vertexShader: `${NOISE_VERT}${LV}attribute vec4 aP,aT;attribute vec2 aR;uniform float uR;uniform vec2 uK;uniform highp vec3 uCar;varying vec2 vU;varying vec3 vC;
void main(){float dc=distance(aP.xz,cameraPosition.xz)/uR,s=aP.w*smoothstep(1.,.82,dc)*smoothstep(1.6,3.6,distance(aP.xyz,cameraPosition));
 vec3 ca=uCar-cameraPosition,cp=aP.xyz-cameraPosition;float ct=clamp(dot(cp,ca)/max(dot(ca,ca),.01),0.,.8);s*=smoothstep(.5+.9*ct,.9+1.2*ct,length(cp-ca*ct)); // nothing stands between the camera and the car
 vec3 q=position*s;q.xz=mat2(aR.x,aR.y,-aR.y,aR.x)*q.xz;float hn=q.y;vec3 b=aP.xyz,w=b+q+fdSway(b,hn*uK.x);
 vec2 aw=w.xz-uCar.xz;float cd=length(aw),pr=smoothstep(1.9,.7,cd)*step(abs(b.y-uCar.y),2.5);w.y-=hn*.78*pr;w.xz+=aw/max(cd,.1)*hn*.6*pr;vWP=w;vF=lFog(w);vU=uv;
 vec3 n=normalize(vec3(normal.x*.35,1.,normal.z*.35));float ao=mix(.45,1.,smoothstep(0.,uK.y,hn))*aT.a,sh=lShV((uShT*vec4(b+vec3(0.,.3,0.),1.)).xyz),bk=pow(max(dot(normalize(w-cameraPosition),uSunDir),0.),2.5);
 vC=aT.rgb*2.5*(ao*(uSunL*(max(dot(n,uSunDir),0.)*sh)+mix(uHemB,uHemT,n.y*.5+.5)+vec3(1.2,1.1,.5)*uSunCol*((bk*.42+.035)*mix(.3,1.,sh)))+lHead(w,normalize(uHeadPos-w))*.6);
 gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`,
        fragmentShader: `${LF}uniform sampler2D map;varying vec2 vU;varying vec3 vC;void main(){
vec4 t=texture2D(map,vU);
#ifdef LAT
if(t.a<LAT)discard;
#endif
gl_FragColor=vec4(lFin(t.rgb*vC*mix(1.,.72,uWet)),1.);}` });
      const mesh = new T.Mesh(g, m); mesh.frustumCulled = false; mesh.renderOrder = 1; mesh.userData.under = true; scene.add(mesh); return { o, id, g, mesh, u, cells: new Map(), max: 0, shown: 0 };
    }); this.meshes = this.kinds.map(k => k.mesh);
  }
  setQuality(v) {
    for (const k of this.kinds) {
      k.n = Math.round(k.o.n[v] * C * C); k.r = k.o.r[v]; k.u.value = k.r; k.cells.clear(); k.max = Math.ceil(k.o.n[v] * k.r * k.r * 1.9) + k.n * 4; k.mesh.visible = false; if (!k.n) continue;
      for (const [a, s, Arr, norm] of [['aP', 4, Float32Array, false], ['aR', 2, Float32Array, false], ['aT', 4, Uint8Array, true]]) { const b = new T.InstancedBufferAttribute(new Arr(k.max * s), s, norm); b.setUsage(T.DynamicDrawUsage); k.g.setAttribute(a, b); } k.g.dispose();
    } this.at.set(1e9, 0, 0);
  }
  /** Everything that grows in one square, in random order so any first part of it is a fair sample. */
  grow(k, cx, cz) {
    const o = k.o, n = k.n, p = new Float32Array(n * 4), t = new Uint8Array(n * 4), r = new Float32Array(n * 2); let c = 0, y = 0;
    for (let i = 0; i < n; i++) {
      const s = i + k.id * 4096, a = hash(cx * 7 + s, cz * 13, 1), b = hash(cx * 7 + s, cz * 13, 2), e = hash(cx * 7 + s, cz * 13, 3), x = (cx + a) * C, z = (cz + b) * C, q = probe(x, z); if (Math.abs(x) > M.HALF - 4 || Math.abs(z) > M.HALF - 4 || e > o.d(q) * (1 - smooth(.08, .5, q.gravel))) continue;
      const f = hash(cx * 7 + s, cz * 13, 4), h = hash(cx * 7 + s, cz * 13, 5), sc = o.size[0] + (o.size[1] - o.size[0]) * f * h * 1.8, an = f * 6.283, tn = o.tint(f, h); y = M.groundAt(x, z); p.set([x, y - .02 * sc, z, sc], c * 4); r[c * 2] = Math.cos(an); r[c * 2 + 1] = Math.sin(an); t.set([tn[0] * 102, tn[1] * 102, tn[2] * 102, (1 - q.can * .42) * 255], c * 4); c++;
    } return { n: c, y, p: p.subarray(0, c * 4), r: r.subarray(0, c * 2), t: t.subarray(0, c * 4), used: 0 };
  }
  update(cam, dt) {
    const p = cam.position, d = cam.getWorldDirection(this.v), jump = this.at.distanceTo(p) > 30; this.age += dt; if (!this.owed && this.at.distanceTo(p) < 1.6 && this.dir.dot(d) > .9945) return;
    this.at.copy(p); this.dir.copy(d); this.owed = false; this.fr.setFromProjectionMatrix(this.m4.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse)); this.tick = (this.tick ?? 0) + 1;
    for (const k of this.kinds) {
      if (!k.n) continue; const R = k.r, near = []; let left = jump ? 1e9 : 3;
      for (let j = Math.floor((p.z - R) / C); j <= Math.floor((p.z + R) / C); j++) for (let i = Math.floor((p.x - R) / C); i <= Math.floor((p.x + R) / C); i++) { const dx = (i + .5) * C - p.x, dz = (j + .5) * C - p.z, q = Math.hypot(dx, dz); if (q < R + 4) near.push([q, i, j]); } near.sort((a, b) => a[0] - b[0]);
      const { aP, aR, aT } = k.g.attributes; let n = 0;
      for (const [q, i, j] of near) {
        const key = (j + 512) * 1024 + i + 512; let c = k.cells.get(key); if (!c) { if (left-- <= 0) { this.owed = true; continue; } k.cells.set(key, c = this.grow(k, i, j)); } c.used = this.tick; if (!c.n) continue; this.s.center.set((i + .5) * C, c.y, (j + .5) * C); if (q > 8 && !this.fr.intersectsSphere(this.s)) continue;
        const m = Math.min(Math.ceil(c.n * this.trim * lerp(1, .55, clamp((q / R - .4) / .5))), k.max - n); if (m <= 0) break; aP.array.set(m === c.n ? c.p : c.p.subarray(0, m * 4), n * 4); aR.array.set(m === c.n ? c.r : c.r.subarray(0, m * 2), n * 2); aT.array.set(m === c.n ? c.t : c.t.subarray(0, m * 4), n * 4); n += m;
      }
      if (k.cells.size > 260) for (const [key, c] of k.cells) if (c.used < this.tick - 40) k.cells.delete(key);
      k.g.instanceCount = n; k.mesh.visible = n > 0; if (n) for (const a of [aP, aR, aT]) { a.clearUpdateRanges(); a.addUpdateRange(0, n * a.itemSize); a.needsUpdate = true; }
    }
  }
}
