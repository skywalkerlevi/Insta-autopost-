import { Game } from './game.js';

const fail = (t, d) => { const l = document.getElementById('load'); document.body.classList.add('loading'); l.querySelector('.bar').remove(); document.getElementById('loadText').textContent = t; console.error(d); };
const canvas = document.getElementById('view');
let game; try { game = new Game(canvas); } catch (e) { fail('This browser could not start WebGL 2. Try a current version of Chrome, Edge, Firefox or Safari.', e); }
if (game) {
  canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); fail('The graphics driver stopped. Reload the page to carry on.', 'context lost'); });
  game.init().then(() => { if (location.hash === '#test') { window.fd = game; return; } game.renderer.setAnimationLoop(t => game.loop(t)); }).catch(e => fail('Something went wrong while loading. Reload the page to try again.', e));
}
