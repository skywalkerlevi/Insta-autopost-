// Big on-screen pedals. Each finger is tracked on its own, and sliding from one
// steering button to the other works without lifting.
export function mobileControls(root, controls, on) {
  const hold = new Map(), btns = [...root.querySelectorAll('[data-hold]')], refresh = () => { const live = new Set(hold.values()); btns.forEach(b => { const d = live.has(b); b.classList.toggle('down', d); controls.touch[b.dataset.hold] = d; }); };
  const at = e => { let best = null, bd = 34; for (const b of btns) { const r = b.getBoundingClientRect(), d = Math.hypot(Math.max(r.left - e.clientX, 0, e.clientX - r.right), Math.max(r.top - e.clientY, 0, e.clientY - r.bottom)); if (d < bd) { bd = d; best = b; } } return best; };
  root.addEventListener('pointerdown', e => { const b = e.target.closest('[data-hold]'); if (!b) return; e.preventDefault(); try { b.setPointerCapture(e.pointerId); } catch { /* synthetic pointer */ } hold.set(e.pointerId, b); navigator.vibrate?.(8); refresh(); });
  root.addEventListener('pointermove', e => { const c = hold.get(e.pointerId); if (!c) return; const b = at(e); if (b && b !== c && b.dataset.group && b.dataset.group === c.dataset.group) { hold.set(e.pointerId, b); refresh(); } });
  for (const t of ['pointerup', 'pointercancel', 'lostpointercapture']) root.addEventListener(t, e => { if (hold.delete(e.pointerId)) refresh(); });
  root.querySelectorAll('[data-tap]').forEach(b => b.addEventListener('pointerdown', e => { e.preventDefault(); b.classList.add('down'); setTimeout(() => b.classList.remove('down'), 140); on[b.dataset.tap](); }));
  root.addEventListener('contextmenu', e => e.preventDefault()); controls.onclear = () => { hold.clear(); refresh(); };
}
/** Drag anywhere else to look around. */
export function dragLook(el, rig, enabled) {
  let id = null, x = 0, y = 0; el.addEventListener('pointerdown', e => { if (!enabled() || id !== null) return; id = e.pointerId; x = e.clientX; y = e.clientY; }); addEventListener('pointermove', e => { if (e.pointerId !== id) return; rig.drag(e.clientX - x, e.clientY - y); x = e.clientX; y = e.clientY; }); for (const t of ['pointerup', 'pointercancel']) addEventListener(t, e => { if (e.pointerId === id) id = null; });
}
