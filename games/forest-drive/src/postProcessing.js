// HDR scene -> bloom -> light shafts -> film-style grade. Targets are only created
// when a setting needs them and are released when it is turned off.
import * as T from 'three';
import { clamp, lerp, damp } from './util.js';
import { U, LITE } from './shading.js';

const VS = 'varying vec2 vU;void main(){vU=uv;gl_Position=vec4(position.xy,0.,1.);}';
/* exposure, contrast, saturation, warmth, tint, lift(shadow blue), vignette */
const LOOK = { sunny: [1, 1.05, 1.09, .035, 0, .0, .24], cloudy: [1.02, .99, .93, -.02, 0, .006, .24], rainy: [.98, 1.07, .86, -.04, .004, .01, .32], foggy: [1.03, .93, .82, -.012, 0, .006, .2], sunset: [1.04, 1.03, 1.06, .02, -.004, .008, .28], night: [1, 1.03, .9, -.035, 0, .012, .3] };

export class Post {
  constructor(renderer) {
    this.r = renderer; this.quad = new T.Mesh(new T.PlaneGeometry(2, 2)); this.quad.frustumCulled = false; this.s = new T.Scene(); this.s.add(this.quad); this.c = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1); this.q = {}; this.look = [...LOOK.sunny]; this.mips = [];
    const m = (u, f) => new T.ShaderMaterial({ uniforms: u, vertexShader: VS, fragmentShader: `varying vec2 vU;${f}`, depthTest: false, depthWrite: false });
    this.down = m({ t: { value: null }, px: { value: new T.Vector2() }, th: { value: 0 } }, 'uniform sampler2D t;uniform vec2 px;uniform float th;void main(){vec3 c=texture2D(t,vU).rgb*4.;c+=texture2D(t,vU+px).rgb+texture2D(t,vU-px).rgb+texture2D(t,vU+vec2(px.x,-px.y)).rgb+texture2D(t,vU+vec2(-px.x,px.y)).rgb;c*=.125;if(th>0.){c=min(c,vec3(40.));float l=max(c.r,max(c.g,c.b));c*=smoothstep(th,th*2.4,l)*min(1.,9./max(l,.01));}gl_FragColor=vec4(c,1.);}');
    this.up = m({ t: { value: null }, px: { value: new T.Vector2() }, k: { value: 1 } }, 'uniform sampler2D t;uniform vec2 px;uniform float k;void main(){vec3 c=texture2D(t,vU+vec2(px.x,0.)).rgb+texture2D(t,vU-vec2(px.x,0.)).rgb+texture2D(t,vU+vec2(0.,px.y)).rgb+texture2D(t,vU-vec2(0.,px.y)).rgb+texture2D(t,vU+px*.7).rgb*2.+texture2D(t,vU-px*.7).rgb*2.+texture2D(t,vU+vec2(px.x,-px.y)*.7).rgb*2.+texture2D(t,vU+vec2(-px.x,px.y)*.7).rgb*2.;gl_FragColor=vec4(c/12.*k,1.);}'); this.up.blending = T.AdditiveBlending; this.up.transparent = true;
    this.ray = m({ t: { value: null }, s: { value: new T.Vector2() }, k: { value: 0 } }, 'uniform sampler2D t;uniform vec2 s;uniform float k;float h(vec2 p){return fract(52.98*fract(dot(p,vec2(.0671,.00584))));}void main(){vec2 d=(s-vU)/26.;vec2 p=vU+d*h(gl_FragCoord.xy);vec3 c=vec3(0.);float w=1.;for(int i=0;i<26;i++){vec3 a=min(texture2D(t,p).rgb,vec3(3.));float l=dot(a,vec3(.33));c+=a*smoothstep(.75,1.9,l)*w;w*=.955;p+=d;}gl_FragColor=vec4(c/26.*k*smoothstep(1.3,.1,distance(s,vU)),1.);}');
    this.fin = m({ t: { value: null }, tB: { value: null }, tR: { value: null }, bl: { value: 0 }, rk: { value: 0 }, L0: { value: new T.Vector4() }, L1: { value: new T.Vector4() }, gr: { value: 1 }, grain: { value: 0 }, tm: U.uTime, lens: { value: 0 }, asp: { value: 1.7 }, fade: { value: 0 } }, `uniform sampler2D t,tB,tR;uniform vec4 L0,L1;uniform float bl,rk,gr,grain,tm,lens,asp,fade;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
vec3 aces(vec3 x){const mat3 a=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777),b=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602);x=a*x;x=(x*(x+.0245786)-.000090537)/(x*(.983729*x+.432951)+.238081);return clamp(b*x,0.,1.);}
void main(){vec2 u=vU;
 if(lens>.01){for(int i=0;i<2;i++){float s=float(i)*4.+5.;vec2 g=vec2(u.x*asp,u.y)*s;g.y+=tm*.05*float(i);vec2 id=floor(g);float n=h(id+float(i)*17.);vec2 o=fract(g)-.5-(vec2(h(id+2.),h(id+5.))-.5)*.6;float life=fract(tm*.13+n*7.),r=.16*h(id+8.)*(1.-life*.6)+.03;float d=length(o*vec2(1.,.8));if(n<lens*.45&&d<r)u-=o/s*(1.-d/r)*1.9*vec2(1./asp,1.);}}
 vec3 c=texture2D(t,u).rgb;if(bl>0.)c+=texture2D(tB,u).rgb*bl;if(rk>0.)c+=texture2D(tR,u).rgb;
 c*=L0.x;if(gr>.5){c*=vec3(1.+L0.w*1.6,1.+L1.x-L0.w*.1,1.-L0.w*1.9);}
 c=aces(c*1.35);
 if(gr>.5){float l=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(l),c,L0.z);c=(c-.42)*L0.y+.42;c+=vec3(.0,.35,1.)*L1.y*(1.-l)*(1.-l);vec2 q=(vU-.5)*vec2(1.05,1.);c*=1.-L1.z*smoothstep(.12,.62,dot(q,q)*1.35);}
 c=max(c,0.);c=mix(c*12.92,1.055*pow(max(c,vec3(1e-5)),vec3(L1.w))-.055,step(.0031308,c));c+=(h(gl_FragCoord.xy+fract(tm)*61.)-.5)*(grain*.045+.004);gl_FragColor=vec4(c*(1.-fade),1.);}`);
  }
  /** q = { bloom, bloomAmount, rays, aa (0|2|4), grade, grain } */
  setQuality(q) { this.q = q; this.w = 0; if (LITE.on) this.sky.u.uHalo.value = q.bloom ? q.bloomAmount : 0; }
  resize(w, h) {
    if (LITE.on) { this.w = w; this.h = h; U.uG2.value.set(1 / w, 1 / h, 0, 1); return; }
    if (this.w === w && this.h === h) return; this.w = w; this.h = h; this.dispose(); const o = { type: T.HalfFloatType, generateMipmaps: false };
    this.main = new T.WebGLRenderTarget(w, h, { ...o, samples: this.q.aa });
    if (this.q.bloom || this.q.rays) for (let i = 0, a = w, b = h; i < 5; i++) { a = Math.max(2, a >> 1); b = Math.max(2, b >> 1); this.mips.push(new T.WebGLRenderTarget(a, b, { ...o, depthBuffer: false })); }
    if (this.q.rays) this.rays = new T.WebGLRenderTarget(w >> 2, h >> 2, { ...o, depthBuffer: false });
  }
  dispose() { this.main?.dispose(); this.rays?.dispose(); this.mips.forEach(m => m.dispose()); this.mips = []; this.rays = this.main = null; }
  blit(mat, to) { this.quad.material = mat; this.r.setRenderTarget(to); this.r.render(this.s, this.c); }
  /** Blend towards the look of the current weather and hour. */
  grade(dt, kind, dn) {
    const h = dn.hour, set = clamp(1 - Math.abs(h - 18.7) / 1.5) + clamp(1 - Math.abs(h - 6.5) / 1.2) * .6, o = LOOK[kind].map((v, i) => lerp(lerp(v, LOOK.sunset[i], clamp(set) * (kind === 'sunny' ? 1 : .45)), LOOK.night[i], dn.night * .85));
    this.look = this.look.map((v, i) => damp(v, o[i], 1.1, dt));
  }
  /** Phones: no targets at all. The grade is a few uniforms every shader applies on its way out. */
  direct(scene, cam, o) {
    const L = this.look, g = this.q.grade, e = o.exposure * 1.35 * (g ? L[0] : 1); if (g) { U.uG0.value.set(e * (1 + L[3] * 1.6), e * (1 + L[4] - L[3] * .1), e * (1 - L[3] * 1.9)); U.uG1.value.set(L[1], L[2], L[5], L[6]); } else { U.uG0.value.setScalar(e); U.uG1.value.set(1, 1, 0, 0); }
    U.uG2.value.w = 1 - o.fade; this.r.setRenderTarget(null); this.r.render(scene, cam);
  }
  render(scene, cam, o) {
    if (LITE.on) return this.direct(scene, cam, o);
    const r = this.r, q = this.q; r.setRenderTarget(this.main); r.clear(); r.render(scene, cam); const auto = r.autoClear, su = r.shadowMap.autoUpdate; r.autoClear = false; r.shadowMap.autoUpdate = false;
    const F = this.fin.uniforms, ray = q.rays && o.sun && o.rayK > .01;
    if (this.mips.length) {
      let src = this.main; this.mips.forEach((m, i) => { const u = this.down.uniforms; u.t.value = src.texture; u.px.value.set(1 / src.width, 1 / src.height); u.th.value = i === 0 && !ray ? 1.15 : 0; if (i === 1 && ray) u.th.value = 1.15; this.blit(this.down, m); src = m; });
      if (ray) { const u = this.ray.uniforms; u.t.value = this.mips[0].texture; u.s.value.copy(o.sun); u.k.value = o.rayK; this.blit(this.ray, this.rays); }
      if (q.bloom) for (let i = this.mips.length - 1; i > 1; i--) { const u = this.up.uniforms, m = this.mips[i]; u.t.value = m.texture; u.px.value.set(1 / m.width, 1 / m.height); u.k.value = .85; this.blit(this.up, this.mips[i - 1]); }
      F.tB.value = this.mips[1].texture;
    }
    const L = this.look; F.t.value = this.main.texture; F.bl.value = q.bloom ? q.bloomAmount * .17 : 0; F.tR.value = this.rays?.texture ?? null; F.rk.value = ray ? 1 : 0; F.L0.value.set(o.exposure * (q.grade ? L[0] : 1), L[1], L[2], L[3]); F.L1.value.set(L[4], L[5], L[6], .4167); F.gr.value = q.grade ? 1 : 0; F.grain.value = q.grain ? 1 : 0; F.lens.value = o.lens; F.asp.value = this.w / this.h; F.fade.value = o.fade;
    this.blit(this.fin, null); r.autoClear = auto; r.shadowMap.autoUpdate = su;
  }
}
