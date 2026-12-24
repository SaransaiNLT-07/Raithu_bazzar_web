/**
 * Writes real HTML for every public page, so search engines and link previews see the content
 * without running JavaScript. Runs after `vite build`; needs the Django API to be reachable.
 */
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { loadEnv } from 'vite';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const env = loadEnv('production', root);
const API = (env.VITE_API_URL || 'http://localhost:8000/api/v1').replace(/\/+$/, '');
const SITE = (env.VITE_SITE_URL || '').replace(/\/+$/, '');

const { render } = await import(pathToFileURL(join(root, '.ssr/entry-server.js')).href);
const template = await readFile(join(dist, 'index.html'), 'utf8');
const requests = {}; // API path -> response promise, shared by all pages

const load = (path) => (requests[path] ??= fetchJson(path));

async function fetchJson(path) {
  const res = await fetch(API + path).catch((e) => { throw new Error(`Can't reach the API at ${API} (${e.cause?.code ?? e.message}). Start Django, then build again.`); });
  if (!res.ok) throw new Error(`${path} returned ${res.status}`);
  return res.json();
}

async function all(path) {
  const items = [];
  for (let page = 1, more = true; more; page += 1) {
    const res = await load(`${path}?page=${page}`);
    items.push(...res.results);
    more = Boolean(res.next);
  }
  return items;
}

const fill = (html, head, app, boot) => html
  .replace('<!--seo-->', () => head)
  .replace('<!--app-->', () => app)
  .replace('<!--data-->', () => boot);

async function write(url, indexable = true) {
  const used = {};
  let page = render(url, used);
  for (let round = 0; page.missing.length && round < 5; round += 1) {
    await Promise.all(page.missing.map(async (path) => { used[path] = await load(path); }));
    page = render(url, used);
  }
  if (page.missing.length) throw new Error(`${url} still needs ${page.missing.join(', ')}`);
  if (indexable && page.head.includes('content="noindex"')) throw new Error(`${url} rendered as not found`);
  const boot = `<script>window.__DATA__=${JSON.stringify({ path: url, data: used }).replace(/</g, '\\u003c')}</script>`;
  const file = join(dist, url, 'index.html');
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, fill(template, page.head, page.html, boot));
}

const [categories, products, farmers] = await Promise.all([load('/categories/'), all('/products/'), all('/farmers/')]);
const pages = [
  '/', '/farmers', '/products',
  ...categories.map((c) => `/category/${c.slug}`),
  ...products.map((p) => `/products/${p.slug}`),
  ...farmers.map((f) => `/farmers/${f.slug}`),
];
const queue = [
  ...pages.map((url) => [url]),
  ...['/cart', '/login', '/checkout/address', '/checkout/summary', '/checkout/payment', '/orders'].map((url) => [url, false]),
];
// A few at a time: quick, without flooding the API.
await Promise.all(Array.from({ length: 4 }, async () => {
  while (queue.length) await write(...queue.shift());
}));

// Fallback for addresses with no file of their own (order pages, products added since the build).
await writeFile(join(dist, '200.html'), fill(template, '<title>Raithu Bazar</title>', '', ''));

let robots = 'User-agent: *\nAllow: /\n';
if (SITE) {
  robots += `\nSitemap: ${SITE}/sitemap.xml\n`;
  await writeFile(join(dist, 'sitemap.xml'),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${
      pages.map((p) => `  <url><loc>${SITE}${p}</loc></url>`).join('\n')}\n</urlset>\n`);
}
await writeFile(join(dist, 'robots.txt'), robots);
await rm(join(root, '.ssr'), { recursive: true, force: true });

console.log(`Pre-rendered ${pages.length} public pages.`);
if (!SITE) console.warn('VITE_SITE_URL is not set: skipped sitemap.xml, canonical links and og:image. Set it in .env before going live.');
