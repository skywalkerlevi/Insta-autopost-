// Plants the forest and draws it: scanned trees near the car, light versions further out,
// baked billboards to the horizon, and undergrowth that wraps around the camera on the GPU.
import * as T from 'three';
import * as M from './map.js';
import { mapU, HEIGHT_GLSL } from './terrain.js';
import { U, patch, LITE, LEAF_FRAG } from './shading.js';
import { Undergrowth } from './undergrowth.js';
import { assets, tex } from './assets.js';
import { rng, noise, smooth, clamp, lerp } from './util.js';

const { HALF } = M, G = 32, GN = M.SIZE / G;
/* species: height of the scan, billboard width/height, trunk radius, crown centre */
const SP = [
  { id: 'fir_b', h: 14.6, w: 8.2, r: .2, c: 9.4, s: [1.15, 1.95] }, { id: 'fir_c', h: 15.2, w: 8.4, r: .19, c: 10, s: [1.1, 1.85] },
  { id: 'leaf_a', h: 15.4, w: 17.5, r: .3, c: 9, s: [.75, 1.3] }, { id: 'leaf_b', h: 13.8, w: 15.4, r: .27, c: 8, s: [.75, 1.35] },
  { id: 'spruce', h: 7.2, w: 5.2, r: .12, c: 2.6, s: [.55, 1.9] }];
/* Phones: each billboard is cut close to its tree (height, half width at foot, belly and top), which saves
   two fifths of the pixels that would only be thrown away. Measured from the baked pictures. */
const CUT = [[0, .15, .615, .47, .969, .252], [0, .13, .599, .47, .964, .275], [0, .03, .599, .5, .909, .424], [0, .03, .583, .5, .878, .411], [0, .5, .49, .5, .995, .028]];
export const CARD_GLSL = `const vec2 SHP[15]=vec2[15](${CUT.flatMap(c => [0, 2, 4].map(i => `vec2(${c[i].toFixed(3)},${c[i + 1].toFixed(3)})`)).join()});vec3 card(vec3 p,int k){vec2 s=SHP[k*3+int(p.y+.5)];return vec3(sign(p.x)*s.y,s.x,0.);}`;
export const trees = []; const grid = Array.from({ length: GN * GN }, () => []), props = Array.from({ length: GN * GN }, () => []);
const cellAt = (x, z) => clamp((z + HALF) / G | 0, 0, GN - 1) * GN + clamp((x + HALF) / G | 0, 0, GN - 1);
export const state = { density: 1 };

/** Solid things near a point, for collisions: cb(x, z, radius, topY). */
export function solidsNear(x, z, rad, cb) {
  const i0 = clamp((x - rad + HALF) / G | 0, 0, GN - 1), i1 = clamp((x + rad + HALF) / G | 0, 0, GN - 1), j0 = clamp((z - rad + HALF) / G | 0, 0, GN - 1), j1 = clamp((z + rad + HALF) / G | 0, 0, GN - 1);
  for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) {
    for (const t of grid[j * GN + i]) if (t.pr < state.density && t.rad > 0 && Math.abs(t.x - x) < rad + 1 && Math.abs(t.z - z) < rad + 1) cb(t.x, t.z, t.rad, t.y + 12);
    for (const t of props[j * GN + i]) if (t.rad > 0 && Math.abs(t.x - x) < rad + t.rad && Math.abs(t.z - z) < rad + t.rad) cb(t.x, t.z, t.rad, t.top);
  }
  for (const t of extra) if (Math.abs(t.x - x) < rad + t.rad && Math.abs(t.z - z) < rad + t.rad) cb(t.x, t.z, t.rad, t.top);
}
export const extra = []; // cabin walls, bridge rails and signs add themselves here

export async function plant(tick) {
  const r = rng(4711), step = 4.3, n = Math.floor(M.SIZE / step), riv = {}, clear = M.PLACES.map(p => [p.x, p.z, { cabin: 17, camp: 17, oak: 20, glade: 24, summit: 15 }[p.id] ?? 0]);
  for (let j = 1; j < n; j++) {
    if (j % 50 === 0) { tick(j / n); await new Promise(q => setTimeout(q)); }
    for (let i = 1; i < n; i++) {
      const x = (i + (r() - .5) * .95) * step - HALF, z = (j + (r() - .5) * .95) * step - HALF, a = r(), b = r(), c = r(), pr = r();
      const rd = M.roadDist(x, z), hw = M.halfWidthAt(x, z); if (rd < hw + 1.7 + a * 1.2 || M.gravelAt(x, z) > .3) continue;
      const sl = M.slopeAt(x, z); if (sl > 1) continue;
      const me = M.maskMeadow(x, z), mt = M.maskMountain(x, z), mu = M.maskMud(x, z), y = M.groundAt(x, z), clump = noise(x / 38, z / 38) + .4 * noise(x / 13, z / 13);
      if (clear.some(q => q[2] && Math.hypot(x - q[0], z - q[1]) < q[2])) continue;
      let d = .74 + .5 * clump; d = lerp(d, .028 + .5 * smooth(.62, .85, clump), me); d = lerp(d, (.42 + .5 * clump) * smooth(128, 78, y), mt); d = lerp(d, .5 + .45 * clump, mu); d *= smooth(1, .6, sl);
      if (b > d) { if (b < d + .16 && a > .5 && me < .5 && mt < .7) add(4, x, z, y, .25 + c * .3, pr); continue; }
      const fir = lerp(lerp(.66, .96, mt), .18, me) - mu * .3 + .3 * noise(x / 70 + 9, z / 70);
      const k = c < fir ? (a < .38 ? 0 : a < .68 ? 1 : 4) : a < .55 ? 2 : 3, S = SP[k];
      add(k, x, z, y, lerp(S.s[0], S.s[1], r()) * (1 - mt * .25) * (mu > .5 ? .92 : 1), pr);
    }
  }
  add(2, 300, 82, M.groundAt(300, 82), 1.75, 0); // the Lone Oak
  function add(k, x, z, y, s, pr) { const t = { k, x, z, y: y - .12 * s - M.slopeAt(x, z) * .25, s, rot: r() * 6.283, tint: r(), pr, rad: k === 4 && s < .8 ? 0 : SP[k].r * s }; trees.push(t); grid[cellAt(x, z)].push(t); }
  /* canopy shade map, used as baked light for the ground */
  const can = new Float32Array(M.N * M.N);
  for (const t of trees) { const R = [2.6, 2.7, 5, 4.6, 1.9][t.k] * t.s, u = (t.x + HALF) / M.CELL, v = (t.z + HALF) / M.CELL, q = R / M.CELL; for (let j = Math.max(0, Math.ceil(v - q)); j <= Math.min(M.N - 1, v + q); j++) for (let i = Math.max(0, Math.ceil(u - q)); i <= Math.min(M.N - 1, u + q); i++) { const d = Math.hypot(i - u, j - v) / q; if (d < 1) can[j * M.N + i] += (1 - d * d) * .85; } }
  for (let o = 0; o < can.length; o++) M.B[o * 4] = Math.min(1, can[o]) * 255;
  /* logs, stumps, branches and stone */
  for (let q = 0; q < 15500; q++) {
    const x = (r() - .5) * (M.SIZE - 8), z = (r() - .5) * (M.SIZE - 8), rd = M.roadDist(x, z), hw = M.halfWidthAt(x, z), rock = M.rockAt(x, z), gr = M.gravelAt(x, z), can2 = M.canopyAt(x, z), a = r(), y = M.groundAt(x, z);
    M.riverAt(x, z, riv); let k = null, s = 1, rad = 0;
    if (gr > .35) { if (a < .5 || riv.d > riv.w + 6) continue; k = 'boulder'; s = .22 + r() ** 3 * 1.5; const ford = Math.min(...M.FORDS.map(q => Math.hypot(x - q[0], z - q[1])), Math.hypot(x + 103, z + 494)); if (ford < 12 || rd < hw + 2) s = Math.min(s, .16); }
    else if (rock > .3 || (M.maskMountain(x, z) > .4 && a < .5)) { k = 'boulder'; s = .35 + r() ** 3.2 * 3.6; if (rd < hw + .6 + s * 1.1) { if (rd < hw - .6 || a > .4) continue; s = .22; } }
    else if (rd < hw + 1.6 || M.maskMeadow(x, z) > .6 && a > .08) continue;
    else if (a < .1) { k = 'boulder'; s = .25 + r() ** 3 * 1.8; if (rd < hw + 1 + s) continue; }
    else if (can2 > .15) { k = a < .3 ? 'log' : a < .5 ? 'stump' : 'branch'; s = k === 'log' ? 1.2 + r() * 1.5 : k === 'stump' ? .7 + r() * .7 : .8 + r() * 1.4; if (k !== 'branch' && rd < hw + 3.2) continue; } else continue;
    if (k === 'boulder' && s > .42) rad = s * .72; else if (k === 'stump') rad = .42 * s;
    props[cellAt(x, z)].push({ k, x, z, y: y + ({ boulder: -.16, log: .03, stump: -.02, branch: .1 })[k] * s, s, sy: k === 'boulder' ? .65 + r() * .5 : 1, rot: r() * 6.283, tilt: k === 'boulder' ? (r() - .5) * .7 : 0, rad, top: y + (k === 'boulder' ? .62 * s : .45 * s), tint: .8 + r() * .35 });
  }
}

/* ---------- materials ---------- */
const PUFF = c => `vec3 pc=transformed-vec3(0.,${c.toFixed(1)},0.);`;
function leafMat(map, sp, alpha, key) {
  return patch(new T.MeshLambertMaterial({ map, side: T.DoubleSide, alphaTest: alpha ? .36 : 0 }), {
    key: 'leaf' + key + (alpha ? 'a' : ''), lite: { off: '1.6', vs: LEAF_LIT, head: 'varying float vFd;uniform highp vec2 uFade;uniform highp vec3 uCar;', fs: `if(vFd>uFade.x+fdHash(gl_FragCoord.xy)*uFade.y)discard;${CLEAR}vec4 tx=texture2D(map,vU);
#ifdef LAT
if(tx.a<LAT)discard;
#endif
gl_FragColor=vec4(lFin(tx.rgb*vCo*vHl*${alpha ? 'vec3(.8,.66,.62)' : FIR}),1.);` }, use: ['uSunCol', 'uCar'], vertHead: 'varying float vAO;varying float vFd;',
    vertNormal: `vec3 objectNormal=normalize(mix(normal,normalize(position-vec3(0.,${(sp.c * .82).toFixed(1)},0.)),.72));`,
    vert: `vAO=mix(.42,1.,smoothstep(.0,${(sp.w * .36).toFixed(2)},length(transformed.xz)+max(transformed.y-${sp.c.toFixed(1)},0.)*.35));`,
    vertWorld: 'float hh=max(transformed.y,0.)*.05;fdW.xyz+=fdSway(fdW.xyz,hh*hh*.55)+fdSway(fdW.xyz*7.,.018);vFd=length(instanceMatrix[3].xyz-cameraPosition);',
    fragHead: 'varying float vAO;varying float vFd;uniform vec3 uSunCol,uCar;uniform vec2 uFade;', u: { uFade: FADE },
    frag: { ...LEAF_FRAG, map_fragment: `${CLEAR}
#include <map_fragment>\ndiffuseColor.rgb*=${alpha ? 'vec3(.8,.66,.62)' : FIR};`, alphatest_fragment: 'if(vFd>uFade.x+fdHash(gl_FragCoord.xy)*uFade.y)discard;\n#include <alphatest_fragment>',
      normal_fragment_begin: 'vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;',
      aomap_fragment: 'reflectedLight.indirectDiffuse*=vAO;reflectedLight.directDiffuse*=mix(.55,1.,vAO);' },
  });
}
/* phones light leaves at the corners of each card */
const LEAF_LIT = 'float ls=mix(.3,1.,lShV(vSt)),lb=pow(max(dot(normalize(vWP-cameraPosition),uSunDir),0.),2.5);vHl+=vAO*(uSunL*(max(dot(vN,uSunDir),0.)*mix(.55,1.,vAO)*ls)+mix(uHemB,uHemT,vN.y*.5+.5)+vec3(1.2,1.1,.5)*uSunCol*((lb*.42+.035)*ls));';
const FIR = 'vec3(2.2,2.2,2.1)';
/* branches between the camera and the car thin out so the view stays clear */
const CLEAR = 'vec3 ca=uCar+vec3(0.,.6,0.)-cameraPosition;float ct=clamp(dot(vWP-cameraPosition,ca)/max(dot(ca,ca),.01),0.,.86);if(length(vWP-cameraPosition-ca*ct)<(.45+1.5*ct)*(.55+.9*fdHash(gl_FragCoord.xy+.5)))discard;';
export const FADE = { value: new T.Vector2(110, 14) };
function woodMat(map, nmap, key, gain = 1) {
  return patch(new T.MeshLambertMaterial({ map, normalMap: nmap ?? null }), {
    key: 'wood' + key + gain, lite: { off: '.5', head: 'varying float vFd,vHy;uniform highp vec2 uFade;', pre: 'if(vFd>uFade.x+fdHash(gl_FragCoord.xy)*uFade.y)discard;', albedo: `c*=${gain.toFixed(1)}*mix(1.,.6,uWet*.8)*mix(.6,1.,smoothstep(0.,1.2,vHy));` }, use: ['uWet'], vertHead: 'varying float vFd;varying float vHy;', vert: 'vHy=transformed.y;',
    vertWorld: 'float hh=max(transformed.y,0.)*.05;fdW.xyz+=fdSway(fdW.xyz,hh*hh*.55);vFd=length(instanceMatrix[3].xyz-cameraPosition);', u: { uFade: FADE },
    fragHead: 'varying float vFd;varying float vHy;uniform vec2 uFade;uniform float uWet;',
    frag: { alphatest_fragment: 'if(vFd>uFade.x+fdHash(gl_FragCoord.xy)*uFade.y)discard;', map_fragment: '#include <map_fragment>\ndiffuseColor.rgb*=' + gain.toFixed(1) + '*mix(1.,.6,uWet*.8)*mix(.6,1.,smoothstep(0.,1.2,vHy));' },
  });
}
function stoneMat(name) {
  return patch(new T.MeshStandardMaterial({ map: tex(name + '_d'), normalMap: tex(name + '_n', false), roughness: .92 }), {
    key: 'stone' + (name === 'boulder' ? 1 : 0), lite: { off: '.7', albedo: `c*=mix(1.,.55,uWet);${name === 'boulder' ? 'vec4 mz=texture2D(tNz,vWP.xz*.09);c=mix(c,vec3(.055,.075,.022)*(.6+mz.g),smoothstep(.35,.85,vN.y+mz.r*.6-.35)*.7);' : ''}` }, use: ['uWet'], fragHead: 'uniform float uWet;varying float vUpN;', vertHead: 'varying float vUpN;', vertWorld: 'vUpN=normalize(mat3(instanceMatrix)*objectNormal).y;',
    frag: { map_fragment: `#include <map_fragment>\ndiffuseColor.rgb*=mix(1.,.55,uWet);${name === 'boulder' ? 'float ms=smoothstep(.35,.85,vUpN+fdNoise(vWP.xz*2.3)*.6-.35);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.055,.075,.022)*(.6+fdNoise(vWP.xz*19.)),ms*.7);' : ''}`, roughnessmap_fragment: 'float roughnessFactor=mix(roughness,.42,uWet);' },
  });
}

/** Young spruce: the scanned fir crown reshaped into a full cone that reaches the ground. */
function makeSpruce() {
  const f = assets.geo.fir_b, out = {};
  for (const [src, dst, k] of [['twig', 'twig', 1], ['twig_m', 'twig_m', 1], ['twig_l', 'twig_l', 1], ['trunk_m', 'trunk', 0], ['trunk_m', 'trunk_m', 0], ['trunk_l', 'trunk_l', 0]]) {
    const g = f[src].clone(), p = g.attributes.position;
    for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i); if (k) { const t = clamp((y - 3.7) / 10.4), s = 1.05 * (1 - t) ** .8 + .1; p.setXYZ(i, x * s, .25 + t * 6.9, z * s); } else p.setXYZ(i, x * .32, y * .8, z * .32); }
    out[dst] = g;
  }
  assets.geo.spruce = out;
}

export class Forest {
  constructor(scene, renderer) {
    this.scene = scene; this.r = renderer; makeSpruce();
    const w = { fir: woodMat(tex('fir_trunk_d'), tex('fir_trunk_n', false), 'n', 2.1), root: woodMat(tex('fir_root_d'), null, '', 1.5), dead: woodMat(tex('fir_dead_d'), null, '', 1.5), leaf: woodMat(tex('leaf_trunk_d'), tex('leaf_trunk_n', false), 'n') };
    this.sets = SP.map((s, k) => {
      const g = assets.geo[s.id], conifer = k < 2 || k === 4, leaf = leafMat(tex(conifer ? 'fir_twig_d' : 'leaf_twig_d'), s, !conifer, k), wood = conifer ? w.fir : w.leaf;
      const near = [[g.trunk, wood], [g.twig, leaf]], mid = [[g.trunk_m, wood], [g.twig_m, leaf]], low = [[g.trunk_l, wood], [g.twig_l, leaf]];
      if (g.root) near.push([g.root, w.root]); if (g.dead) near.push([g.dead, w.dead]);
      /* only the light mesh casts shadows; trees drawn in more detail are appended to it for that pass */
      return { near: near.map(q => this.inst(...q, 90, false)), mid: mid.map(q => this.inst(...q, 320, false)), low: low.map(q => { const m = this.inst(...q, 760, true); m.onBeforeShadow = () => { m.count = m.userData.all; }; m.onAfterShadow = () => { m.count = m.userData.n; }; return m; }) };
    });
    const st = n => stoneMat(n), P = assets.geo;
    this.props = Object.fromEntries(['boulder', 'log', 'stump', 'branch'].map(n => { const m = n === 'branch' ? patch(new T.MeshLambertMaterial({ map: tex('branch_d') }), { key: 'br' }) : st(n); return [n, { near: this.inst(P[n].near, m, 260, true), far: P[n].far ? this.inst(P[n].far, m, 900, false) : null, m }]; }));
    this.tmp = new T.Matrix4(); this.q = new T.Quaternion(); this.e = new T.Euler(); this.v = new T.Vector3(); this.sv = new T.Vector3(); this.col = new T.Color(); this.fr = new T.Frustum(); this.last = new T.Vector3(1e9); this.tick = 0;
    this.bake(); this.makeFar(); this.makeFields();
  }
  inst(g, m, n, cast) { const i = new T.InstancedMesh(g, m, n); i.count = 0; i.castShadow = cast; i.receiveShadow = true; i.frustumCulled = false; i.instanceMatrix.setUsage(T.DynamicDrawUsage); i.setColorAt(0, new T.Color(1, 1, 1)); i.instanceColor.setUsage(T.DynamicDrawUsage); this.scene.add(i); return i; }
  setQuality(q) {
    if (LITE.on) {
      const p = this.lv = q.vegetation; state.density = [.7, .85, 1][p]; this.R0 = [0, 0, 8][p]; this.RM = [9, 12, 15][p]; this.R1 = [28, 36, 46][p]; this.propR = [45, 60, 80][p]; this.span = 0; this.shadowTrees = false; FADE.value.set(this.R1, this.R1 * .14); this.last.set(1e9, 0, 0); this.under.setQuality(p);
      this.cells.forEach(c => { c.userData.n = c.userData.order.filter(v => v < state.density).length; c.geometry.instanceCount = c.userData.n; }); return;
    }
    state.density = [.62, .85, 1][q.preset]; this.R0 = [0, 13, 26][q.preset]; this.RM = [17, 38, 60][q.preset]; this.R1 = [42, 74, 108][q.preset]; this.span = [0, 34, 52, 68][q.shadows]; FADE.value.set(this.R1, this.R1 * .14); this.last.set(1e9, 0, 0);
    this.propR = [70, 120, 170][q.preset]; const veg = q.vegetation;
    for (const f of this.fields) { const [n, W] = f.lod[veg]; f.mesh.geometry.instanceCount = n; f.mesh.visible = n > 0; const s = Math.ceil(Math.sqrt(n)); f.u.uW.value = W; f.u.uSide.value = s; }
    this.cells.forEach(c => { c.geometry.instanceCount = c.userData.order.filter(p => p < state.density).length; });
    this.shadowTrees = q.shadows > 0;
  }

  /** Phones that still run late lose the furthest plants and model trees first. */
  setTrim(t) { const k = [1, .85, .7, .55][t], p = this.lv; this.under.trim = [1, .65, .4, .22][t]; this.under.at.set(1e9, 0, 0); this.R1 = [28, 36, 46][p] * k; this.RM = [9, 12, 15][p] * k; FADE.value.set(this.R1, this.R1 * .14); this.last.set(1e9, 0, 0); }

  /* ---- billboards baked from the real models ---- */
  bake() {
    const V = 8, w = 256, h = 384, mk = () => { const t = new T.WebGLRenderTarget(w * V, h * SP.length, { generateMipmaps: true, minFilter: T.LinearMipmapLinearFilter, magFilter: T.LinearFilter, samples: 0 }); t.texture.anisotropy = 4; return t; };
    this.atlas = mk(); this.atlasN = mk(); const r = this.r, sc = new T.Scene(), cam = new T.OrthographicCamera(-1, 1, 1, -1, .1, 100), old = r.getRenderTarget(), ac = r.autoClear, cc = r.getClearColor(new T.Color()), ca = r.getClearAlpha();
    const mat = (map, leaf, sp) => new T.ShaderMaterial({ side: T.DoubleSide, uniforms: { map: { value: map }, uN: { value: 0 }, uL: { value: leaf }, uK: { value: new T.Vector3(...(sp.w < 9 ? leaf ? [2.2, 2.2, 2.1] : [2, 2, 2] : leaf ? [.8, .66, .62] : [1, 1, 1])) } },
      vertexShader: `varying vec2 vU;varying vec3 vN;varying float vA;uniform float uL;void main(){vU=uv;vec3 n=mix(normal,normalize(position-vec3(0.,${(sp.c * .82).toFixed(2)},0.)),uL*.72);vN=(modelViewMatrix*vec4(n,0.)).xyz;vA=uL>.5?mix(.42,1.,smoothstep(0.,${(sp.w * .36).toFixed(2)},length(position.xz)+max(position.y-${sp.c.toFixed(2)},0.)*.35)):.8;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
      fragmentShader: 'uniform sampler2D map;uniform vec3 uK;uniform float uN;varying vec2 vU;varying vec3 vN;varying float vA;void main(){vec4 c=texture2D(map,vU);if(c.a<.42)discard;gl_FragColor=uN>.5?vec4(normalize(vN)*.5+.5,1.):vec4(sqrt(c.rgb*uK*vA),1.);}' });
    r.autoClear = false;
    for (const [t, n] of [[this.atlas, 0], [this.atlasN, 1]]) {
      r.setRenderTarget(t); r.setScissorTest(false); r.setClearColor(n ? new T.Color().setRGB(.5, .75, .85) : new T.Color().setRGB(.24, .27, .13), 0); r.clear();
      SP.forEach((s, k) => {
        const g = assets.geo[s.id], con = k < 2 || k === 4, o = new T.Group(); sc.clear(); sc.add(o);
        for (const [p, map, leaf] of [['trunk', con ? 'fir_trunk_d' : 'leaf_trunk_d', 0], ['root', 'fir_root_d', 0], ['dead', 'fir_dead_d', 0], ['twig', con ? 'fir_twig_d' : 'leaf_twig_d', 1]]) if (g[p]) { const m = new T.Mesh(g[p], mat(tex(map), leaf, s)); m.material.uniforms.uN.value = n; o.add(m); }
        cam.left = -s.w / 2; cam.right = s.w / 2; cam.top = s.h; cam.bottom = 0; cam.position.set(0, 0, 50); cam.lookAt(0, 0, 0); cam.updateProjectionMatrix();
        for (let v = 0; v < V; v++) { o.rotation.y = -v / V * Math.PI * 2; t.viewport.set(v * w, k * h, w, h); t.scissor.set(v * w, k * h, w, h); t.scissorTest = true; r.setRenderTarget(t); r.render(sc, cam); }
        o.children.forEach(m => m.material.dispose());
      });
      t.scissorTest = false; t.viewport.set(0, 0, t.width, t.height);
    }
    r.setRenderTarget(old); r.autoClear = ac; r.setClearColor(cc, ca);
  }
  makeFar() {
    const S = LITE.on ? 256 : 192, n = M.SIZE / S;  this.dims = SP.map(s => `vec2(${s.w.toFixed(1)},${s.h.toFixed(1)})`).join(); const B = Array.from({ length: n * n }, () => []); trees.forEach(t => B[clamp((t.z + HALF) / S | 0, 0, n - 1) * n + clamp((t.x + HALF) / S | 0, 0, n - 1)].push(t));
    const quad = new T.PlaneGeometry(1, LITE.on ? 2 : 1, 1, LITE.on ? 2 : 1); quad.translate(0, LITE.on ? 1 : .5, 0);
    this.farMat = patch(new T.MeshLambertMaterial({ side: T.DoubleSide }), {
      key: 'farTree', lite: { vhead: `uniform vec2 uFade;${CARD_GLSL}`, head: `uniform sampler2D tC,tNn;uniform highp vec2 uFade;varying vec2 vAt;varying float vT,vFd,vHt;varying vec3 vR,vFw;`, fs: `vec4 tc=texture2D(tC,vAt);if(tc.a*(1.+min(vFd,500.)*.0018)<.45||vFd<uFade.x+fdHash(gl_FragCoord.xy)*uFade.y)discard;
vec3 c=tc.rgb*tc.rgb*mix(vec3(.72,.8,.7),vec3(1.2,1.12,.85),vT)*mix(.62,1.,smoothstep(.1,.6,vHt)),nt=texture2D(tNn,vAt).xyz*2.-1.,n=normalize(vR*nt.x+vec3(0.,nt.y,0.)+vFw*nt.z);float b=pow(max(dot(-vFw,uSunDir),0.),2.5);
gl_FragColor=vec4(lFin(c*(uSunL*max(dot(n,uSunDir),0.)+mix(uHemB,uHemT,n.y*.5+.5)+vHl+vec3(1.2,1.1,.5)*uSunCol*((b*.42+.035)*.6*smoothstep(.15,.5,vHt)))),1.);` }, use: ['uSunCol'], u: { tC: { value: this.atlas.texture }, tNn: { value: this.atlasN.texture }, uFade: FADE },
      vertHead: `attribute vec4 aP;attribute vec3 aD;varying vec2 vAt;varying float vT,vK;varying float vFd;varying vec3 vR,vFw;varying float vHt;
const vec2 DIM[5]=vec2[5](${SP.map(s => `vec2(${s.w.toFixed(1)},${s.h.toFixed(1)})`).join()});`,
      vertWorld: `${LITE.on ? 'vec3 pp=card(position,int(aD.y+.5));' : 'vec3 pp=position;'}vec3 to=cameraPosition-aP.xyz;vFd=length(to);vec3 f=normalize(vec3(to.x,0.,to.z));vec3 rt=vec3(f.z,0.,-f.x);int k=int(aD.y+.5);vec2 dm=DIM[k]*aP.w;
 vec3 hh=vec3(0.);fdW=vec4(aP.xyz+rt*pp.x*dm.x*(1.+${LITE.on ? '.8*smoothstep(150.,700.,vFd)' : '0.'})+vec3(0.,pp.y*dm.y,0.)+fdSway(aP.xyz,pp.y*pp.y*.16),1.);if(vFd<uFade.x-1.)fdW.xyz=vec3(0.,-999.,0.);
 float an=atan(f.x,f.z)-aD.x;float v=mod(floor(an/6.28318*8.+.5),8.);vAt=vec2((v+clamp(pp.x+.5,.004,.996))/8.,(aD.y+clamp(pp.y,.002,.998))/5.);vT=aD.z;vR=rt;vFw=f;vHt=pp.y;vK=aD.y;`.replace('uniform', ''),
      fragHead: 'uniform sampler2D tC,tNn;uniform vec2 uFade;uniform vec3 uSunCol;varying vec2 vAt;varying float vT,vK;varying float vFd;varying vec3 vR,vFw;varying float vHt;',
      frag: {
        map_fragment: `vec4 tc=texture2D(tC,vAt);float al=tc.a*(1.+min(vFd,500.)*.0018);if(al<.45||vFd<uFade.x+fdHash(gl_FragCoord.xy)*uFade.y)discard;diffuseColor.rgb=tc.rgb*tc.rgb*mix(vec3(.72,.8,.7),vec3(1.2,1.12,.85),vT)*mix(.62,1.,smoothstep(.1,.6,vHt));`,
        normal_fragment_begin: 'vec3 nt=texture2D(tNn,vAt).xyz*2.-1.;vec3 nw=normalize(vR*nt.x+vec3(0.,1.,0.)*nt.y+vFw*nt.z);vec3 normal=normalize((viewMatrix*vec4(nw,0.)).xyz);vec3 nonPerturbedNormal=normal;',
        lights_fragment_end: LEAF_FRAG.lights_fragment_end.replace('*vAO', '*.6*smoothstep(.15,.5,vHt)'),
      },
      done: s => { s.vertexShader = s.vertexShader.replace('attribute vec4 aP;', 'uniform vec2 uFade;attribute vec4 aP;'); },
    });
    this.cells = B.map((list, c) => {
      list.sort((a, b) => a.pr - b.pr); const g = new T.InstancedBufferGeometry(); g.index = quad.index; g.setAttribute('position', quad.attributes.position); g.setAttribute('normal', quad.attributes.normal); g.setAttribute('uv', quad.attributes.uv);
      const p = new Float32Array(list.length * 4), d = new Float32Array(list.length * 3); let lo = 1e9, hi = -1e9;
      list.forEach((t, i) => { p.set([t.x, t.y, t.z, t.s], i * 4); d.set([t.rot, t.k, t.tint], i * 3); lo = Math.min(lo, t.y); hi = Math.max(hi, t.y + 30); });
      g.setAttribute('aP', new T.InstancedBufferAttribute(p, 4)); g.setAttribute('aD', new T.InstancedBufferAttribute(d, 3)); g.instanceCount = list.length;
      const m = new T.Mesh(g, this.farMat), x = (c % n + .5) * S - HALF, z = ((c / n | 0) + .5) * S - HALF; g.boundingSphere = new T.Sphere(new T.Vector3(x, (lo + hi) / 2, z), Math.hypot(S * .72, (hi - lo) / 2)); m.userData.order = list.map(t => t.pr); if (LITE.on) { m.position.set(x, 0, z); g.boundingSphere.center.set(0, (lo + hi) / 2, 0); m.renderOrder = 2; } m.receiveShadow = false; if (list.length) this.scene.add(m); return m;
    });
  }

  /* ---- undergrowth ---- */
  makeFields() {
    if (LITE.on) { this.under = new Undergrowth(this.scene); this.fields = this.under.meshes.map(mesh => ({ mesh })); return; }
    const P = assets.geo; this.fields = [];
    /* lod: [count, patch size] for low, medium, high vegetation */
    const add = (g, map, o) => {
      const n = o.lod[2][0], ig = new T.InstancedBufferGeometry(); ig.index = g.index; for (const a of ['position', 'normal', 'uv']) ig.setAttribute(a, g.attributes[a]);
      const id = new Float32Array(n); for (let i = 0; i < n; i++) id[i] = i; ig.setAttribute('aI', new T.InstancedBufferAttribute(id, 1));
      const u = { ...mapU, uW: { value: 50 }, uSide: { value: 100 } };
      const m = patch(new T.MeshLambertMaterial({ map, side: T.DoubleSide, alphaTest: o.alpha ?? .4 }), {
        key: 'field' + o.id, u, use: ['uCar', 'uSunCol', 'uWet'],
        vertHead: `attribute float aI;uniform float uW,uSide;uniform vec3 uCar;uniform sampler2D tA,tB;varying float vAO;varying vec3 vTn;${HEIGHT_GLSL}
float hs(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}`,
        vertNormal: 'vec3 objectNormal=normalize(vec3(normal.x*.35,1.,normal.z*.35));',
        vertWorld: `float st=uW/uSide;vec2 g=vec2(mod(aI,uSide),floor(aI/uSide));vec2 c0=floor(cameraPosition.xz/st-uSide*.5);vec2 cell=c0+mod(g-c0,uSide);
 float r1=hs(cell*.731+${o.seed}.1),r2=hs(cell*.517+${o.seed}.7),r3=hs(cell*.319+${o.seed}.9);vec2 p=(cell+vec2(r1,r2))*st;vec2 mu=mapUV(p);vec4 a=texture2D(tA,mu),b=texture2D(tB,mu);
 float dn=${o.density};float dc=distance(p,cameraPosition.xz)/(uW*.5);float s=step(r3,dn*(1.-smoothstep(.08,.5,b.g)))*smoothstep(1.,.82,dc)*(${o.size[0].toFixed(2)}+${(o.size[1] - o.size[0]).toFixed(2)}*r2*r1*1.8);
 float an=r1*6.283,cs=cos(an),sn=sin(an);vec3 q=transformed*s;q.xz=mat2(cs,sn,-sn,cs)*q.xz;float hn=position.y*s;
 vec3 bs=vec3(p.x,groundH(p)-.02*s,p.y);vec3 w=bs+q;w+=fdSway(bs,hn*${o.sway ?? '.16'});
 vec2 aw=w.xz-uCar.xz;float cd=length(aw);float pr=smoothstep(1.9,.7,cd)*step(abs(bs.y-uCar.y),2.5);w.y-=hn*.78*pr;w.xz+=aw/max(cd,.1)*hn*.6*pr;
 fdW=s>.001?vec4(w,1.):vec4(0.,-999.,0.,1.);vAO=mix(.45,1.,smoothstep(0.,${o.top ?? '.4'},hn))*(1.-b.r*.42);vTn=${o.tint};`,
        fragHead: 'varying float vAO;varying vec3 vTn;uniform vec3 uSunCol,uCar;uniform float uWet;',
        frag: { map_fragment: (o.big ? CLEAR : '') + '\n#include <map_fragment>\ndiffuseColor.rgb*=vTn*mix(1.,.72,uWet);', normal_fragment_begin: 'vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;', ...LEAF_FRAG, aomap_fragment: 'reflectedLight.indirectDiffuse*=vAO;reflectedLight.directDiffuse*=vAO;' },
      });
      const mesh = new T.Mesh(ig, m); mesh.frustumCulled = false; mesh.receiveShadow = true; mesh.userData.under = true; this.scene.add(mesh); this.fields.push({ mesh, u, lod: o.lod });
    };
    const road = 'smoothstep(b.a*6.+.1,b.a*6.+1.3,a.r*12.)', T1 = tex('tuft_d');
    add(P.tuft.near, T1, { id: 'g', big: 1, seed: 3, density: `b.b*1.15*mix(.35,1.,smoothstep(b.a*6.-.6,b.a*6.+.8,a.r*12.))`, size: [.55, 1.35], tint: 'mix(vec3(.25,.35,.14),vec3(.56,.57,.27),r1*r1)', lod: [[3600, 34], [16900, 60], [40000, 88]] });
    add(P.mat.near, T1, { id: 'm', seed: 8, density: `(.2+b.b)*${road}`, size: [.5, 1.05], tint: 'mix(vec3(.22,.33,.13),vec3(.42,.47,.21),r2)', lod: [[1600, 30], [9025, 50], [25600, 72]] });
    add(P.fern.near, tex('fern_d'), { id: 'f', seed: 5, density: `smoothstep(.1,.6,b.r)*.75*${road}*(1.-a.b)*(1.-b.g)*(1.-a.g*.7)`, size: [.45, 1.25], tint: 'mix(vec3(.6,.75,.5),vec3(1.1,1.05,.6),r1)', sway: '.06', lod: [[220, 46], [1100, 80], [2500, 104]] });
    add(P.shrub.near, tex('shrub_d'), { id: 's', big: 1, seed: 7, alpha: 0, density: `.42*${road}*(1.-a.b*.8)*(1.-b.g)*step(b.a*6.+1.6,a.r*12.)`, size: [.7, 1.5], tint: 'mix(vec3(.6,.85,.45),vec3(1.1,1.05,.6),r2)', sway: '.05', top: '1.', lod: [[0, 50], [196, 70], [484, 100]] });
    add(P.shrub.b, tex('shrub_d'), { id: 't', big: 1, seed: 11, alpha: 0, density: `.36*${road}*(1.-a.b*.8)*(1.-b.g)*step(b.a*6.+1.4,a.r*12.)`, size: [.6, 1.4], tint: 'mix(vec3(.55,.8,.4),vec3(1.05,.95,.5),r1)', sway: '.05', top: '1.', lod: [[64, 44], [196, 70], [484, 100]] });
    add(P.nettle.near, tex('nettle_d'), { id: 'n', seed: 13, alpha: 0, density: `.5*${road}*(1.-a.b)*(1.-b.g)`, size: [1.6, 4.4], tint: 'vec3(1.9,2.4,1.6)', sway: '.1', lod: [[0, 30], [500, 36], [1600, 52]] });
    add(P.dandelion.near, tex('dandelion_d'), { id: 'd', seed: 17, alpha: 0, density: `.55*b.b*(1.-b.r)*${road}`, size: [1, 2], tint: 'vec3(1.1)', top: '.12', lod: [[0, 20], [380, 26], [1200, 38]] });
  }

  /* ---- detail lists around the camera ---- */
  update(cam, focus, dt) {
    if (LITE.on) this.under.update(cam, dt);
    if (++this.tick % (LITE.on ? 3 : 6) && this.last.distanceTo(cam.position) < 5) return;
    if (LITE.on) for (const c of this.cells) { const d = Math.max(Math.abs(c.position.x - cam.position.x), Math.abs(c.position.z - cam.position.z)) - 128; c.geometry.instanceCount = Math.ceil(c.userData.n * (d > 480 ? .22 : d > 230 ? .36 : d > 90 ? .62 : 1)); }
 this.last.copy(cam.position);
    this.tmp.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse); this.fr.setFromProjectionMatrix(this.tmp); const c = cam.position, sph = this.sph ??= new T.Sphere();
    const n = this.sets.map(() => [0, 0, 0]), more = this.sets.map(() => []), R = this.R1 * 1.16, pn = { boulder: [0, 0], log: [0, 0], stump: [0, 0], branch: [0, 0] }, PR = this.propR, RR = Math.max(R, PR);
    const i0 = clamp((c.x - RR + HALF) / G | 0, 0, GN - 1), i1 = clamp((c.x + RR + HALF) / G | 0, 0, GN - 1), j0 = clamp((c.z - RR + HALF) / G | 0, 0, GN - 1), j1 = clamp((c.z + RR + HALF) / G | 0, 0, GN - 1);
    for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) {
      for (const t of grid[j * GN + i]) {
        if (t.pr >= state.density) continue; const d = Math.hypot(t.x - c.x, t.z - c.z); if (d > R) continue;
        const shadow = this.shadowTrees && Math.hypot(t.x - focus.x, t.z - focus.z) < this.span; sph.center.set(t.x, t.y + 8 * t.s, t.z); sph.radius = 9 * t.s; if (!shadow && !this.fr.intersectsSphere(sph)) continue;
        const l = d < this.R0 && (!LITE.on || t.k > 1 && t.k < 4) ? 0 : d < this.RM ? 1 : 2, set = this.sets[t.k][LODS[l]], k = n[t.k][l]; if (k >= set[0].instanceMatrix.count) continue; n[t.k][l]++; if (l < 2 && shadow) more[t.k].push(t);
        this.tmp.compose(this.v.set(t.x, t.y, t.z), this.q.setFromAxisAngle(UP, t.rot), this.sv.set(t.s, t.s * (.92 + t.tint * .16), t.s)); this.col.setRGB(lerp(.72, 1.2, t.tint), lerp(.8, 1.12, t.tint), lerp(.7, .85, t.tint));
        for (const m of set) { m.setMatrixAt(k, this.tmp); m.setColorAt(k, this.col); }
      }
      for (const t of props[j * GN + i]) {
        const d = Math.hypot(t.x - c.x, t.z - c.z), vis = t.s > 1.4 ? PR : PR * (.3 + t.s * .35); if (d > vis) continue; sph.center.set(t.x, t.y, t.z); sph.radius = 2 * t.s; if (d > 30 && !this.fr.intersectsSphere(sph)) continue;
        const S = this.props[t.k], l = d < (LITE.on ? 5 + t.s * 5 : 14 + t.s * 12) || !S.far ? 0 : 1, m = l ? S.far : S.near, k = pn[t.k][l]; if (k >= m.instanceMatrix.count) continue; pn[t.k][l]++;
        this.tmp.compose(this.v.set(t.x, t.y, t.z), this.q.setFromEuler(this.e.set(t.tilt, t.rot, t.tilt * .7)), this.sv.set(t.s, t.s * t.sy, t.s)); m.setMatrixAt(k, this.tmp); m.setColorAt(k, this.col.setScalar(t.tint));
      }
    }
    this.sets.forEach((s, k) => {
      let c = n[k][2]; const vis = c; for (const t of more[k]) { if (c >= 760) break; this.tmp.compose(this.v.set(t.x, t.y, t.z), this.q.setFromAxisAngle(UP, t.rot), this.sv.set(t.s, t.s * (.92 + t.tint * .16), t.s)); for (const m of s.low) m.setMatrixAt(c, this.tmp); c++; }
      LODS.forEach((q, l) => s[q].forEach(m => { fin(m, l < 2 ? n[k][l] : c); if (l === 2) { m.userData.all = c; m.userData.n = m.count = vis; } }));
    });
    for (const k in pn) { fin(this.props[k].near, pn[k][0]); if (this.props[k].far) fin(this.props[k].far, pn[k][1]); }
  }
}
const LODS = ['near', 'mid', 'low'], UP = new T.Vector3(0, 1, 0);
function fin(m, n) { m.count = n; m.visible = n > 0; if (n) { m.instanceMatrix.clearUpdateRanges(); m.instanceMatrix.addUpdateRange(0, n * 16); m.instanceMatrix.needsUpdate = true; m.instanceColor.clearUpdateRanges(); m.instanceColor.addUpdateRange(0, n * 3); m.instanceColor.needsUpdate = true; } }
