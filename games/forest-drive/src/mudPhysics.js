// What the ground does to a tyre: grip, drag, how far it sinks and how rough it is.
// Every value reacts to how wet the world currently is.
import * as M from './map.js';
import { clamp, lerp, smooth, noise } from './util.js';

export const KIND = { dirt: 0, grass: 1, mud: 2, rock: 3, gravel: 4, wood: 5, water: 6 };
export const KIND_NAME = ['Dirt', 'Grass', 'Mud', 'Rock', 'Gravel', 'Timber', 'Water'];

/** Fills `o` for a point. wet = surface film 0..1, water = standing water 0..1. */
export function surfaceAt(x, z, wet, water, o = {}) {
  if (M.deckAt(x, z) > -1e9) return Object.assign(o, { kind: 5, mu: lerp(.8, .55, wet), slide: .8, roll: .014, sink: 0, rough: .004, mud: 0, puddle: 0, wet, mudWet: 0 });
  const mud = M.mudAt(x, z), rock = M.rockAt(x, z), grass = M.grassAt(x, z), gravel = M.gravelAt(x, z), road = smooth(1, -.8, M.roadDist(x, z) - M.halfWidthAt(x, z));
  const mw = clamp(.12 + water * 1.05);                                    // how sloppy the mud is
  let mu = lerp(.82, .6, wet), roll = lerp(.018, .034, wet), slide = .8, sink = .012 * wet, rough = .012;
  mu = lerp(mu, lerp(.7, .48, wet), grass); roll = lerp(roll, .045, grass);
  if (road < .5) { roll += .02; rough += .012; }                            // off the trail: leaf litter and roots
  mu = lerp(mu, lerp(.92, .74, wet), rock); roll = lerp(roll, .024, rock); rough += .05 * rock;
  mu = lerp(mu, .62, gravel); rough += .035 * gravel; roll = lerp(roll, .05, gravel);
  mu = lerp(mu, lerp(.54, .33, mw), mud); slide = lerp(slide, .96, mud); roll = lerp(roll, lerp(.07, .17, mw), mud); sink = lerp(sink, lerp(.05, .17, mw), mud); rough *= 1 - mud * .7;
  const puddle = smooth(0, .07, M.basinAt(x, z) - (1.02 - water * .62));
  roll += puddle * .025; mu *= 1 - puddle * .08;
  o.kind = mud > .4 ? 2 : gravel > .45 ? 4 : rock > .42 ? 3 : grass > .45 ? 1 : 0;
  o.mu = mu; o.slide = slide; o.roll = roll; o.sink = sink; o.rough = rough; o.mud = mud; o.puddle = puddle; o.wet = wet; o.mudWet = mw; return o;
}

/** Small bumps the height map is too coarse to hold, in metres. */
export const bumpAt = (x, z, rough) => rough * (noise(x * 1.35, z * 1.35) + .5 * noise(x * 3.1 + 7, z * 3.1));

/** Mud and dust collecting on the bodywork, washed off by rain and rivers. */
export class BodyDirt {
  constructor() { this.v = .12; }
  update(dt, ph, rain) {
    let add = 0;
    for (const w of ph.wheels) if (w.on) { const s = w.surf, sp = Math.min(12, Math.abs(ph.speed) * .5 + Math.abs(w.slip)); add += s.mud * sp * .0018 + s.puddle * sp * .0004 + (s.kind === 0 ? sp * .00004 * (1 - s.wet) : 0); }
    this.v = clamp(this.v + dt * (add - rain * .0035 - clamp(ph.depth - .35) * .06), .04, .95); return this.v;
  }
}
