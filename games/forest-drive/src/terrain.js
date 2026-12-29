// Ground rendering: chunked, instanced height-mapped patches at four detail levels,
// blended from scanned layers, with wetness, puddles and distant hills.
import * as T from 'three';
import { SIZE, N, CELL, HALF, H, NRM, A, B, groundAt } from './map.js';
import { U, patch, LITE } from './shading.js';
import { LV, LF, liteUniforms } from './lite.js';
import { fbm, ridged, smooth, noise } from './util.js';

const CH = 96, CQ = CH / CELL, CN = SIZE / CH, STEPS = [1, 2, 4, 8];
export const mapU = {};

export function makeMapTextures() {
  const mk = (d, fmt, type, filt) => { const t = new T.DataTexture(d, N, N, fmt, type); t.magFilter = t.minFilter = filt; t.needsUpdate = true; return t; };
  mapU.tH = { value: mk(H, T.RedFormat, T.FloatType, T.NearestFilter) };
  for (const [k, d] of [['tNr', NRM], ['tA', A], ['tB', B]]) { const t = mk(d, T.RGBAFormat, T.UnsignedByteType, T.LinearFilter); mapU[k] = { value: t }; }
}

/** Height lookup for shaders: same triangles as groundAt(). */
export const HEIGHT_GLSL = /* glsl */`
uniform highp sampler2D tH;
float hTx(ivec2 c){return texelFetch(tH,clamp(c,ivec2(0),ivec2(${N - 1})),0).r;}
float groundH(vec2 p){vec2 g=clamp((p+${HALF}.)/${CELL},vec2(0.),vec2(${N - 1}.001-.01));ivec2 i=ivec2(g);vec2 f=g-vec2(i);
 float a=hTx(i),b=hTx(i+ivec2(1,0)),c=hTx(i+ivec2(0,1)),d=hTx(i+ivec2(1));
 return f.x+f.y<1.?a+(b-a)*f.x+(c-a)*f.y:d+(c-d)*(1.-f.x)+(b-d)*(1.-f.y);}
vec2 mapUV(vec2 p){return ((p+${HALF}.)/${CELL}+.5)/${N}.;}`;

function layerArray(images, size) {
  const n = images.length, data = new Uint8Array(size * size * 4 * n), c = document.createElement('canvas'); c.width = c.height = size;
  const g = c.getContext('2d', { willReadFrequently: true });
  images.forEach((im, i) => { g.drawImage(im, 0, 0, size, size); data.set(g.getImageData(0, 0, size, size).data, i * size * size * 4); });
  const t = new T.DataArrayTexture(data, size, size, n);
  t.wrapS = t.wrapT = T.RepeatWrapping; t.minFilter = T.LinearMipmapLinearFilter; t.magFilter = T.LinearFilter; t.generateMipmaps = true; t.needsUpdate = true;
  return t;
}
const LAYERS = ['grass', 'forest', 'dirt', 'mud', 'rock', 'gravel', 'meadow'];

export class Terrain {
  constructor(scene, assets) {
    this.group = new T.Group(); scene.add(this.group); this.assets = assets; this.tex = {};
    this.u = { ...mapU, tD: { value: null }, tN: { value: null } };
    this.bounds = [];
    for (let j = 0; j < CN; j++) for (let i = 0; i < CN; i++) {
      let lo = 1e9, hi = -1e9;
      for (let b = 0; b <= CQ; b += 2) for (let a = 0; a <= CQ; a += 2) { const h = H[(j * CQ + b) * N + i * CQ + a]; if (h < lo) lo = h; if (h > hi) hi = h; }
      this.bounds.push({ i, j, box: new T.Box3(new T.Vector3(i * CH - HALF, lo - 2, j * CH - HALF), new T.Vector3((i + 1) * CH - HALF, hi + 2, (j + 1) * CH - HALF)) });
    }
    this.lods = STEPS.map(s => {
      const q = CQ / s, g = new T.InstancedBufferGeometry(), v = [], ix = [], W = q + 3;
      for (let j = -1; j <= q + 1; j++) for (let i = -1; i <= q + 1; i++) { const skirt = i < 0 || j < 0 || i > q || j > q; v.push(Math.min(Math.max(i, 0), q) * s, skirt ? -1 : 0, Math.min(Math.max(j, 0), q) * s); }
      for (let j = 0; j < W - 1; j++) for (let i = 0; i < W - 1; i++) { const a = j * W + i; ix.push(a, a + W, a + 1, a + 1, a + W, a + W + 1); }
      g.setAttribute('position', new T.Float32BufferAttribute(v, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(v.map((_, k) => k % 3 === 1 ? 1 : 0), 3)); g.setIndex(ix);
      const at = new T.InstancedBufferAttribute(new Float32Array(CN * CN * 2), 2); at.setUsage(T.DynamicDrawUsage); g.setAttribute('aOff', at); g.instanceCount = 0;
      const m = new T.Mesh(g); m.frustumCulled = false; m.receiveShadow = true; m.userData.skirt = s; if (LITE.on) m.renderOrder = 1.5; this.group.add(m); return m;
    });
    this.material = this.makeMaterial(); this.lods.forEach(m => { m.material = this.material; });
    this.far = this.makeFar(); scene.add(this.far);
    this.fr = new T.Frustum(); this.pm = new T.Matrix4();
  }
  setQuality(q) {
    const size = LITE.on ? 512 : [512, 1024, 1024][q.textures];
    if (this.size !== size) { this.u.tD.value?.dispose(); this.u.tN.value?.dispose(); this.u.tD.value = layerArray(LAYERS.map(l => this.assets.img[`ground_${l}_d`]), size); this.u.tD.value.colorSpace = T.SRGBColorSpace; this.u.tN.value = layerArray(LAYERS.map(l => this.assets.img[`ground_${l}_n`]), size); this.size = size; }
    this.u.tD.value.anisotropy = this.u.tN.value.anisotropy = (LITE.on ? [1, 1, 2] : [1, 4, 8])[q.textures]; this.u.tD.value.needsUpdate = this.u.tN.value.needsUpdate = true;
    this.material.defines.TQ = LITE.on ? q.textures : q.preset; this.material.needsUpdate = true; this.range = (LITE.on ? [[2, 45, 150], [3, 60, 180], [4, 75, 220]] : [[30, 120, 300], [60, 190, 420], [110, 280, 600]])[q.preset];
  }
  makeMaterial() {
    if (LITE.on) return this.makeLite();
    const m = new T.MeshStandardMaterial({ roughness: 1, metalness: 0 });
    return patch(m, {
      key: 'terrain', defines: { TQ: 1 }, use: ['uWet', 'uPud', 'uRain', 'uRefl', 'uReflM', 'uReflOn', 'uCar', 'uSunCol'], u: this.u,
      vertHead: `attribute vec2 aOff;varying float vSk;${HEIGHT_GLSL}`,
      vertWorld: `vec2 gc=aOff+position.xz;fdW=vec4(gc.x*${CELL}-${HALF}.,hTx(ivec2(gc+.5))+position.y*2.5,gc.y*${CELL}-${HALF}.,1.);vSk=position.y;`,
      fragHead: /* glsl */`
uniform sampler2D tNr,tA,tB,uRefl;uniform mediump sampler2DArray tD,tN;uniform float uWet,uPud,uRain,uReflOn;uniform mat4 uReflM;uniform vec3 uCar;
float gWet,gPud,gDist,gCan,gRough,veg=0.;vec3 gN;
vec3 dfx,dfy;
void lay(inout vec3 c,inout vec3 n,inout float hgt,float l,float sc,float w,vec3 tint){
  if(w<.012)return;vec2 uv=vWP.xz/sc,dx=dfx.xz/sc,dy=dfy.xz/sc;
  vec3 a=textureGrad(tD,vec3(uv,l),dx,dy).rgb;
  #if TQ>0
  float far=smoothstep(14.,70.,gDist);if(far>.01){vec2 u2=uv*.23+.37;a=mix(a,textureGrad(tD,vec3(u2,l),dx*.23,dy*.23).rgb,far*.6);}
  #endif
  a*=tint;float h=dot(a,vec3(.45))*1.5+w*2.-1.;float k=clamp((h-hgt)*4.+.5,0.,1.)*smoothstep(.0,.25,w);k=max(k,smoothstep(.8,1.,w));
  c=mix(c,a,k);hgt=mix(hgt,h,k);
  #if TQ>0
  vec3 b=textureGrad(tN,vec3(uv,l),dx,dy).xyz*2.-1.;n=mix(n,b,k);
  #endif
}`,
      frag: {
        map_fragment: /* glsl */`
  dfx=dFdx(vWP);dfy=dFdy(vWP);gDist=length(vWP-cameraPosition);
  vec2 mu=((vWP.xz+${HALF}.)/${CELL}+.5)/${N}.;vec4 ma=texture2D(tA,mu),mb=texture2D(tB,mu),nr=texture2D(tNr,mu);
  float ed=fdNoise(vWP.xz*.9)*.6+fdNoise(vWP.xz*2.7)*.4,big=fdNoise(vWP.xz*.021)*.6+fdNoise(vWP.xz*.07)*.4;
  float hw=mb.a*6.,rd=ma.r*12.+(ed-.5)*1.5,road=smoothstep(hw+.7,hw-.7,rd),mud=smoothstep(.25,.6,ma.g+(ed-.5)*.35);
  float strip=(1.-smoothstep(.25,.6,ma.r*12.+(ed-.5)*.5))*smoothstep(3.1,2.7,hw);
  float rut=exp(-pow((ma.r*12.-.95)/.34,2.));
  vec3 c=vec3(.1),n=vec3(0.,0.,1.);float hg=-9.;gCan=mb.r;
  float gr=clamp(mb.b*1.25-gCan*.3+(ed-.5)*.5,0.,1.);
  lay(c,n,hg,1.,3.1,1.,mix(vec3(.72,.66,.52),vec3(.9,.78,.55),big));
  lay(c,n,hg,0.,2.4,gr*(1.-smoothstep(.4,.7,big)*.5),mix(vec3(.3,.46,.24),vec3(.5,.62,.3),big));
  lay(c,n,hg,6.,3.6,gr*smoothstep(.35,.75,big+mb.b*.25),mix(vec3(.48,.7,.42),vec3(.8,.9,.5),ed));
  lay(c,n,hg,4.,4.6,clamp(ma.b*1.5+(ed-.5)*.6,0.,1.)*(1.-road*.35),vec3(.92,.93,.95));
  lay(c,n,hg,5.,2.2,mb.g*1.2,vec3(.9,.9,.88));
  lay(c,n,hg,2.,3.4,road*(1.-strip*.75)*(1.-ma.b*.45),mix(vec3(.72,.7,.66),vec3(1.,.93,.84),big)*(1.-rut*.16));
  lay(c,n,hg,3.,2.9,mud,vec3(.62,.5,.4)*(1.-rut*.25));
  #if TQ>0
  if(gDist<16.){c*=mix(1.,.72+.56*fdNoise(vWP.xz*9.),smoothstep(16.,4.,gDist)*.5);}
  #endif
  /* past the reach of real undergrowth the ground carries its colour and mottling */
  veg=clamp(gr+gCan*.55,0.,1.)*(1.-road)*(1.-mud)*(1.-ma.b)*(1.-mb.g);float fz=smoothstep(12.,46.,gDist);float cl=fdNoise(vWP.xz*.62)*.55+fdNoise(vWP.xz*1.9)*.45;
  c=mix(c,mix(vec3(.026,.038,.01),vec3(.1,.118,.03),cl*cl*1.3+gr*.2),veg*fz*.92);c*=1.+(cl-.5)*.55*(1.-fz*.3);
  c*=.8+.4*big;
  gWet=clamp(uWet*(1.-gCan*.25)*(.75+.5*ed),0.,1.);gWet=max(gWet,smoothstep(.35,.9,mb.g)*.75*smoothstep(.9,.98,nr.z<.5?1.:0.));gWet=max(gWet,mud*.55);
  float basin=ma.a+(ed-.5)*.16-ma.g*.0;gPud=smoothstep(0.,.07,basin-(1.02-uPud*.62))*smoothstep(260.,120.,gDist);
  c*=mix(vec3(1.),vec3(.46,.43,.4),gWet*(1.-smoothstep(.6,1.,ma.b)*.3));
  c=mix(c,vec3(.035,.026,.017),gPud*.82);
  vec2 gx=nr.xy*2.-1.;gN=normalize(vec3(gx.x,sqrt(max(1.-dot(gx,gx),.05)),gx.y));
  float ns=mix(1.15,.35,smoothstep(20.,120.,gDist))*(1.-gPud);gN=normalize(gN+vec3(n.x,0.,-n.y)*ns);
  if(gPud>.01){vec3 pn=vec3(0.,1.,0.);
    #if TQ>0
    if(uRain>.02&&gDist<45.){for(int i=0;i<2;i++){vec2 q=vWP.xz*(3.+float(i)*1.7);vec2 id=floor(q);float t=fract(uTime*1.7+fdHash(id));vec2 o=fract(q)-.5-(vec2(fdHash(id+3.),fdHash(id+7.))-.5)*.5;float r=length(o);float w=sin((r-t*.5)*42.)*smoothstep(.09,0.,abs(r-t*.5))*(1.-t);pn.xz+=o/max(r,.02)*w*.35*uRain;}}
    #endif
    gN=normalize(mix(gN,pn,gPud));}
  gRough=mix(mix(.96,.5,gWet),.045,gPud);
  diffuseColor.rgb=c;`,
        roughnessmap_fragment: 'float roughnessFactor=gRough;',
        normal_fragment_begin: 'vec3 normal=normalize((viewMatrix*vec4(gN,0.)).xyz);vec3 nonPerturbedNormal=normal;',
        normal_fragment_maps: '',
        lights_fragment_end: /* glsl */`#include <lights_fragment_end>
  float cs=mix(1.,1.-gCan*.8,smoothstep(38.,62.,distance(vWP.xz,uCar.xz)));reflectedLight.directDiffuse*=cs;reflectedLight.directSpecular*=cs;
  reflectedLight.indirectDiffuse*=1.-gCan*.36;reflectedLight.indirectSpecular*=1.-gCan*.45*(1.-gPud);{float sv=1.-veg*.85*(1.-uWet*.5)*(1.-gPud);reflectedLight.indirectSpecular*=sv;reflectedLight.directSpecular*=sv;}`,
        opaque_fragment: /* glsl */`
  #if TQ>0
  if(uReflOn>.5&&gPud>.02&&gDist<90.){vec4 rp=uReflM*vec4(vWP,1.);vec2 ru=rp.xy/rp.w+gN.xz*.06;float fr=.03+.97*pow(1.-max(dot(normalize(cameraPosition-vWP),gN),0.),4.);
    vec2 rq=smoothstep(vec2(0.),vec2(.07),ru)*smoothstep(vec2(1.),vec2(.93),ru);vec3 rs=mix(uFogCol*.75,texture2D(uRefl,clamp(ru,.002,.998)).rgb,rq.x*rq.y);rs*=.92/(1.+.28*dot(rs,vec3(.333)));outgoingLight=mix(outgoingLight,rs,gPud*fr*smoothstep(90.,60.,gDist));}
  #endif
  #include <opaque_fragment>`,
      },
    });
  }
  /** The same seven blended layers for phones: noise from one texture, light in plain sums. */
  makeLite() {
    return new T.ShaderMaterial({ name: 'terrain', defines: { TQ: 1 }, uniforms: liteUniforms({ ...this.u, uPud: U.uPud, uRain: U.uRain, uRefl: U.uRefl, uReflM: U.uReflM, uReflOn: U.uReflOn }),
      vertexShader: `uniform float uTime;${LV}uniform mat4 uShC;attribute vec2 aOff;varying highp vec3 vSt,vSc;${HEIGHT_GLSL}
void main(){vec2 gc=aOff+position.xz;vWP=vec3(gc.x*${CELL}-${HALF}.,hTx(ivec2(gc+.5))+position.y*2.5,gc.y*${CELL}-${HALF}.);vF=lFog(vWP);vSt=(uShT*vec4(vWP,1.)).xyz;vSc=(uShC*vec4(vWP,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(vWP,1.);}`,
      fragmentShader: /* glsl */`${LF}
uniform highp sampler2D tNr;uniform sampler2D tA,tB,uRefl;uniform mediump sampler2DArray tD,tN;uniform highp float uPud,uRain,uReflOn,uShR;uniform highp mat4 uReflM;uniform highp vec3 uCar,uCarF,uHL,uHeadPos,uHeadDir;uniform highp sampler2DShadow tShC;
varying highp vec3 vSt,vSc;
float gl,gk;highp vec2 gu;
void lay(inout vec3 c,inout float hgt,float l,highp float sc,float w,vec3 tint){highp vec2 uv=vWP.xz*sc;if(w<.02)return;
 vec3 a=texture(tD,vec3(uv,l)).rgb*tint;float h=dot(a,vec3(.45))*1.5+w*2.-1.;float k=clamp((h-hgt)*4.+.5,0.,1.)*smoothstep(.0,.25,w);k=max(k,smoothstep(.8,1.,w));
 c=mix(c,a,k);hgt=mix(hgt,h,k);if(k>.5){gl=l;gu=uv;gk=k;}}
void main(){
 highp vec3 to=cameraPosition-vWP;highp float gD=length(to);highp vec2 mu=((vWP.xz+${HALF}.)/${CELL}+.5)/${N}.;highp vec4 ma=texture2D(tA,mu),mb=texture2D(tB,mu),nr=texture2D(tNr,mu);
 vec4 z1=texture2D(tNz,vWP.xz/32.);float ed=z1.r,cl=z1.g,big=texture2D(tNz,vWP.xz/768.).b;
 float hw=mb.a*6.,rd=ma.r*12.+(ed-.5)*1.5,road=smoothstep(hw+.7,hw-.7,rd),mud=smoothstep(.25,.6,ma.g+(ed-.5)*.35);
 float strip=(1.-smoothstep(.25,.6,ma.r*12.+(ed-.5)*.5))*smoothstep(3.1,2.7,hw),rq=(ma.r*12.-.95)*2.94,rut=exp(-rq*rq);
 vec3 c=vec3(.1);float hg=-9.,gCan=mb.r,gr=clamp(mb.b*1.25-gCan*.3+(ed-.5)*.5,0.,1.);gl=1.;gu=vWP.xz;gk=1.;
 float veg=clamp(gr+gCan*.55,0.,1.)*(1.-road)*(1.-mud)*(1.-ma.b)*(1.-mb.g),fz=smoothstep(12.,46.,gD);
 lay(c,hg,1.,.3226,1.,mix(vec3(.72,.66,.52),vec3(.9,.78,.55),big));
 lay(c,hg,0.,.4167,gr*(1.-smoothstep(.4,.7,big)*.5),mix(vec3(.3,.46,.24),vec3(.5,.62,.3),big));
 #if TQ>0
 lay(c,hg,6.,.2778,gr*smoothstep(.35,.75,big+mb.b*.25),mix(vec3(.48,.7,.42),vec3(.8,.9,.5),ed));
 #endif
 lay(c,hg,4.,.2174,clamp(ma.b*1.5+(ed-.5)*.6,0.,1.)*(1.-road*.35),vec3(.92,.93,.95));
 lay(c,hg,5.,.4545,mb.g*1.2,vec3(.9,.9,.88));
 lay(c,hg,2.,.2941,road*(1.-strip*.75)*(1.-ma.b*.45),mix(vec3(.72,.7,.66),vec3(1.,.93,.84),big)*(1.-rut*.16));
 lay(c,hg,3.,.3448,mud,vec3(.62,.5,.4)*(1.-rut*.25));
 c=mix(c,mix(vec3(.026,.038,.01),vec3(.1,.118,.03),cl*cl*1.3+gr*.2),veg*fz*.92);c*=(1.+(cl-.5)*.55*(1.-fz*.3))*(.8+.4*big);
 float wet=clamp(uWet*(1.-gCan*.25)*(.75+.5*ed),0.,1.);wet=max(wet,mud*.55);
 float basin=ma.a+(ed-.5)*.16,pud=smoothstep(0.,.07,basin-(1.02-uPud*.62))*smoothstep(260.,120.,gD);
 c*=mix(vec3(1.),vec3(.46,.43,.4),wet*(1.-smoothstep(.6,1.,ma.b)*.3));c=mix(c,vec3(.035,.026,.017),pud*.82);
 vec2 gx=nr.xy*2.-1.;vec3 n=normalize(vec3(gx.x,sqrt(max(1.-dot(gx,gx),.05)),gx.y));
 #if TQ>1
 if(gD<34.){vec2 b=texture(tN,vec3(gu,gl)).xy*2.-1.;n=normalize(n+vec3(b.x,0.,-b.y)*(1.15*smoothstep(34.,18.,gD)*(1.-pud)));}
 #endif
 n=normalize(mix(n,vec3(0.,1.,0.),pud));
 highp float dc=distance(vWP.xz,uCar.xz);float sh=lSh(vSt)*mix(1.,1.-gCan*.8,uShK>.5?smoothstep(uShR*.72,uShR*.98,dc):1.);float ao=1.;
 if(dc<7.){highp vec2 e=abs(vSc.xy-.5);if(uShK>.5&&max(e.x,e.y)<.49)sh=min(sh,texture(tShC,vec3(vSc.xy,vSc.z-.002)));
  highp vec2 q=vWP.xz-uCar.xz,fw=normalize(uCarF.xz);q=vec2(dot(q,vec2(fw.y,-fw.x)),dot(q,fw));vec2 b=max(abs(q)-vec2(.62,1.9),0.);ao=1.-.72*smoothstep(.95,0.,length(b))*smoothstep(1.6,.5,uCar.y-vWP.y);}
 vec3 l=uSunL*(max(dot(n,uSunDir),0.)*sh)+mix(uHemB,uHemT,n.y*.5+.5)*((1.-gCan*.36)*ao);
 if(uHL.x>.001){highp vec3 hv=vWP-uHeadPos;highp float d=length(hv);hv/=d;l+=uHL*(smoothstep(.79,.986,dot(hv,uHeadDir))*pow(max(d,1.5),-1.35)*max(dot(-hv,n)+.12,0.)*(1.-smoothstep(60.,95.,d)));}
 vec3 col=c*l+uFogCol*(.045*(1.-veg*.85)*(1.-gCan*.45)*ao);float gls=max(wet*.55*(1.-veg*.7),pud);
 if(gls>.02){vec3 v=to/gD;float fr=.03+.97*pow(1.-max(dot(v,n),0.),mix(6.,4.,pud));vec3 r=reflect(-v,n);r.y=abs(r.y);vec3 rs=lEnv(r);
  if(uReflOn>.5&&pud>.02&&gD<90.){highp vec4 rp=uReflM*vec4(vWP,1.);highp vec2 ru=rp.xy/rp.w+n.xz*.06;vec2 rk=smoothstep(vec2(0.),vec2(.07),ru)*smoothstep(vec2(1.),vec2(.93),ru);vec3 q=texture2D(uRefl,clamp(ru,.002,.998)).rgb;q*=q*4.;q*=.92/(1.+.28*dot(q,vec3(.333)));rs=mix(rs,q,rk.x*rk.y);}
  col=mix(col,rs,gls*fr*mix(.45,1.,pud));col+=uSunL*(pow(max(dot(r,uSunDir),0.),mix(24.,300.,pud))*sh*gls*mix(.12,2.,pud));}
 gl_FragColor=vec4(lFin(col),1.);}` });
  }
  /** Far hills outside the drivable map, so the horizon is never empty. */
  makeFar() {
    const R = 5200, n = LITE.on ? 72 : 170, g = new T.PlaneGeometry(2, 2, n, n); g.rotateX(-Math.PI / 2);
    const p = g.attributes.position, col = new Float32Array(p.count * 3);
    for (let i = 0; i < p.count; i++) {
      const sx = p.getX(i), sz = p.getZ(i), w = v => Math.sign(v) * (Math.abs(v) * .22 + .78 * Math.abs(v) ** 2.6) * R, x = w(sx), z = w(sz), e = Math.max(Math.abs(x), Math.abs(z));
      const d = smooth(HALF - 40, 3400, e), north = smooth(400, -2600, z) * .6 + smooth(200, -2600, x) * .5 + .35;
      let h = 45 + 70 * fbm(x / 700, z / 700, 4) + d * north * 620 * ridged(x / 1900 + 3, z / 1900 - 1, 3) + d * 90;
      if (e < HALF + 30) h = e < HALF - 60 ? -40 : Math.min(groundAt(x, z), h) - 8;
      p.setXYZ(i, x, h, z);
      const s = smooth(330, 470, h + 60 * noise(x / 120, z / 120)), r = smooth(210, 330, h + 90 * noise(x / 90, z / 90)), k = .8 + .5 * noise(x / 60, z / 60);
      const c = [[.032, .052, .022], [.17, .165, .155], [.75, .79, .85]], t = i2 => (c[0][i2] * k * (1 - r) + c[1][i2] * k * r) * (1 - s) + c[2][i2] * s;
      col.set([t(0), t(1), t(2)], i * 3);
    }
    g.setAttribute('color', new T.BufferAttribute(col, 3)); g.computeVertexNormals();
    const m = new T.Mesh(g, patch(new T.MeshLambertMaterial({ vertexColors: true }), {
      key: 'far', lite: { albedo: 'c*=.55+.9*(texture2D(tNz,vWP.xz*.0031).r*.5+texture2D(tNz,vWP.xz*.0107).r*.5);' }, frag: { color_fragment: `#include <color_fragment>\nfloat fn=fdNoise(vWP.xz*.09)*.5+fdNoise(vWP.xz*.31)*.5;diffuseColor.rgb*=.55+.9*fn;` },
    }));
    m.frustumCulled = false; if (LITE.on) m.renderOrder = 3; return m;
  }
  update(cam) {
    this.pm.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse); this.fr.setFromProjectionMatrix(this.pm);
    const c = cam.position, n = [0, 0, 0, 0];
    for (const b of this.bounds) {
      if (!this.fr.intersectsBox(b.box)) continue;
      const d = b.box.distanceToPoint(c), l = d < this.range[0] ? 0 : d < this.range[1] ? 1 : d < this.range[2] ? 2 : 3, a = this.lods[l].geometry.attributes.aOff;
      a.array[n[l] * 2] = b.i * CQ; a.array[n[l] * 2 + 1] = b.j * CQ; n[l]++;
    }
    this.lods.forEach((m, l) => { m.geometry.instanceCount = n[l]; m.visible = n[l] > 0; m.geometry.attributes.aOff.needsUpdate = true; });
  }
}
