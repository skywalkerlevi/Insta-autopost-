// The phone renderer. Draws straight to the screen in one pass with small shaders of its own:
// light, fog and film grade are worked out per vertex or in a few instructions per pixel,
// noise comes from one texture, tree shadows from flat cut-outs, and the car is a handful of draws.
import * as T from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { U, LITE, fogUniforms, NOISE_VERT } from './shading.js';
import { CARD_GLSL } from './forest.js';
import { rng } from './util.js';

const v3 = (x = 0, y = 0, z = 0) => ({ value: new T.Vector3(x, y, z) }), v4 = (...a) => ({ value: new T.Vector4(...a) }), m4 = () => ({ value: new T.Matrix4() });
Object.assign(U, {
  uG0: v3(1, 1, 1), uG1: v4(1, 1, 0, .2), uG2: v4(.001, .001, 0, 1), // exposure and white; contrast, saturation, lift, vignette; 1/size, raw output, fade
  uHemT: v3(), uHemB: v3(), uSunL: v3(), uHL: v3(), uZen: v3(), uCarF: v3(0, 0, 1),
  tNz: { value: null }, tShT: { value: null }, uShT: m4(), tShC: { value: null }, uShC: m4(), uShK: { value: 0 }, uShR: { value: 44 }, uDet: { value: 1 },
});
const KEYS = ['uWind', 'uG0', 'uG1', 'uG2', 'uHemT', 'uHemB', 'uSunL', 'uSunCol', 'uHL', 'uZen', 'uCar', 'uCarF', 'uWet', 'uAmb', 'tNz', 'tShT', 'uShT', 'tShC', 'uShC', 'uShK', 'uShR', 'uDet'];
export const liteUniforms = (u = {}) => ({ ...fogUniforms(KEYS), ...u });

const HASH = 'highp float fdHash(highp vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}';
/* vertex side: fog, headlights and where this point falls in the shadow maps */
export const LV = /* glsl */`uniform float uHaze,uMist,uMistH,uFogBase,uFogQ;uniform vec3 uSunDir,uFogCol,uFogSun,uHeadPos,uHeadDir,uHemT,uHemB,uSunL,uSunCol,uHL;uniform mat4 uShT;uniform float uShK;uniform highp sampler2DShadow tShT;
varying highp vec3 vWP;varying vec4 vF;
${HASH}
float vNoise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(fdHash(i),fdHash(i+vec2(1,0)),f.x),mix(fdHash(i+vec2(0,1)),fdHash(i+vec2(1,1)),f.x),f.y);}
vec4 lFog(vec3 wp){vec3 v=wp-cameraPosition;float d=length(v);vec3 r=v/max(d,1e-3);float hy=max(cameraPosition.y-uFogBase,-4.),ky=uMistH*r.y;
 float m=uMist*exp(-uMistH*hy)*(abs(ky)>1e-4?(1.-exp(-clamp(ky*d,-9.,9.)))/ky:d);
 if(uFogQ>.5){vec2 q=(cameraPosition.xz+v.xz*min(1.,60./max(d,.01)))*.022;m*=.45+1.1*(vNoise(q+uTime*vec2(.05,.03))*.65+vNoise(q*2.7-uTime*.04)*.35);}
 float s=max(dot(r,uSunDir),0.);return vec4(mix(uFogCol,uFogSun,pow(s,7.)*.75+pow(s,50.)*.25),1.-exp(-(uHaze*d+m)));}
vec3 lHead(vec3 wp,vec3 n){if(uHL.x<.001)return vec3(0.);vec3 l=wp-uHeadPos;float d=length(l);l/=max(d,.01);return uHL*smoothstep(.79,.986,dot(l,uHeadDir))*pow(max(d,1.5),-1.35)*max(dot(-l,n),0.)*(1.-smoothstep(60.,95.,d));}
float lShV(vec3 s){vec2 e=abs(s.xy-.5);float f=smoothstep(.5,.42,max(e.x,e.y))*uShK;return f<=0.?1.:mix(1.,texture(tShT,vec3(s.xy,s.z-.0015)),f);}
`;
/* pixel side. mediump is for colours only: anything built from positions or time says highp */
export const LF = /* glsl */`precision mediump float;
uniform highp vec3 uG0;uniform highp vec4 uG1,uG2;uniform highp vec3 uSunDir,uSunL,uHemT,uHemB,uSunCol,uZen,uFogCol,uAmb;uniform highp float uShK,uWet,uTime;uniform highp sampler2DShadow tShT;uniform sampler2D tNz;
varying highp vec3 vWP;varying vec4 vF;
${HASH}
vec3 lOut(vec3 c0){if(uG2.z>.5)return sqrt(min(c0*.25,vec3(1.)));highp vec3 c=c0*uG0;
 c=vec3(dot(c,vec3(.59719,.35458,.04823)),dot(c,vec3(.076,.90834,.01566)),dot(c,vec3(.0284,.13383,.83777)));c=(c*(c+.0245786)-.000090537)/(c*(.983729*c+.432951)+.238081);
 c=clamp(vec3(dot(c,vec3(1.60475,-.53108,-.07367)),dot(c,vec3(-.10208,1.10813,-.00605)),dot(c,vec3(-.00327,-.07276,1.07602))),0.,1.);
 float l=dot(c,vec3(.2126,.7152,.0722));c=(mix(vec3(l),c,uG1.y)-.42)*uG1.x+.42;c+=vec3(0.,.35,1.)*uG1.z*(1.-l)*(1.-l);highp vec2 q=gl_FragCoord.xy*uG2.xy-.5;c*=1.-uG1.w*smoothstep(.12,.62,dot(q,q)*1.4);
 return (1.055*pow(max(c,vec3(.0022)),vec3(.4167))-.055)*uG2.w;}
vec3 lFin(vec3 c){return lOut(mix(c,vF.rgb,vF.a)+uFogCol*.013);}
float lSh(highp vec3 s){highp vec2 e=abs(s.xy-.5);float f=smoothstep(.5,.42,max(e.x,e.y))*uShK;return f<=0.?1.:mix(1.,texture(tShT,vec3(s.xy,s.z-.0015)),f);}
vec3 lEnv(vec3 r){vec3 s=mix(uFogCol,uZen,clamp(r.y*1.3,0.,1.));return mix(uHemB*.09,s*mix(vec3(.2,.25,.17),vec3(1.),smoothstep(.1,.42,r.y)),smoothstep(-.12,.1,r.y));}
`;

/** Any three.js material plus the hooks it already gives patch(), rebuilt as one small shader. */
LITE.make = (m, o) => {
  const L = o.lite ?? {}, d = { ...m.defines, ...o.defines }; if (m.map) d.LMAP = ''; if (m.side === T.DoubleSide) d.LTWO = ''; if (m.alphaTest) d.LAT = m.alphaTest.toFixed(3); if (m.emissive) d.LEM = '';
  const sm = new T.ShaderMaterial({
    name: o.key ?? 'lite', defines: d, side: m.side, transparent: m.transparent, depthWrite: m.depthWrite, vertexColors: m.vertexColors, uniforms: { ...liteUniforms(), ...Object.fromEntries((o.use ?? []).map(k => [k, U[k]])), ...o.u, map: { value: m.map }, uCol: { value: m.color }, uEm: { value: m.emissive ?? new T.Color(0) }, uEmI: { get value() { return sm.emissiveIntensity; } } },
    vertexShader: `${NOISE_VERT}${LV}varying vec3 vN,vCo,vHl;varying vec2 vU;varying highp vec3 vSt;${L.vhead ?? ''}${o.vertHead ?? ''}
void main(){vec3 transformed=position;${o.vertNormal ?? 'vec3 objectNormal=normal;'}
${o.vert ?? ''}
vec4 fdW=vec4(transformed,1.);mat3 nm=mat3(modelMatrix);vCo=vec3(1.);
#ifdef USE_INSTANCING
fdW=instanceMatrix*fdW;nm=nm*mat3(instanceMatrix);
#endif
#ifdef USE_INSTANCING_COLOR
vCo*=instanceColor;
#endif
#if defined(USE_COLOR)
vCo*=color.rgb;
#endif
fdW=modelMatrix*fdW;${o.vertWorld ?? ''}
vWP=fdW.xyz;vN=normalize(nm*objectNormal);vF=lFog(vWP);vHl=lHead(vWP,vN);vU=uv;vSt=(uShT*vec4(vWP+uSunDir*${L.off ?? '.15'},1.)).xyz;
${L.vs ?? ''}
gl_Position=projectionMatrix*viewMatrix*fdW;}`,
    fragmentShader: `${LF}uniform sampler2D map;uniform highp vec3 uCol,uEm;uniform highp float uEmI;varying vec3 vN,vCo,vHl;varying vec2 vU;varying highp vec3 vSt;${L.head ?? ''}
void main(){${L.fs ?? `vec3 c=uCol*vCo;${L.pre ?? ''}
#ifdef LMAP
vec4 tx=texture2D(map,vU);
#ifdef LAT
if(tx.a<LAT)discard;
#endif
c*=tx.rgb;
#endif
${L.albedo ?? ''}
vec3 n=normalize(vN);
#ifdef LTWO
if(!gl_FrontFacing)n=-n;
#endif
vec3 col=c*(uSunL*(max(dot(n,uSunDir),0.)*lSh(vSt))+mix(uHemB,uHemT,n.y*.5+.5)+vHl);
#ifdef LEM
col+=uEm*uEmI;
#endif
${L.post ?? ''}
gl_FragColor=vec4(lFin(col),1.);`}}`,
  });
  sm.color = m.color; sm.emissive = m.emissive; sm.emissiveIntensity = m.emissiveIntensity ?? 0; sm.userData = { src: m }; return sm;
};
/** Hand-written effect shaders keep their body; only fog and the final grade are swapped. */
LITE.fx = m => {
  if (!LITE.on) return m; Object.assign(m.uniforms, { uG0: U.uG0, uG1: U.uG1, uG2: U.uG2 });
  const cut = m.fragmentShader.lastIndexOf('}'), out = LF.slice(LF.indexOf('vec3 lOut'), LF.indexOf('vec3 lFin'));
  m.fragmentShader = `uniform highp vec3 uG0;uniform highp vec4 uG1,uG2;${out}\n${m.fragmentShader.slice(0, cut)}\ngl_FragColor.rgb=lOut(gl_FragColor.rgb);}`; return m;
};

/** One tiling texture instead of dozens of hash calls: fine edges, ground mottling, broad patches, cloud. */
export function noiseTexture() {
  const S = 256, r = rng(5), d = new Uint8Array(S * S * 4), lay = (n) => { const g = new Float32Array(n * n); for (let i = 0; i < g.length; i++) g[i] = r(); return (x, y) => { x *= n / S; y *= n / S; const i = x | 0, j = y | 0, u = x - i, v = y - j, a = u * u * (3 - 2 * u), b = v * v * (3 - 2 * v), i1 = (i + 1) % n, j1 = (j + 1) % n, p = g[j * n + i], q = g[j * n + i1], s = g[j1 * n + i], t = g[j1 * n + i1]; return (p + (q - p) * a) + ((s + (t - s) * a) - (p + (q - p) * a)) * b; }; };
  const C = [[[29, .6], [87, .4]], [[20, .55], [61, .45]], [[16, .6], [54, .4]], [[8, .5], [16, .25], [32, .125], [64, .0625], [128, .0625]]].map(c => c.map(([n, w]) => [lay(n), w]));
  for (let y = 0, o = 0; y < S; y++) for (let x = 0; x < S; x++) for (const c of C) { let v = 0; for (const [f, w] of c) v += f(x, y) * w; d[o++] = v * 255; }
  const t = new T.DataTexture(d, S, S); t.wrapS = t.wrapT = T.RepeatWrapping; t.magFilter = T.LinearFilter; t.minFilter = T.LinearMipmapLinearFilter; t.generateMipmaps = true; t.needsUpdate = true; return t;
}

/* ---------- shadows ---------- */
/** Trees cast from one flat cut-out each, turned to the sun, so a whole grove costs a few draws.
 *  The car has a small sharp map of its own that follows it every frame. */
export class LiteShadow {
  constructor(renderer, forest, built, car) {
    this.r = renderer; const mk = () => { const c = new T.OrthographicCamera(-1, 1, 1, -1, 1, 260); c.matrixAutoUpdate = false; return c; }; this.ct = mk(); this.cc = mk(); this.st = new T.Scene(); this.sc = new T.Scene(); this.at = new T.Vector3(1e9); this.dir = new T.Vector3(); this.right = new T.Vector3(); this.up = new T.Vector3(); this.v = new T.Vector3(); this.b = new T.Matrix4().set(.5, 0, 0, .5, 0, .5, 0, .5, 0, 0, .5, .5, 0, 0, 0, 1); this.age = 0;
    const solid = new T.ShaderMaterial({ side: T.DoubleSide, colorWrite: false, vertexShader: 'void main(){vec4 p=vec4(position,1.);\n#ifdef USE_INSTANCING\np=instanceMatrix*p;\n#endif\ngl_Position=projectionMatrix*viewMatrix*modelMatrix*p;}', fragmentShader: 'void main(){gl_FragColor=vec4(1.);}' });
    const card = new T.ShaderMaterial({ side: T.DoubleSide, colorWrite: false, uniforms: { tC: { value: forest.atlas.texture }, uSunDir: U.uSunDir }, vertexShader: `attribute vec4 aP;attribute vec3 aD;uniform vec3 uSunDir;varying vec2 vU;const vec2 DIM[5]=vec2[5](${forest.dims});${CARD_GLSL}
void main(){vec3 pp=card(position,int(aD.y+.5));vec3 f=normalize(vec3(uSunDir.x,0.,uSunDir.z+1e-4));vec3 rt=vec3(f.z,0.,-f.x);int k=int(aD.y+.5);vec2 dm=DIM[k]*aP.w;float v=mod(floor((atan(f.x,f.z)-aD.x)/6.28318*8.+.5),8.);vU=vec2((v+clamp(pp.x+.5,.004,.996))/8.,(aD.y+clamp(pp.y,.002,.998))/5.);gl_Position=projectionMatrix*viewMatrix*vec4(aP.xyz+rt*pp.x*dm.x+vec3(0.,pp.y*dm.y,0.),1.);}`, fragmentShader: 'uniform sampler2D tC;varying vec2 vU;void main(){if(texture2D(tC,vU).a<.42)discard;gl_FragColor=vec4(1.);}' });
    const add = (src, mat) => { const m = new T.Mesh(src.geometry, mat); m.position.copy(src.position); m.updateMatrixWorld(); this.st.add(m); return m; };
    forest.cells.forEach(c => { if (c.parent) add(c, card); }); built.solids.forEach(m => add(m, solid));
    this.rocks = [forest.props.boulder.near, forest.props.boulder.far].map(s => { const m = new T.InstancedMesh(new T.IcosahedronGeometry(.8, 0), solid, 1); m.instanceMatrix = s.instanceMatrix; m.frustumCulled = false; m.userData.of = s; this.st.add(m); return m; });
    this.car = new T.Mesh(car.shadow, solid); this.car.matrixAutoUpdate = false; this.car.frustumCulled = false; this.sc.add(this.car);
  }
  setQuality(q) { this.q = q; const n = [0, 512, 1024, 1536][q]; this.t?.dispose(); this.c?.dispose(); this.t = this.c = null; U.uShK.value = n ? 1 : 0; this.t = this.target(n || 4); this.c = this.target([4, 256, 384, 512][q]); U.tShT.value = this.t.depthTexture; U.tShC.value = this.c.depthTexture; this.half = U.uShR.value = [44, 34, 42, 48][q]; this.at.set(1e9, 0, 0); for (const t of [this.t, this.c]) { this.r.setRenderTarget(t); this.r.clear(); } this.r.setRenderTarget(null); } // cleared so the maps are valid even with shadows off
  target(n) { const d = new T.DepthTexture(n, n, T.UnsignedShortType); d.format = T.DepthFormat; d.compareFunction = T.LessEqualCompare; d.minFilter = d.magFilter = T.LinearFilter; return new T.WebGLRenderTarget(n, n, { depthTexture: d, generateMipmaps: false, format: T.RedFormat }); }
  /** Aim an orthographic camera along the light at p, snapped to whole texels so edges hold still. */
  aim(c, p, half, n, out) {
    const D = U.uSunDir.value, R = this.right.set(D.z, 0, -D.x).normalize(), Y = this.up.crossVectors(D, R), t = half * 2 / n, a = Math.round(p.dot(R) / t) * t, b = Math.round(p.dot(Y) / t) * t, k = p.dot(D) + 130; const e = c.matrixWorld; e.makeBasis(R, Y, D); e.setPosition(R.x * a + Y.x * b + D.x * k, R.y * a + Y.y * b + D.y * k, R.z * a + Y.z * b + D.z * k); c.matrix.copy(e); c.matrixWorldInverse.copy(e).invert(); c.left = c.bottom = -half; c.right = c.top = half; c.updateProjectionMatrix(); out.value.multiplyMatrices(this.b, c.projectionMatrix).multiply(c.matrixWorldInverse);
  }
  draw(scene, cam, rt) { const r = this.r; r.setRenderTarget(rt); r.clear(true, true, false); r.render(scene, cam); r.setRenderTarget(null); }
  update(dt, pos, cam, root) {
    if (!this.q) return; const f = cam.getWorldDirection(this.v); f.y = 0; f.normalize().multiplyScalar(this.half * .3).add(pos); const D = U.uSunDir.value; this.age += dt;
    if (this.at.distanceTo(f) > 4 || this.dir.dot(D) < .99997 && this.age > .25 || this.age > 3) { this.at.copy(f); this.dir.copy(D); this.age = 0; for (const m of this.rocks) { m.count = m.userData.of.count; m.visible = m.count > 0; } this.aim(this.ct, f, this.half, this.t.width, U.uShT); this.draw(this.st, this.ct, this.t); }
    this.car.matrixWorld.copy(root.matrixWorld); this.aim(this.cc, this.v.copy(pos), 3.4, this.c.width, U.uShC); this.draw(this.sc, this.cc, this.c);
  }
}

/* ---------- the car ---------- */
const GLOW = { head: 1, tail: 2, bar: 3, rev: 4 }, CAB = { liner: 1.1, seat: .5, dash: .45, trim: .35 };
const CAR_LIGHT = `float sh=lSh(vSt);vec3 v=normalize(cameraPosition-vWP),r=reflect(-v,n);`;
/** Bake every painted, rubber and steel part into one mesh with its finish in the vertices. */
function bake(list, names, inv) {
  const out = []; for (const m of list) {
    const src = m.material.userData.src ?? m.material, k = names.get(m.material) ?? '', g = m.geometry.index ? m.geometry.toNonIndexed() : m.geometry.clone(), n = g.attributes.position.count; for (const a of Object.keys(g.attributes)) if (a !== 'position' && a !== 'normal') g.deleteAttribute(a);
    m.updateWorldMatrix(true, false); g.applyMatrix4(new T.Matrix4().multiplyMatrices(inv, m.matrixWorld)); const c = src.color, cl = src.clearcoat ?? 0, gl = Math.max(1 - src.roughness, cl * .85), col = new Float32Array(n * 3), ex = new Float32Array(n * 4), dirty = /under|line|orange|head|tail|bar|rev|liner|seat|dash|trim/.test(k) ? .35 : 1;
    for (let i = 0; i < n; i++) { col.set([c.r, c.g, c.b], i * 3); ex.set([gl, cl ? .02 : src.metalness, CAB[k] ? 0 : dirty, GLOW[k] ?? (CAB[k] ? 10 + CAB[k] : 0)], i * 4); } g.setAttribute('color', new T.BufferAttribute(col, 3)); g.setAttribute('aM', new T.BufferAttribute(ex, 4)); out.push(g);
  } return weld(mergeGeometries(out));
}
/** Share equal corners so the vertex shader runs once for each. */
function weld(g) {
  const A = Object.values(g.attributes), n = A[0].count, map = new Map(), keep = [], ix = new Uint32Array(n), P = g.attributes.position.array, N = g.attributes.normal.array, C = g.attributes.color.array, E = g.attributes.aM.array;
  for (let i = 0; i < n; i++) { const a = i * 3, h = (Math.round(P[a] * 2000) * 73856093 ^ Math.round(P[a + 1] * 2000) * 19349663 ^ Math.round(P[a + 2] * 2000) * 83492791 ^ Math.round(N[a] * 40) * 2654435 ^ Math.round(N[a + 1] * 40) * 9576890 ^ Math.round(N[a + 2] * 40) * 40503) | 0; let l = map.get(h), f = -1; if (l) for (const j of l) { const b = j * 3; if (Math.abs(P[a] - P[b]) + Math.abs(P[a + 1] - P[b + 1]) + Math.abs(P[a + 2] - P[b + 2]) < .001 && N[a] * N[b] + N[a + 1] * N[b + 1] + N[a + 2] * N[b + 2] > .995 && C[a] === C[b] && C[a + 1] === C[b + 1] && E[i * 4 + 3] === E[j * 4 + 3]) { f = j; break; } } else map.set(h, l = []); if (f < 0) { l.push(i); ix[i] = keep.length; keep.push(i); } else ix[i] = ix[f]; }
  const o = new T.BufferGeometry(); for (const [k, a] of Object.entries(g.attributes)) { const s = a.itemSize, d = new Float32Array(keep.length * s); keep.forEach((i, j) => { for (let q = 0; q < s; q++) d[j * s + q] = a.array[i * s + q]; }); o.setAttribute(k, new T.BufferAttribute(d, s)); } o.setIndex(new T.BufferAttribute(keep.length < 65536 ? new Uint16Array(ix) : ix, 1)); return o;
}
export function liteCar(car, scene, dirt, AX) {
  const { root, body, M, wheels, lamp } = car, names = new Map(Object.entries(M).map(([k, m]) => [m, k])), glow = { value: new T.Vector4() }, op = { value: .4 }, u = { uMud: dirt.uMud, uGlow: glow };
  const VX = { vertHead: 'attribute vec4 aM;varying vec4 vM;varying highp vec3 vLP;', vert: 'vM=aM;vLP=position;', u };
  const paint = LITE.make(new T.MeshBasicMaterial({ vertexColors: true }), { ...VX, key: 'car', lite: {
    off: '.6', head: 'varying vec4 vM;varying highp vec3 vLP;uniform highp float uMud;uniform highp vec4 uGlow;',
    fs: `vec3 c=vCo;float dq=texture2D(tNz,vLP.zy*.11+vLP.x*.07).r*.6+texture2D(tNz,vLP.zy*.45+vLP.x*.3).g*.4,k=vM.w,cab=k>9.?k-10.:0.;
 float dh=smoothstep(1.45,.45,vLP.y+(dq-.5)*.5);vec2 a1=(vLP.zy-vec2(${AX.f},.55))/.72,a2=(vLP.zy-vec2(${(AX.r - .12).toFixed(2)},.6))/.8;float q1=dot(a1,a1),q2=dot(a2,a2),arch=max(exp(-q1*q1),exp(-q2*q2));
 float di=clamp((dh*.55+arch*.75+smoothstep(-1.6,-2.2,vLP.z)*.35)*uMud*1.7-(1.-dq)*.62+uMud*.22,0.,1.);di=smoothstep(.08,.42,di)*vM.z;
 c=mix(c,mix(vec3(.16,.115,.07),vec3(.075,.05,.03),uWet)*(.7+.6*dq),di*.94);float g=mix(max(vM.x,uWet*.6*vM.z),.1,di),me=vM.y*(1.-di);
 vec3 n=normalize(vN);if(!gl_FrontFacing)n=-n;${CAR_LIGHT}
 float nv=max(dot(n,v),0.),fr=(.085+.915*pow(1.-nv,5.))*max(g,.55-di*.3);vec3 env=max(lEnv(r),uFogCol*.8);env=mix(env,vec3(dot(env,vec3(.3,.6,.1))),me*.7);vec3 am=mix(uHemB,uHemT,n.y*.5+.5);am=mix(am,vec3(dot(am,vec3(.3,.6,.1))),.6);float sp=pow(max(dot(r,uSunDir),0.),4.+g*g*160.)*g*g*2.6*sh;float in1=cab>0.?.12:1.;
 vec3 col=c*(1.-me*.8)*(uSunL*(max(dot(n,uSunDir),0.)*sh*in1)+am*mix(1.25,.75,step(.01,cab))+vHl*in1+uAmb*cab)+(env*mix(vec3(fr),c*(.9+g*2.6),me)+uSunL*sp*mix(vec3(.3),c,me))*in1;
 if(k>.5&&k<5.)col+=k<1.5?vec3(1.,.88,.67)*uGlow.x:k<2.5?vec3(1.,.004,.002)*uGlow.y*.6:k<3.5?vec3(.82,.88,1.)*uGlow.z:vec3(1.)*uGlow.w;
 gl_FragColor=vec4(lFin(col),1.);` } }); paint.side = T.DoubleSide;
  const glass = LITE.make(new T.MeshBasicMaterial({ vertexColors: true, transparent: true, depthWrite: false, side: T.DoubleSide }), { ...VX, key: 'glass', u: { uOp: op }, lite: { off: '.6', head: 'varying vec4 vM;varying highp vec3 vLP;uniform highp float uOp;', fs: `vec3 n=normalize(vN);if(!gl_FrontFacing)n=-n;${CAR_LIGHT}float fr=.05+.95*pow(1.-max(dot(n,v),0.),4.);float a=mix(uOp*vM.x,1.,fr*.7);vec3 e=lEnv(r)*fr+uSunL*pow(max(dot(r,uSunDir),0.),220.)*1.6*sh;gl_FragColor=vec4(lFin((vCo*(uHemT*.8)*uOp+e)/a),a);` } });
  root.updateMatrixWorld(true); const inv = root.matrixWorld.clone().invert(), solid = [], clear = [], wrap = [], hubs = wheels.map(w => w.spin);
  body.traverse(o => { if (!o.isMesh || !names.has(o.material) || o.parent !== body && !isIn(o, 'spare')) return; (names.get(o.material) === 'glass' || names.get(o.material) === 'lens' ? clear : solid).push(o); });
  const mesh = (g, m, p) => { const q = new T.Mesh(g, m); p.add(q); return q; }, shell = mesh(bake(solid, names, inv), paint, root), gg = bake(clear.sort((a, b) => names.get(a.material) < names.get(b.material) ? 1 : -1), names, inv); shell.renderOrder = -3; { const e = gg.attributes.aM, c = gg.attributes.color; for (let i = 0; i < e.count; i++) e.setX(i, c.getX(i) > .5 ? .5 : 1); } const panes = mesh(gg, glass, root); panes.renderOrder = 3;
  [...solid, ...clear].forEach(o => { o.parent.remove(o); }); body.children.filter(o => o.userData.spare).forEach(o => body.remove(o));
  /* wheels, springs: one instanced draw each */
  const tyre = []; hubs[0].traverse(o => { if (o.isMesh) tyre.push(o); }); hubs[0].updateWorldMatrix(true, false); const wg = bake(tyre, names, hubs[0].matrixWorld.clone().invert()), roll = new T.InstancedMesh(wg, paint, 4); hubs.forEach(h => { [...h.children].forEach(c => h.remove(c)); });
  const coils = car.springs.map(s => s[0]), coil = coils[0].geometry, cg = new T.TubeGeometry(new (class extends T.Curve { getPoint(t, o = new T.Vector3()) { const a = t * Math.PI * 11; return o.set(Math.cos(a) * .062, t, Math.sin(a) * .062); } })(), 44, .011, 3); const sg = cg.toNonIndexed(), sm = new T.Mesh(sg, M.paint); const spring = new T.InstancedMesh(bake([Object.assign(sm, { material: { userData: { src: { color: new T.Color('#c9a21a'), roughness: .5, metalness: .2 } } } })], names, new T.Matrix4()), paint, 4);
  car.springs.forEach(s => { s[1].visible = false; s[0].removeFromParent(); s[1].removeFromParent(); }); coil.dispose();
  for (const q of [roll, spring]) { q.frustumCulled = false; q.renderOrder = -3; scene.add(q); }
  car.axles.forEach(a => { const l = [...a.children]; a.updateWorldMatrix(true, false); const g = bake(l, names, a.matrixWorld.clone().invert()); l.forEach(o => a.remove(o)); mesh(g, paint, a).renderOrder = -3; });
  const sw = car.wheel, sl = [...sw.children]; sw.updateWorldMatrix(true, false); const swg = bake(sl, names, sw.matrixWorld.clone().invert()); sl.forEach(o => sw.remove(o)); mesh(swg, paint, sw);
  lamp.visible = false; const pose = car.pose, lights = car.lights, inside = car.inside, tm = new T.Matrix4();
  car.pose = (ph, dt) => { pose(ph, dt); root.updateMatrixWorld(true); hubs.forEach((h, i) => roll.setMatrixAt(i, h.matrixWorld)); coils.forEach((c, i) => { c.updateMatrix(); spring.setMatrixAt(i, tm.multiplyMatrices(root.matrixWorld, c.matrix)); }); roll.instanceMatrix.needsUpdate = spring.instanceMatrix.needsUpdate = true; U.uCarF.value.set(0, 0, 1).applyQuaternion(root.quaternion); };
  car.lights = (...a) => { lights(...a); glow.value.set(M.head.emissiveIntensity * .35, M.tail.emissiveIntensity * .5, M.bar.emissiveIntensity * .4, M.rev.emissiveIntensity * .5); U.uHL.value.setFromColor(lamp.color).multiplyScalar(lamp.intensity / Math.PI); };
  car.inside = y => { inside(y); op.value = y ? .08 : .4; };
  car.parts = { glass: { material: { opacity: 0 } } }; car.shadow = proxy(AX); return car;
}
const isIn = (o, k) => { for (let p = o.parent; p; p = p.parent) if (p.userData[k]) return true; return false; };
/** A plain shape with the car's outline, for its shadow. */
function proxy(AX) {
  const P = [], b = (w, h, d, x, y, z) => { const g = new T.BoxGeometry(w, h, d).toNonIndexed(); g.translate(x, y, z); P.push(g); };
  b(1.76, .62, 4.1, 0, .95, 0); b(1.9, .2, .3, 0, .64, 2.1); b(1.9, .2, .3, 0, .62, -2.1); b(1.5, .06, 2.4, 0, 1.99, -.75); for (const s of [-1, 1]) { b(.06, .74, .1, s * .74, 1.65, .5); b(.06, .74, .1, s * .76, 1.65, -.3); b(.06, .74, .4, s * .74, 1.65, -1.75); b(.03, .06, 2.3, s * .68, 2.2, -.8); b(.12, .22, .14, s * 1.03, 1.42, .66); } b(.62, .22, .54, -.3, 2.23, -1.42); b(1.0, .14, .14, 0, 2.2, -.86); b(.17, .34, .46, .5, 2.29, -1.45); b(.05, .8, .05, -.83, 1.7, .6);
  for (const [x, z] of [[AX.x, AX.f], [-AX.x, AX.f], [AX.x, AX.r], [-AX.x, AX.r], [0, 0]]) { const g = new T.CylinderGeometry(AX.R, AX.R, AX.w, 14).toNonIndexed(); g.rotateZ(Math.PI / 2); if (x) g.translate(x, AX.R, z); else { g.rotateY(Math.PI / 2); g.translate(.3, 1.13, -2.27); } P.push(g); } P.forEach(g => g.deleteAttribute('uv')); return mergeGeometries(P);
}

/** Static props share draws: same material, same 256 m square, one mesh. */
export function bakeStatic(group, scene) {
  group.updateMatrixWorld(true); const by = new Map(), gone = [], out = []; group.traverse(o => { if (!o.isMesh || !o.material.userData?.src || o.material.name === 'flag') return; const p = new T.Vector3().setFromMatrixPosition(o.matrixWorld), k = `${o.material.uuid},${Math.floor(p.x / 256)},${Math.floor(p.z / 256)}`; let g = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry.clone(); g.applyMatrix4(o.matrixWorld); for (const a of Object.keys(g.attributes)) if (!/^(position|normal|uv)$/.test(a)) g.deleteAttribute(a); (by.get(k) ?? by.set(k, { m: o.material, l: [] }).get(k)).l.push(g); gone.push(o); });
  gone.forEach(o => o.parent.remove(o)); for (const { m, l } of by.values()) { const q = new T.Mesh(mergeGeometries(l), m); q.geometry.computeBoundingSphere(); scene.add(q); out.push(q); } return out;
}
