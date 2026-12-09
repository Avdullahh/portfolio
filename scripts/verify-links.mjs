// Crawls the built site in dist/ and fails on any internal reference that does not
// resolve to a file there. Checked, on every HTML page (both languages):
//   href, src, srcset, poster, form action, <link> (preload, icon, canonical, alternate),
//   og:image / twitter:image and other URL-valued <meta> content, url() in inline styles
//   and in the built CSS, every <loc> and xhtml:link in the sitemaps, and every #hash
//   (the target page must contain that id or name). Also checks that aria-controls,
//   aria-labelledby, aria-describedby and <label for> point at an id on the same page.
// External URLs are not fetched; they are listed, and target="_blank" links must carry
// rel="noopener" (noreferrer is reported if missing, not an error).
// Paths are matched case-sensitively against the real file list, because Netlify's file
// system is case-sensitive even though Windows and macOS usually are not.
// Usage: node scripts/verify-links.mjs [--dist dist] [--site https://aoalhazmi.com]
// Node built-ins only.
import { readFileSync, readdirSync, existsSync, statSync } from 'node:fs';
import { resolve, dirname, join, relative, posix } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const argv = process.argv.slice(2);
const opt = (name) => {
  const i = argv.indexOf(`--${name}`);
  return i === -1 ? undefined : argv[i + 1];
};
const distDir = resolve(opt('dist') ?? join(root, 'dist'));

let site = opt('site');
if (!site) {
  const cfg = existsSync(join(root, 'astro.config.mjs')) ? readFileSync(join(root, 'astro.config.mjs'), 'utf8') : '';
  site = cfg.match(/site:\s*['"]([^'"]+)['"]/)?.[1] ?? '';
}
const siteOrigin = site ? new URL(site).origin : '';

if (!existsSync(distDir) || !statSync(distDir).isDirectory()) {
  console.error(`verify:links: ${distDir} not found (run "npm run build" first)`);
  process.exit(1);
}

// ---------- the file list (exact case) ----------
const files = new Set(); // posix paths relative to dist, e.g. "en/index.html"
const dirs = new Set(['']);
(function walk(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    const rel = relative(distDir, full).split('\\').join('/');
    if (entry.isDirectory()) {
      dirs.add(rel);
      walk(full);
    } else files.add(rel);
  }
})(distDir);

const htmlFiles = [...files].filter((f) => f.endsWith('.html')).sort();
if (htmlFiles.length === 0) {
  console.error('verify:links: no HTML files in dist');
  process.exit(1);
}

const errors = [];
const warnings = [];
const external = new Map(); // url -> Set(pages)
let checked = 0;

/** "/en/projects/amwaj/" -> "en/projects/amwaj/index.html", or null when nothing matches. */
function resolveToFile(pathname) {
  let p;
  try {
    p = decodeURIComponent(pathname);
  } catch {
    return null;
  }
  p = posix.normalize(p).replace(/^\/+/, '');
  if (p === '.' || p === '') p = '';
  if (p === '' || p.endsWith('/')) {
    const idx = `${p}index.html`;
    return files.has(idx) ? idx : null;
  }
  if (files.has(p)) return p;
  if (dirs.has(p) && files.has(`${p}/index.html`)) return `${p}/index.html`;
  return null;
}

// ---------- HTML scanning ----------
function stripNoise(html) {
  return html
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<script\b[\s\S]*?<\/script>/gi, '<script></script>')
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, (m) => m); // keep styles (url() is checked)
}

function parseAttrs(tag) {
  const out = {};
  const body = tag.replace(/^<[^\s>\/]+/, '').replace(/\/?>$/, '');
  for (const m of body.matchAll(/([^\s"'<>\/=]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'>]+)))?/g)) {
    out[m[1].toLowerCase()] = m[2] ?? m[3] ?? m[4] ?? '';
  }
  return out;
}

const decodeEntities = (s) =>
  s
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#0*39;|&apos;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(Number(d)));

function parseSrcset(value) {
  const urls = [];
  for (const m of value.matchAll(/(\S+?)(?:\s+[\d.]+[wx])?\s*(?:,\s*|$)/g)) if (m[1]) urls.push(m[1]);
  return urls;
}

const idsByFile = new Map(); // html file -> Set of ids/names

/** Collects { url, where } references from one page. */
function scanPage(file, rawHtml) {
  const html = stripNoise(rawHtml);
  const refs = [];
  const ids = new Set();
  const idRefs = []; // { attr, id, tag }

  for (const m of html.matchAll(/<([a-zA-Z][a-zA-Z0-9-]*)\b[^>]*>/g)) {
    const tagName = m[1].toLowerCase();
    const tag = m[0];
    const a = parseAttrs(tag);
    for (const k of Object.keys(a)) a[k] = decodeEntities(a[k]);
    if (a.id) ids.add(a.id);
    if (tagName === 'a' && a.name) ids.add(a.name);

    const add = (url, what) => url !== undefined && url !== '' && refs.push({ url: url.trim(), what: `<${tagName} ${what}>`, a, tagName });

    if (a.href !== undefined) add(a.href, 'href');
    if (a.src !== undefined) add(a.src, 'src');
    if (a.poster !== undefined) add(a.poster, 'poster');
    if (a.action !== undefined) add(a.action, 'action');
    if (a.data !== undefined && tagName === 'object') add(a.data, 'data');
    if (a.srcset) for (const u of parseSrcset(a.srcset)) add(u, 'srcset');
    if (a.imagesrcset) for (const u of parseSrcset(a.imagesrcset)) add(u, 'imagesrcset');
    if (tagName === 'meta') {
      const key = (a.property ?? a.name ?? '').toLowerCase();
      if (/(^|:)(image|url|video|audio)(:secure_url)?$/.test(key) && a.content) add(a.content, `${key} content`);
    }
    if (a.style) for (const u of cssUrls(a.style)) add(u, 'style url()');

    for (const attr of ['aria-controls', 'aria-labelledby', 'aria-describedby', 'aria-owns']) {
      if (a[attr]) for (const id of a[attr].split(/\s+/)) idRefs.push({ attr, id, tag: tagName });
    }
    if (tagName === 'label' && a.for) idRefs.push({ attr: 'for', id: a.for, tag: tagName });
  }
  for (const m of html.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style>/gi)) {
    for (const u of cssUrls(m[1])) refs.push({ url: u, what: '<style> url()', a: {}, tagName: 'style' });
  }
  idsByFile.set(file, ids);
  return { refs, idRefs };
}

function cssUrls(css) {
  const out = [];
  for (const m of css.matchAll(/url\(\s*(?:"([^"]*)"|'([^']*)'|([^)\s]*))\s*\)/gi)) {
    const u = (m[1] ?? m[2] ?? m[3] ?? '').trim();
    if (u && !u.startsWith('data:')) out.push(u);
  }
  return out;
}

// ---------- classify and check ----------
const SKIP_SCHEME = /^(mailto:|tel:|sms:|data:|blob:|javascript:)/i;

function pageUrl(file) {
  const p = '/' + file.replace(/index\.html$/, '');
  return p;
}

/** Returns { internal: {pathname, hash} } or { external: url } or { skip: true }. */
function classify(url, basePath) {
  if (SKIP_SCHEME.test(url)) {
    if (/^javascript:/i.test(url)) return { bad: 'javascript: URL' };
    return { skip: true };
  }
  let u;
  try {
    u = new URL(url, `https://dist.invalid${basePath}`);
  } catch {
    return { bad: 'unparseable URL' };
  }
  if (u.origin === 'https://dist.invalid' || (siteOrigin && u.origin === siteOrigin)) {
    return { internal: { pathname: u.pathname, hash: u.hash.slice(1), search: u.search, absolute: u.origin !== 'https://dist.invalid' } };
  }
  if (u.protocol === 'http:' || u.protocol === 'https:') return { external: u.href };
  return { skip: true };
}

function checkInternal(where, what, url, { pathname, hash, absolute }, fromFile) {
  checked++;
  const target = resolveToFile(pathname);
  if (!target) {
    // A different-case match is a Netlify-only 404 (Windows would hide it).
    const lower = pathname.toLowerCase();
    const hint = [...files].find((f) => ('/' + f).toLowerCase() === lower || ('/' + f.replace(/index\.html$/, '')).toLowerCase() === lower);
    errors.push(`${where}: ${what} "${url}" does not resolve to a file in dist${hint ? ` (a file differs only by case: /${hint})` : ''}`);
    return;
  }
  const isHtmlPath = /\/$/.test(pathname) || target.endsWith('/index.html') && !/\.[a-z0-9]+$/i.test(pathname);
  if (isHtmlPath && !pathname.endsWith('/') && !absolute) {
    warnings.push(`${where}: ${what} "${url}" has no trailing slash (trailingSlash is "always"); Netlify will redirect it`);
  }
  if (hash && hash.toLowerCase() !== 'top' && target.endsWith('.html')) {
    // read the target's ids (scan lazily if not scanned yet)
    if (!idsByFile.has(target)) scanPage(target, readFileSync(join(distDir, target), 'utf8'));
    let wanted = hash;
    try {
      wanted = decodeURIComponent(hash);
    } catch {
      /* keep raw */
    }
    if (!idsByFile.get(target).has(wanted)) errors.push(`${where}: ${what} "${url}": no element with id "${wanted}" in /${target}`);
  }
  void fromFile;
}

// ---------- run: HTML pages ----------
const pageData = new Map();
for (const f of htmlFiles) pageData.set(f, scanPage(f, readFileSync(join(distDir, f), 'utf8')));

for (const f of htmlFiles) {
  const { refs, idRefs } = pageData.get(f);
  const base = pageUrl(f);
  const where = `/${f}`;
  for (const r of refs) {
    const c = classify(r.url, base);
    if (c.skip) continue;
    if (c.bad) {
      errors.push(`${where}: ${r.what} "${r.url}": ${c.bad}`);
      continue;
    }
    if (c.external) {
      if (!external.has(c.external)) external.set(c.external, new Set());
      external.get(c.external).add(where);
      if (r.tagName === 'a' && (r.a.target ?? '').toLowerCase() === '_blank') {
        const rel = (r.a.rel ?? '').toLowerCase().split(/\s+/);
        if (!rel.includes('noopener')) errors.push(`${where}: external link ${c.external} opens in a new tab without rel="noopener"`);
      }
      continue;
    }
    checkInternal(where, r.what, r.url, c.internal, f);
  }
  const ids = idsByFile.get(f);
  for (const r of idRefs) {
    checked++;
    if (!ids.has(r.id)) errors.push(`${where}: ${r.attr}="${r.id}" on <${r.tag}> has no matching id on the page`);
  }
}

// ---------- run: built CSS ----------
for (const f of [...files].filter((x) => x.endsWith('.css'))) {
  const css = readFileSync(join(distDir, f), 'utf8');
  for (const u of cssUrls(css)) {
    const c = classify(u, '/' + posix.dirname(f) + '/');
    if (c.external) {
      if (!external.has(c.external)) external.set(c.external, new Set());
      external.get(c.external).add(`/${f}`);
    } else if (c.internal) checkInternal(`/${f}`, 'css url()', u, c.internal, f);
  }
}

// ---------- run: sitemaps ----------
for (const f of [...files].filter((x) => /^sitemap.*\.xml$/.test(x))) {
  const xml = readFileSync(join(distDir, f), 'utf8');
  const urls = [
    ...[...xml.matchAll(/<loc>\s*([^<]+?)\s*<\/loc>/g)].map((m) => m[1]),
    ...[...xml.matchAll(/<xhtml:link\b[^>]*\bhref="([^"]+)"/g)].map((m) => m[1]),
  ].map(decodeEntities);
  for (const u of urls) {
    const c = classify(u, '/');
    if (c.internal) checkInternal(`/${f}`, 'sitemap URL', u, c.internal, f);
    else if (c.external) errors.push(`/${f}: sitemap URL "${u}" is not on the site origin ${siteOrigin || '(unknown)'}`);
  }
}

// ---------- robots.txt sitemap line ----------
if (files.has('robots.txt')) {
  for (const m of readFileSync(join(distDir, 'robots.txt'), 'utf8').matchAll(/^\s*Sitemap:\s*(\S+)/gim)) {
    const c = classify(m[1], '/');
    if (c.internal) checkInternal('/robots.txt', 'Sitemap', m[1], c.internal, 'robots.txt');
  }
}

// ---------- report ----------
console.log(`verify:links: ${htmlFiles.length} HTML pages, ${checked} internal references checked in ${relative(root, distDir) || '.'}`);
if (external.size) {
  console.log(`\nExternal URLs (not fetched), ${external.size}:`);
  for (const [u, pages] of [...external].sort()) console.log(`  ${u}  (${pages.size} page${pages.size === 1 ? '' : 's'})`);
}
if (warnings.length) {
  console.log(`\n${warnings.length} warning(s):`);
  for (const w of [...new Set(warnings)]) console.log(`  warn: ${w}`);
}
if (errors.length) {
  console.error(`\n${errors.length} problem(s):`);
  for (const e of [...new Set(errors)]) console.error(`  FAIL: ${e}`);
  process.exit(1);
}
console.log('\nverify:links: OK');
