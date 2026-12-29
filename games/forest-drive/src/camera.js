// Three views on one rig. The chase views trail the car's travel direction, swing wide with
// speed, shiver on rough ground and pull in when a hill or trunk would block the shot.
import * as T from 'three';
import { groundAt, deckAt } from './map.js';
import { solidsNear } from './forest.js';
import { clamp, damp, lerp, smooth, noise } from './util.js';

export const VIEWS = ['Chase', 'Close', 'Dashboard'];
export class CameraRig {
  constructor(aspect) { this.cam = new T.PerspectiveCamera(58, aspect, .12, 9000); this.view = 0; this.sens = 1; this.yaw = 0; this.dist = 7; this.y = 0; this.shake = 0; this.lookX = this.lookY = 0; this.t = 0; this.p = new T.Vector3(); this.at = new T.Vector3(); this.v = new T.Vector3(); this.f = new T.Vector3(); this.q = new T.Quaternion(); this.fov = 58; this.menuA = 2.4; this.blend = 1; this.head = new T.Vector3(); }
  next() { this.view = (this.view + 1) % 3; this.snap = true; return VIEWS[this.view]; }
  jump() { this.snap = true; }
  drag(dx, dy) { this.lookX -= dx * .005 * this.sens; this.lookY = clamp(this.lookY + dy * .0035 * this.sens, -.35, .9); this.held = 1.4; }
  kick(k) { this.shake = Math.min(1, this.shake + k); }

  menu(dt, pos) { // slow orbit behind the title
    this.menuA += dt * .035; const a = this.menuA, R = 6.4 + Math.sin(a * 1.3) * .6, x = pos.x + Math.sin(a) * R, z = pos.z + Math.cos(a) * R, y = Math.max(groundAt(x, z) + .75, pos.y + .35 + .4 * Math.sin(a * .7)); this.cam.position.set(x, y, z);
    this.f.set(Math.cos(a), 0, -Math.sin(a)); const wide = this.cam.aspect > 1.25; this.at.copy(pos).addScaledVector(this.f, wide ? -1.7 : 0); this.at.y += wide ? .35 : -.9; this.cam.lookAt(this.at); this.setFov(wide ? 46 : 62); this.snap = true;
  }
  setFov(f) { const a = this.cam.aspect; if (a < 1.1) f = 114.592 * Math.atan(Math.tan(f / 114.592) * Math.min(1.5, 1.1 / a)); /* upright phones see more, not less */ if (Math.abs(this.cam.fov - f) > .02) { this.cam.fov = f; this.cam.updateProjectionMatrix(); } }

  update(dt, ph, pos, q, eye) {
    this.t += dt; this.shake = damp(this.shake, 0, 5, dt); this.held = Math.max(0, (this.held ?? 0) - dt); if (!this.held) { this.lookX = damp(this.lookX, 0, 2.6, dt); this.lookY = damp(this.lookY, 0, 2.6, dt); }
    const sp = Math.abs(ph.speed), rough = ph.grounded ? ph.wheels.reduce((s, w) => s + w.surf.rough, 0) * 5 * smooth(1, 11, sp) : 0, tr = (rough * .02 + this.shake * .13), n = (a, f) => noise(this.t * f, a) * tr;
    if (this.view === 2) {
      const lean = this.v.set(-ph.w.z * .012, 0, 0); this.head.lerp(lean, 1 - Math.exp(-6 * dt)); this.cam.position.copy(eye).add(this.v.set(this.head.x + n(1, 9) * .5, n(2, 11) - ph.comY, 0)).applyQuaternion(q).add(pos);
      this.q.setFromEuler(new T.Euler(.07 + this.lookY * .6 + n(5, 8) * .3, Math.PI + clamp(this.lookX, -2.2, 2.2) + ph.steer * .28, n(3, 7) * .3, 'YXZ')); this.cam.quaternion.copy(q).multiply(this.q); this.fov = damp(this.fov, 68 + sp * .18, 3, dt); this.setFov(this.fov); this.snap = false; return;
    }
    const close = this.view === 1; this.f.set(0, 0, 1).applyQuaternion(q); let yaw = Math.atan2(this.f.x, this.f.z); if (sp > 3 && ph.speed > 0) { const vy = Math.atan2(ph.v.x, ph.v.z); yaw += clamp(Math.atan2(Math.sin(vy - yaw), Math.cos(vy - yaw)), -.6, .6) * .45; }
    const e = Math.atan2(Math.sin(yaw - this.yaw), Math.cos(yaw - this.yaw)); this.yaw = this.snap ? yaw : this.yaw + e * (1 - Math.exp(-(2.1 + sp * .09) * lerp(.6, 1.4, clamp(this.sens / 2)) * dt)); const a = this.yaw + this.lookX;
    const wd = (close ? 4.7 : 6.5) + sp * (close ? .03 : .06), h = (close ? 1.15 : 1.75) + sp * .012 + this.lookY * 4.5; this.at.copy(pos); this.at.y += close ? .55 : .7; this.y = this.snap ? this.at.y : damp(this.y, this.at.y, 9, dt); this.at.y = this.y;
    /* shorten the arm until nothing is in the way */
    const dx = -Math.sin(a), dz = -Math.cos(a); let free = wd; for (let i = 3; i <= 10; i++) { const s = wd * i / 10, x = this.at.x + dx * s, z = this.at.z + dz * s, g = Math.max(groundAt(x, z), deckAt(x, z)); if (g > this.at.y + h * i / 10 + .5) { free = Math.max(2.9, s - .8); break; } }
    solidsNear(this.at.x + dx * wd * .6, this.at.z + dz * wd * .6, wd * .5, (x, z, r, top) => { if (r < .16 || top < this.at.y + .6) return; const t = (x - this.at.x) * dx + (z - this.at.z) * dz, s = Math.abs((x - this.at.x) * dz - (z - this.at.z) * dx); if (t > 2.6 && t < free + .3 && s < r + .16) free = Math.max(2.9, t - r - .35); });
    this.dist = this.snap ? free : damp(this.dist, free, free < this.dist ? 9 : 1.6, dt); const x = this.at.x + dx * this.dist, z = this.at.z + dz * this.dist; let y = Math.max(this.at.y + h * lerp(1, this.dist / wd, .4), Math.max(groundAt(x, z), deckAt(x, z)) + .55); if (ph.inRiver) y = Math.max(y, ph.level + .35);
    this.lift = this.snap ? y : damp(this.lift ?? y, y, 8, dt); this.cam.position.set(x + n(1, 9), Math.max(this.lift, y - .4) + n(2, 11), z + n(3, 10)); this.p.copy(this.at).addScaledVector(this.v.set(-dx, 0, -dz), 2.6 + sp * .05); this.p.y += .1 - this.lookY * 1.4; this.cam.up.set(0, 1, 0); this.cam.lookAt(this.p); this.cam.rotateZ(n(4, 8) * .25);
    this.fov = this.snap ? 57 : damp(this.fov, 57 + sp * .42, 2.5, dt); this.setFov(this.fov); this.snap = false;
  }
}
