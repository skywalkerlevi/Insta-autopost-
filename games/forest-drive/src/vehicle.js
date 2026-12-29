// The 4x4: body, glass, lights, cabin, axles, springs and tyres, modelled in code.
// Origin is on the ground under the centre, +z is forward, units are metres.
import * as T from 'three';
import { mergeGeometries, toCreasedNormals } from 'three/addons/utils/BufferGeometryUtils.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { U, patch, LITE } from './shading.js';
import { clamp, lerp, damp } from './util.js';

export const AX = { f: 1.38, r: -1.34, x: .8, R: .43, w: .285 };
T.BufferGeometry.prototype.ni = function () { return this.index ? this.toNonIndexed() : this; };
const V = (x, y, z) => new T.Vector3(x, y, z);

class Kit { // collects geometry per material, then merges it
  constructor() { this.p = {}; }
  add(k, g, m) {
    g = g.ni(); if (m) g.applyMatrix4(m);
    for (const a of Object.keys(g.attributes)) if (a !== 'position' && a !== 'normal') g.deleteAttribute(a);
    (this.p[k] ??= []).push(g); return g;
  }
  both(k, f) { for (const s of [-1, 1]) this.add(k, f(s)); }
  build(mats, parent) { const o = {}; for (const k in this.p) { const m = new T.Mesh(mergeGeometries(this.p[k]), mats[k]); m.castShadow = k !== 'glass'; m.receiveShadow = true; parent.add(m); o[k] = m; } return o; }
}
const cut = n => LITE.on ? Math.max(5, Math.round(n * .5)) : n; // phones get half the segments
const box = (w, h, d, x, y, z, r = .012, rx = 0, ry = 0, rz = 0) => { if (LITE.on && r < .02) r = 0; const g = r ? new RoundedBoxGeometry(w, h, d, Math.min(w, h, d) > .07 && r > .015 && !LITE.on ? 2 : 1, Math.min(r, w / 2.01, h / 2.01, d / 2.01)) : new T.BoxGeometry(w, h, d); g.rotateX(rx); g.rotateY(ry); g.rotateZ(rz); g.translate(x, y, z); return g; };
const cyl = (r1, r2, h, ax, x, y, z, n = 20, open = false) => { const g = new T.CylinderGeometry(r1, r2, h, n > 6 ? Math.max(6, cut(n)) : n, 1, open); if (ax === 'x') g.rotateZ(-Math.PI / 2); if (ax === 'z') g.rotateX(Math.PI / 2); g.translate(x, y, z); return g; };
const tube = (pts, r, n = 24, k = 8) => new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p => V(...p)), false, 'catmullrom', .15), n > 3 ? Math.max(3, cut(n)) : n, r, LITE.on ? Math.min(5, k) : k);
const poly = pts => { const s = new T.Shape(); pts.forEach((p, i) => i ? s.lineTo(...p) : s.moveTo(...p)); return s; };
const ext = (s, d, b = .012, seg = 2, curve = 14) => toCreasedNormals(new T.ExtrudeGeometry(s, { depth: d, bevelEnabled: b > 0, bevelThickness: b, bevelSize: b, bevelOffset: -b, bevelSegments: LITE.on ? 1 : seg, curveSegments: cut(curve) }), .62);
/** Extrude a (z, y) side profile along x, centred at x. */
const side = (s, d, x, b, curve) => { const g = ext(s, d - 2 * b, b, 3, curve); g.translate(0, 0, -(d - 2 * b) / 2); g.applyMatrix4(new T.Matrix4().makeBasis(V(0, 0, 1), V(0, 1, 0), V(-1, 0, 0))); g.translate(x, 0, 0); return g; };
const bend = (g, f) => { const p = g.attributes.position, v = V(); for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); f(v); p.setXYZ(i, v.x, v.y, v.z); } return g; };
const quad = (a, b, c, d) => { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute([...a, ...b, ...c, ...a, ...c, ...d], 3)); g.computeVertexNormals(); return g; };

const lean = y => Math.max(0, y - 1.28) * .15;           // greenhouse leans in above the beltline
export const dirt = { uMud: { value: 0 }, uGlow: { value: 0 } };

/** Body materials share a dirt and rain layer that follows the shape of the car. */
function skin(m, key, amount = 1) {
  return patch(m, {
    key: 'car' + key, use: ['uWet', 'uRain'], u: { uMud: dirt.uMud }, vertHead: 'varying vec3 vLP,vLN;', vert: 'vLP=position;vLN=normal;',
    fragHead: `uniform float uMud,uWet,uRain;varying vec3 vLP,vLN;float gDirt,gRainy;
float dn(vec3 p){return fdNoise(p.zy*vec2(3.1,3.7)+p.x*2.)*.55+fdNoise(p.zy*11.+p.x*5.)*.3+fdNoise(p.zx*31.+p.y*17.)*.15;}`,
    frag: {
      map_fragment: `float dq=dn(vLP),dh=smoothstep(1.45,.45,vLP.y+(dq-.5)*.5),arch=max(exp(-pow(length(vLP.zy-vec2(${AX.f},.55))/.72,4.)),exp(-pow(length(vLP.zy-vec2(${AX.r - .12},.6))/.8,4.)));
 gDirt=clamp((dh*.55+arch*.75+smoothstep(-1.6,-2.2,vLP.z)*.35)*uMud*1.7-(1.-dq)*.62+uMud*.22,0.,1.)*${amount.toFixed(2)};gDirt=smoothstep(.08,.42,gDirt);
 diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.16,.115,.07),vec3(.075,.05,.03),uWet)*(.7+.6*dq),gDirt*.94);gRainy=uWet*uRain;`,
      roughnessmap_fragment: 'float roughnessFactor=mix(mix(roughness,min(roughness,.22),uWet*.6),mix(.9,.5,uWet),gDirt);',
      metalnessmap_fragment: 'float metalnessFactor=metalness*(1.-gDirt);',
      normal_fragment_maps: `if(gRainy>.05){vec3 w=vec3(0.);for(int i=0;i<2;i++){vec2 q=(abs(vLN.y)>.6?vLP.xz:vec2(vLP.z+vLP.x,vLP.y+uTime*.02*float(i)))*(38.+float(i)*29.);vec2 id=floor(q),o=fract(q)-.5-(vec2(fdHash(id),fdHash(id+9.))-.5)*.5;float r=length(o),R=.1+.25*fdHash(id+4.);if(r<R)w.xy+=o/R*.55;}normal=normalize(normal+w*min(gRainy*1.6,1.)*(1.-gDirt));}`,
      clearcoat_normal_fragment_begin: '#ifdef USE_CLEARCOAT\nvec3 clearcoatNormal=normal;\n#endif',
      lights_physical_fragment: '#include <lights_physical_fragment>\n#ifdef USE_CLEARCOAT\nmaterial.clearcoat*=1.-gDirt;\n#endif',
    },
  });
}

function canvasTex(w, h, draw) { const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); draw(g, w, h); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; return Object.assign(t, { g }); }

/* light bounced around inside the cab, which one hemisphere light cannot give */
const CAB = { liner: '1.1', seat: '.5', dash: '.45', trim: '.35' };
export function buildVehicle() {
  const root = new T.Group(), body = new T.Group(); root.add(body);
  const std = (color, roughness, metalness = 0, o = {}) => new T.MeshStandardMaterial({ color, roughness, metalness, ...o });
  const M = {
    paint: skin(new T.MeshPhysicalMaterial({ color: '#a84a06', roughness: .5, metalness: .1, envMapIntensity: .4, clearcoat: .7, clearcoatRoughness: .1 }), 'paint'),
    black: skin(std('#101112', .55), 'std'), plastic: skin(std('#1a1b1c', .82), 'std'), steel: skin(std('#2b2d2f', .5, .7), 'std'), chrome: skin(std('#9fa3a8', .22, 1), 'std', .7),
    roof: skin(std('#d9d6cc', .5), 'std'), rubber: skin(std('#242322', .93), 'std', .9), under: std('#0d0d0d', .95), rim: skin(std('#3a3c3f', .38, .85), 'std', .8),
    glass: patch(new T.MeshPhysicalMaterial({ color: '#0a1210', roughness: .04, metalness: 0, transparent: true, opacity: .55, side: T.DoubleSide, depthWrite: false }), { key: 'glass' }),
    lens: patch(new T.MeshPhysicalMaterial({ color: '#dfe8ee', roughness: .05, transparent: true, opacity: .28, depthWrite: false }), { key: 'glass' }),
    liner: std('#4a463f', 1, 0, { envMapIntensity: .15 }), seat: std('#3a3229', .9, 0, { envMapIntensity: .25 }), dash: std('#232322', .85, 0, { envMapIntensity: .22 }), trim: std('#6b4a2c', .6), line: std('#060606', .9), orange: std('#ff8a1c', .3),
    head: std('#a4a9ad', .2, 0, { emissive: '#fff1d6', emissiveIntensity: 0 }), tail: std('#5a0808', .25, 0, { emissive: '#ff1408', emissiveIntensity: 0 }), bar: std('#e8eef2', .25, 0, { emissive: '#eaf2ff', emissiveIntensity: 0 }), rev: std('#cfcfcf', .3, 0, { emissive: '#ffffff', emissiveIntensity: 0 }),
  };
  for (const k of ['under', 'liner', 'seat', 'dash', 'trim', 'line', 'orange', 'head', 'tail', 'bar', 'rev']) patch(M[k], { key: 'pl' + (CAB[k] || ''), use: ['uAmb'], fragHead: 'uniform vec3 uAmb;', frag: CAB[k] ? { emissivemap_fragment: `#include <emissivemap_fragment>\ntotalEmissiveRadiance+=diffuseColor.rgb*uAmb*${CAB[k]};` } : {} });
  const K = new Kit();

  /* side panels with wheel arches */
  const s = new T.Shape(), arch = (z, r = .52) => { const a = Math.asin(.13 / r); s.absarc(z, .5, r, Math.PI - a, a, true); };
  s.moveTo(-2.1, 1.24); s.lineTo(-2.12, .72); s.lineTo(-2.02, .63); arch(AX.r); s.lineTo(.8, .58); arch(AX.f); s.lineTo(2.0, .68); s.lineTo(2.04, .8); s.lineTo(2.03, 1.13); s.quadraticCurveTo(2.02, 1.2, 1.94, 1.215); s.lineTo(.86, 1.29); s.lineTo(-2.04, 1.3); s.quadraticCurveTo(-2.1, 1.3, -2.1, 1.24);
  K.both('paint', k => bend(side(s, .13, k * .835, .035, 18), v => { v.x -= k * Math.max(0, .95 - v.y) * .1; if (v.z > 1.6) v.x -= k * (v.z - 1.6) ** 2 * .16; }));
  K.both('paint', k => box(.03, .035, 2.62, k * .905, 1.175, -.78, .014));                                     // shoulder crease
  K.both('plastic', k => box(.03, .11, 1.5, k * .9, .665, .02, .012));                                         // sill cladding
  /* bonnet, scuttle, nose */
  const hood = poly([[-.79, 0], [-.79, .035], [-.7, .06], [-.46, .062], [-.38, .095], [.38, .095], [.46, .062], [.7, .06], [.79, .035], [.79, 0]]);
  K.add('paint', bend(ext(hood, 1.16, .014, 2), v => { v.y += 1.225 - (v.z > .9 ? (v.z - .9) ** 2 * .75 : 0) - v.z * .055; v.x *= 1 - Math.max(0, v.z - .74) ** 2 * .3; v.z += .84; }));
  K.add('black', box(1.52, .05, .14, 0, 1.285, .82)); for (const x of [-.42, .42]) K.add('black', box(.3, .012, .16, x, 1.318, 1.12, .004, .05));
  K.add('paint', box(1.62, .16, .1, 0, 1.12, 2.0, .035)); K.add('paint', box(1.62, .12, .12, 0, .8, 1.99, .03)); K.both('paint', k => box(.15, .36, .1, k * .75, .96, 2.0, .035));
  K.add('under', box(1.36, .36, .06, 0, .96, 1.93, 0)); for (let i = 0; i < 5; i++) K.add('black', box(.72, .028, .05, 0, .87 + i * .048, 2.0, .01)); K.add('black', box(.05, .3, .055, 0, .96, 2.0, .012)); K.add('steel', box(.2, .06, .02, 0, .965, 2.035, .008));
  /* lamps */
  K.both('chrome', k => { const g = new T.TorusGeometry(.126, .017, 10, 36); g.translate(k * .54, .965, 2.035); return g; });
  K.both('chrome', k => { const g = new T.LatheGeometry([[.03, -.07], [.07, -.05], [.105, 0], [.12, .04]].map(p => new T.Vector2(...p)), 28); g.rotateX(Math.PI / 2); g.translate(k * .54, .965, 1.985); return g; });
  K.both('head', k => cyl(.052, .052, .03, 'z', k * .54, .965, 1.99, 20)); K.both('head', k => { const g = new T.TorusGeometry(.098, .008, 6, 32); g.translate(k * .54, .965, 2.022); return g; });
  K.both('lens', k => { const g = new T.SphereGeometry(.12, 24, 10, 0, 6.29, 0, 1.2); g.rotateX(Math.PI / 2); g.scale(1, 1, .35); g.translate(k * .54, .965, 2.0); return g; });
  K.both('orange', k => cyl(.036, .036, .03, 'z', k * .755, .97, 2.045, 18)); K.both('orange', k => box(.012, .035, .07, k * .9, 1.09, 1.72, .005));
  /* greenhouse */
  const fr = poly([[.84, 1.27], [.47, 1.93], [-1.97, 1.95], [-2.07, 1.27]]);
  for (const h of [[[.69, 1.33], [.41, 1.85], [-.2, 1.86], [-.2, 1.33]], [[-.31, 1.33], [-.31, 1.86], [-1.1, 1.87], [-1.1, 1.33]], [[-1.22, 1.35], [-1.22, 1.87], [-1.87, 1.87], [-1.93, 1.35]]]) { const q = new T.Path(); h.forEach((p, i) => { const n = h[(i + 1) % 4], l = h[(i + 3) % 4], r = .06, d = (a, b) => { const L = Math.hypot(b[0] - a[0], b[1] - a[1]); return [a[0] + (b[0] - a[0]) / L * r, a[1] + (b[1] - a[1]) / L * r]; }; const a = d(p, l), b = d(p, n); i ? q.lineTo(...a) : q.moveTo(...a); q.quadraticCurveTo(...p, ...b); }); q.closePath(); fr.holes.push(q); }
  K.both('paint', k => bend(side(fr, .055, k * .835, .014, 6), v => { v.x -= k * lean(v.y); }));
  K.both('glass', k => quad([k * (.83 - lean(1.3)), 1.3, .72], [k * (.83 - lean(1.9)), 1.9, .4], [k * (.83 - lean(1.9)), 1.9, -1.95], [k * (.83 - lean(1.3)), 1.3, -2.0]));
  K.add('glass', quad([-.77, 1.3, .835], [.77, 1.3, .835], [.7, 1.92, .49], [-.7, 1.92, .49])); K.add('glass', quad([.72, 1.4, -2.07], [-.72, 1.4, -2.07], [-.67, 1.86, -2.0], [.67, 1.86, -2.0]));
  K.both('black', k => tube([[k * .79, 1.29, .85], [k * .75, 1.6, .68], [k * .715, 1.92, .5]], .022, 6, 6)); K.add('black', box(1.44, .05, .05, 0, 1.925, .485, .02));
  for (const [x, a] of [[-.34, .5], [.3, .5]]) { K.add('line', box(.6, .014, .018, x, 1.355, .81, .005, 0, 0, a * .1)); K.add('line', box(.03, .03, .04, x + .28, 1.325, .84, .01)); }
  /* roof */
  const rf = poly([[-.755, 0], [-.74, .045], [-.66, .075], [.66, .075], [.74, .045], [.755, 0]]); K.add('roof', bend(ext(rf, 2.46, .016, 2), v => { v.y += 1.925 + .018 * Math.cos(v.x * 2) - Math.max(0, v.z - 2.1) ** 2 * .35 - Math.max(0, .25 - v.z) ** 2 * .4; v.z -= 1.99; }));
  for (let i = -2; i <= 2; i++) K.add('roof', box(.05, .02, 1.9, i * .23, 2.015, -.8, .009)); K.add('liner', box(1.4, .03, 2.36, 0, 1.893, -.74, .01));
  /* tailgate, rear lamps */
  K.add('paint', box(1.6, .62, .09, 0, .99, -2.06, .035)); K.add('paint', box(1.62, .1, .1, 0, 1.345, -2.055, .025)); K.add('paint', box(1.42, .08, .09, 0, 1.9, -1.995, .025)); K.both('paint', k => box(.1, .56, .09, k * (.765 - lean(1.62)), 1.62, -2.03, .03, -.13, 0, k * .14)); K.add('black', box(.64, .05, .03, -.35, 1.18, -2.115, .012)); K.add('line', box(.012, .6, .01, .74, 1, -2.106, 0));
  K.both('black', k => box(.13, .34, .04, k * .83, 1.02, -2.115, .015)); K.both('tail', k => box(.1, .13, .03, k * .83, 1.1, -2.13, .012)); K.both('orange', k => box(.1, .07, .03, k * .83, .985, -2.13, .012)); K.both('rev', k => box(.1, .06, .03, k * .83, .905, -2.13, .012));
  /* doors: gaps, handles, hinges, mirrors */
  K.both('line', k => mergeGeometries([[.8, .95, .64], [-.255, .95, .64], [-1.15, 1.1, .36]].map(([z, y, h]) => box(.006, h, .012, k * (.901 - Math.max(0, .95 - y) * .1), y, z, 0).ni()).concat(box(.006, .012, 1.94, k * .898, .64, -.17, 0).ni())));
  K.both('black', k => mergeGeometries([-.12, -1.02].map(z => box(.03, .035, .17, k * .92, 1.1, z, .012).ni()))); K.both('black', k => mergeGeometries([[.76, 1.12], [.76, .78], [-.29, 1.12], [-.29, .78]].map(([z, y]) => cyl(.014, .014, .07, 'y', k * .912, y, z, 8).ni())));
  K.both('black', k => box(.1, .24, .17, k * 1.03, 1.42, .66, .035, 0, k * -.12)); K.both('black', k => tube([[k * .86, 1.31, .66], [k * .94, 1.33, .67], [k * 1.0, 1.36, .67]], .016, 6, 6)); K.both('chrome', k => box(.075, .2, .006, k * 1.03, 1.42, .572, .002, 0, k * -.12));
  /* flares */
  const flare = (z, k) => { const f = new T.Shape(), a = .16, r0 = .505, r1 = .58; f.absarc(z, .5, r1, Math.PI + a, -a, true); f.absarc(z, .5, r0, -a, Math.PI + a, false); return bend(side(f, .13, k * .925, .014, 22), v => { v.x -= k * (Math.hypot(v.z - z, v.y - .5) - r0) * .55 * (k * v.x > .93 ? 1 : 0); }); };
  for (const z of [AX.f, AX.r]) { K.both('plastic', k => flare(z, k)); K.both('under', k => { const g = new T.CylinderGeometry(.51, .51, .72, 24, 1, true, Math.PI / 2 - .1, Math.PI + .2); g.rotateZ(Math.PI / 2); g.translate(k * .52, .5, z); return g; }); for (const k of [-1, 1]) for (const a of [.35, 1.05, 2.09, 2.79]) K.add('steel', cyl(.011, .011, .012, 'x', k * .975, .5 + Math.sin(a) * .542, z + Math.cos(a) * .542, 6)); }
  /* bumpers, winch, hoop, recovery points */
  const bt = poly([[-.93, -.14], [-.93, .02], [-.62, .2], [.62, .2], [.93, .02], [.93, -.14]]), bump = (z, dir, y) => { const g = ext(bt, .17, .016, 2); g.rotateX(dir > 0 ? Math.PI / 2 : -Math.PI / 2); g.translate(0, y + (dir > 0 ? .085 : -.085), z); return g; };
  K.add('steel', bump(2.12, 1, .66)); K.add('steel', bump(-2.16, -1, .62)); K.add('steel', box(1.2, .2, .03, 0, .5, 2.12, .01, .5)); for (let i = -4; i <= 4; i++) K.add('line', box(.03, .1, .012, i * .11, .5, 2.137, .004, .5));
  K.add('black', box(.46, .13, .03, 0, .67, 2.325, .012)); K.add('line', box(.26, .035, .036, 0, .67, 2.326, .012)); K.add('orange', box(.05, .09, .03, 0, .62, 2.36, .01)); K.add('chrome', tube([[-.02, .58, 2.36], [0, .54, 2.375], [.02, .58, 2.36]], .009, 8, 6));
  K.both('orange', k => { const g = new T.TorusGeometry(.038, .012, 8, 16); g.rotateY(Math.PI / 2); g.translate(k * .42, .6, 2.36); return g; }); K.both('chrome', k => cyl(.05, .05, .03, 'z', k * .7, .665, 2.235, 18)); K.both('lens', k => cyl(.046, .046, .034, 'z', k * .7, .665, 2.238, 18));
  K.add('steel', tube([[-.5, .74, 2.27], [-.48, 1.0, 2.25], [-.36, 1.14, 2.23], [.36, 1.14, 2.23], [.48, 1.0, 2.25], [.5, .74, 2.27]], .026, 40, 10));
  K.both('orange', k => { const g = new T.TorusGeometry(.036, .011, 8, 16); g.rotateY(Math.PI / 2); g.translate(k * .5, .58, -2.4); return g; }); K.both('rubber', k => box(.3, .3, .012, k * .82, .4, AX.r - .62, .004, -.06)); K.both('rubber', k => box(.26, .2, .012, k * .82, .47, AX.f - .6, .004, -.1));
  K.both('steel', k => tube([[k * .82, .56, .8], [k * .97, .5, .7], [k * .98, .5, -.68], [k * .82, .56, -.78]], .034, 30, 10)); K.both('steel', k => mergeGeometries([.45, -.05, -.5].map(z => tube([[k * .55, .52, z], [k * .96, .5, z]], .022, 2, 6).ni())));
  /* snorkel, rack, light bar, luggage, aerial, spare */
  K.add('plastic', tube([[-.89, 1.1, 1.3], [-.93, 1.16, 1.16], [-.92, 1.28, .92], [-.85, 1.62, .72], [-.8, 1.95, .55], [-.8, 2.08, .5]], .036, 30, 10)); K.add('plastic', box(.1, .13, .12, -.8, 2.12, .53, .03)); K.add('plastic', box(.05, .14, .3, -.9, 1.1, 1.36, .02));
  for (const k of [-1, 1]) { K.add('black', tube([[k * .68, 2.11, .3], [k * .69, 2.115, -.8], [k * .68, 2.11, -1.9]], .018, 10, 8)); K.add('black', tube([[k * .66, 2.21, .3], [k * .68, 2.215, -.8], [k * .66, 2.21, -1.9]], .014, 10, 8)); for (const z of [.28, -.42, -1.14, -1.86]) K.add('black', tube([[k * .7, 1.98, z], [k * .69, 2.11, z], [k * .67, 2.21, z]], .013, 4, 6)); }
  for (const z of [.3, -1.9]) K.add('black', tube([[-.66, 2.21, z], [.66, 2.21, z]], .014, 4, 8)); for (let i = 0; i < 9; i++) K.add('black', box(1.36, .018, .055, 0, 2.112, .22 - i * .262, .006));
  K.add('black', box(1.16, .075, .08, 0, 2.17, .37, .02)); for (let i = 0; i < 10; i++) K.add('bar', box(.088, .045, .012, -.495 + i * .11, 2.17, .411, .006)); K.add('lens', box(1.12, .055, .008, 0, 2.17, .422, .003));
  K.add('plastic', box(.62, .2, .52, -.3, 2.23, -1.42, .04)); K.add('black', box(.64, .03, .54, -.3, 2.31, -1.42, .012)); for (const z of [-1.28, -1.56]) K.add('orange', box(.63, .205, .03, -.3, 2.232, z, .01)); K.add('steel', box(.17, .34, .46, .5, 2.29, -1.45, .03)); K.add('black', cyl(.03, .03, .05, 'y', .5, 2.48, -1.32, 12));
  K.add('trim', cyl(.075, .075, 1.0, 'x', .02, 2.2, -.86, 16)); K.add('line', tube([[.72, 1.3, 1.14], [.76, 1.8, 1.1], [.74, 2.5, 1.02]], .004, 12, 5)); K.add('line', cyl(.014, .018, .05, 'y', .72, 1.3, 1.14, 8));
  /* underbody */
  K.both('under', k => box(.1, .13, 3.9, k * .42, .6, 0, .01)); K.add('under', box(1.5, .05, 2.0, 0, .64, -.35, 0)); K.add('under', box(.7, .3, .8, 0, .6, 1.2, .05)); K.add('steel', cyl(.07, .07, .5, 'z', -.32, .5, -.9, 14)); K.add('steel', tube([[-.32, .5, -1.1], [-.4, .56, -1.6], [-.6, .5, -2.25]], .03, 14, 8)); K.add('under', box(1.56, .5, .05, 0, .98, -1.98, 0)); K.add('under', box(1.56, .64, .06, 0, .95, .86, 0));
  /* cabin */
  const D = poly([[.86, .72], [.86, 1.3], [.7, 1.325], [.5, 1.3], [.43, 1.22], [.45, 1.05], [.55, .95], [.6, .72]]); K.add('dash', side(D, 1.52, 0, .02)); K.add('dash', box(.46, .1, .2, .38, 1.325, .48, .04, -.12)); K.add('trim', box(1.5, .05, .02, 0, 1.17, .437, .008)); K.add('dash', box(.26, .24, .05, 0, 1.17, .44, .02, -.1));
  K.add('dash', box(.24, .28, 1.0, 0, .82, -.02, .03)); K.add('chrome', cyl(.01, .012, .2, 'y', 0, 1.03, .2, 8)); K.add('dash', box(.05, .08, .05, 0, 1.14, .2, .022)); K.both('black', k => tube([[k * .7, 1.36, .56], [k * .69, 1.46, .57], [k * .67, 1.56, .55]], .014, 6, 6));
  for (const [x, z, w] of [[.38, -.28, .48], [-.38, -.28, .48], [0, -1.12, 1.3]]) { K.add('seat', box(w, .14, .5, x, .93, z, .05)); K.add('seat', box(w, .6, .13, x, 1.22, z - .29, .05, -.16)); if (w < 1) { K.add('seat', box(.27, .16, .09, x, 1.6, z - .36, .035, -.1)); K.both('seat', k => box(.07, .4, .15, x + k * .2, 1.18, z - .25, .03, -.16)); K.add('trim', box(.24, .38, .02, x, 1.24, z - .215, .008, -.16)); } }
  K.both('dash', k => box(.03, .56, 2.4, k * .755, .98, -.5, .01)); K.both('trim', k => box(.05, .05, .3, k * .725, 1.05, .1, .02)); K.add('dash', box(.24, .06, .03, 0, 1.82, .42, .012)); K.add('chrome', box(.22, .045, .006, 0, 1.82, .403, .002));
  const parts = K.build(M, body);
  parts.glass.renderOrder = 3; parts.lens.renderOrder = 2;

  /* number plates and live gauges */
  const plate = canvasTex(256, 64, (g, w, h) => { g.fillStyle = '#e9e6da'; g.fillRect(0, 0, w, h); g.strokeStyle = '#222'; g.lineWidth = 4; g.strokeRect(5, 5, w - 10, h - 10); g.fillStyle = '#1c1c1c'; g.font = '700 44px sans-serif'; g.textAlign = 'center'; g.fillText('FD 4X4', w / 2, 48); });
  for (const [x, y, z, ry] of [[0, .775, 2.33, 0], [-.35, .88, -2.112, Math.PI]]) { const m = new T.Mesh(new T.PlaneGeometry(.42, .105), patch(new T.MeshStandardMaterial({ map: plate, roughness: .5 }), { key: 'pl' })); m.position.set(x, y, z); m.rotation.y = ry; body.add(m); }
  const gauge = canvasTex(512, 224, () => {}), gm = new T.Mesh(new T.PlaneGeometry(.34, .149), new T.MeshBasicMaterial({ map: gauge, toneMapped: false })); gm.position.set(.38, 1.332, .372); gm.rotation.set(0, Math.PI, 0); gm.rotateX(-.2); body.add(gm);

  /* steering wheel */
  const sw = new T.Group(), SK = new Kit(); SK.add('trim', new T.TorusGeometry(.185, .016, 10, 40)); for (const a of [Math.PI / 2 + Math.PI, .15, Math.PI - .15]) SK.add('steel', box(.17, .03, .012, Math.cos(a) * .1, Math.sin(a) * .1, 0, .004, 0, 0, a)); SK.add('dash', cyl(.055, .06, .05, 'z', 0, 0, .005, 20)); SK.build(M, sw);
  const col = new T.Group(); col.position.set(.38, 1.2, .3); col.rotation.x = .42; col.add(sw); body.add(col);

  /* wheels */
  const W = new Kit(), R = AX.R, w2 = AX.w / 2;
  const prof = [[.245, -w2 * .8], [.26, -w2 * .97], [.3, -w2 * 1.04], [.37, -w2 * 1.02], [.398, -w2 * .93], [.406, -w2 * .7], [.408, 0], [.406, w2 * .7], [.398, w2 * .93], [.37, w2 * 1.02], [.3, w2 * 1.04], [.26, w2 * .97], [.245, w2 * .8]].map(p => new T.Vector2(...p));
  const tg = new T.LatheGeometry(prof, LITE.on ? 26 : 48); tg.rotateZ(-Math.PI / 2); W.add('rubber', tg);
  for (let i = 0, nt = LITE.on ? 16 : 24; i < nt; i++) { const a = i / nt * Math.PI * 2, L = (x, w, d, da, ry, r = R - .013) => { const g = box(w, .034, d, 0, 0, 0, 0, 0, ry); g.translate(x, r, 0); g.rotateX(a + da); W.add('rubber', g); }; L(-.046, .068, .052, 0, .32); L(.046, .068, .052, .131, .32); L(-w2 + .03, .066, .06, .131, -.1, R - .018); L(w2 - .03, .066, .06, 0, -.1, R - .018); for (const k of [-1, 1]) { const g = box(.014, .05, .03, 0, 0, 0, 0); g.translate(k * (w2 + .003), .373, 0); g.rotateX(a + (k > 0 ? 0 : .131)); W.add('rubber', g); } }
  const rl = new T.LatheGeometry([[.21, -w2 * .8], [.243, -w2 * .84], [.243, -w2 * .7], [.2, -w2 * .5], [.2, w2 * .55], [.24, w2 * .7], [.246, w2 * .86], [.225, w2 * .84], [.21, w2 * .62]].map(p => new T.Vector2(...p)), LITE.on ? 20 : 40); rl.rotateZ(-Math.PI / 2); W.add('rim', rl);
  for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2, sp = poly([[-.045, .04], [-.03, .2], [-.052, .222], [.052, .222], [.03, .2], [.045, .04]]), g = ext(sp, .03, .008, 1); g.rotateZ(a); g.rotateY(Math.PI / 2); g.translate(w2 * .36, 0, 0); W.add('rim', g); W.add('chrome', cyl(.011, .011, .03, 'x', w2 * .36 + .05, Math.sin(a + .52) * .058, Math.cos(a + .52) * .058, 6)); }
  W.add('rim', cyl(.085, .09, .05, 'x', w2 * .36 + .012, 0, 0, 24)); W.add('black', cyl(.036, .042, .05, 'x', w2 * .36 + .05, 0, 0, 16)); W.add('steel', cyl(.165, .165, .018, 'x', -.02, 0, 0, 28)); for (let i = 0; i < 20; i++) W.add('orange', new T.BufferGeometry().copy(cyl(.007, .007, .02, 'x', w2 * .82, Math.cos(i / 20 * 6.283) * .232, Math.sin(i / 20 * 6.283) * .232, 5)));
  M.orange2 = std('#6d6f72', .4, .9); patch(M.orange2, { key: 'pl' });
  const wm = { ...M, orange: M.orange2 }, tpl = new T.Group(); W.build(wm, tpl);
  const wheels = [[AX.x, AX.f], [-AX.x, AX.f], [AX.x, AX.r], [-AX.x, AX.r]].map(([x, z]) => { const hub = new T.Group(), spin = tpl.clone(); if (x < 0) { const flip = new T.Group(); flip.rotation.y = Math.PI; flip.add(spin); hub.add(flip); } else hub.add(spin); hub.position.set(x, R, z); root.add(hub); return { hub, spin, side: Math.sign(x) }; });
  const spare = tpl.clone(); spare.userData.spare = true; spare.rotation.y = Math.PI / 2; spare.position.set(.3, 1.13, -2.27); spare.scale.setScalar(.97); body.add(spare);

  /* live axles, springs and dampers */
  const axles = [AX.f, AX.r].map((z, i) => {
    const g = new T.Group(), A = new Kit(); A.add('steel', cyl(.045, .045, 1.36, 'x', 0, 0, 0, 14)); A.add('steel', new T.SphereGeometry(.14, 18, 12).scale(1, .95, .85).translate(i ? 0 : -.22, 0, 0)); A.add('steel', cyl(.085, .085, .02, 'z', i ? 0 : -.22, 0, .115 * (i ? -1 : 1), 16));
    A.both('steel', k => box(.05, .05, .75, k * .5, -.02, (i ? .36 : -.36), .015)); A.add('steel', tube([[-.62, .06, .1], [.5, .07, .1]], .018, 4, 8)); A.build(M, g); g.position.set(0, R, z); root.add(g); return g;
  });
  class Helix extends T.Curve { getPoint(t, o = V()) { const a = t * Math.PI * 2 * 6.5; return o.set(Math.cos(a) * .062, t, Math.sin(a) * .062); } }
  const coil = new T.TubeGeometry(new Helix(), 90, .009, 5), springMat = patch(std('#c9a21a', .4, .2), { key: 'pl' });
  const springs = [0, 1, 2, 3].map(() => { const m = new T.Mesh(coil, springMat), d = new T.Mesh(cyl(.028, .028, 1, 'y', 0, .5, 0, 10), M.steel); m.castShadow = true; root.add(m, d); return [m, d]; });

  /* glow cards so lamps read at night even without bloom */
  const gt = canvasTex(64, 64, (g, w) => { const q = g.createRadialGradient(w / 2, w / 2, 0, w / 2, w / 2, w / 2); q.addColorStop(0, 'rgba(255,255,255,1)'); q.addColorStop(.18, 'rgba(255,255,255,.5)'); q.addColorStop(.5, 'rgba(255,255,255,.1)'); q.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = q; g.fillRect(0, 0, w, w); });
  const glow = (x, y, z, c, size) => { const m = new T.Sprite(new T.SpriteMaterial({ map: gt, color: c, blending: T.AdditiveBlending, transparent: true, depthWrite: false, opacity: 0 })); m.position.set(x, y, z); m.scale.setScalar(size); body.add(m); return m; };
  const glows = { head: [glow(.54, .965, 2.08, '#ffe9c4', .9), glow(-.54, .965, 2.08, '#ffe9c4', .9)], tail: [glow(.83, 1.1, -2.17, '#ff1a08', .55), glow(-.83, 1.1, -2.17, '#ff1a08', .55)], bar: [glow(0, 2.17, .48, '#dfeaff', 1.5)] };

  const lamp = new T.SpotLight('#ffe6c0', 0, 95, .66, .75, 1.35); lamp.position.set(0, 1.0, 2.0); lamp.target.position.set(0, .15, 14); body.add(lamp, lamp.target);

  const q = new T.Quaternion(), v = V(), q2 = new T.Quaternion(); let gaugeT = 0;
  return {
    root, body, wheels, M, lamp, parts, springs, axles, wheel: sw, eye: V(.38, 1.585, -.1),
    /** Pose from physics: body transform, wheel compression, steering and spin. */
    pose(ph, dt) {
      root.position.copy(ph.pos).addScaledVector(v.set(0, -ph.comY, 0).applyQuaternion(ph.q), 1); root.quaternion.copy(ph.q);
      const hy = ph.wheels.map((w, i) => { const o = wheels[i]; o.hub.position.y = w.vy; o.hub.rotation.set(0, i < 2 ? ph.steer * (1 + .05 * o.side * Math.sign(ph.steer)) : 0, 0, 'YXZ'); o.spin.rotation.x = w.ang * o.side; return w.vy; });
      axles.forEach((a, i) => { const l = hy[i * 2], r = hy[i * 2 + 1]; a.position.y = (l + r) / 2; a.rotation.z = Math.atan2(l - r, AX.x * 2); });
      springs.forEach(([m, d], i) => { const k = i % 2 ? -1 : 1, z = i < 2 ? AX.f : AX.r, y0 = hy[i] + .05, y1 = 1.02; m.position.set(k * .5, y0, z); m.scale.set(1, y1 - y0, 1); d.position.set(k * .6, y0 - .03, z - .1 * (i < 2 ? 1 : -1)); d.scale.set(1, y1 - y0, 1); });
      sw.rotation.z = -ph.steer * 7.5;
      if ((gaugeT -= dt) < 0 && gm.visible) { gaugeT = .1; drawGauge(gauge.g, ph, lamp.intensity > 0); gauge.needsUpdate = true; }
    },
    lights(on, brake, rev, night, dt) {
      const h = on ? 1 : 0, L = this._l = damp(this._l ?? 0, h, 14, dt), B = brake ? 1 : 0;
      M.head.emissiveIntensity = L * 16 + .05; M.bar.emissiveIntensity = L * night * 9; M.tail.emissiveIntensity = L * 2.2 + B * 9; M.rev.emissiveIntensity = rev ? 4 : 0;
      lamp.intensity = L * lerp(60, 420, night); glows.head.forEach(s => { s.material.opacity = L * lerp(.1, .75, night); }); glows.tail.forEach(s => { s.material.opacity = Math.min(1, (L * .35 + B * .65) * lerp(.35, .9, night) * (LITE.on ? 2.6 : 1)); }); glows.bar[0].material.opacity = L * night * .35; for (const k in glows) for (const s of glows[k]) s.material.visible = s.material.opacity > .01;
      lamp.getWorldPosition(U.uHeadPos.value); lamp.target.getWorldPosition(U.uHeadDir.value).sub(U.uHeadPos.value).normalize(); U.uHead.value = L * night * .55;
      M.dash.emissive.setRGB(.004, .0035, .002).multiplyScalar(night * (on ? 1 : .3));
    },
    glow(k) { for (const s of [...glows.head, ...glows.tail, ...glows.bar]) { s.userData.k ??= s.scale.x; s.scale.setScalar(s.userData.k * k); } },
    paint(c) { M.paint.color.set(c); },
    inside(yes) { gm.visible = yes; parts.glass.material.opacity = yes ? .08 : .55; glows.head.concat(glows.bar).forEach(s => { s.visible = !yes; }); },
  };
}

function drawGauge(g, ph, lit) {
  const w = 512, h = 224; g.fillStyle = '#07090a'; g.fillRect(0, 0, w, h);
  const dial = (cx, v, max, step, label, unit) => {
    const r = 92, a0 = Math.PI * .78, a1 = Math.PI * 2.22; g.lineWidth = 3; g.strokeStyle = '#39423f'; g.beginPath(); g.arc(cx, 116, r, a0, a1); g.stroke(); g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '600 17px "Saira Condensed",sans-serif';
    for (let k = 0; k <= max; k += step) { const a = a0 + (a1 - a0) * k / max; g.strokeStyle = '#e8e2d0'; g.beginPath(); g.moveTo(cx + Math.cos(a) * r, 116 + Math.sin(a) * r); g.lineTo(cx + Math.cos(a) * (r - 11), 116 + Math.sin(a) * (r - 11)); g.stroke(); g.fillStyle = lit ? '#ffc27a' : '#e8e2d0'; g.fillText(label ? k / 1000 : k, cx + Math.cos(a) * (r - 27), 116 + Math.sin(a) * (r - 27)); }
    const a = a0 + (a1 - a0) * clamp(v / max); g.strokeStyle = '#ff6a1a'; g.lineWidth = 5; g.beginPath(); g.moveTo(cx - Math.cos(a) * 14, 116 - Math.sin(a) * 14); g.lineTo(cx + Math.cos(a) * (r - 14), 116 + Math.sin(a) * (r - 14)); g.stroke(); g.fillStyle = '#1c2221'; g.beginPath(); g.arc(cx, 116, 13, 0, 7); g.fill(); g.fillStyle = '#9aa39d'; g.fillText(unit, cx, 172);
  };
  dial(118, Math.abs(ph.speed) * 3.6, 160, 20, 0, 'km/h'); dial(394, ph.rpm, 5000, 1000, 1, 'x1000'); g.fillStyle = '#ffb35c'; g.font = '700 46px "Saira Condensed",sans-serif'; g.fillText(ph.gearName, 256, 104);
}
