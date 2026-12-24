/** Checks every built page: `npm run build && npm run check:seo`. Fails on anything a crawler would trip over. */
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const DIST = 'dist';
const SITE = 'https://nexusbpo.net';
const walk = (dir) => readdirSync(dir).flatMap((name) => { const path = join(dir, name); return statSync(path).isDirectory() ? walk(path) : [path]; });
const decode = (text) => text.replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');

const errors = [];
const files = walk(DIST).filter((file) => file.endsWith('.html'));
const pages = new Map();
const seen = { title: new Map(), description: new Map() };
for (const file of files) pages.set(`/${relative(DIST, file).replace(/index\.html$/, '')}`, readFileSync(file, 'utf8'));

const sitemap = readFileSync(join(DIST, 'sitemap.xml'), 'utf8');
const listed = new Set([...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, url]) => url.replace(SITE, '')));

for (const [path, page] of pages) {
  const fail = (message) => errors.push(`${path}: ${message}`);
  const one = (pattern, name) => { const found = [...page.matchAll(pattern)]; if (found.length !== 1) fail(`${found.length} × ${name}`); return found[0] ? decode(found[0][1]) : ''; };
  const title = one(/<title>([^<]*)<\/title>/g, 'title');
  const description = one(/<meta name="description" content="([^"]*)"/g, 'description');
  one(/<h1[^>]*>([\s\S]*?)<\/h1>/g, 'h1');
  const error = path === '/404.html';

  if (!error) {
    if (title.length > 72) fail(`title has ${title.length} characters`);
    if (description.length < 70 || description.length > 165) fail(`description has ${description.length} characters`);
    if (one(/<link rel="canonical" href="([^"]*)"/g, 'canonical') !== SITE + path) fail('canonical points elsewhere');
    if (!listed.has(path)) fail('missing from the sitemap');
    for (const kind of ['title', 'description']) {
      const value = kind === 'title' ? title : description;
      if (seen[kind].has(value)) fail(`same ${kind} as ${seen[kind].get(value)}`);
      seen[kind].set(value, path);
    }
    // hreflang must be reciprocal, otherwise Google ignores it.
    const alternates = [...page.matchAll(/hreflang="(es|en|x-default)" href="(https[^"]*)"/g)].map(([, , url]) => url.replace(SITE, ''));
    for (const other of alternates) if (!pages.get(other)?.includes(`href="${SITE}${path}"`)) fail(`hreflang to ${other} is not returned`);
  }

  for (const [, json] of page.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) try { JSON.parse(json); } catch { fail('invalid JSON-LD'); }
  if (/<!--\/?app-/.test(page) || page.includes('undefined')) fail('leftover markers or undefined values');

  for (const [, raw] of page.matchAll(/(?:href|src|poster)="([^"]+)"/g)) {
    const url = decode(raw);
    if (!url.startsWith('/') && !url.startsWith('#')) continue;
    const [target, hash] = url.split('#');
    const destination = target || path;
    const html = pages.get(destination);
    if (!html && !existsSync(join(DIST, destination))) fail(`broken link ${url}`);
    if (hash && html && !html.includes(`id="${hash}"`)) fail(`missing anchor ${url}`);
  }
}
for (const url of listed) if (!pages.has(url)) errors.push(`sitemap lists a page that was not built: ${url}`);

console.log(`${pages.size} pages, ${listed.size} in the sitemap, ${errors.length} problems`);
if (errors.length) { console.error(errors.join('\n')); process.exit(1); }
