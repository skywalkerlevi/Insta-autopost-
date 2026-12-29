// Everything the wheels, the rain and the night air throw around. Particles are
// written once into a fixed pool and flown by the GPU, so nothing is allocated while driving.
import * as T from 'three';
import * as M from './map.js';
import { mapU, HEIGHT_GLSL } from './terrain.js';
import { U, LITE, FOG_GLSL, fogUniforms } from './shading.js';
import { AX } from './vehicle.js';
import { clamp, lerp } from './util.js';

const LIT = ['uSunCol', 'uAmb', 'uCam', 'uRain', 'uWind', 'uCar'];
const quadGeo = () => { const g = new T.InstancedBufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute([-.5, -.5, 0, .5, -.5, 0, .5, .5, 0, -.5, .5, 0], 3)); g.setIndex([0, 1, 2, 0, 2, 3]); return g; };

function spriteSheet() { // puff, clod, droplet, leaf
  const S = 128, c = document.createElement('canvas'); c.width = S * 4; c.height = S; const g = c.getContext('2d');
  for (let i = 0; i < 70; i++) { const a = i * 2.4, r = 36 * Math.sqrt(i / 70), x = 64 + Math.cos(a) * r, y = 64 + Math.sin(a) * r, R = 12 + (i * 37 % 17), q = g.createRadialGradient(x, y, 0, x, y, R); q.addColorStop(0, `rgba(255,255,255,${.1 + (i * 13 % 9) / 90})`); q.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = q; g.fillRect(0, 0, S, S); }
  g.fillStyle = '#fff'; g.beginPath(); for (let i = 0; i <= 14; i++) { const a = i / 14 * 6.283, r = 38 + 13 * Math.sin(i * 5.3) + 6 * Math.cos(i * 9.1); g[i ? 'lineTo' : 'moveTo'](S * 1.5 + Math.cos(a) * r, 64 + Math.sin(a) * r); } g.fill();
  const q = g.createRadialGradient(S * 2.5, 64, 4, S * 2.5, 64, 52); q.addColorStop(0, 'rgba(255,255,255,.95)'); q.addColorStop(.6, 'rgba(255,255,255,.5)'); q.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = q; g.fillRect(S * 2, 0, S, S);
  g.fillStyle = '#fff'; g.beginPath(); g.ellipse(S * 3.5, 64, 50, 20, .5, 0, 7); g.fill(); const t = new T.CanvasTexture(c); t.generateMipmaps = true; t.minFilter = T.LinearMipmapLinearFilter; return t;
}

export class Particles {
  constructor(scene) {
    const n = this.max = 1200, g = quadGeo(); this.arr = {}; for (const [k, s] of [['aP', 4], ['aV', 4], ['aS', 4], ['aC', 4]]) { const a = new T.InstancedBufferAttribute(new Float32Array(n * s), s); a.setUsage(T.DynamicDrawUsage); g.setAttribute(k, a); this.arr[k] = a; }
    this.arr.aP.array.fill(-999); this.n = 600; this.i = 0; this.lo = 1e9; this.hi = -1; g.instanceCount = 600;
    /* aP: origin, birth. aV: velocity, life. aS: size0, size1, gravity, cell. aC: colour, alpha */
    const m = new T.ShaderMaterial({
      uniforms: { ...fogUniforms(LIT), tS: { value: spriteSheet() } }, transparent: true, depthWrite: false,
      vertexShader: `attribute vec4 aP,aV,aS,aC;uniform float uTime,uWind;varying vec2 vU;varying vec4 vC;varying vec3 vWP;varying float vK;
void main(){float t=uTime-aP.w,k=t/aV.w;vK=aS.w;if(k<0.||k>1.){gl_Position=vec4(2.,2.,2.,1.);return;}
 float dr=aS.z<1.?2.2:.35;vec3 p=aP.xyz+aV.xyz*(1.-exp(-dr*t))/dr;p.y-=.5*aS.z*9.8*t*t;p.xz+=uWind*vec2(.8,.3)*t*t*(aS.z<1.?.4:0.);
 float s=mix(aS.x,aS.y,sqrt(k));vec3 vel=aV.xyz*exp(-dr*t);vel.y-=aS.z*9.8*t;vec4 mv=viewMatrix*vec4(p,1.);vec2 q=position.xy;
 if(aS.w==2.){vec2 d=(viewMatrix*vec4(vel,0.)).xy;float l=length(d);d=l>.01?d/l:vec2(0.,1.);q=vec2(-d.y,d.x)*q.x+d*q.y*(1.+min(l*.35,3.));}
 else{float a=aP.w*37.+t*(aS.w>0.?9.:.6)*(fract(aP.w*91.)-.5);q=mat2(cos(a),sin(a),-sin(a),cos(a))*q;}
 mv.xy+=q*s;vWP=p;vU=position.xy+.5;vC=aC;vC.a*=aS.w<1.?min(k*8.,1.)*(1.-k)*(1.-k):1.-smoothstep(.75,1.,k);gl_Position=projectionMatrix*mv;}`,
      fragmentShader: `uniform sampler2D tS;uniform vec3 uSunCol,uAmb;varying vec2 vU;varying vec4 vC;varying vec3 vWP;varying float vK;${FOG_GLSL}
void main(){vec4 t=texture2D(tS,vec2((vU.x*.96+.02+vK)*.25,vU.y));float a=clamp(t.a*vC.a,0.,1.);if(a<.01)discard;vec3 v=normalize(vWP-cameraPosition);float back=pow(max(dot(v,uSunDir),0.),4.);
 vec3 l=uAmb*.95+uSunCol*(.17+back*(vK==0.||vK==2.?.4:.05));vec3 hl=vWP-uHeadPos;float hd=length(hl);l+=uHead*vec3(1.,.9,.72)*smoothstep(.72,.96,dot(hl/hd,uHeadDir))*9./(1.+hd*hd*.12);gl_FragColor=vec4(fdFog(vC.rgb*l,vWP),a);}` });
    LITE.fx(m); this.mesh = new T.Mesh(g, m); this.mesh.frustumCulled = false; this.mesh.renderOrder = 4; scene.add(this.mesh);
  }
  add(x, y, z, vx, vy, vz, life, s0, s1, grav, cell, r, g, b, a) {
    const i = this.i, A = this.arr, o = i * 4; this.i = (i + 1) % this.n; A.aP.array.set([x, y, z, U.uTime.value], o); A.aV.array.set([vx, vy, vz, life], o); A.aS.array.set([s0, s1, grav, cell], o); A.aC.array.set([r, g, b, a], o); this.lo = Math.min(this.lo, i); this.hi = Math.max(this.hi, i);
  }
  flush() { if (this.hi < 0) return; for (const k in this.arr) { const a = this.arr[k]; a.addUpdateRange(this.lo * 4, (this.hi - this.lo + 1) * 4); a.needsUpdate = true; } this.lo = 1e9; this.hi = -1; }
  setQuality(n) { this.n = n; this.i %= n; this.mesh.geometry.instanceCount = n; }

  /** Wheel spray, decided by what each tyre is doing on its own patch of ground. */
  wheels(dt, ph, density, rain) {
    const Z = ph.Z, X = ph.X, R = Math.random; this.debt ??= [0, 0, 0, 0];
    ph.wheels.forEach((w, i) => {
      if (!w.on) return; const s = w.surf, sp = Math.abs(ph.speed), spin = Math.abs(w.slip), roll = Math.abs(w.om * AX.R), dir = -Math.sign(w.om || 1), deep = ph.inRiver ? ph.level - (w.p.y - AX.R) : 0, water = deep > .04 ? 1 : s.puddle * (.5 + .5 * s.mudWet);
      let rate = 0, type; if (water > .3 && roll > 1) { type = 'w'; rate = Math.min(70, roll * 5 + spin * 5); } else if (s.mud > .3 && roll > .6) { type = 'm'; rate = Math.min(90, roll * 4.5 + spin * 14) * s.mud; } else if (s.kind === 1) { type = 'g'; rate = Math.min(26, roll * .5 + spin * 5); } else if (s.wet < .42 && s.kind !== 5) { type = 'd'; rate = Math.min(34, roll * 1.25 + spin * 4) * (1 - s.wet * 1.7) * (s.kind === 3 ? .4 : 1); } else { type = 's'; rate = sp > 6 ? Math.min(20, roll * .8) * s.wet : spin * 2; }
      this.debt[i] = Math.min(this.debt[i] + rate * density * dt, 6); const x0 = w.p.x, y0 = w.p.y - AX.R, z0 = w.p.z;
      while (this.debt[i] > 1) {
        this.debt[i]--; const a = R() * R(), k = (roll * .35 + spin * .4) * (.5 + R() * .7), sx = (R() - .5) * 1.6, ux = Z.x * dir * k + X.x * sx + ph.v.x * .35, uz = Z.z * dir * k + X.z * sx + ph.v.z * .35, px = x0 + X.x * (R() - .5) * .26 + Z.x * dir * .22, pz = z0 + X.z * (R() - .5) * .26 + Z.z * dir * .22;
        if (type === 'w') { const o = (i % 2 ? -1 : 1) * (1 + R() * 2.2), y = deep > .04 ? ph.level : y0 + .04, mw = deep > .04 ? 0 : s.mud; this.add(px, y, pz, ux * .5 + X.x * o, 1.2 + R() * Math.min(4.4, 1 + roll * .33), uz * .5 + X.z * o, .7 + R() * .5, .035 + a * .1, .05 + a * .12, .8, 2, lerp(.75, .2, mw), lerp(.8, .15, mw), lerp(.82, .09, mw), .75); if (R() < .4) this.add(px, y + .1, pz, ux * .3 + X.x * o * .7, .9 + roll * .07, uz * .3 + X.z * o * .7, .8, .3, 1.5 + roll * .06, .25, 0, lerp(.8, .3, mw), lerp(.85, .23, mw), lerp(.88, .15, mw), .4); }
        else if (type === 'm') { const c = .75 + R() * .5, wt = s.mudWet; this.add(px, y0 + .1, pz, ux * 1.15, 1 + R() * (1.6 + Math.min(5, spin * .5 + roll * .16)), uz * 1.15, .9 + R() * .5, .035 + a * .15, .035 + a * .13, 1, 1, .1 * c, .066 * c, .038 * c, 1); if (wt > .5 && R() < .45) this.add(px, y0 + .1, pz, ux, 1.5 + R() * 2, uz, .7, .03, .09, .9, 2, .19, .13, .08, .8); }
        else if (type === 'g') this.add(px, y0 + .05, pz, ux, .8 + R() * 1.8, uz, .8, .025 + a * .05, .03 + a * .05, .8, R() < .6 ? 3 : 1, .1 + R() * .08, .15 + R() * .06, .035, 1);
        else if (type === 'd') { this.add(px, y0 + .08, pz, ux * .55, .35 + R() * .8, uz * .55, 1.3 + R() * 1.5, .3, 1.5 + R() * 1.8 + sp * .05, -.01, 0, .56, .45, .32, .3 * (1 - s.wet * 1.8)); if (R() < .3) this.add(px, y0 + .03, pz, ux, .6 + R() * 2, uz, .8, .015 + a * .03, .015 + a * .03, 1, 1, .3, .25, .19, 1); }
        else this.add(px, y0 + .08, pz, ux * .5, .7 + R() * .8, uz * .5, .7, .22, .9 + sp * .03, .1, 0, .62, .64, .66, .2 * s.wet);
      }
    });
    /* exhaust */
    this.ex = (this.ex ?? 0) + dt * (2 + ph.throttle * 16) * density; while (this.ex > 1) { this.ex--; const p = this.tmp ??= new T.Vector3(); p.set(-.62, .5 - ph.comY, -2.3).applyQuaternion(ph.q).add(ph.pos); this.add(p.x, p.y, p.z, ph.v.x * .5 - Z.x * .8, .25, ph.v.z * .5 - Z.z * .8, .8, .06, .5, -.02, 0, .3, .3, .31, .05 + ph.throttle * .12); }
  }
  splash(p, v, level, n) { for (let i = 0; i < n; i++) { const a = Math.random() * 6.283, s = 1 + Math.random() * 3; this.add(p.x + Math.cos(a) * 1.4, level, p.z + Math.sin(a) * 1.8, v.x * .5 + Math.cos(a) * s, 1.5 + Math.random() * 3.4, v.z * .5 + Math.sin(a) * s, 1, .05, .2, .85, i % 3 ? 2 : 0, .8, .85, .88, i % 3 ? .8 : .4); } }
}

/** Tyre marks: four ribbons that overwrite their oldest end. */
export class Tracks {
  constructor(scene) {
    const n = this.n = 520, g = new T.BufferGeometry(), ix = []; this.p = new Float32Array(4 * n * 6); this.d = new Float32Array(4 * n * 8);
    for (let t = 0; t < 4; t++) for (let i = 0; i < n - 1; i++) { const a = (t * n + i) * 2; ix.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); }
    this.gp = new T.BufferAttribute(this.p, 3).setUsage(T.DynamicDrawUsage); this.gd = new T.BufferAttribute(this.d, 4).setUsage(T.DynamicDrawUsage); g.setAttribute('position', this.gp); g.setAttribute('aD', this.gd); g.setIndex(ix);
    this.m = new T.ShaderMaterial({
      uniforms: { ...fogUniforms(['uSunCol', 'uAmb', 'uWet']) }, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -6, side: T.DoubleSide,
      vertexShader: 'attribute vec4 aD;varying vec4 vD;varying vec3 vWP;varying float vS;void main(){vD=aD;vS=float(gl_VertexID%2);vWP=position;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}',
      fragmentShader: `varying vec4 vD;varying vec3 vWP;varying float vS;uniform vec3 uSunCol,uAmb;uniform float uWet;${FOG_GLSL}
void main(){float d=distance(vWP,cameraPosition),e=abs(vS-.5)*2.;float tr=smoothstep(.35,.65,fract(vD.x*4.6+(vS>.5?.5:0.)+e*.35))*smoothstep(.97,.8,e);float ed=smoothstep(1.,.86,e);
 float a=vD.y*ed*(.5+.5*tr)*smoothstep(75.,50.,d);if(a<.01)discard;vec3 c=mix(vec3(.12,.095,.062),vec3(.032,.022,.013),vD.z);vec3 l=uAmb*.55+uSunCol*.1*max(uSunDir.y,.2);c*=l*(.8+.5*tr);
 float rim=smoothstep(.72,.9,e)*vD.z;c+=vec3(.05,.036,.02)*l*rim*1.5;vec3 v=normalize(cameraPosition-vWP);c+=uFogCol*pow(1.-max(v.y,0.),4.)*vD.w*.5*(1.-tr*.6);gl_FragColor=vec4(fdFog(c,vWP),a);}` });
    LITE.fx(this.m); this.mesh = new T.Mesh(g, this.m); this.mesh.frustumCulled = false; this.mesh.renderOrder = 0; scene.add(this.mesh); this.w = [0, 1, 2, 3].map(() => ({ i: 0, s: 0, x: 1e9, z: 0, cut: true })); this.on = true;
  }
  clear() { this.d.fill(0); this.gd.needsUpdate = true; this.w.forEach(w => { w.cut = true; w.x = 1e9; }); }
  update(ph) {
    ph.wheels.forEach((w, t) => {
      const o = this.w[t]; if (!w.on || ph.depth > .5 || w.surf.kind === 5) { o.cut = true; return; }
      const dx = w.p.x - o.x, dz = w.p.z - o.z, d = Math.hypot(dx, dz); if (d < .22) return; if (d > 3) o.cut = true;
      let lx = ph.X.x, lz = ph.X.z; if (!o.cut && d > .05) { lx = dz / d; lz = -dx / d; if (lx * ph.X.x + lz * ph.X.z < 0) { lx = -lx; lz = -lz; } } o.x = w.p.x; o.z = w.p.z; o.s += Math.min(d, 1);
      const s = w.surf, k = o.i, b = (t * this.n + k) * 2, HWD = .135 + s.mud * .03; for (const [q, e] of [[0, 1], [1, -1]]) { const x = o.x + lx * HWD * e, z = o.z + lz * HWD * e; this.p.set([x, M.groundAt(x, z) + .022, z], (b + q) * 3); }
      const a = o.cut ? 0 : clamp([.3 + Math.min(.35, Math.abs(w.slip) * .12 + Math.abs(w.lat) * .15), .34, .92, .1, .16, 0, 0][s.kind] + s.wet * .2 * (s.kind === 0 ? 1 : 0)) * (1 - .92 * clamp(s.puddle * 1.6)), md = clamp(s.mud * 1.4 + s.wet * .35); for (const q of [0, 1]) this.d.set([o.s, a, md, s.mud * s.mudWet + s.wet * .2], (b + q) * 4);
      o.i = (k + 1) % this.n; const nx = (t * this.n + o.i) * 2; this.d[nx * 4 + 1] = this.d[nx * 4 + 5] = 0; for (let q = 0; q < 6; q++) this.p[nx * 3 + q] = this.p[b * 3 + q]; const pk = (k + this.n - 1) % this.n, pb = (t * this.n + pk) * 2; if (o.cut) this.d[pb * 4 + 1] = this.d[pb * 4 + 5] = 0; o.cut = o.i === 0;
      for (const [A, m] of [[this.gp, 6], [this.gd, 8]]) { A.addUpdateRange((t * this.n + k) * m, m); A.addUpdateRange((t * this.n + o.i) * m, m); A.addUpdateRange((t * this.n + pk) * m, m); A.needsUpdate = true; }
    });
  }
}

/** Falling rain, splashes on the ground and on the car, and drifting motes or fireflies. */
export class Air {
  constructor(scene) {
    const mk = (n, vs, fs, uniforms, add) => { const g = quadGeo(), id = new Float32Array(n); for (let i = 0; i < n; i++) id[i] = i; g.setAttribute('aI', new T.InstancedBufferAttribute(id, 1)); const m = new T.Mesh(g, LITE.fx(new T.ShaderMaterial({ uniforms: { ...mapU, ...fogUniforms(LIT), ...uniforms }, vertexShader: vs, fragmentShader: fs, transparent: true, depthWrite: false, side: T.DoubleSide, blending: add ? T.AdditiveBlending : T.NormalBlending }))); m.frustumCulled = false; m.renderOrder = 6; scene.add(m); return m; };
    const HD = `attribute float aI;uniform float uTime,uRain,uWind;varying vec2 vU;varying float vA;varying vec3 vWP;float h(float n){return fract(sin(n*12.9898)*43758.5453);}`;
    this.uV = { value: new T.Vector3() }; const uIn = this.uIn = { value: 0 };
    this.rain = mk(6500, `${HD}uniform vec3 uVel;void main(){float nr=step(h(aI+.5),.07);vec3 B=mix(vec3(34.,17.,34.),vec3(7.,6.,7.),nr);vec3 v=vec3(uWind*2.2,-10.5-2.5*h(aI+3.),uWind*.8);
 vec3 p=vec3(h(aI),h(aI+1.),h(aI+2.))*B+v*uTime;p=mod(p-cameraPosition+B*.5,B)-B*.5+cameraPosition+vec3(0.,B.y*.12,0.);vec3 rel=normalize(v-uVel*.8);vec3 to=normalize(cameraPosition-p);vec3 sd=normalize(cross(rel,to));float L=mix(.85,.3,nr)*(.7+.6*h(aI+4.));
 float pd=distance(p,cameraPosition),w0=mix(.0085,.0042,nr)*(1.+pd*.05),w=max(w0,pd*.0021);vec3 q=p+rel*position.y*L+sd*position.x*w;vWP=q;vU=position.xy+.5;vA=smoothstep(.35,1.2,pd)*w0/w;gl_Position=projectionMatrix*viewMatrix*vec4(q,1.);}`,
    `uniform vec3 uAmb,uSunCol;uniform float uRain,uIn;varying vec2 vU;varying float vA;varying vec3 vWP;${FOG_GLSL}void main(){float a=clamp(1.-abs(vU.x-.5)*2.,0.,1.)*smoothstep(0.,.3,vU.y)*(1.-smoothstep(.6,1.,vU.y));vec3 hl=vWP-uHeadPos;float hd=length(hl);vec3 l=uAmb*1.25+uFogCol*.35+uSunCol*.1+uHead*vec3(1.,.9,.75)*smoothstep(.7,.95,dot(hl/hd,uHeadDir))*22./(2.+hd*hd*.1);gl_FragColor=vec4(l,a*clamp(vA,0.,1.)*(.24+.2*uRain));}`, { uVel: this.uV, uIn });
    this.drops = mk(1500, `${HD}${HEIGHT_GLSL}void main(){float T=uTime*2.6+h(aI)*7.,c=floor(T),k=fract(T);vec2 p=(vec2(h(aI+c*1.31),h(aI+c*2.17+5.))-.5)*2.;p*=length(p)*13.+1.5;p+=cameraPosition.xz;float up=step(.5,h(aI+9.));vec3 b=vec3(p.x,groundH(p)+.03,p.y);
 vec3 rt=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]);vec3 q=b+(up>.5?rt*position.x*.07*(1.+k)+vec3(0.,(position.y+.5)*.13*sin(k*3.14),0.):vec3(position.x,0.,position.y)*(.04+k*.22));vWP=q;vU=position.xy+.5;vA=(1.-k)*(up>.5?1.:-1.);gl_Position=projectionMatrix*viewMatrix*vec4(q,1.);}`,
    `uniform vec3 uAmb;varying vec2 vU;varying float vA;varying vec3 vWP;${FOG_GLSL}void main(){vec2 o=vU-.5;float r=length(o)*2.;float a=vA>0.?smoothstep(1.,.2,r)*.5:smoothstep(.25,.0,abs(r-.75))*.45;gl_FragColor=vec4(uAmb*1.5+uFogCol*.35,clamp(a*abs(vA),0.,1.));}`, {});
    this.uCarM = { value: new T.Matrix4() };
    this.hits = mk(90, `${HD}uniform mat4 uCM;void main(){float T=uTime*4.5+h(aI)*7.,c=floor(T),k=fract(T);float hd=step(h(aI+.7),.4);vec2 r=vec2(h(aI+c*1.7),h(aI+c*2.9+3.));vec3 b=hd>.5?vec3((r.x-.5)*1.4,1.32,.9+r.y*1.05):vec3((r.x-.5)*1.4,2.03,.4-r.y*2.3);
 b=(uCM*vec4(b,1.)).xyz;vec3 rt=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]);vec3 q=b+rt*position.x*(.05+k*.07)+vec3(0.,(position.y+.5)*.1*sin(k*3.14),0.);vWP=q;vU=position.xy+.5;vA=1.-k;gl_Position=projectionMatrix*viewMatrix*vec4(q,1.);}`,
    'uniform vec3 uAmb,uFogCol;varying vec2 vU;varying float vA;varying vec3 vWP;void main(){float r=length(vU-.5)*2.;gl_FragColor=vec4(uAmb*1.6+uFogCol*.4,smoothstep(1.,.1,r)*.6*vA);}', { uCM: this.uCarM });
    this.uNight = { value: 0 }; this.uDay = { value: 0 };
    this.motes = mk(170, `${HD}${HEIGHT_GLSL}uniform float uNight,uDay;varying float vN;void main(){vec3 B=vec3(44.,5.,44.);vec3 o=vec3(h(aI),h(aI+1.),h(aI+2.))*B+vec3(sin(uTime*.31+aI)*1.6+uTime*.25*uWind,sin(uTime*.5+aI*2.)*.5,cos(uTime*.27+aI*1.7)*1.6);o.xz=mod(o.xz-cameraPosition.xz+22.,44.)-22.+cameraPosition.xz;vec3 p=vec3(o.x,groundH(o.xz)+.3+mod(o.y,5.)*mix(1.,.45,uNight),o.z);
 float bl=pow(max(0.,sin(uTime*(.7+h(aI+5.))+aI*9.)),6.);vN=uNight;vA=uNight>.5?bl*uNight:uDay*.6;float s=uNight>.5?.13:.028;vec4 mv=viewMatrix*vec4(p,1.);float ds=-mv.z;vA*=smoothstep(.8,3.,ds)*smoothstep(24.,12.,ds);mv.xy+=position.xy*s;vWP=p;vU=position.xy+.5;gl_Position=projectionMatrix*mv;}`,
    `uniform vec3 uSunCol,uSunDir;varying vec2 vU;varying float vA,vN;varying vec3 vWP;void main(){float r=length(vU-.5)*2.;float a=smoothstep(1.,0.,r);vec3 v=normalize(vWP-cameraPosition);vec3 c=vN>.5?vec3(.85,1.,.22)*(a*a*3.):uSunCol*(.05+.5*pow(max(dot(v,uSunDir),0.),3.));gl_FragColor=vec4(c,a*vA);}`, { uNight: this.uNight, uDay: this.uDay }, true);
    this.d = 1;
  }
  setQuality(d) { this.d = d; } // rain density 0..1
  update(rain, night, sunny, carM, vel, zoneWet) {
    const on = rain > .015 && this.d > 0; this.rain.visible = this.drops.visible = this.hits.visible = on;
    if (on) { this.rain.geometry.instanceCount = 6500 * this.d * Math.pow(rain, 1.1) | 0; this.drops.geometry.instanceCount = 1500 * this.d * rain | 0; this.hits.geometry.instanceCount = 90 * Math.min(1, this.d * 1.5) * rain | 0; this.uCarM.value.copy(carM); this.uV.value.copy(vel); }
    this.uNight.value = clamp(night * (1 - rain * 3)); this.uDay.value = clamp(sunny * (1 - night) * (1 - rain * 3)); this.motes.visible = this.uNight.value + this.uDay.value > .05;
  }
}

/** Soft light shafts in front of the car when there is mist to catch them. */
export function makeBeams(body) {
  const g = new T.CylinderGeometry(.09, 2.7, 15, 28, 1, true); g.translate(0, -7.5, 0); g.rotateX(-Math.PI / 2); const u = { uA: { value: 0 } };
  const m = new T.ShaderMaterial({ uniforms: u, transparent: true, depthWrite: false, side: T.DoubleSide, blending: T.AdditiveBlending, vertexShader: 'varying float vZ;varying vec3 vN,vP;void main(){vZ=position.z/15.;vN=normalMatrix*normal;vec4 p=modelViewMatrix*vec4(position,1.);vP=p.xyz;gl_Position=projectionMatrix*p;}', fragmentShader: 'uniform float uA;varying float vZ;varying vec3 vN,vP;void main(){float f=pow(abs(dot(normalize(vN),normalize(vP))),2.5);gl_FragColor=vec4(vec3(1.,.9,.72)*uA*f*pow(1.-clamp(vZ,0.,1.),2.2),1.);}' });
  LITE.fx(m); for (const x of [-.54, .54]) { const c = new T.Mesh(g, m); c.position.set(x, .965, 2.08); c.rotation.x = .045; c.frustumCulled = false; c.renderOrder = 5; body.add(c); } return { u, set visible(v) { body.children.forEach(o => { if (o.material === m) o.visible = v; }); } };
}
