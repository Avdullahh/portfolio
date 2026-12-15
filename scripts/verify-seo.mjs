// Checks the SEO and sharing basics on the BUILT site (dist/), so a regression
// fails the build pipeline instead of reaching search results or link previews.
// Run after a build:  npm run build && npm run verify:seo
// Optional argument: another build folder (used to prove the checks fail on a broken copy):
//   node scripts/verify-seo.mjs path/to/dist
//
// Node built-ins only. The pages are our own generated HTML, so a small tag scanner
// is enough; it is not a general HTML parser.
import { readFileSync, existsSync, readdirSync, statSync } from 'node:fs';
import { resolve, dirname, join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { site } from '../src/config/site.ts';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const dist = resolve(process.argv[2] ?? join(root, 'dist'));
const origin = new URL(site.url).origin;

const errors = [];
const warnings = [];
const fail = (where, msg) => errors.push(`${where}: ${msg}`);
const warn = (where, msg) => warnings.push(`${where}: ${msg}`);

// ---------- helpers ----------

/** Attributes of one tag string such as `<meta name="x" content="y">` */
function attrs(tag) {
  const out = {};
  const inner = tag.replace(/^<[^\s>\/]+/, '');
  for (const m of inner.matchAll(/([^\s"'<>\/=]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'>]+)))?/g)) {
    out[m[1].toLowerCase()] = decode(m[2] ?? m[3] ?? m[4] ?? '');
  }
  return out;
}
const decode = (s) =>
  s.replace(/&quot;/g, '"').replace(/&#39;|&#x27;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');

/** The page without comments, scripts, styles and noscript blocks (so their contents are not counted as markup) */
const visibleMarkup = (html) =>
  html.replace(/<!--[\s\S]*?-->/g, '').replace(/<(script|style|noscript)\b[\s\S]*?<\/\1>/gi, '');

const tags = (html, name) => [...html.matchAll(new RegExp(`<${name}\\b[^>]*>`, 'gi'))].map((m) => m[0]);

/** Absolute URL on this site -> the file build output puts it in, or null if it is not on this site */
function fileForUrl(url) {
  let u;
  try {
    u = new URL(url);
  } catch {
    return null;
  }
  if (u.origin !== origin) return null;
  let p = decodeURIComponent(u.pathname);
  if (p.endsWith('/')) p += 'index.html';
  return join(dist, p);
}

function walk(dir) {
  return readdirSync(dir).flatMap((name) => {
    const full = join(dir, name);
    return statSync(full).isDirectory() ? walk(full) : [full];
  });
}

const isAbsolute = (u) => /^https?:\/\//i.test(u ?? '');

// ---------- pages ----------

if (!existsSync(dist)) {
  console.error(`verify:seo: ${dist} does not exist. Run "npm run build" first.`);
  process.exit(1);
}

// Astro's root error document is 404.html, unlike ordinary folder/index.html pages.
// public/__forms.html remains a Netlify detection copy, not a page.
const pageFiles = walk(dist).filter((f) => f.endsWith(`${sep}index.html`) || f.endsWith(`${sep}404.html`));
const pages = [];
const REQUIRED_OG = ['og:type', 'og:title', 'og:description', 'og:url', 'og:site_name', 'og:locale', 'og:locale:alternate', 'og:image', 'og:image:width', 'og:image:height', 'og:image:alt'];
const REQUIRED_TWITTER = ['twitter:card', 'twitter:title', 'twitter:description', 'twitter:image', 'twitter:image:alt'];

for (const file of pageFiles) {
  const where = relative(dist, file).split(sep).join('/');
  const isErrorPage = /^(?:en\/)?404(?:\.html|\/index\.html)$/.test(where);
  const html = readFileSync(file, 'utf8');
  const markup = visibleMarkup(html);
  const headMatch = html.match(/<head\b[^>]*>([\s\S]*?)<\/head>/i);
  const head = headMatch ? headMatch[1] : '';
  const metas = tags(head, 'meta').map(attrs);
  const links = tags(head, 'link').map(attrs);
  const htmlAttrs = attrs(html.match(/<html\b[^>]*>/i)?.[0] ?? '<html>');
  const lang = htmlAttrs.lang;
  const page = { where, lang, noindex: false, url: new URL('/' + where.replace(/index\.html$/, ''), origin).href };

  if (!lang) fail(where, 'the <html> tag has no lang attribute');
  if (!htmlAttrs.dir) fail(where, 'the <html> tag has no dir attribute');

  // One h1
  const h1s = tags(markup, 'h1').length;
  if (h1s !== 1) fail(where, `expected exactly one <h1>, found ${h1s}`);

  // Landmarks
  const mains = tags(markup, 'main').length;
  if (mains !== 1) fail(where, `expected exactly one <main>, found ${mains}`);
  if (tags(markup, 'header').length + tags(markup, 'nav').length === 0) fail(where, 'no <header> or <nav> landmark');

  // Images
  for (const img of tags(markup, 'img')) {
    if (!('alt' in attrs(img))) fail(where, `<img> without an alt attribute: ${img.slice(0, 90)}`);
  }

  // Title
  const titles = [...head.matchAll(/<title\b[^>]*>([\s\S]*?)<\/title>/gi)].map((m) => decode(m[1].trim()));
  if (titles.length !== 1) fail(where, `expected exactly one <title>, found ${titles.length}`);
  page.title = titles[0] ?? '';
  if (titles.length === 1 && !page.title) fail(where, 'empty <title>');
  if ([...page.title].length > 60) warn(where, `title is ${[...page.title].length} characters (aim for 60 or fewer)`);

  // Description
  const descs = metas.filter((m) => m.name === 'description');
  if (descs.length !== 1) fail(where, `expected exactly one meta description, found ${descs.length}`);
  page.description = (descs[0]?.content ?? '').trim();
  if (descs.length === 1 && !page.description) fail(where, 'empty meta description');
  if ([...page.description].length > 160) warn(where, `description is ${[...page.description].length} characters (aim for 160 or fewer)`);

  // Robots
  page.noindex = metas.some((m) => m.name === 'robots' && /noindex/i.test(m.content ?? ''));
  if (isErrorPage && !page.noindex) fail(where, 'error page must be noindex');

  // Canonical
  const canon = links.filter((l) => l.rel === 'canonical');
  if (canon.length !== (isErrorPage ? 0 : 1)) fail(where, `expected ${isErrorPage ? 'no' : 'exactly one'} canonical link, found ${canon.length}`);
  page.canonical = canon[0]?.href;
  if (page.canonical) {
    if (!isAbsolute(page.canonical)) fail(where, `canonical is not absolute: ${page.canonical}`);
    else if (fileForUrl(page.canonical) !== file) fail(where, `canonical ${page.canonical} does not point at this page`);
  }

  // hreflang
  const alternates = links.filter((l) => l.rel === 'alternate' && l.hreflang);
  if (isErrorPage && alternates.length) fail(where, 'error page must not emit hreflang links');
  page.alternates = {};
  for (const code of isErrorPage ? [] : ['ar', 'en', 'x-default']) {
    const found = alternates.filter((l) => l.hreflang === code);
    if (found.length !== 1) {
      fail(where, `expected exactly one hreflang="${code}" link, found ${found.length}`);
      continue;
    }
    const href = found[0].href;
    page.alternates[code] = href;
    if (!isAbsolute(href)) fail(where, `hreflang="${code}" is not absolute: ${href}`);
    else if (!existsSync(fileForUrl(href) ?? '')) fail(where, `hreflang="${code}" points at a page that is not in dist: ${href}`);
  }
  if (page.alternates.ar && page.alternates['x-default'] && page.alternates.ar !== page.alternates['x-default']) {
    fail(where, 'hreflang x-default must point at the Arabic version');
  }
  if (lang && page.alternates[lang] && page.canonical && page.alternates[lang] !== page.canonical) {
    fail(where, `the hreflang="${lang}" link should be this page's own canonical URL`);
  }

  // Open Graph and Twitter
  const content = (key) => {
    const hit = metas.filter((m) => m.property === key || m.name === key);
    return hit.length === 1 ? hit[0].content : hit.length === 0 ? undefined : null;
  };
  for (const key of [...REQUIRED_OG, ...REQUIRED_TWITTER]) {
    if (isErrorPage && key === 'og:url') {
      if (content(key) !== undefined) fail(where, 'error page must not emit og:url');
      continue;
    }
    const v = content(key);
    if (v === undefined || v === '') fail(where, `missing <meta> ${key}`);
    else if (v === null) fail(where, `duplicate <meta> ${key}`);
  }
  if (content('twitter:card') && content('twitter:card') !== 'summary_large_image') fail(where, 'twitter:card should be summary_large_image');
  if (page.canonical && content('og:url') && content('og:url') !== page.canonical) fail(where, 'og:url should equal the canonical URL');
  if (page.title && content('og:title') && content('og:title') !== page.title) fail(where, 'og:title should equal the <title>');
  if (page.description && content('og:description') && content('og:description') !== page.description) fail(where, 'og:description should equal the meta description');
  if (content('og:locale') && content('og:locale') === content('og:locale:alternate')) fail(where, 'og:locale and og:locale:alternate are the same');

  for (const key of ['og:image', 'twitter:image']) {
    const v = content(key);
    if (!v) continue;
    if (!isAbsolute(v)) {
      fail(where, `${key} is not an absolute URL: ${v}`);
      continue;
    }
    const imageFile = fileForUrl(v);
    if (!imageFile) warn(where, `${key} is on another site: ${v}`);
    else if (!existsSync(imageFile)) fail(where, `${key} points at a file that is not in dist: ${v}`);
    else if (key === 'og:image' && imageFile.endsWith('.png')) {
      // PNG header: width and height are the two big-endian ints at bytes 16 and 20
      const buf = readFileSync(imageFile);
      const w = buf.readUInt32BE(16);
      const h = buf.readUInt32BE(20);
      if (String(w) !== content('og:image:width') || String(h) !== content('og:image:height')) {
        fail(where, `og:image is ${w}x${h} but og:image:width/height say ${content('og:image:width')}x${content('og:image:height')}`);
      }
    }
  }
  if (content('twitter:image') !== content('og:image')) warn(where, 'twitter:image differs from og:image');

  // Structured data must at least be valid JSON
  for (const m of head.matchAll(/<script\b[^>]*application\/ld\+json[^>]*>([\s\S]*?)<\/script>/gi)) {
    try {
      JSON.parse(m[1]);
    } catch {
      fail(where, 'JSON-LD is not valid JSON');
    }
  }

  pages.push(page);
}

if (pages.length === 0) fail('dist', 'no pages found');

// Unique titles and descriptions within a language
for (const field of ['title', 'description']) {
  const seen = new Map();
  for (const p of pages) {
    if (!p[field]) continue;
    const key = `${p.lang}\u0000${p[field]}`;
    if (seen.has(key)) fail(p.where, `${field} duplicates ${seen.get(key)} (same language "${p.lang}"): ${p[field].slice(0, 70)}`);
    else seen.set(key, p.where);
  }
}

// ---------- sitemap ----------

const sitemapIndex = join(dist, 'sitemap-index.xml');
const sitemapUrls = []; // { loc, links: Map(hreflang -> href) }
if (!existsSync(sitemapIndex)) {
  fail('sitemap-index.xml', 'missing');
} else {
  const indexXml = readFileSync(sitemapIndex, 'utf8');
  const sitemapFiles = [...indexXml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  if (sitemapFiles.length === 0) fail('sitemap-index.xml', 'lists no sitemaps');
  for (const loc of sitemapFiles) {
    const f = fileForUrl(loc);
    if (!f || !existsSync(f)) {
      fail('sitemap-index.xml', `lists a sitemap that is not in dist: ${loc}`);
      continue;
    }
    const xml = readFileSync(f, 'utf8');
    for (const m of xml.matchAll(/<url>([\s\S]*?)<\/url>/g)) {
      const entry = { loc: m[1].match(/<loc>([^<]+)<\/loc>/)?.[1], links: new Map(), sitemap: relative(dist, f).split(sep).join('/') };
      for (const l of m[1].matchAll(/<xhtml:link\b[^>]*>/g)) {
        const a = attrs(l[0]);
        if (a.hreflang) entry.links.set(a.hreflang, a.href);
      }
      sitemapUrls.push(entry);
    }
  }
}

const noindexUrls = new Set(pages.filter((p) => p.noindex).map((p) => p.url));
const listed = new Set();
for (const entry of sitemapUrls) {
  const where = `sitemap ${entry.loc}`;
  listed.add(entry.loc);
  if (!entry.loc || !isAbsolute(entry.loc)) {
    fail(where, 'loc is not an absolute URL');
    continue;
  }
  const f = fileForUrl(entry.loc);
  if (!f || !existsSync(f)) fail(where, 'has no corresponding file in dist');
  if (noindexUrls.has(entry.loc)) fail(where, 'is a noindex page but is listed in the sitemap');
  for (const code of ['ar', 'en', 'x-default']) {
    const href = entry.links.get(code);
    if (!href) {
      fail(where, `is missing the ${code} alternate`);
      continue;
    }
    if (!isAbsolute(href)) fail(where, `${code} alternate is not absolute: ${href}`);
    else if (!existsSync(fileForUrl(href) ?? '')) fail(where, `${code} alternate is not in dist: ${href}`);
  }
  if (entry.links.get('ar') && entry.links.get('x-default') && entry.links.get('ar') !== entry.links.get('x-default')) {
    fail(where, 'x-default alternate must be the Arabic URL');
  }
}
// Every indexable page must be listed
for (const p of pages) {
  if (!p.noindex && p.canonical && !listed.has(p.canonical)) fail(p.where, `indexable page is not in the sitemap (${p.canonical})`);
}

// ---------- robots.txt ----------

const robotsFile = join(dist, 'robots.txt');
if (!existsSync(robotsFile)) {
  fail('robots.txt', 'missing');
} else {
  const robots = readFileSync(robotsFile, 'utf8');
  const lines = robots.split(/\r?\n/).map((l) => l.trim());
  if (!lines.some((l) => /^allow:\s*\/\s*$/i.test(l))) fail('robots.txt', 'should contain "Allow: /"');
  for (const p of pages.filter((p) => p.noindex)) {
    const path = new URL(p.url).pathname;
    if (!lines.some((l) => l.toLowerCase() === `disallow: ${path}`.toLowerCase())) fail('robots.txt', `should disallow the noindex page ${path}`);
  }
  const sm = lines.find((l) => /^sitemap:/i.test(l))?.replace(/^sitemap:\s*/i, '');
  if (!sm) fail('robots.txt', 'has no Sitemap line');
  else if (!isAbsolute(sm) || !existsSync(fileForUrl(sm) ?? '')) fail('robots.txt', `Sitemap line does not point at a file in dist: ${sm}`);
}

// ---------- report ----------

for (const w of warnings) console.warn(`warning  ${w}`);
if (errors.length) {
  console.error(`\nverify:seo FAILED (${errors.length} problem${errors.length === 1 ? '' : 's'}):`);
  for (const e of errors) console.error(`  - ${e}`);
  process.exit(1);
}
console.log(`verify:seo OK: ${pages.length} pages, ${sitemapUrls.length} sitemap entries, ${warnings.length} warnings`);
