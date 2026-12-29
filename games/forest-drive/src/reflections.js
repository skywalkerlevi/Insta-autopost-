// The river, and one low-resolution mirrored view shared by river and puddles.
import * as T from 'three';
import * as M from './map.js';
import { mapU, HEIGHT_GLSL } from './terrain.js';
import { U, LITE, FOG_GLSL, fogUniforms } from './shading.js';
import { LV, LF, liteUniforms } from './lite.js';
import { FADE } from './forest.js';
import { tex } from './assets.js';
import { clamp, lerp } from './util.js';

export class Water {
  constructor(scene) {
    const p = M.river, n = p.length, pos = [], uv = [], fl = [], ix = [], C = 6; let s = 0;
    for (let i = 0; i < n; i++) {
      const a = p[Math.max(0, i - 1)], b = p[Math.min(n - 1, i + 1)], L = Math.hypot(b[0] - a[0], b[1] - a[1]), tx = (b[0] - a[0]) / L, tz = (b[1] - a[1]) / L; if (i) s += Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]);
      const w = M.riverWidth(i) + 7; for (let k = 0; k <= C; k++) { const o = (k / C * 2 - 1) * w; pos.push(p[i][0] - tz * o, M.riverLevel(i), p[i][1] + tx * o); uv.push(o, s); fl.push(tx, tz); }
      if (i) for (let k = 0; k < C; k++) { const q = i * (C + 1) + k, r = q - C - 1; ix.push(r, r + 1, q, q, r + 1, q + 1); }
    }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); g.setAttribute('aF', new T.Float32BufferAttribute(fl, 2)); g.setIndex(ix);
    this.u = { ...mapU, ...fogUniforms(['uSunCol', 'uAmb', 'uRefl', 'uReflM', 'uReflOn', 'uRise', 'uRain', 'uCar']), tW: { value: tex('water_n', false) }, uZenith: { value: new T.Vector3() }, uCarV: { value: 0 } };
    const m = new T.ShaderMaterial({
      uniforms: this.u, transparent: true, depthWrite: false, side: T.DoubleSide,
      vertexShader: 'attribute vec2 aF;uniform float uRise;varying vec3 vWP;varying vec2 vU,vF;void main(){vU=uv;vF=aF;vec4 w=modelMatrix*vec4(position+vec3(0.,uRise,0.),1.);vWP=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}',
      fragmentShader: `varying vec3 vWP;varying vec2 vU,vF;uniform sampler2D tW,uRefl;uniform mat4 uReflM;uniform vec3 uSunCol,uAmb,uZenith,uCar;uniform float uReflOn,uRain,uRise,uCarV;${FOG_GLSL}${HEIGHT_GLSL}
vec2 rip(vec2 p,float k){vec2 o=vec2(0.);for(int i=0;i<2;i++){vec2 q=p*(2.3+float(i));vec2 id=floor(q);float t=fract(uTime*1.6+fdHash(id));vec2 d=fract(q)-.5-(vec2(fdHash(id+3.),fdHash(id+7.))-.5)*.5;float r=length(d);o+=d/max(r,.02)*sin((r-t*.5)*42.)*smoothstep(.09,0.,abs(r-t*.5))*(1.-t);}return o*k;}
void main(){
  float dep=vWP.y-groundH(vWP.xz);if(dep<-.02)discard;
  vec3 v=cameraPosition-vWP;float dist=length(v);v/=dist;
  float sp=(1.1+uRise*1.8)*(1.15-.6*smoothstep(3.,9.,abs(vU.x)));float t=uTime*sp;
  vec2 q=vU*.21;vec3 a=texture2D(tW,q-vec2(0.,t*.21)).xyz*2.-1.,b=texture2D(tW,q*2.3+vec2(.3,-t*.37)).xyz*2.-1.,c=texture2D(tW,q*.43+vec2(.1,-t*.07)).xyz*2.-1.;
  vec2 nn=(a.xy*.45+b.xy*.35+c.xy*.5)*mix(.55,.2,smoothstep(20.,140.,dist))*(.7+uRise);
  vec2 cd=vWP.xz-uCar.xz;float cr=length(cd);float wk=exp(-cr*.32)*uCarV;nn+=cd/max(cr,.3)*sin(cr*3.4-uTime*9.)*wk*.35;
  if(uRain>.02&&dist<50.)nn+=rip(vWP.xz,uRain*.35);
  vec3 n=normalize(vec3(nn.x,1.,nn.y));
  float fr=.025+.975*pow(1.-max(dot(n,v),0.),5.);
  vec3 r=reflect(-v,n);vec3 sky=mix(uFogCol,uZenith,clamp(r.y*1.4,0.,1.));vec3 rf=mix(sky*vec3(.24,.3,.2),sky,smoothstep(.12,.5,r.y));
  if(uReflOn>.5){vec4 pr=uReflM*vec4(vWP,1.);vec2 ru=pr.xy/pr.w+nn*vec2(.09,.05);rf=texture2D(uRefl,clamp(ru,.002,.998)).rgb;}
  vec3 lit=uAmb*.8+uSunCol*.16*max(uSunDir.y,.15);
  float ab=1.-exp(-max(dep,0.)*mix(1.9,3.4,uRise*2.));vec3 body=mix(vec3(.10,.115,.07),mix(vec3(.018,.04,.032),vec3(.085,.065,.035),uRise*1.7),ab)*lit;
  float fn=texture2D(tW,q*3.1-vec2(0.,t*.6)).x*.6+texture2D(tW,q*7.-vec2(.2,t*1.3)).y*.55;
  float edge=smoothstep(.13,.0,dep)*.8,rapid=smoothstep(.5,.2,dep)*smoothstep(.55,.95,fn+uRise*.2);float foam=clamp(edge*smoothstep(.45,.75,fn)+rapid*.75+wk*smoothstep(.5,.8,fn)*1.2,0.,1.);
  vec3 col=mix(body,rf,fr);float al=clamp(max(ab*.96,fr),0.,1.);
  vec3 h=normalize(v+uSunDir);col+=uSunCol*pow(max(dot(n,h),0.),420.)*3.;
  col=mix(col,lit*vec3(.95,1.,1.)*.95,foam*.8);al=max(al,foam*.85)*smoothstep(-.02,.04,dep);
  gl_FragColor=vec4(fdFog(col,vWP),al);
}` });
    if (LITE.on) this.lite(m); this.mesh = new T.Mesh(g, m); this.mesh.frustumCulled = false; this.mesh.renderOrder = 1; scene.add(this.mesh);
  }
  /** Phone version: same water, with fog per vertex and one less layer of ripples. */
  lite(m) {
    this.u = m.uniforms = { ...liteUniforms(), ...this.u, uZenith: U.uZen };
    m.vertexShader = `uniform float uTime,uRise;${LV}varying highp vec2 vU;void main(){vU=uv;vec4 w=modelMatrix*vec4(position+vec3(0.,uRise,0.),1.);vWP=w.xyz;vF=lFog(vWP);gl_Position=projectionMatrix*viewMatrix*w;}`;
    m.fragmentShader = `${LF}varying highp vec2 vU;uniform sampler2D tW,uRefl;uniform highp mat4 uReflM;uniform highp vec3 uCar;uniform highp float uReflOn,uRain,uRise,uCarV;uniform highp sampler2D tH;
highp float hT(ivec2 c){return texelFetch(tH,clamp(c,ivec2(0),ivec2(${M.N - 1})),0).r;}
highp float groundH(highp vec2 p){highp vec2 g=clamp((p+${M.HALF}.)/${M.CELL},vec2(0.),vec2(${M.N - 1}.));ivec2 i=ivec2(g);highp vec2 f=g-vec2(i);return mix(mix(hT(i),hT(i+ivec2(1,0)),f.x),mix(hT(i+ivec2(0,1)),hT(i+ivec2(1)),f.x),f.y);}
void main(){highp float dep=vWP.y-groundH(vWP.xz);if(dep<-.02)discard;highp vec3 v=cameraPosition-vWP;highp float dist=length(v);v/=dist;
 highp float t=uTime*(1.1+uRise*1.8);highp vec2 q=vU*.21;vec4 a=texture2D(tW,q-vec2(0.,t*.21)),b=texture2D(tW,q*2.3+vec2(.3,-t*.37));vec2 nn=((a.xy*2.-1.)*.75+(b.xy*2.-1.)*.45)*mix(.6,.2,smoothstep(20.,140.,dist))*(.7+uRise);
 highp vec2 cd=vWP.xz-uCar.xz;highp float cr=length(cd);float wk=exp(-cr*.32)*uCarV;nn+=cd/max(cr,.3)*sin(cr*3.4-uTime*9.)*wk*.35;if(uRain>.02)nn+=(texture2D(tNz,vWP.xz*.21+uTime*vec2(1.3,-.9)).rg-.5)*uRain*.5*smoothstep(50.,10.,dist);
 vec3 n=normalize(vec3(nn.x,1.,nn.y));float fr=.025+.975*pow(1.-max(dot(n,v),0.),5.);highp vec3 r=reflect(-v,n);r.y=abs(r.y);vec3 rf=lEnv(r);
 if(uReflOn>.5){highp vec4 pr=uReflM*vec4(vWP,1.);highp vec2 ru=pr.xy/pr.w+nn*vec2(.09,.05);vec3 s=texture2D(uRefl,clamp(ru,.002,.998)).rgb;rf=s*s*4.;}
 vec3 lit=uAmb*.8+uSunCol*.16*max(uSunDir.y,.15);float ab=1.-exp(-max(dep,0.)*mix(1.9,3.4,uRise*2.));vec3 body=mix(vec3(.10,.115,.07),mix(vec3(.018,.04,.032),vec3(.085,.065,.035),uRise*1.7),ab)*lit;
 float fn=a.x*.55+b.y*.6,foam=clamp(smoothstep(.13,.0,dep)*.8*smoothstep(.45,.75,fn)+smoothstep(.5,.2,dep)*smoothstep(.6,.95,fn+uRise*.2)*.75+wk*smoothstep(.5,.8,fn)*1.2,0.,1.);
 vec3 col=mix(body,rf,fr);float al=clamp(max(ab*.96,fr),0.,1.);highp float h=max(dot(r,uSunDir),0.);col+=uSunCol*pow(h,180.)*1.2;
 col=mix(col,lit*vec3(.95,1.,1.)*.95,foam*.8);al=max(al,foam*.85)*smoothstep(-.02,.04,dep);gl_FragColor=vec4(lFin(col),al);}`;
  }
}

export class Reflections {
  constructor(renderer) {
    this.r = renderer; this.cam = new T.PerspectiveCamera(); this.level = 0; this.tick = 0; this.none = new T.DataTexture(new Uint8Array([90, 110, 120, 255]), 1, 1); this.none.needsUpdate = true; U.uRefl.value = this.none; this.v = 0; this.plane = new T.Plane(); this.q = new T.Vector4(); this.c = new T.Vector4(); this.up = new T.Vector3(0, 1, 0);
  }
  setQuality(v) { // 0 off, 1 limited, 2 enhanced
    this.v = v; this.rt?.dispose(); this.rt = null; U.uReflOn.value = 0; U.uRefl.value = this.none; if (!v) return;
    if (LITE.on) { this.rt = new T.WebGLRenderTarget(v === 1 ? 256 : 384, v === 1 ? 120 : 176, { generateMipmaps: false }); return; }
    this.rt = new T.WebGLRenderTarget(v === 1 ? 384 : 768, v === 1 ? 216 : 432, { type: T.HalfFloatType, generateMipmaps: false });
  }
  /** Which mirror matters right now: the river when it is close, otherwise puddles under the car. */
  pick(car, cam, riv, rise, pud) {
    const near = riv.d < riv.w + 55; this.near = near; this.want = near || pud > .3; const y = near ? riv.level + rise : car.y - .72; this.level = Math.abs(this.level - y) > 4 ? y : lerp(this.level, y, .2);
  }
  render(scene, cam, hide, aspect) {
    const c0 = this.from ??= new T.Vector3(1e9);
    if (!this.v || !this.want || cam.position.y < this.level + .15) { U.uReflOn.value = 0; return; }
    const every = (this.v === 1 ? 3 : 2) + (LITE.on ? 1 : 0); const jump = c0.distanceToSquared(cam.position) > 25; if (this.tick++ % every && U.uReflOn.value && !jump) return; c0.copy(cam.position);
    const c = this.cam, L = this.level, r = this.r; c.fov = cam.fov; c.aspect = aspect; c.near = cam.near; c.far = this.v === 1 ? 700 : 1600; c.updateProjectionMatrix();
    const p = cam.position, d = cam.getWorldDirection(new T.Vector3()); c.position.set(p.x, 2 * L - p.y, p.z); c.up.set(0, -1, 0); c.lookAt(p.x + d.x, 2 * L - p.y - d.y, p.z + d.z); c.updateMatrixWorld(); c.matrixWorldInverse.copy(c.matrixWorld).invert();
    U.uReflM.value.set(.5, 0, 0, .5, 0, .5, 0, .5, 0, 0, .5, .5, 0, 0, 0, 1).multiply(c.projectionMatrix).multiply(c.matrixWorldInverse);
    /* clip everything under the surface with an oblique near plane */
    this.plane.setFromNormalAndCoplanarPoint(this.up, new T.Vector3(0, L - .05, 0)).applyMatrix4(c.matrixWorldInverse); const P = c.projectionMatrix.elements, k = this.c.set(this.plane.normal.x, this.plane.normal.y, this.plane.normal.z, this.plane.constant), q = this.q;
    q.set((Math.sign(k.x) + P[8]) / P[0], (Math.sign(k.y) + P[9]) / P[5], -1, (1 + P[10]) / P[14]); k.multiplyScalar(2 / k.dot(q)); P[2] = k.x; P[6] = k.y; P[10] = k.z + 1; P[14] = k.w; c.projectionMatrixInverse.copy(c.projectionMatrix).invert();
    const vis = hide.map(o => o.visible); hide.forEach(o => { o.visible = false; }); U.uReflOn.value = 0; U.uRefl.value = this.none; const au = r.shadowMap.autoUpdate, old = r.getRenderTarget(), fq = U.uFogQ.value; r.shadowMap.autoUpdate = false; U.uFogQ.value = 0;
    const near = FADE.value.x; if (LITE.on) { FADE.value.x = -99; U.uG2.value.z = 1; } // cut-outs stand in for every tree in the mirror
    r.setRenderTarget(this.rt); r.clear(); r.render(scene, c); r.setRenderTarget(old); if (LITE.on) { FADE.value.x = near; U.uG2.value.z = 0; } r.shadowMap.autoUpdate = au; U.uFogQ.value = fq; hide.forEach((o, i) => { o.visible = vis[i]; }); U.uRefl.value = this.rt.texture; U.uReflOn.value = 1;
  }
}
