/**
 * Tells Bing (and the other IndexNow engines) which URLs changed.
 * Run after a deploy: `npm run indexnow` — reads the live sitemap, so it only
 * ever announces pages that are really published. Google doesn't use IndexNow.
 */
import { readdirSync, readFileSync } from 'node:fs';

const host = 'nexusbpo.net';
const file = readdirSync('public').find((name) => /^[0-9a-f]{32}\.txt$/.test(name));
if (!file) throw new Error('IndexNow key file is missing from public/');
const key = readFileSync(`public/${file}`, 'utf8').trim();

const live = await fetch(`https://${host}/${file}`);
if (!live.ok || (await live.text()).trim() !== key) throw new Error('The key file is not published yet: deploy first');

const sitemap = await (await fetch(`https://${host}/sitemap.xml`)).text();
const urlList = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, url]) => url);

const response = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host, key, keyLocation: `https://${host}/${file}`, urlList }),
});
console.log(`IndexNow: ${response.status} for ${urlList.length} URLs`);
if (!response.ok) process.exit(1);
