// Quality presets, first-run detection and a governor that trades resolution for frame rate.
import { clamp } from './util.js';
export const PRESETS = {
  low: { preset: 0, scale: .7, shadows: 1, textures: 0, reflections: 0, bloom: false, bloomAmount: .8, fog: 0, rain: .3, grade: true, aa: 0, vegetation: 0, grain: false, particles: 250 },
  medium: { preset: 1, scale: .9, shadows: 2, textures: 1, reflections: 1, bloom: true, bloomAmount: .8, fog: 1, rain: .6, grade: true, aa: 2, vegetation: 1, grain: false, particles: 600 },
  high: { preset: 2, scale: 1, shadows: 3, textures: 2, reflections: 2, bloom: true, bloomAmount: 1, fog: 2, rain: 1, grade: true, aa: 4, vegetation: 2, grain: false, particles: 1200 },
};
export function detect(renderer) {
  const touch = matchMedia('(pointer: coarse)').matches, gl = renderer.getContext(), ext = gl.getExtension('WEBGL_debug_renderer_info'), gpu = String(gl.getParameter(ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER)).toLowerCase();
  if (touch || /mali|adreno|powervr|swiftshader|llvmpipe|software|basic render/.test(gpu) || (navigator.deviceMemory ?? 8) < 4 || (navigator.hardwareConcurrency ?? 8) < 4) return 'low';
  return /rtx|radeon rx|apple m[2-9]|geforce gtx 1[06]|arc\(tm\) a/.test(gpu) ? 'high' : 'medium';
}
export class Governor {
  constructor() { this.k = 1; this.ms = 16; this.t = 0; this.on = true; this.fps = 60; }
  /** Feed raw frame time; returns the extra resolution factor. */
  update(ms, touch) {
    if (ms > 250) return this.k; this.ms += (ms - this.ms) * .05; this.fps = 1000 / this.ms; if (!this.on) return this.k = 1; const want = touch ? 30 : 24;
    if ((this.t += ms) > 1400) { this.t = 0; if (this.ms > want * 1.12 && this.k > .55) this.k = clamp(this.k - .1, .55, 1); else if (this.ms < want * .72 && this.k < 1) this.k = clamp(this.k + .05, .55, 1); } return this.k;
  }
}
