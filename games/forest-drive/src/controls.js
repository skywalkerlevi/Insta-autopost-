// Keyboard, gamepad and touch all end up as the same four pedals and a wheel.
import { clamp, move } from './util.js';
const MAP = { KeyW: 'up', ArrowUp: 'up', KeyS: 'down', ArrowDown: 'down', KeyA: 'left', ArrowLeft: 'left', KeyD: 'right', ArrowRight: 'right', Space: 'hand' };

export class Controls {
  constructor(on) {
    this.keys = {}; this.touch = {}; this.on = on; this.out = { throttle: 0, brake: 0, steer: 0, hand: 0 }; this.active = false; this.pad = {};
    addEventListener('keydown', e => {
      if (e.ctrlKey || e.metaKey || e.altKey) return; const typing = e.target.matches?.('input,select,button'); const k = MAP[e.code];
      if (e.code === 'Escape') { e.preventDefault(); if (!e.repeat) on.pause(); return; }
      if (!this.active) return; if (k) { this.keys[k] = true; e.preventDefault(); if (typing) e.target.blur(); return; } if (e.repeat) return;
      if (e.code === 'KeyC') on.camera(); else if (e.code === 'KeyR') on.reset(); else if (e.code === 'KeyH') on.lights(); else if (e.code === 'KeyM') on.map(); else if (e.code === 'KeyP') on.pause();
    });
    addEventListener('keyup', e => { const k = MAP[e.code]; if (k) this.keys[k] = false; }); addEventListener('blur', () => this.clear());
  }
  clear() { this.keys = {}; this.touch = {}; this.onclear?.(); }
  gamepad() {
    const p = navigator.getGamepads?.().find?.(q => q?.connected); if (!p) return null; const b = i => p.buttons[i]?.value ?? 0, hit = (i, f) => { const d = b(i) > .5; if (d && !this.pad[i]) f(); this.pad[i] = d; };
    if (this.active) { hit(3, this.on.camera); hit(1, this.on.reset); hit(2, this.on.lights); } hit(9, this.on.pause); const x = p.axes[0] ?? 0; return { t: b(7), b: b(6), s: Math.abs(x) > .12 ? -Math.sign(x) * ((Math.abs(x) - .12) / .88) ** 1.4 : 0, h: b(0) };
  }
  read(dt) {
    const k = this.keys, t = this.touch, o = this.out; let g = null; try { g = this.gamepad(); } catch { /* blocked by the host page */ }
    if (!this.active) { o.throttle = o.brake = o.steer = 0; o.hand = 1; return o; }
    o.throttle = Math.max(k.up || t.up ? 1 : 0, g?.t ?? 0); o.brake = Math.max(k.down || t.down ? 1 : 0, g?.b ?? 0); o.hand = Math.max(k.hand || t.hand ? 1 : 0, g?.h ?? 0);
    const d = (k.left || t.left ? 1 : 0) - (k.right || t.right ? 1 : 0); this.s = move(this.s ?? 0, d, dt * (d ? 5 : 8)); o.steer = clamp(this.s + (g?.s ?? 0), -1, 1); return o;
  }
}
