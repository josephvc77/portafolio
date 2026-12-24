/**
 * Renders the share images (og-es, og-en) and the raster icons with headless Chrome.
 * Only needed when the brand or the headline changes: `node scripts/brand-images.mjs`.
 */
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';

const CHROME = process.env.CHROME_PATH ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const dir = mkdtempSync(join(tmpdir(), 'nexus-img-'));

const shoot = (name, html, width, height, transparent = false) => {
  const page = join(dir, `${name}.html`);
  writeFileSync(page, html);
  execFileSync(CHROME, [
    '--headless=new', '--hide-scrollbars', '--force-device-scale-factor=1', '--virtual-time-budget=4000',
    ...(transparent ? ['--default-background-color=00000000'] : []),
    `--user-data-dir=${join(dir, 'profile')}`, `--window-size=${width},${height}`,
    `--screenshot=${resolve('public', `${name}.png`)}`, `file://${page}`,
  ], { stdio: 'ignore' });
  console.log(`public/${name}.png`);
};

const COPY = {
  es: { eyebrow: 'Programadores full stack · México', title: 'Páginas web, sistemas y apps', accent: 'a la medida.', nodes: ['Diseño', 'Frontend', 'Backend', 'Tu negocio en línea'] },
  en: { eyebrow: 'Full-stack developers · Mexico', title: 'Custom websites, systems', accent: 'and apps.', nodes: ['Design', 'Frontend', 'Backend', 'Your business online'] },
};

const og = ({ eyebrow, title, accent, nodes }) => `<!doctype html><meta charset="utf-8">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Geist:wght@400..600&family=Geist+Mono:wght@400..500&display=block">
<style>
*{margin:0;box-sizing:border-box}
body{width:1200px;height:630px;overflow:hidden;background:radial-gradient(ellipse 70% 80% at 85% 10%,rgb(91 147 255/.2),transparent 70%),#0b0c0f;color:#eef1f5;font-family:Geist,sans-serif;position:relative}
body::before{content:'';position:absolute;inset:0;background-image:linear-gradient(rgb(232 236 242/.07) 1px,transparent 1px),linear-gradient(90deg,rgb(232 236 242/.07) 1px,transparent 1px);background-size:70px 70px;mask-image:radial-gradient(ellipse at 60% 30%,#000 20%,transparent 80%)}
main{position:absolute;inset:64px 70px;display:grid;grid-template-rows:auto 1fr auto}
.brand{display:flex;align-items:center;gap:16px;font:500 28px 'Geist Mono',monospace}
.brand i{width:18px;height:18px;border:3px solid #5b93ff;border-radius:3px;transform:rotate(45deg)}
h1{align-self:center;max-width:690px;font-size:78px;font-weight:500;line-height:1.02;letter-spacing:-.045em}
h1 em{display:block;font-style:normal;color:#5b93ff}
footer{display:flex;justify-content:space-between;padding-top:22px;border-top:1px solid rgb(232 236 242/.16);font:400 22px 'Geist Mono',monospace;color:#a3aab6}
ol{position:absolute;right:0;top:112px;width:300px;list-style:none;padding:0;display:grid;gap:26px;font:400 20px 'Geist Mono',monospace}
li{position:relative;padding:17px 20px;border:1px solid rgb(232 236 242/.18);border-radius:12px;background:#14171d;color:#a3aab6}
li+li::before{content:'';position:absolute;left:36px;top:-27px;height:26px;width:2px;background:#5b93ff}
li:last-child{border-color:#ffb44d;color:#ffb44d}
</style><main><p class="brand"><i></i>nexusBPO</p><h1>${title} <em>${accent}</em></h1><footer><span>${eyebrow}</span><span>nexusbpo.net</span></footer><ol>${nodes.map((n) => `<li>${n}</li>`).join('')}</ol></main>`;

const svg = readFileSync('public/favicon.svg', 'utf8');
// Apple rounds the corners itself: it needs a full-bleed square.
const icon = (size, square) => `<!doctype html><style>*{margin:0}svg{display:block;width:${size}px;height:${size}px}</style>${square ? svg.replace(' rx="8"', '') : svg}`;

shoot('og-es', og(COPY.es), 1200, 630);
shoot('og-en', og(COPY.en), 1200, 630);
shoot('icon-512', icon(512, true), 512, 512);
shoot('apple-touch-icon', icon(180, true), 180, 180);
shoot('favicon-96', icon(96, false), 96, 96, true);
