// Uniforms every surface shares, and the patch that gives any three.js material
// the same layered fog, wetness and wind.
import * as T from 'three';

const v3 = (x = 0, y = 0, z = 0) => ({ value: new T.Vector3(x, y, z) }), f = (v = 0) => ({ value: v });
export const U = {
  uTime: f(), uWind: f(.4), uWet: f(), uPud: f(.1), uRain: f(),
  uSunDir: v3(0, 1, 0), uSunCol: v3(1, 1, 1), uAmb: v3(.4, .5, .6),
  uFogCol: v3(.6, .7, .8), uFogSun: v3(1, .9, .7), uHaze: f(.0006), uMist: f(0), uMistH: f(.16), uFogBase: f(0), uFogQ: f(1),
  uHeadPos: v3(), uHeadDir: v3(0, 0, 1), uHead: f(0),
  uCam: v3(), uCar: v3(), uRise: f(0),
  uRefl: { value: null }, uReflM: { value: new T.Matrix4() }, uReflOn: f(0),
};
/** The phone renderer (lite.js) registers itself here; every material asks before it builds the full version. */
export const LITE = { on: false, make: null, fx: m => m };

export const FOG_GLSL = /* glsl */`
uniform float uTime,uHaze,uMist,uMistH,uFogBase,uFogQ,uHead;
uniform vec3 uSunDir,uFogCol,uFogSun,uHeadPos,uHeadDir;
float fdHash(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float fdNoise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(fdHash(i),fdHash(i+vec2(1,0)),f.x),mix(fdHash(i+vec2(0,1)),fdHash(i+vec2(1,1)),f.x),f.y);}
vec3 fdFog(vec3 c,vec3 wp){
  vec3 v=wp-cameraPosition;float d=length(v);vec3 r=v/max(d,1e-3);
  float hy=max(cameraPosition.y-uFogBase,-4.),ky=uMistH*r.y;
  float m=uMist*exp(-uMistH*hy)*(abs(ky)>1e-4?(1.-exp(-clamp(ky*d,-9.,9.)))/ky:d);
  if(uFogQ>.5){vec2 q=(cameraPosition.xz+v.xz*min(1.,60./d))*.022;float n=fdNoise(q+uTime*vec2(.05,.03))*.65+fdNoise(q*2.7-uTime*.04)*.35;m*=.45+1.1*n;}
  float f=1.-exp(-(uHaze*d+m)),s=max(dot(r,uSunDir),0.);
  vec3 fc=mix(uFogCol,uFogSun,pow(s,7.)*.75+pow(s,50.)*.25);
  if(uFogQ>1.5&&uHead>.01){ // headlight beam caught by the fog in front of this pixel
    vec3 o=cameraPosition-uHeadPos;float b=dot(r,uHeadDir),oh=dot(o,uHeadDir),t=clamp((oh*b-dot(r,o))/max(1.-b*b,.02),0.,d);
    vec3 q=o+r*t;float a=max(dot(q,uHeadDir),0.);float w=length(q-uHeadDir*a);
    fc+=vec3(1.,.9,.72)*uHead*step(.1,a)*exp(-w*w/(.25+a*a*.05))*8./(5.+a);
  }
  return mix(c,fc,clamp(f,0.,1.));
}`;
const FOG_KEYS = ['uTime', 'uHaze', 'uMist', 'uMistH', 'uFogBase', 'uFogQ', 'uHead', 'uSunDir', 'uFogCol', 'uFogSun', 'uHeadPos', 'uHeadDir'];
export const fogUniforms = (extra = []) => Object.fromEntries([...FOG_KEYS, ...extra].map(k => [k, U[k]]));

export const NOISE_VERT = /* glsl */`uniform float uTime,uWind;
vec3 fdSway(vec3 wp,float k){float t=uTime*1.3+wp.x*.12+wp.z*.09;return vec3(sin(t)+.5*sin(t*2.3+wp.z),0.,cos(t*.8+wp.x*.3))*k*uWind;}`;

/**
 * patch(material, {u, vert, vertHead, frag: {chunk: code}, fragHead, defines, key})
 * `vert` runs after the position is known (edit `transformed`), before projection.
 */
export function patch(m, o = {}) {
  if (LITE.on) return LITE.make(m, o);
  m.fog = false;
  if (o.defines) m.defines = { ...m.defines, ...o.defines };
  m.customProgramCacheKey = () => (o.key ?? '') + m.type;
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, fogUniforms(['uWind', ...(o.use ?? [])]), o.u);
    s.vertexShader = s.vertexShader
      .replace('#include <common>', `#include <common>\nvarying vec3 vWP;\n${NOISE_VERT}\n${o.vertHead ?? ''}`)
      .replace('#include <beginnormal_vertex>', o.vertNormal ?? '#include <beginnormal_vertex>')
      .replace('#include <begin_vertex>', `#include <begin_vertex>\n${o.vert ?? ''}`)
      .replace('#include <project_vertex>', `vec4 fdW=vec4(transformed,1.);
#ifdef USE_INSTANCING
fdW=instanceMatrix*fdW;
#endif
fdW=modelMatrix*fdW;${o.vertWorld ?? ''}
vWP=fdW.xyz;vec4 mvPosition=viewMatrix*fdW;gl_Position=projectionMatrix*mvPosition;`)
      .replace('#include <worldpos_vertex>', '#if defined(USE_ENVMAP)||defined(DISTANCE)||defined(USE_SHADOWMAP)||defined(USE_TRANSMISSION)||NUM_SPOT_LIGHT_COORDS>0\nvec4 worldPosition=fdW;\n#endif');
    let g = s.fragmentShader
      .replace('#include <common>', `#include <common>\nvarying vec3 vWP;\n${FOG_GLSL}\n${o.fragHead ?? ''}`)
      .replace('#include <tonemapping_fragment>', `gl_FragColor.rgb=fdFog(gl_FragColor.rgb,vWP);\n#include <tonemapping_fragment>`);
    for (const [k, v] of Object.entries(o.frag ?? {})) g = g.replace(`#include <${k}>`, v);
    s.fragmentShader = g;
    o.done?.(s);
  };
  return m;
}

// Diffuse ambient comes from the hemisphere light for every material, so the
// environment map only adds reflections. Cheaper, and foliage matches the car.
T.ShaderChunk.lights_fragment_maps = T.ShaderChunk.lights_fragment_maps.replace(/irradiance \+= getIBLIrradiance\([^;]*;/, '');

/** Soft leaf light: sun shining through from behind. */
export const LEAF_FRAG = {
  lights_fragment_end: `#include <lights_fragment_end>
  { vec3 L=normalize((viewMatrix*vec4(uSunDir,0.)).xyz);float b=pow(max(dot(-geometryViewDir,L),0.),2.5);
    reflectedLight.directDiffuse+=diffuseColor.rgb*vec3(1.2,1.1,.5)*uSunCol*(b*.42+.035)*vAO; }`,
};
