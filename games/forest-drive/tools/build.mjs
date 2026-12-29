// Bundles src/ to game.js and embeds every texture, mesh and font in assets.js,
// so the finished game is four plain files that also run from disk.
import { build } from 'esbuild';
import fs from 'node:fs'; import path from 'node:path'; import http from 'node:http'; import { fileURLToPath } from 'node:url';
const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..'), b64 = f => fs.readFileSync(path.join(root, f)).toString('base64');
await build({ entryPoints: [path.join(root, 'src/main.js')], bundle: true, format: 'iife', minify: true, target: 'es2022', outfile: path.join(root, 'game.js'), legalComments: 'none', logLevel: 'warning' });
const tex = Object.fromEntries(fs.readdirSync(path.join(root, 'assets/textures')).filter(f => f.endsWith('.webp')).map(f => [f.slice(0, -5), `data:image/webp;base64,${b64('assets/textures/' + f)}`]));
const font = w => `@font-face{font-family:"Saira Condensed";font-weight:${w};font-display:block;src:url(data:font/woff2;base64,${b64(`assets/fonts/saira-condensed-latin-${w}-normal.woff2`)}) format("woff2")}`;
const out = `window.FD_ASSETS=${JSON.stringify({ tex, meta: JSON.parse(fs.readFileSync(path.join(root, 'assets/models/nature.json'), 'utf8')), bin: b64('assets/models/nature.bin') })};(()=>{const s=document.createElement("style");s.textContent=${JSON.stringify(font(500) + font(700))};document.head.append(s)})();`;
fs.writeFileSync(path.join(root, 'assets.js'), out); console.log(`game.js ${(fs.statSync(path.join(root, 'game.js')).size / 1e6).toFixed(2)} MB, assets.js ${(out.length / 1e6).toFixed(2)} MB`);
if (process.argv.includes('--serve')) { const T = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css' }; http.createServer((q, s) => { const f = path.normalize(path.join(root, decodeURIComponent(new URL(q.url, 'http://x').pathname))); if (!f.startsWith(root)) return s.writeHead(403).end(); fs.readFile(f.endsWith(path.sep) || f === root ? path.join(f, 'index.html') : f, (e, d) => e ? s.writeHead(404).end() : s.writeHead(200, { 'content-type': T[path.extname(f) || '.html'] ?? 'application/octet-stream' }).end(d)); }).listen(5173, '127.0.0.1', () => console.log('http://localhost:5173')); }
