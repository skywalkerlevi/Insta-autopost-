// Weather state, how it eases between conditions, and what it does to the ground:
// rain soaks trails, fills puddles, deepens mud and raises the river; sun dries it out.
import { clamp, damp, move, lerp } from './util.js';
import { U } from './shading.js';

const STATE = {
  sunny: { overcast: 0, clouds: .32, mist: 0, haze: 0, fogSky: .12, rain: 0, wind: .35 },
  cloudy: { overcast: .82, clouds: .95, mist: .0008, haze: .0006, fogSky: .3, rain: 0, wind: .6 },
  rainy: { overcast: 1, clouds: 1.1, mist: .003, haze: .0017, fogSky: .6, rain: 1, wind: .95 },
  foggy: { overcast: .7, clouds: .8, mist: .032, haze: .0035, fogSky: 1, rain: 0, wind: .12 },
};
export const RAIN = { light: .35, moderate: .68, heavy: 1 };
const NEXT = { sunny: ['cloudy', 'cloudy', 'foggy'], cloudy: ['rainy', 'rainy', 'sunny'], rainy: ['cloudy', 'foggy', 'sunny'], foggy: ['sunny', 'cloudy'] };

export class Weather {
  constructor() { this.mode = 'auto'; this.kind = 'sunny'; this.intensity = 'moderate'; this.timer = 100; this.wet = .12; this.water = .12; this.flash = 0; this.bolt = 14; this.thunder = null; Object.assign(this, STATE.sunny); this.rain = 0; }
  set(mode) { this.mode = mode; if (mode !== 'auto') this.kind = mode; else this.timer = 70; }
  /** Jump straight to a settled state (new game, tests). */
  settle(kind, wet) { this.kind = kind; Object.assign(this, STATE[kind]); this.rain = STATE[kind].rain * RAIN[this.intensity]; if (wet !== undefined) this.wet = this.water = wet; }
  update(dt, hour) {
    if (this.mode === 'auto' && (this.timer -= dt) < 0) {
      const n = NEXT[this.kind]; this.kind = n[Math.random() * n.length | 0]; this.timer = 75 + Math.random() * 95;
      if (this.kind === 'rainy') this.intensity = ['light', 'moderate', 'moderate', 'heavy'][Math.random() * 4 | 0];
    }
    const s = STATE[this.kind], k = this.kind === 'rainy' ? RAIN[this.intensity] : 0;
    for (const q of ['overcast', 'clouds', 'mist', 'haze', 'fogSky', 'wind']) this[q] = damp(this[q], s[q] * (q === 'haze' && k ? .5 + k * .9 : 1), .28, dt);
    this.rain = move(this.rain, k * clamp((this.overcast - .45) * 2.4), dt * .12);
    /* surface film reacts in under a minute, standing water takes a few */
    const sun = hour > 7 && hour < 19 ? 1 : .3, dry = (.004 + .011 * (1 - this.overcast) * sun) * (this.rain > .02 ? 0 : 1);
    this.wet = clamp(this.wet + dt * (this.rain * .034 - dry), .06, 1);
    this.water = clamp(this.water + dt * (this.rain * .0125 - dry * .42), .06, 1);
    this.flash = Math.max(0, this.flash - dt * 5); this.thunder = null;
    if (this.rain > .8 && (this.bolt -= dt) < 0) { this.bolt = 9 + Math.random() * 22; this.flash = .5 + Math.random() * .5; this.thunder = .6 + Math.random() * 2.4; }
    U.uWet.value = this.wet; U.uPud.value = this.water; U.uRain.value = this.rain; U.uWind.value = lerp(this.wind, this.wind * 1.2, Math.sin(U.uTime.value * .3) * .5 + .5); U.uRise.value = this.rise;
  }
  /** River rise in metres above its dry level. */
  get rise() { return this.water * .42; }
}
