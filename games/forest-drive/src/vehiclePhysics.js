// Off-road vehicle dynamics: a rigid body on four sprung wheels, with a diesel,
// six gears, permanent four-wheel drive and tyres that slip on whatever they touch.
// Body frame: +x left, +y up, +z forward. Wheels: front left, front right, rear left, rear right.
import * as T from 'three';
import * as M from './map.js';
import { surfaceAt, bumpAt } from './mudPhysics.js';
import { clamp, lerp, move, smooth } from './util.js';

const V = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z);
const MASS = 2100, G = 9.81, I = V(2900, 3300, 950), COM = .74, R = .43, TRACK = .8, ZF = 1.38, ZR = -1.34;
const K = 33000, C_IN = 3300, C_OUT = 4700, ARB = 9500, DROOP = R - .156, TRAVEL = .31, IW = 2.4;
const GEARS = [4.3, 2.5, 1.6, 1.16, .87, .7], FINAL = 3.9, REV = 4.1, IDLE = 760, REDLINE = 4300;
const torque = r => 400 * (r < 1700 ? lerp(.5, 1, (r - 600) / 1100) : r < 3000 ? 1 : lerp(1, .55, (r - 3000) / 1500)) * (r > REDLINE ? 0 : 1);
/* hull points that can touch the ground: skids, bumpers, sills, roof */
const HULL = [[.75, .56, 2.25], [-.75, .56, 2.25], [.75, .52, -2.25], [-.75, .52, -2.25], [.85, .5, 0], [-.85, .5, 0], [0, .42, .1], [0, .4, 1.38], [0, .4, -1.34], [.72, 1.95, .5], [-.72, 1.95, .5], [.7, 2.2, -1.9], [-.7, 2.2, -1.9], [.92, 1.2, 1.6], [-.92, 1.2, 1.6], [.9, 1.2, -1.9], [-.9, 1.2, -1.9]].map(p => V(p[0], p[1] - COM, p[2]));
export const STEP = 1 / 240;

export class VehiclePhysics {
  constructor(solids) {
    this.solids = solids; this.comY = COM; this.pos = V(); this.q = new T.Quaternion(); this.v = V(); this.w = V(); this.steer = 0; this.gear = 1; this.shift = 0; this.rpm = IDLE; this.throttle = 0; this.brake = 0; this.condition = 100;
    this.wheels = [[TRACK, ZF], [-TRACK, ZF], [TRACK, ZR], [-TRACK, ZR]].map(([x, z], i) => ({ i, m: V(x, DROOP - COM, z), front: i < 2, c: .156, vy: R, om: 0, ang: 0, load: 0, slip: 0, lat: 0, on: false, dig: 0, p: V(), n: V(0, 1, 0), surf: surfaceAt(0, 0, 0, 0), roughT: 0 }));
    this.env = { wet: .1, water: .1, rise: 0 }; this.speed = 0; this.depth = 0; this.impact = 0; this.thump = 0; this.hold = null; this.acc = 0; this.near = []; this.riv = {}; this.airT = 0; this.gearName = 'N';
    this.f = V(); this.t = V(); this.a = V(); this.b = V(); this.c = V(); this.d = V(); this.e = V(); this.qi = new T.Quaternion(); this.R = new T.Matrix4(); this.X = V(); this.Y = V(); this.Z = V();
  }
  /** Put the car down at rest, facing `yaw` (0 = +z). */
  place(x, z, yaw) {
    this.pos.set(x, 0, z); const s = Math.sin(yaw), c = Math.cos(yaw), h = (a, b) => this.ground(x + s * b + c * a, z + c * b - s * a);
    const f = h(0, ZF), r = h(0, ZR), l = (h(TRACK, ZF) + h(TRACK, ZR)) / 2, k = (h(-TRACK, ZF) + h(-TRACK, ZR)) / 2;
    const fw = V(s * 2.72, f - r, c * 2.72).normalize(), lf = V(c * 1.6, l - k, -s * 1.6).normalize(), up = V().crossVectors(fw, lf).normalize(); lf.crossVectors(up, fw).normalize();
    this.q.setFromRotationMatrix(this.R.makeBasis(lf, up, fw)); this.pos.y = Math.max((f + r) / 2, (l + k) / 2) + COM + .04;
    this.v.set(0, 0, 0); this.w.set(0, 0, 0); this.steer = 0; this.gear = 1; this.hold = null; this.reverse = false; this.acc = 0; this.speed = 0; this.rpm = IDLE; for (const o of this.wheels) { o.om = 0; o.dig = 0; o.c = .156; o.slip = 0; } this.settle();
  }
  settle() { this.lastPos = this.pos.clone(); this.lastQ = this.q.clone(); }
  ground(x, z) { return Math.max(M.groundAt(x, z), this.pos.y > M.deckAt(x, z) - .3 ? M.deckAt(x, z) : -1e9); }

  /** Advance by a frame; `ctl` = { throttle, brake, steer (+ = left), hand }. */
  update(dt, ctl) {
    M.riverAt(this.pos.x, this.pos.z, this.riv); this.level = this.riv.level + this.env.rise; this.inRiver = this.riv.d < this.riv.w + 9;
    this.near.length = 0; this.solids(this.pos.x, this.pos.z, 4.5, (x, z, r, top) => this.near.push([x, z, r, top]));
    for (const w of this.wheels) surfaceAt(w.p.x, w.p.z, this.env.wet, this.env.water, w.surf);
    this.impact = 0; this.thump = 0; this.acc = Math.min(this.acc + dt, .1);
    while (this.acc >= STEP) { this.acc -= STEP; this.lastPos.copy(this.pos); this.lastQ.copy(this.q); this.step(STEP, ctl); }
  }
  /** Position between the last two physics steps, for smooth drawing. */
  shown(p, q) { const a = this.acc / STEP; p.lerpVectors(this.lastPos, this.pos, a); q.slerpQuaternions(this.lastQ, this.q, a); }

  step(h, ctl) {
    const { f, t, a, b, c, d, e, X, Y, Z, wheels } = this;
    this.R.makeRotationFromQuaternion(this.q).extractBasis(X, Y, Z); f.set(0, -MASS * G, 0); t.set(0, 0, 0);
    const vf = this.v.dot(Z), sp = Math.abs(vf); this.speed = vf;

    /* pedals: brake becomes reverse once stopped */
    let thr = clamp(ctl.throttle), brk = clamp(ctl.brake);
    if (this.reverse) { if (thr > .05 && vf > -.6) this.reverse = false; else [thr, brk] = [brk, thr]; } else if (brk > .1 && thr < .05 && vf < .5) { this.reverse = true; [thr, brk] = [brk, 0]; }
    this.throttle = move(this.throttle, thr, h * (thr > this.throttle ? 4.5 : 9)); this.brake = move(this.brake, brk, h * 9);
    const lim = lerp(.63, .15, smooth(2, 27, sp)); this.steer = move(this.steer, clamp(ctl.steer, -1, 1) * lim, h * lerp(1.5, .62, smooth(0, 25, sp)) * (Math.abs(ctl.steer) < .05 || ctl.steer * this.steer < 0 ? 1.7 : 1));

    /* engine and gearbox */
    const mean = (wheels[0].om + wheels[1].om + wheels[2].om + wheels[3].om) / 4, ratio = (this.reverse ? -REV : GEARS[this.gear - 1]) * FINAL;
    const locked = Math.abs(mean * ratio) * 9.549, stall = IDLE + this.throttle * 1250, want = Math.max(locked, stall); this.rpm += (Math.min(want, REDLINE + 150) - this.rpm) * Math.min(1, h * (this.shift > 0 ? 6 : 14));
    if (this.shift > 0) this.shift -= h; else if (!this.reverse) {
      const road = Math.max(sp, Math.abs(mean) * R * .45) / R * GEARS[this.gear - 1] * FINAL * 9.549, up = lerp(1900, 3650, this.throttle), dn = lerp(1050, 1750, this.throttle);
      if (road > up && this.gear < 6) { this.gear++; this.shift = .22; } else if (road < dn && this.gear > 1) { const nx = road * GEARS[this.gear - 2] / GEARS[this.gear - 1]; if (nx < up * .93) { this.gear--; this.shift = .16; } }
    }
    this.gearName = this.reverse ? 'R' : sp < .3 && this.throttle < .02 ? 'N' : String(this.gear);
    const health = lerp(.62, 1, smooth(0, 60, this.condition)); let drive = 0;
    if (this.shift <= 0 || this.reverse) drive = torque(Math.max(locked, stall)) * this.throttle * health * ratio * .9 * smooth(36.5, 33.5, sp) * (this.reverse ? smooth(9, 7, sp) : 1);
    if (this.throttle < .06 && sp > .8) drive -= Math.sign(mean) * Math.min(1, Math.abs(mean) / 3) * (28 + locked * .017) * Math.abs(ratio); // engine braking

    /* wheels */
    const cs = Math.cos(this.steer), sn = Math.sin(this.steer), upOk = Y.y > .25; let grounded = 0, muSum = 0;
    for (const w of wheels) { // suspension length first, so axles can share roll stiffness
      a.copy(w.m).applyQuaternion(this.q).add(this.pos); w.pc = w.c; let need = -9;
      const hx = w.front ? Z.x * cs + X.x * sn : Z.x, hz = w.front ? Z.z * cs + X.z * sn : Z.z;
      for (let k = -2; k <= 2; k++) { const s = k * .13, gx = a.x + hx * s, gz = a.z + hz * s, g = this.ground(gx, gz) + bumpAt(gx, gz, w.surf.rough) + Math.sqrt(R * R - s * s); if (g > need) need = g; }
      need -= w.surf.sink * (1 + w.dig * .7); const c1 = upOk ? (need - a.y) / Y.y : -1; w.on = c1 > 0; w.c = clamp(c1, 0, TRAVEL + .03); if (!w.on) w.c = Math.max(0, w.pc - h * 3); w.over = c1 - w.c;
    }
    for (const w of wheels) {
      w.vy = DROOP + Math.min(w.c, TRAVEL); a.copy(w.m); a.y += w.c; a.applyQuaternion(this.q); // hub offset from the centre of mass
      w.p.copy(a).add(this.pos); const gx = w.p.x, gz = w.p.z, s = w.surf;
      const brakeT = this.brake * (w.front ? 3300 : 2100) * (sp > 2.5 && Math.abs(w.om * R) < sp * .78 ? .25 : 1) + (w.front ? 0 : clamp(ctl.hand) * 4200);
      const cp = clamp((mean - w.om) * 95, -1100, 1100), Tq = drive / 4 + cp;
      if (!w.on) { w.load = 0; w.slip = 0; w.lat = 0; let o = w.om + Tq * h / IW; o = move(o, 0, (brakeT + 6) * h / IW); w.om = clamp(o, -110, 110); w.ang += w.om * h; continue; }
      grounded++; muSum += s.mu;
      const E = .45, n = w.n; n.set(this.ground(gx - E, gz) - this.ground(gx + E, gz), 2 * E, this.ground(gx, gz - E) - this.ground(gx, gz + E)).normalize();
      const cv = (w.c - w.pc) / h, other = wheels[w.i ^ 1], stop = Math.max(0, w.c - (TRAVEL - .05)) + Math.max(0, w.over);
      let N = K * w.c + clamp(cv, -4, 4) * (cv > 0 ? C_IN : C_OUT) + ARB * (w.c - other.c) + stop * 210000; if (stop > .02 && cv > .8) this.thump = Math.max(this.thump, cv * .25);
      N = clamp(N, 0, 62000); w.load = N; b.copy(n).multiplyScalar(N); f.add(b); // contact point for torque is on the ground under the hub
      c.copy(a).addScaledVector(n, -R); t.add(e.crossVectors(c, b));
      /* tyre forces in the contact plane */
      d.copy(Z); if (w.front) d.multiplyScalar(cs).addScaledVector(X, sn); d.addScaledVector(n, -d.dot(n)).normalize(); b.crossVectors(n, d);
      e.crossVectors(this.w, c).add(this.v); const vx = e.dot(d), vy = e.dot(b), ref = Math.max(Math.abs(vx), Math.abs(w.om * R) * .6, 1.6);
      const sx = w.om * R - vx, kx = sx / ref / .11, ky = vy / ref / .15, sg = Math.hypot(kx, ky), mu = s.mu * lerp(1, .88, clamp((N - 6000) / 16000));
      const cur = sg < 1 ? sg * (1.5 - .5 * sg * sg) : lerp(1, s.slide, smooth(1, 5, sg)), F = mu * N * cur, kk = sg > 1e-5 ? F / sg : mu * N * 1.5, Kx = kk / (ref * .11), Ky = kk / (ref * .15);
      const rollT = s.roll * (1 + w.dig * 1.2) * N * R * clamp(Math.abs(w.om) * 2), ra = h * Kx * R * R / IW, pre = w.om + h / IW * (Tq + Kx * R * vx);
      let o = pre / (1 + ra); const br = h / IW * (brakeT + rollT) / (1 + ra); o = Math.abs(o) <= br ? 0 : o - Math.sign(o) * br; w.om = clamp(o, -110, 110); w.ang = (w.ang + w.om * h) % (Math.PI * 200);
      let fx = Kx * (w.om * R - vx), fy = -Ky * vy; const m1 = Math.hypot(fx, fy), mx = mu * N; if (m1 > mx) { fx *= mx / m1; fy *= mx / m1; }
      w.slip = w.om * R - vx; w.lat = vy; f.addScaledVector(d, fx).addScaledVector(b, fy);
      e.copy(d).multiplyScalar(fx).addScaledVector(b, fy); d.copy(c); d.addScaledVector(Y, .12); t.add(b.crossVectors(d, e)); // slightly raised: calms roll without hiding it
      w.dig = clamp(w.dig + h * (s.mud * clamp(Math.abs(w.slip) / 6) * .5 - (.12 + sp * .12)), 0, 1);
    }
    this.grounded = grounded; this.airT = grounded ? 0 : this.airT + h;

    /* air, water and buoyancy */
    this.depth = this.inRiver ? Math.max(0, this.level - (this.pos.y - COM)) : 0; const dp = Math.min(this.depth, 1.8);
    f.addScaledVector(this.v, -.72 * this.v.length());
    if (dp > .02) {
      const fl = (.8 + this.env.rise * 1.6) * clamp(1.15 - this.riv.d / this.riv.w), rx = this.v.x - this.riv.fx * fl, rz = this.v.z - this.riv.fz * fl, rs = Math.hypot(rx, rz), q = 520 * dp * 2.1;
      f.x -= rx * rs * q + rx * dp * 500; f.z -= rz * rs * q + rz * dp * 500; f.y += Math.max(0, dp - .42) * 16500 - this.v.y * dp * 2500; t.addScaledVector(this.w, -2400 * dp);
      if (dp > 1.05) this.condition = Math.max(0, this.condition - h * (dp - 1.05) * 9);
    }

    /* bodywork against the ground */
    for (const p of HULL) {
      a.copy(p).applyQuaternion(this.q); const wx = a.x + this.pos.x, wy = a.y + this.pos.y, wz = a.z + this.pos.z, g = this.ground(wx, wz), pen = g - wy; if (pen <= 0) continue;
      e.crossVectors(this.w, a).add(this.v); const E = .5; c.set(M.groundAt(wx - E, wz) - M.groundAt(wx + E, wz), 2 * E, M.groundAt(wx, wz - E) - M.groundAt(wx, wz + E)).normalize();
      const vn = e.dot(c), N = clamp(Math.min(pen, .35) * 95000 - vn * 5200, 0, 70000); if (vn < -2.2) { this.impact = Math.max(this.impact, -vn * .55); }
      b.copy(e).addScaledVector(c, -vn); const vt = b.length(); d.copy(c).multiplyScalar(N); if (vt > .01) d.addScaledVector(b, -Math.min(.5 * N, vt * 3500) / vt); f.add(d); t.add(b.crossVectors(a, d));
    }

    /* parked: stay exactly where we stopped */
    const idle = thr < .03 && !this.reverse && ctl.throttle < .03 && ctl.brake < .5 || ctl.hand > .5 && thr < .03;
    if (idle && grounded > 2 && this.v.length() < .28 && dp < .5) {
      this.hold ??= this.pos.clone(); a.subVectors(this.pos, this.hold); a.y = 0; const lim2 = muSum / grounded * MASS * G * .8; b.set(-a.x * 90000 - this.v.x * 14000, 0, -a.z * 90000 - this.v.z * 14000);
      if (b.length() > lim2) { b.setLength(lim2); if (a.length() > .15) this.hold = null; } f.add(b);
    } else this.hold = null;

    /* integrate */
    this.v.addScaledVector(f, h / MASS); this.qi.copy(this.q).invert(); a.copy(t).applyQuaternion(this.qi); b.copy(this.w).applyQuaternion(this.qi);
    a.x -= (I.z - I.y) * b.y * b.z; a.y -= (I.x - I.z) * b.z * b.x; a.z -= (I.y - I.x) * b.x * b.y; b.x += a.x / I.x * h; b.y += a.y / I.y * h; b.z += a.z / I.z * h; b.multiplyScalar(1 - h * .25);
    if (b.length() > 7) b.setLength(7); this.w.copy(b).applyQuaternion(this.q); this.collide(X, Z);
    this.pos.addScaledVector(this.v, h); const w = this.w, q = this.q, s = h * .5; q.set(q.x + s * (w.x * q.w + w.y * q.z - w.z * q.y), q.y + s * (w.y * q.w + w.z * q.x - w.x * q.z), q.z + s * (w.z * q.w + w.x * q.y - w.y * q.x), q.w - s * (w.x * q.x + w.y * q.y + w.z * q.z)).normalize();
    for (const k of ['x', 'z']) if (Math.abs(this.pos[k]) > 752) { this.pos[k] = Math.sign(this.pos[k]) * 752; this.v[k] = 0; }
    const low = this.ground(this.pos.x, this.pos.z) + .2; if (this.pos.y < low) { this.pos.y = low; this.v.y = Math.max(0, this.v.y); }
  }

  /** Trunks, boulders and walls: upright cylinders against the car's footprint. */
  collide(X, Z) {
    const lx = Math.hypot(X.x, X.z) || 1, lz = Math.hypot(Z.x, Z.z) || 1, ax = X.x / lx, az = X.z / lx, bx = Z.x / lz, bz = Z.z / lz, HX = .94, HZ = 2.2;
    for (const [x, z, r, top] of this.near) {
      if (this.pos.y - .45 > top) continue; const dx = x - this.pos.x, dz = z - this.pos.z, u = dx * ax + dz * az, v = dx * bx + dz * bz, cu = clamp(u, -HX, HX), cv = clamp(v, -HZ, HZ);
      let nu = cu - u, nv = cv - v, d = Math.hypot(nu, nv); if (d >= r) continue;
      if (d < 1e-4) { if (HX - Math.abs(u) < HZ - Math.abs(v)) { nu = -Math.sign(u) || 1; nv = 0; } else { nv = -Math.sign(v) || 1; nu = 0; } d = 0; } else { nu /= d; nv /= d; }
      const nx = nu * ax + nv * bx, nz = nu * az + nv * bz, rx = cu * ax + cv * bx, rz = cu * az + cv * bz, vx = this.v.x + this.w.y * rz, vz = this.v.z - this.w.y * rx, vn = vx * nx + vz * nz, k = rz * nx - rx * nz;
      this.pos.x += nx * (r - d) * .35; this.pos.z += nz * (r - d) * .35; if (vn >= 0) continue;
      const j = -vn * (vn < -2 ? 1.12 : 1) / (1 / MASS + k * k / I.y); this.v.x += nx * j / MASS; this.v.z += nz * j / MASS; this.w.y += k * j / I.y;
      const tx = -nz, tz = nx, vt = vx * tx + vz * tz, kt = rz * tx - rx * tz, jt = clamp(-vt / (1 / MASS + kt * kt / I.y), -.3 * j, .3 * j); this.v.x += tx * jt / MASS; this.v.z += tz * jt / MASS; this.w.y += kt * jt / I.y;
      this.impact = Math.max(this.impact, -vn);
    }
  }
  /** Hard hits wear the car; call once per frame. */
  wear() { if (this.impact > 2.5) this.condition = Math.max(0, this.condition - (this.impact - 2.5) * 1.9); return this.impact; }
  get upside() { return this.Y.y < .2; }
}
