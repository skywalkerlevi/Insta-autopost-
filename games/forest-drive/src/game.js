// Ties the systems together: one world, one car, one loop.
import * as T from 'three';
import * as M from './map.js';
import { U, LITE } from './shading.js';
import { LiteShadow, liteCar, noiseTexture } from './lite.js';
import { Terrain, makeMapTextures, mapU } from './terrain.js';
import { Forest, plant, solidsNear } from './forest.js';
import { Structures } from './structures.js';
import { DayNight, TIMES } from './dayNight.js';
import { Weather, RAIN } from './weather.js';
import { Water, Reflections } from './reflections.js';
import { buildVehicle, dirt, AX } from './vehicle.js';
import { VehiclePhysics } from './vehiclePhysics.js';
import { BodyDirt, KIND_NAME } from './mudPhysics.js';
import { Particles, Tracks, Air, makeBeams } from './effects.js';
import { Post } from './postProcessing.js';
import { CameraRig, VIEWS } from './camera.js';
import { Controls } from './controls.js';
import { mobileControls, dragLook } from './mobileControls.js';
import { GameAudio } from './audio.js';
import { UI, fmt } from './ui.js';
import { PRESETS, LITE_PRESETS, detect, Governor } from './performance.js';
import { assets, loadAssets } from './assets.js';
import { clamp, damp, smooth, move, mod, nextFrame } from './util.js';

const KEY = 'forest-drive-1', load = () => { try { return JSON.parse(localStorage.getItem(KEY)) ?? {}; } catch { return {}; } };

export class Game {
  constructor(canvas) {
    const s = load(), hw = detect(), ask = /#.*\b(light|full)\b/.exec(location.hash)?.[1] ?? s.engine ?? 'auto', P = this.presets = (LITE.on = ask === 'auto' ? hw.lite : ask === 'light') ? LITE_PRESETS : PRESETS;
    this.canvas = canvas; this.renderer = new T.WebGLRenderer({ canvas, antialias: LITE.on && s.gfx?.aa > 0, alpha: false, powerPreference: 'high-performance', stencil: false }); const r = this.renderer; r.shadowMap.enabled = !LITE.on; r.shadowMap.type = T.PCFShadowMap; r.shadowMap.autoUpdate = false; r.toneMapping = T.NoToneMapping; r.info.autoReset = false; r.setClearColor(0x000000, 1);
    const auto = hw.lite && !LITE.on ? 'low' : hw.preset; if (s.v !== 2) { if (LITE.on) delete s.preset, delete s.gfx; s.v = 2; } // older saves on phones were tuned for the full renderer
    this.save = { v: 2, engine: ask, preset: auto, gfx: { ...P[auto] }, adaptive: true, vol: { master: .8, engine: .8, environment: .8, music: .45 }, weather: 'auto', intensity: 'moderate', time: 'auto', sens: 1, lamps: 'auto', best: 0, places: [], trials: {}, ...s }; this.save.engine = ask; if (P[this.save.preset]) this.save.gfx = { ...P[this.save.preset] }; else this.save.gfx = { ...P[auto], ...this.save.gfx }; document.body.classList.toggle('lite', LITE.on);
    this.audio = new GameAudio(); this.ui = new UI(this); this.gov = new Governor(); this.state = 'loading'; this.dist = 0; this.lamps = false; this.trials = []; this.frame = 0; this.fade = 1; this.touch = matchMedia('(pointer: coarse)').matches; document.body.classList.toggle('touch', this.touch); addEventListener('touchstart', () => { if (!this.touch) { this.touch = true; document.body.classList.add('touch'); } }, { passive: true, once: true });
  }
  store() { try { localStorage.setItem(KEY, JSON.stringify(this.save)); } catch { /* private window: play without saving */ } }

  async init() {
    const L = (k, t) => this.ui.loading(k, t), scene = this.scene = new T.Scene(); await document.fonts?.load('700 40px "Saira Condensed"').catch(() => {});
    L(.02, 'Unpacking the forest'); await loadAssets(k => L(.02 + k * .23)); L(.25, 'Raising the hills'); await M.generate(k => L(.25 + k * .3)); L(.56, 'Planting trees'); await nextFrame(); await plant(k => L(.56 + k * .2)); makeMapTextures(); L(.78, 'Laying trails'); await nextFrame();
    if (LITE.on) U.tNz.value = noiseTexture(); this.sky = new DayNight(scene, this.renderer); this.weather = new Weather(); this.terrain = new Terrain(scene, assets); this.water = new Water(scene); this.reflect = new Reflections(this.renderer); await nextFrame(); this.built = new Structures(scene); L(.84, 'Growing undergrowth'); await nextFrame(); this.forest = new Forest(scene, this.renderer); L(.9, 'Checking tyre pressures'); await nextFrame();
    this.car = buildVehicle(); scene.add(this.car.root); if (LITE.on) liteCar(this.car, scene, dirt, AX); this.beams = makeBeams(this.car.body); this.ph = new VehiclePhysics(solidsNear); this.dirt = new BodyDirt(); this.parts = new Particles(scene); this.tracks = new Tracks(scene); this.air = new Air(scene); this.post = new Post(this.renderer); this.rig = new CameraRig(innerWidth / innerHeight); this.rig.sens = this.save.sens;
    this.makeTrials(); this.built.settle(); this.post.sky = this.sky; if (LITE.on) this.shadow = new LiteShadow(this.renderer, this.forest, this.built, this.car); this.ui.makeMap(); const on = { pause: () => this.togglePause(), camera: () => { const v = this.rig.next(); this.ui.toast(v, '', 700); this.audio.ui(); }, reset: () => this.reset(), lights: () => this.toggleLights(), map: () => { if (this.state === 'playing') { this.pause(); this.ui.open('map'); } } }; this.controls = new Controls(on); mobileControls(document.getElementById('touch'), this.controls, on); dragLook(this.canvas, this.rig, () => this.state === 'playing');
    this.pos = new T.Vector3(); this.quat = new T.Quaternion(); this.sun2 = new T.Vector2(); this.tmp = new T.Vector3(); this.audio.vol = { ...this.save.vol }; this.weather.intensity = this.save.intensity; this.weather.set(this.save.weather); if (this.save.weather !== 'auto') this.weather.settle(this.save.weather, this.save.weather === 'rainy' ? .8 : .12); this.sky.setMode(this.save.time); if (TIMES[this.save.time]) this.sky.hour = TIMES[this.save.time];
    this.applyGraphics(); this.spawn(); addEventListener('resize', () => this.size()); document.addEventListener('visibilitychange', () => { if (document.hidden) { if (this.state === 'playing') this.pause(); this.audio.silence(true); } else this.audio.silence(this.state === 'paused'); });
    L(.95, 'Letting the light in'); await nextFrame(); this.state = 'menu'; this.tick(1 / 60); this.renderer.compile(scene, this.rig.cam); this.tick(1 / 60); if (LITE.on) this.probe(); L(1); document.body.classList.remove('loading'); this.ui.mode('menu'); this.renderer.info.reset();
  }

  /* ---- graphics ---- */
  /** Time a few finished frames before play starts, so a slow phone begins at a size it can hold. */
  probe() {
    this.gov.reset(); if (!this.save.adaptive) return; const gl = this.renderer.getContext(), px = new Uint8Array(4); let best = 1e9; for (let i = 0; i < 5; i++) { const t = performance.now(); this.tick(1 / 60); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px); if (i > 1) best = Math.min(best, performance.now() - t); }
    this.probed = best; const want = 800 / (this.save.gfx.fps ?? 30); if (best > want) { this.gov.k = clamp(Math.sqrt(want / best), .6, 1); this.size(); }
  }
  setEngine(v) { this.save.engine = v; this.save.preset = 'x'; delete this.save.gfx; const s = JSON.stringify({ ...this.save, preset: undefined }); let ok = false; try { localStorage.setItem(KEY, s); ok = localStorage.getItem(KEY) === s; } catch { /* no storage */ } if (!ok) history.replaceState(null, '', '#' + v); location.reload(); }
  applyGraphics() {
    const q = this.save.gfx; if (LITE.on) { this.shadow.setQuality(q.shadows); this.car.glow(q.bloom ? .85 + q.bloomAmount * .4 : .7); this.gov.k = 1; this.gov.trim = 0; this.gov.reset(); }
     this.terrain.setQuality(q); this.forest.setQuality(q); this.sky.setQuality(q); this.reflect.setQuality(q.reflections); this.parts.setQuality(q.particles); this.air.setQuality(q.rain); U.uFogQ.value = LITE.on ? Math.min(1, q.fog) : q.fog; this.gov.on = this.save.adaptive; this.post.setQuality({ bloom: q.bloom, bloomAmount: q.bloomAmount, rays: q.fog === 2, aa: q.aa, grade: q.grade, grain: q.grain }); this.beamsOn = LITE.on ? q.fog > 0 : q.fog === 1; this.shadowEvery = [1, 2, 2, 1][q.shadows]; this.w = 0; this.size(); this.store(); this.forest.last.set(1e9, 0, 0); this.shadowDirty = true;
  }
  size() {
    const w = innerWidth, h = innerHeight, dpr = LITE.on ? Math.min(devicePixelRatio || 1, Math.sqrt(420000 / (w * h))) : Math.min(devicePixelRatio || 1, this.touch ? 1.5 : 2), k = this.save.gfx.scale * this.gov.k * dpr, W = Math.max(320, Math.round(w * k / 8) * 8), HH = Math.max(180, Math.round(h * k / 8) * 8); if (W === this.w && HH === this.hh) return; this.w = W; this.hh = HH; this.renderer.setPixelRatio(1); this.renderer.setSize(W, HH, false); this.post.resize(W, HH); this.rig.cam.aspect = w / h; this.rig.cam.updateProjectionMatrix();
  }

  /* ---- flow ---- */
  spawn() { const p = M.ROADS[0].path, i = 14, a = p[i], b = p[i + 1]; this.ph.place(a[0], a[1], Math.atan2(b[0] - a[0], b[1] - a[1])); this.ph.condition = 100; this.dist = 0; this.dirt.v = .12; this.tracks.clear(); this.trial = null; this.rig.jump(); this.car.lights(false, false, false, 0, 1); this.lastSafe = null; }
  start() { this.audio.start().then(() => { this.audio.setVol(this.save.vol); this.audio.silence(false); }); if (this.touch) { const e = document.documentElement; e.requestFullscreen?.().then(() => screen.orientation?.lock?.('landscape')).catch(() => {}); } this.fade = 1; this.spawn(); this.state = 'playing'; this.controls.active = true; this.controls.clear(); this.ui.mode('playing'); this.ui.toast('Free drive', this.touch ? 'Go anywhere. Trail gates start optional challenges.' : 'WASD or arrows to drive. Go anywhere.', 3400); }
  pause() { if (this.state !== 'playing') return; this.state = 'paused'; this.controls.active = false; this.controls.clear(); this.audio.silence(true); this.bank(); this.ui.mode('paused'); }
  resume() { if (this.state !== 'paused') return; this.state = 'playing'; this.controls.active = true; this.controls.clear(); this.audio.silence(false); this.audio.start(); this.ui.mode('playing'); }
  togglePause() { if (this.state === 'playing') this.pause(); else if (this.state === 'paused') { if (document.body.classList.contains('panel')) this.ui.close(); else this.resume(); } else if (this.state === 'menu') this.ui.close(); }
  restart() { this.bank(); this.fade = 1; this.spawn(); this.state = 'paused'; this.resume(); this.ui.toast('New drive', '', 1500); }
  quit() { this.bank(); this.ui.close(); this.fade = 1; this.spawn(); this.state = 'menu'; this.controls.active = false; this.audio.silence(false); this.ui.mode('menu'); }
  bank() { if (this.dist > this.save.best) this.save.best = Math.round(this.dist); this.store(); }
  toggleLights() { this.lamps = !this.lampsNow; this.manual = 1; this.audio.switch(); this.lampHour = this.sky.night > .5; }

  /** Back on the nearest trail, or to the last checkpoint during a challenge. */
  reset() {
    if (this.state !== 'playing') return; const p = this.ph.pos; let best = 1e9, at = null; const T2 = this.trial;
    if (T2) { const c = T2.def.pts[Math.max(0, T2.i - 1)]; at = [c.x, c.z, c.yaw]; } else for (const r of M.ROADS) for (let i = 0; i < r.path.length - 1; i += 2) { const q = r.path[i], d = (q[0] - p.x) ** 2 + (q[1] - p.z) ** 2; if (d < best && M.riverAt(q[0], q[1], this.rv ??= {}).d > this.rv.w + 7) { best = d; const n = r.path[i + 1], y = Math.atan2(n[0] - q[0], n[1] - q[1]), f = this.ph.Z; at = [q[0], q[1], f.x * Math.sin(y) + f.z * Math.cos(y) < 0 ? y + Math.PI : y]; } }
    this.ph.place(...at); this.fade = .9; this.rig.jump(); this.flip = 0; this.audio.ui(2);
  }

  /* ---- optional challenges ---- */
  makeTrials() {
    const defs = [['ridge', 'Ridge Climb', 14, -8, 58], ['bog', 'Mud Run', 14, -12, 66], ['ford', 'River Loop', 14, -14, 74]];
    this.trials = defs.map(([id, name, i0, i1, gold]) => { const r = M.ROADS.find(q => q.id === id), n = r.path.length, a = i0, b = n - 1 + i1, k = Math.round((b - a) / 45), pts = []; for (let j = 0; j <= k; j++) { const i = Math.round(a + (b - a) * j / k), p = r.path[i], q = r.path[i + 1]; pts.push({ x: p[0], z: p[1], yaw: Math.atan2(q[0] - p[0], q[1] - p[1]) }); } this.built.gate(pts[0].x, pts[0].z, pts[0].yaw, name, r.hw); this.built.gate(pts[k].x, pts[k].z, pts[k].yaw, 'Finish', r.hw); return { id, name, gold, silver: gold * 1.35, bronze: gold * 1.9, pts, start: [pts[0].x, pts[0].z], hw: r.hw }; });
    const g = new T.Group(), ring = new T.Mesh(new T.TorusGeometry(.62, .07, 10, 40), new T.MeshBasicMaterial({ color: new T.Color(2.6, 1.15, .22) })), pole = s => { const m = new T.Mesh(new T.CylinderGeometry(.05, .05, 2.6, 8), this.built.white); m.position.set(s, 1.2, 0); m.castShadow = true; const b = new T.Mesh(new T.CylinderGeometry(.054, .054, .5, 8), this.built.red); b.position.set(s, 2, 0); g.add(m, b); return [m, b]; }; ring.position.y = 3.1; ring.name = 'ring'; g.add(ring); this.poles = [pole(3), pole(-3)]; g.visible = false; this.marker = g; this.scene.add(g);
  }
  medal(t, s) { return s <= t.gold ? 'gold' : s <= t.silver ? 'silver' : s <= t.bronze ? 'bronze' : 'finished'; }
  challenge(dt) {
    const p = this.ph.pos, t = this.trial;
    if (!t) { this.marker.visible = false; for (const d of this.trials) { const a = d.pts[0], dx = p.x - a.x, dz = p.z - a.z, f = dx * Math.sin(a.yaw) + dz * Math.cos(a.yaw), s = Math.abs(dx * Math.cos(a.yaw) - dz * Math.sin(a.yaw)); const was = d.f ?? 0; d.f = f; if (s < d.hw + 1 && was < 0 && f >= 0 && f < 3 && this.ph.speed > 1) { this.trial = { def: d, i: 1, t: 0 }; this.ui.toast(d.name, `Gold ${fmt(d.gold)}. Follow the rings.`); this.audio.chime(1); } } return; }
    t.t += dt; const c = t.def.pts[t.i], dx = p.x - c.x, dz = p.z - c.z, d = Math.hypot(dx, dz), m = this.marker; m.visible = t.i < t.def.pts.length - 1; if (t.i !== t.shown) { t.shown = t.i; m.position.set(c.x, M.groundAt(c.x, c.z), c.z); m.rotation.y = c.yaw; const w = t.def.hw + .5; this.poles.forEach((q, i) => { const s = (i ? -1 : 1) * w, y = M.groundAt(c.x + Math.cos(c.yaw) * s, c.z - Math.sin(c.yaw) * s) - m.position.y; q[0].position.set(s, 1.2 + y, 0); q[1].position.set(s, 2 + y, 0); }); } m.children[0].rotation.y += dt * 1.6; m.children[0].position.y = 3.1 + Math.sin(U.uTime.value * 2.2) * .12;
    if (d < t.def.hw + 2.6) { t.i++; if (t.i >= t.def.pts.length) { const s = Math.round(t.t * 10) / 10, old = this.save.trials[t.def.id], best = !old || s < old; if (best) this.save.trials[t.def.id] = s; this.store(); const k = this.medal(t.def, s); this.ui.toast(`${fmt(s)}${k === 'finished' ? '' : `, ${k}`}`, best ? `New best on ${t.def.name}` : `Best ${fmt(old)}`, 4200); this.audio.chime(3); this.trial = null; } else this.audio.chime(0); return; }
    if (d > 110 || t.t > 600) { this.ui.toast('Challenge left', 'Back to free driving.', 1800); this.trial = null; }
  }
  explore(dt) {
    const p = this.ph.pos, cur = M.PLACES.find(q => Math.hypot(q.x - p.x, q.z - p.z) < (q.camp ? 21 : 17)); if (cur && !this.save.places.includes(cur.id)) { this.save.places.push(cur.id); this.store(); this.ui.toast(cur.name, `Found ${this.save.places.length} of ${M.PLACES.length} places`); this.audio.chime(2); }
    if (cur?.camp && Math.abs(this.ph.speed) < 1 && this.ph.condition < 100) { this.ph.condition = Math.min(100, this.ph.condition + dt * 16); this.repairing = true; if (this.ph.condition === 100) this.ui.toast('Repaired', '', 1400); } else this.repairing = false; if (cur?.camp && Math.abs(this.ph.speed) < 1) this.dirt.v = Math.max(.05, this.dirt.v - dt * .06);
  }

  /* ---- one frame ---- */
  tick(dt) {
    const { ph, sky, weather: wx, rig, car, save } = this, playing = this.state === 'playing', live = this.state !== 'paused'; this.frame++; if (live) U.uTime.value += dt; const wt = live ? dt : 0;
    wx.update(wt, sky.hour); ph.env.wet = wx.wet; ph.env.water = wx.water; ph.env.rise = wx.rise;
    const ctl = this.controls.read(dt); if (live) { ph.update(dt, ctl); const hit = ph.wear(); if (hit > 1.6) { this.audio.impact(hit); rig.kick(clamp(hit / 14)); } else if (ph.thump > .3) { this.audio.impact(ph.thump * 2.2); rig.kick(ph.thump * .12); } }
    ph.shown(this.pos, this.quat); car.pose({ ...ph, pos: this.pos, q: this.quat, comY: ph.comY, wheels: ph.wheels, steer: ph.steer, speed: ph.speed, rpm: ph.rpm, gearName: ph.gearName }, dt); U.uCar.value.copy(this.pos); if (playing) this.dist += Math.abs(ph.speed) * dt * (ph.grounded ? 1 : 0);
    /* cameras */
    if (this.state === 'menu') rig.menu(dt, this.pos); else if (live) rig.update(dt, ph, this.pos, this.quat, car.eye); const cam = rig.cam; cam.updateMatrixWorld(); U.uCam.value.copy(cam.position); const inside = rig.view === 2 && this.state !== 'menu'; if (inside !== this.wasIn) { this.wasIn = inside; car.inside(inside); }
    sky.update(wt, wx, this.pos, save.gfx.preset === 0 ? 6 : 2.5); this.water.u.uZenith.value.copy(sky.u.uZen.value); this.water.u.uCarV.value = ph.depth > .1 ? clamp(Math.abs(ph.speed) / 6) : 0; U.uFogBase.value = damp(U.uFogBase.value || this.pos.y, this.pos.y - 1.5, .5, dt);
    /* lights */
    const dark = Math.max(sky.night, wx.kind === 'foggy' && wx.mist > .015 ? .4 : 0, wx.rain * .3); if (this.manual && (sky.night > .5) !== this.lampHour) this.manual = 0; this.lampsNow = this.state === 'menu' ? dark > .28 : save.lamps === 'auto' && !this.manual ? dark > .28 : this.lamps; car.lights(this.lampsNow, ph.brake > .05 && !(ph.reverse && ph.brake < .05) || ctl.hand > .5 && playing, ph.reverse, Math.max(sky.night, dark * .6), dt); this.beams.u.uA.value = this.beamsOn && this.lampsNow && !inside ? Math.min(.2, .018 + U.uMist.value * 3.4) * sky.night : 0; this.beams.visible = this.beams.u.uA.value > .002;
    dirt.uMud.value = this.dirt.update(wt, ph, wx.rain); this.built.update(sky.night);
    /* world detail */
    this.terrain.update(cam); this.forest.update(cam, this.pos, dt); if (live) { this.parts.wheels(dt, ph, [.45, .8, 1.25][save.gfx.preset], wx.rain); this.tracks.update(ph); const wet = ph.depth > .22 && Math.abs(ph.speed) > 2.5; if (wet && !this.wasWet) { this.parts.splash(this.pos, ph.v, ph.level, 26 * [.5, 1, 1.6][save.gfx.preset] | 0); this.audio.splash(clamp(Math.abs(ph.speed) / 14)); } this.wasWet = ph.depth > .16; } this.parts.flush(); this.air.update(wx.rain, sky.night, 1 - wx.overcast, car.root.matrixWorld, ph.v);
    if (playing) { this.challenge(dt); this.explore(dt); this.flip = ph.upside && ph.v.length() < 2 ? (this.flip ?? 0) + dt : 0; const R = this.touch ? 'Tap reset' : 'Press R'; this.ui.hint(this.flip > 1.2 ? `${R} to put the car back on its wheels` : this.repairing ? 'Repairing' : this.stuck(dt) ? `Stuck? ${R} to return to the trail` : ph.depth > 1.05 ? 'Too deep. The engine is taking on water' : ph.condition < 20 && !this.trial ? 'Damaged. Repair at a camp shown on the map' : ''); if (this.dist > save.best && this.dist - (this.banked ?? 0) > 250) { this.banked = this.dist; this.bank(); } }
    /* sound */
    if (this.audio.ready && this.state !== 'paused') { const rv = ph.riv, i = inside; this.audio.update(dt, { ph, driving: playing, inside: i, rain: wx.rain, wind: wx.wind, night: sky.night, morning: sky.morning, river: clamp(1 - (rv.d - rv.w) / 70), overcast: wx.overcast, forest: .35 + .65 * M.canopyAt(this.pos.x, this.pos.z), high: clamp((this.pos.y - 50) / 60) }); if (wx.thunder) setTimeout(() => this.audio.thunder(.5 + Math.random() * .5), wx.thunder * 1000); }
    if (playing) { const f = ph.Z, z = M.zoneAt(this.pos.x, this.pos.z), h = sky.hour, g = ph.wheels.find(w => w.on); this.ui.update(dt, { zone: M.ZONES[z].name, clock: `${String(h | 0).padStart(2, '0')}:${String((h % 1 * 60) | 0).padStart(2, '0')}`, surf: ph.depth > .15 ? 'Water' : g ? (g.surf.wet > .6 && g.surf.kind < 3 ? `Wet ${KIND_NAME[g.surf.kind].toLowerCase()}` : KIND_NAME[g.surf.kind]) : 'Airborne', lamps: this.lampsNow, heading: Math.atan2(f.x, -f.z), trial: this.trial && { t: this.trial.t, i: this.trial.i, n: this.trial.def.pts.length - 1, next: [this.trial.def.pts[this.trial.i].x, this.trial.def.pts[this.trial.i].z] } }); }
    this.draw(dt, inside);
  }
  stuck(dt) { const c = this.controls.out, w = Math.abs(this.ph.speed) < .7 && Math.max(c.throttle, c.brake) > .5; this.sk = w ? (this.sk ?? 0) + dt : 0; return this.sk > 3.5; }

  draw(dt, inside) {
    const { renderer: r, scene, sky, weather: wx, reflect, ph } = this, cam = this.rig.cam, sh = r.shadowMap; r.info.reset(); if (sky.light.castShadow && (this.shadowDirty || this.frame % this.shadowEvery === 0)) { sh.needsUpdate = true; this.shadowDirty = false; }
    if (LITE.on) this.shadow.update(dt, this.pos, cam, this.car.root);
    const nearPud = wx.water > .3 ? 1 : 0; reflect.pick(this.pos, cam, ph.riv, wx.rise, nearPud); this.hidden ??= [this.water.mesh, this.tracks.mesh, this.parts.mesh, this.air.rain, this.air.drops, this.air.hits, this.air.motes, ...this.forest.fields.map(f => f.mesh), ...(LITE.on ? this.forest.sets.flatMap(s => Object.values(s).flat()) : [])]; if (reflect.v && this.state !== 'paused') { if (sh.needsUpdate) { sh.needsUpdate = false; this.wantShadow = true; } reflect.render(scene, cam, this.hidden, cam.aspect); if (this.wantShadow) { sh.needsUpdate = true; this.wantShadow = false; } }
    this.post.grade(dt, wx.kind, sky); const s = this.tmp.copy(U.uSunDir.value).multiplyScalar(4000).add(cam.position).project(cam), front = s.z < 1 && Math.abs(s.x) < 1.5 && Math.abs(s.y) < 1.5; this.sun2.set(s.x * .5 + .5, s.y * .5 + .5); const day = sky.s.sunI > .5 ? 1 : 0; this.fade = Math.max(0, this.fade - dt * 1.9); this.lens = damp(this.lens ?? 0, inside ? 0 : wx.rain * .55, .6, dt);
    this.post.render(scene, cam, { exposure: sky.exposure, sun: front ? this.sun2 : null, rayK: day * (1 - wx.overcast) * clamp(.35 + U.uMist.value * 16) * .62, lens: this.save.gfx.preset ? this.lens : 0, fade: clamp(this.fade) });
  }
  loop(now) {
    if (LITE.on) { // hold an even pace: every second refresh at 30, never a mix of long and short frames
      const fps = this.save.gfx.fps ?? 30, ms = now - (this.prev ?? now - 40); if (ms < 1000 / fps - 5) return; this.prev = now; this.tick(clamp(ms / 1000, .001, .07)); if (!document.hidden) { const t = this.gov.trim; if (this.gov.phone(ms, fps)) { if (this.gov.trim !== t) this.forest.setTrim(this.gov.trim); this.size(); } } return;
    }
    const raw = now - (this.prev ?? now); this.prev = now; if (raw <= 0) return; this.tick(clamp(raw / 1000, .001, .07)); const k = this.gov.k; if (!document.hidden && this.gov.update(raw, this.touch) !== k) this.size();
  }
}
