// Quality presets, first-run detection and a governor that trades resolution for frame rate.
import { clamp } from './util.js';
export const PRESETS = {
  low: { preset: 0, scale: .7, shadows: 1, textures: 0, reflections: 0, bloom: false, bloomAmount: .8, fog: 0, rain: .3, grade: true, aa: 0, vegetation: 0, grain: false, particles: 250 },
  medium: { preset: 1, scale: .9, shadows: 2, textures: 1, reflections: 1, bloom: true, bloomAmount: .8, fog: 1, rain: .6, grade: true, aa: 2, vegetation: 1, grain: false, particles: 600 },
  high: { preset: 2, scale: 1, shadows: 3, textures: 2, reflections: 2, bloom: true, bloomAmount: 1, fog: 2, rain: 1, grade: true, aa: 4, vegetation: 2, grain: false, particles: 1200 },
};
/** The phone renderer has its own budget at each step: High here is the full look at a cost an entry-level phone can carry. */
export const LITE_PRESETS = {
  low: { preset: 0, scale: .7, shadows: 1, textures: 0, reflections: 0, bloom: false, bloomAmount: .8, fog: 0, rain: .25, grade: true, aa: 0, vegetation: 0, grain: false, particles: 200, fps: 30 },
  medium: { preset: 1, scale: .85, shadows: 2, textures: 1, reflections: 0, bloom: true, bloomAmount: .8, fog: 1, rain: .4, grade: true, aa: 0, vegetation: 1, grain: false, particles: 350, fps: 30 },
  high: { preset: 2, scale: 1, shadows: 3, textures: 2, reflections: 1, bloom: true, bloomAmount: 1, fog: 2, rain: .6, grade: true, aa: 0, vegetation: 2, grain: false, particles: 500, fps: 30 },
};
/** Look at the machine once, on a canvas that is thrown away: which renderer, which preset. */
export function detect() {
  const touch = matchMedia('(pointer: coarse)').matches; let gpu = '';
  try { const gl = document.createElement('canvas').getContext('webgl2'), ext = gl.getExtension('WEBGL_debug_renderer_info'); gpu = String(gl.getParameter(ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER)).toLowerCase(); gl.getExtension('WEBGL_lose_context')?.loseContext(); } catch { /* the game reports a missing WebGL itself */ }
  const weak = touch || /mali|adreno|powervr|videocore|swiftshader|llvmpipe|software|basic render|intel.*(hd graphics|gma)/.test(gpu) || (navigator.deviceMemory ?? 8) < 4 || (navigator.hardwareConcurrency ?? 8) < 4;
  return { lite: weak, gpu, preset: weak ? 'high' : /rtx|radeon rx|apple m[2-9]|geforce gtx 1[06]|arc\(tm\) a/.test(gpu) ? 'high' : 'medium' };
}
export class Governor {
  constructor() { this.k = 1; this.ms = 16; this.t = 0; this.on = true; this.fps = 60; this.trim = 0; this.reset(); }
  reset() { this.n = this.sum = 0; this.skip = 8; this.good = 0; this.wait = 8000; this.before = 0; this.flat = 0; }
  /** Feed raw frame time; returns the extra resolution factor. */
  update(ms, touch) {
    if (ms > 250) return this.k; this.ms += (ms - this.ms) * .05; this.fps = 1000 / this.ms; if (!this.on) return this.k = 1; const want = touch ? 30 : 24;
    if ((this.t += ms) > 1400) { this.t = 0; if (this.ms > want * 1.12 && this.k > .55) this.k = clamp(this.k - .1, .55, 1); else if (this.ms < want * .72 && this.k < 1) this.k = clamp(this.k + .05, .55, 1); } return this.k;
  }
  /** Phones: judge every 20 frames against the capped rate. Late frames cost sharpness first, then
   *  scenery (trim 1 to 3). Quality returns after a clean spell, and each failed return waits longer. */
  phone(ms, fps) {
    this.ms += (Math.min(ms, 500) - this.ms) * .08; this.fps = 1000 / this.ms; if (!this.on || ms > 700) return false; if (this.skip-- > 0) return false; this.sum += ms; if (++this.n < 20) return false;
    const a = this.sum / this.n, want = 1000 / fps; this.sum = this.n = 0;
    if (a > want * 1.1) {
      if (this.raised) { this.wait = Math.min(this.wait * 2, 120000); this.raised = false; } this.good = 0; this.skip = 4; if (this.before && a > this.before * .96) this.flat++; else this.flat = 0; this.before = a;
      if (this.k > .6 && this.flat < 2) { this.k = Math.max(.6, this.k * clamp(Math.sqrt(want / a), .75, .94)); return true; } if (this.trim < 3) { this.trim++; this.flat = 0; return true; } if (this.k > .5) { this.k = Math.max(.5, this.k - .05); return true; } return false;
    }
    this.before = 0; this.flat = 0; if ((this.good += a * 20) > this.wait) { this.good = 0; if (this.trim > 0) this.trim--; else if (this.k < 1) this.k = Math.min(1, this.k + .06); else return false; this.raised = true; this.skip = 4; return true; } return false;
  }
}
