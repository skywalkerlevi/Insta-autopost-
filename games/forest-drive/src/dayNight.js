// Sun, moon, sky dome, clouds, stars and the light they throw on everything.
import * as T from 'three';
import { clamp, lerp, smooth, mod } from './util.js';
import { U, LITE } from './shading.js';
import { LF, liteUniforms } from './lite.js';

/* hour, zenith, horizon, sun colour, sun strength, ambient sky, ambient strength, stars, exposure */
const KEY = [
  [0, [.006, .012, .034], [.018, .03, .062], [.55, .7, 1], 1.15, [.3, .42, .72], .4, 1, 1.95],
  [4.6, [.01, .02, .052], [.045, .055, .09], [.55, .7, 1], .85, [.32, .42, .72], .32, .8, 1.8],
  [5.7, [.07, .12, .26], [.45, .32, .32], [1, .62, .42], .06, [.5, .54, .74], .5, .2, 1.35],
  [6.5, [.13, .24, .5], [.95, .63, .45], [1, .64, .38], 2.4, [.6, .64, .84], .72, 0, 1.12],
  [7.6, [.15, .31, .66], [.92, .75, .58], [1, .8, .57], 3.7, [.6, .69, .88], 1, 0, 1.06],
  [10, [.12, .30, .74], [.6, .74, .9], [1, .93, .82], 4.7, [.55, .7, .95], 1.25, 0, 1.06],
  [13, [.11, .29, .76], [.56, .72, .92], [1, .96, .89], 5, [.55, .7, .95], 1.3, 0, 1.05],
  [16.5, [.13, .3, .68], [.74, .74, .74], [1, .88, .7], 4.5, [.57, .68, .9], 1.2, 0, 1.05],
  [18.3, [.15, .26, .54], [1.05, .68, .42], [1, .68, .38], 3.6, [.58, .62, .82], .86, 0, 1.06],
  [19.2, [.13, .18, .4], [.82, .47, .31], [1, .56, .3], 1.9, [.54, .54, .78], .66, 0, 1.2],
  [19.9, [.055, .085, .22], [.3, .22, .27], [1, .5, .36], .1, [.42, .46, .74], .44, .25, 1.45],
  [21, [.01, .02, .055], [.045, .06, .11], [.55, .7, 1], .95, [.32, .43, .74], .42, .85, 1.85],
  [24, [.006, .012, .034], [.018, .03, .062], [.55, .7, 1], 1.15, [.3, .42, .72], .4, 1, 1.95]];
const mix3 = (a, b, t) => a.map((v, i) => lerp(v, b[i], t));
export const TIMES = { sunrise: 6.55, day: 11.5, sunset: 18.75, night: 22.6 };

export function sample(h) {
  let i = 0; while (KEY[i + 1][0] < h) i++;
  const a = KEY[i], b = KEY[i + 1], t = smooth(0, 1, (h - a[0]) / (b[0] - a[0]));
  return { zen: mix3(a[1], b[1], t), hor: mix3(a[2], b[2], t), sun: mix3(a[3], b[3], t), sunI: lerp(a[4], b[4], t), amb: mix3(a[5], b[5], t), ambI: lerp(a[6], b[6], t), stars: lerp(a[7], b[7], t), exp: lerp(a[8], b[8], t) };
}

const SKY_FRAG = /* glsl */`
varying vec3 vD;uniform vec3 uZen,uHor,uSunDir,uSunC,uMoonDir,uCloudL,uCloudD;uniform float uTime,uCov,uStars,uOver,uGround,uDisc,uFogW;uniform vec3 uFogCol;
float h2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*n2(p);p=mat2(1.6,1.2,-1.2,1.6)*p+3.1;a*=.5;}return s;}
void main(){
  vec3 d=normalize(vD);float y=max(d.y,0.),sd=max(dot(d,uSunDir),0.);
  vec3 c=mix(uHor,uZen,1.-pow(1.-y,3.2));
  float low=exp(-y*7.);
  c+=uSunC*(pow(sd,8.)*.16+pow(sd,60.)*.35)*(1.-uOver)*(.4+low);
  c=mix(c,vec3(dot(c,vec3(.3,.5,.2)))*vec3(.95,1.,1.06),uOver*.85);
  if(d.y>.015){
    vec2 q=d.xz/(d.y+.13);
    if(uStars>.02){vec2 s=q*70.;vec2 id=floor(s);float r=h2(id);vec2 o=fract(s)-.5-(vec2(h2(id+7.),h2(id+13.))-.5)*.7;float tw=.6+.4*sin(uTime*(2.+r*5.)+r*50.);
      c+=uStars*step(.93,r)*smoothstep(.11,.0,length(o))*tw*mix(vec3(.7,.8,1.),vec3(1.,.85,.7),h2(id+3.))*(.1+.8*pow(h2(id+5.),4.))*smoothstep(.02,.3,d.y)*.7;
      float mw=fb(q*1.3+4.)*smoothstep(.9,.1,abs(q.x*.6+q.y*.4));c+=uStars*mw*vec3(.012,.014,.022);}
    float md=dot(d,uMoonDir);if(md>.99965){float k=smoothstep(.99965,.9997,md);c=mix(c,vec3(1.5,1.55,1.6)*(.75+.35*n2(d.xy*160.)),k*uStars*uDisc);}c+=uStars*vec3(.05,.07,.11)*pow(max(md,0.),260.);
    vec2 cp=q*.55+uTime*vec2(.0035,.0012);float f=fb(cp*1.7)+.28*(fb(cp*5.3)-.5);
    float cov=smoothstep(.72-uCov*.55,1.02-uCov*.5,f),th=smoothstep(.1,1.,cov);
    float lit=clamp(fb(cp*1.7+uSunDir.xz*.09)-f+.55,0.,1.);
    vec3 cc=mix(uCloudD,uCloudL,lit*(1.-th*.35))+uSunC*pow(sd,14.)*.5*(1.-th)*(1.-uOver);
    c=mix(c,cc,cov*smoothstep(.015,.16,d.y)*(.94));
  }
  if(uDisc>.5)c+=uSunC*smoothstep(.99985,.99993,dot(d,uSunDir))*14.*(1.-uOver);
  c=mix(c,uFogCol,uFogW*exp(-y*4.5));
  if(d.y<0.)c=mix(uFogCol,vec3(.05,.06,.035)*uGround,smoothstep(0.,-.12,d.y));
  gl_FragColor=vec4(c,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

/* the same sky with its clouds read from the noise texture */
const SKY_LITE = /* glsl */`${LF}
varying highp vec3 vD;uniform highp vec3 uHor,uSunC,uMoonDir,uCloudL,uCloudD;uniform highp float uCov,uStars,uOver,uGround,uFogW,uHalo;
float fb(highp vec2 p){return texture2D(tNz,p*.125).a;}
void main(){
  highp vec3 d=normalize(vD);float y=max(d.y,0.);highp float sd=clamp(dot(d,uSunDir),0.,1.);
  vec3 c=mix(uHor,uZen,1.-pow(1.-y,3.2));c+=uSunC*(pow(sd,8.)*.16+pow(sd,60.)*.35)*(1.-uOver)*(.4+exp(-y*7.));
  c=mix(c,vec3(dot(c,vec3(.3,.5,.2)))*vec3(.95,1.,1.06),uOver*.85);
  if(d.y>.015){
    highp vec2 q=d.xz/(d.y+.13);
    if(uStars>.02){highp vec2 s=q*70.,id=floor(s);float r=fdHash(id);vec2 o=fract(s)-.5-(vec2(fdHash(id+7.),fdHash(id+13.))-.5)*.7;
      if(r>.93)c+=uStars*smoothstep(.11,.0,length(o))*(.6+.4*sin(uTime*(2.+r*5.)+r*50.))*mix(vec3(.7,.8,1.),vec3(1.,.85,.7),fdHash(id+3.))*(.1+.8*pow(fdHash(id+5.),4.))*smoothstep(.02,.3,d.y)*.7;
      c+=uStars*fb(q*1.3+4.)*smoothstep(.9,.1,abs(q.x*.6+q.y*.4))*vec3(.012,.014,.022);
      highp float md=dot(d,uMoonDir);if(md>.99965)c=mix(c,vec3(1.5,1.55,1.6)*(.72+.5*fb(d.xy*90.)),smoothstep(.99965,.9997,md)*uStars);c+=uStars*vec3(.05,.07,.11)*pow(max(md,0.),260.);}
    highp vec2 cp=q*.55+uTime*vec2(.0035,.0012);float f=fb(cp*1.7)+.28*(fb(cp*5.3)-.5);
    float cov=smoothstep(.72-uCov*.55,1.02-uCov*.5,f),th=smoothstep(.1,1.,cov),lit=clamp(fb(cp*1.7+uSunDir.xz*.09)-f+.55,0.,1.);
    c=mix(c,mix(uCloudD,uCloudL,lit*(1.-th*.35))+uSunC*pow(sd,14.)*.5*(1.-th)*(1.-uOver),cov*smoothstep(.015,.16,d.y)*.94);
  }
  c+=uSunC*(uHalo*(pow(sd,900.)*1.4+pow(sd,140.)*.2)+smoothstep(.99985,.99993,sd)*14.)*(1.-uOver);
  c=mix(c,uFogCol,uFogW*exp(-y*4.5));if(d.y<0.)c=mix(uFogCol,vec3(.05,.06,.035)*uGround,smoothstep(0.,-.12,d.y));
  gl_FragColor=vec4(lOut(c)+(fdHash(gl_FragCoord.xy)-.5)*.006,1.);}`;

export class DayNight {
  constructor(scene, renderer) {
    this.scene = scene; this.r = renderer; this.hour = 7.1; this.mode = 'auto'; this.speed = 24 / 1080; this.target = null;
    const v = () => ({ value: new T.Vector3() });
    this.u = { uZen: v(), uHor: v(), uSunC: v(), uMoonDir: v(), uCloudL: v(), uCloudD: v(), uCov: { value: .3 }, uStars: { value: 0 }, uOver: { value: 0 }, uGround: { value: 1 }, uDisc: { value: 1 }, uFogW: { value: 0 }, uTime: U.uTime, uSunDir: { value: new T.Vector3(0, 1, 0) }, uFogCol: U.uFogCol };
    const mat = new T.ShaderMaterial({ uniforms: this.u, side: T.BackSide, depthWrite: false, vertexShader: 'varying vec3 vD;void main(){vD=position;vec4 p=projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position,1.);gl_Position=p.xyww;}', fragmentShader: LITE.on ? SKY_LITE : SKY_FRAG }); if (LITE.on) { mat.uniforms = { ...liteUniforms(), ...this.u, uHalo: { value: 1 } }; mat.vertexShader = mat.vertexShader.replace('varying vec3 vD;', 'varying vec3 vD,vWP;varying vec4 vF;').replace('vD=position;', 'vD=vWP=position;vF=vec4(0.);'); this.u = mat.uniforms; }
    this.dome = new T.Mesh(new T.SphereGeometry(1, 32, 20), mat); this.dome.frustumCulled = false; this.dome.renderOrder = 5; scene.add(this.dome);
    this.envScene = new T.Scene(); this.envScene.add(new T.Mesh(this.dome.geometry, mat)); this.pm = new T.PMREMGenerator(renderer);
    this.light = new T.DirectionalLight(0xffffff, 1); this.light.castShadow = true; scene.add(this.light, this.light.target);
    this.hemi = new T.HemisphereLight(0xffffff, 0x445533, 1); scene.add(this.hemi);
    this.sinceEnv = 99; this.envKey = '';
    this.right = new T.Vector3(); this.up = new T.Vector3(); this.q = new T.Vector3();
  }
  setMode(m) { this.mode = m; this.target = TIMES[m] ?? null; }
  setQuality(q) {
    if (LITE.on) { this.light.castShadow = false; this.light.visible = this.hemi.visible = false; return; }
    const size = [0, 1024, 2048, 3072][q.shadows]; this.span = [0, 30, 48, 64][q.shadows]; const s = this.light.shadow;
    this.light.castShadow = size > 0; if (!size) return;
    if (s.mapSize.x !== size) { s.mapSize.set(size, size); s.map?.dispose(); s.map = null; }
    Object.assign(s.camera, { left: -this.span, right: this.span, top: this.span, bottom: -this.span, near: 1, far: 260 }); s.camera.updateProjectionMatrix();
    s.bias = -.0006; s.radius = q.shadows > 1 ? 2.2 : 1; this.texel = this.span * 2 / size; s.normalBias = this.texel * 2.4;
  }
  update(dt, wx, focus, envEvery) {
    if (this.target !== null) { // glide to the chosen hour, always forwards
      const d = mod(this.target - this.hour, 24); this.hour = d < .02 || d > 23.98 ? this.target : mod(this.hour + Math.min(d, Math.max(d * 1.6, .7) * dt), 24);
    } else if (this.mode === 'auto') this.hour = mod(this.hour + dt * this.speed, 24);
    const h = this.hour, s = this.s = sample(h), o = wx.overcast;
    const a = (h - 6) / 13 * Math.PI, sunUp = Math.sin(clamp(a, -.35, Math.PI + .35)), az = lerp(-1.25, 1.35, clamp((h - 6) / 13, -.05, 1.05));
    const day = h > 5.7 && h < 19.75, sun = this.u.uSunDir.value;
    sun.set(-Math.sin(az) * Math.cos(sunUp * 1.02), Math.max(sunUp, -.3) * .86, -Math.cos(az) * -.55 * Math.cos(sunUp * .9)).normalize();
    const mh = mod(h - 19.75, 24) / 9.95, moon = this.u.uMoonDir.value; moon.set(Math.cos(mh * Math.PI) * .8, .25 + Math.sin(clamp(mh) * Math.PI) * .55, .5).normalize();
    const L = day ? sun : moon; if (L.y < .05) L.y = .05; U.uSunDir.value.copy(L).normalize();
    const flash = wx.flash, si = s.sunI * (1 - .93 * o), g = lerp(1, .55, o * smooth(0, 1, s.sunI));
    this.light.color.setRGB(...s.sun); this.light.intensity = si * .92; U.uSunCol.value.set(...s.sun).multiplyScalar(si);
    const al = .3 * s.amb[0] + .55 * s.amb[1] + .15 * s.amb[2]; s.amb = mix3(s.amb, [al * 1.03, al, al * .98], .5 * smooth(.3, .7, s.ambI)); const am = mix3(s.amb, [.78, .84, .92].map(v => v * (.35 + .65 * s.amb[2])), o * .8), ai = s.ambI * (1 + .22 * o * (s.ambI > .3 ? 1 : 0)) + flash * 2.5;
    this.hemi.color.setRGB(...am); this.hemi.intensity = ai * 3.6; this.hemi.groundColor.setRGB(am[0] * .5, am[1] * .47, am[2] * .3); U.uAmb.value.set(...am).multiplyScalar(ai);
    const u = this.u, lum = .3 * s.hor[0] + .5 * s.hor[1] + .2 * s.hor[2];
    const zen = mix3(s.zen, [lum * .72, lum * .78, lum * .86], o * .8), hor = mix3(s.hor, [lum * .92, lum * .97, lum * 1.03], o * .75);
    u.uZen.value.set(...zen).addScalar(flash * .5); u.uHor.value.set(...hor).addScalar(flash * .6); u.uSunC.value.set(...s.sun).multiplyScalar(Math.min(s.sunI * .5, 1.8) * (day ? 1 : 0));
    const cl = mix3(s.hor.map((v, i) => v * .45 + s.sun[i] * Math.min(s.sunI, 4) * .2 * (day ? 1 : .3)), [lum * .95, lum, lum * 1.05], o), cd = [lum * .52, lum * .57, lum * .66];
    u.uCloudL.value.set(...cl).addScalar(flash * .7); u.uCloudD.value.set(...cd).multiplyScalar(lerp(1, .8, o)).addScalar(flash * .3);
    u.uCov.value = wx.clouds; u.uStars.value = s.stars * (1 - o); u.uOver.value = o; u.uGround.value = s.ambI; u.uFogW.value = wx.fogSky;
    /* fog takes the colour of the sky behind it */
    const morning = smooth(4.8, 6.2, h) * smooth(9.4, 7, h), night = clamp(s.stars), fc = mix3(hor, zen, .22).map(v => v * g + flash * .25);
    U.uFogCol.value.set(...fc).multiplyScalar(lerp(.82, 1, o)); U.uFogSun.value.set(...fc).add(this.q.set(...s.sun).multiplyScalar(si * .13));
    U.uHaze.value = .00055 + wx.haze + night * .0009; U.uMist.value = wx.mist + morning * .011 * (1 - o * .5) + night * .0045 + smooth(17.8, 19.4, h) * smooth(21, 19.6, h) * .004;
    U.uMistH.value = lerp(.16, .035, clamp(wx.mist * 26)); this.night = 1 - smooth(.36, .74, s.ambI * (1 - .28 * o)); this.exposure = s.exp * lerp(1, 1.12, o); this.morning = morning;
    /* shadow box follows the car, snapped to its own texels */
    if (this.light.castShadow) {
      const D = U.uSunDir.value, t = this.texel; this.right.set(D.z, 0, -D.x).normalize(); this.up.crossVectors(D, this.right);
      const a1 = Math.round(focus.dot(this.right) / t) * t, b1 = Math.round(focus.dot(this.up) / t) * t, c1 = focus.dot(D);
      this.light.target.position.set(0, 0, 0).addScaledVector(this.right, a1).addScaledVector(this.up, b1).addScaledVector(D, c1);
      this.light.position.copy(this.light.target.position).addScaledVector(D, 130);
    }
    /* reflections of the sky, refreshed only when it has changed enough to see */
    this.sinceEnv += dt; const k = [h * 6, o * 14, wx.clouds * 8, U.uMist.value * 90].map(Math.round).join();
    if (LITE.on) { U.uHemT.value.setFromColor(this.hemi.color).multiplyScalar(this.hemi.intensity / Math.PI); U.uHemB.value.setFromColor(this.hemi.groundColor).multiplyScalar(this.hemi.intensity / Math.PI); U.uSunL.value.copy(U.uSunCol.value).multiplyScalar(.92 / Math.PI); U.uZen.value.copy(u.uZen.value); return; }
    if (this.sinceEnv > envEvery && k !== this.envKey) {
      this.envKey = k; this.sinceEnv = 0; u.uDisc.value = 0; const tm = this.r.toneMapping; this.r.toneMapping = T.NoToneMapping;
      const old = this.env; this.env = this.pm.fromScene(this.envScene, 0, .1, 10); this.scene.environment = this.env.texture; old?.dispose(); u.uDisc.value = 1; this.r.toneMapping = tm;
    }
  }
}
