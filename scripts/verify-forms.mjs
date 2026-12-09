// Checks that the Netlify contact form is identical everywhere it appears:
// the built Arabic page, the built English page and the hidden detection copy
// in public/__forms.html. Run after a build: `npm run build && npm run verify:forms`.
// Node built-ins only; the form markup is simple enough for a small tag scanner.
import { readFileSync, existsSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const sources = [
  { label: 'dist/index.html (ar)', file: 'dist/index.html', action: '/thanks/' },
  { label: 'dist/en/index.html (en)', file: 'dist/en/index.html', action: '/en/thanks/' },
  { label: 'public/__forms.html (fallback)', file: 'public/__forms.html', action: undefined },
];

const errors = [];
const fail = (msg) => errors.push(msg);

/** Attributes of one tag string, e.g. `<input type="text" name="x" required>` */
function attrs(tag) {
  const out = {};
  for (const m of tag.matchAll(/([^\s"'<>\/=]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'>]+)))?/g)) {
    if (m.index === 0 || m[1] === tag.slice(1).split(/\s/)[0]) continue; // skip the tag name
    out[m[1].toLowerCase()] = m[2] ?? m[3] ?? m[4] ?? '';
  }
  return out;
}

function parseForm(html) {
  // A single `<form ... name="contact" ...> ... </form>`
  const forms = [...html.matchAll(/<form\b[^>]*>[\s\S]*?<\/form>/gi)].map((m) => m[0]);
  const matching = forms.filter((f) => attrs(f.match(/^<form\b[^>]*>/i)[0]).name === 'contact');
  if (matching.length !== 1) return { error: `expected exactly one form named "contact", found ${matching.length}` };
  const block = matching[0];
  const formAttrs = attrs(block.match(/^<form\b[^>]*>/i)[0]);
  const fields = [...block.matchAll(/<(input|select|textarea)\b[^>]*>/gi)]
    .map((m) => attrs(m[0]))
    .filter((a) => a.name);
  const names = [...new Set(fields.map((f) => f.name))].sort();
  const select = block.match(/<select\b[^>]*name="package"[^>]*>([\s\S]*?)<\/select>/i);
  const packageValues = select
    ? [...select[1].matchAll(/<option\b[^>]*>/gi)].map((m) => attrs(m[0]).value ?? '')
    : [];
  const formName = fields.find((f) => f.name === 'form-name')?.value;
  return { formAttrs, names, packageValues, formName };
}

const parsed = [];
for (const s of sources) {
  const path = resolve(root, s.file);
  if (!existsSync(path)) {
    fail(`${s.label}: ${s.file} not found${s.file.startsWith('dist/') ? ' (run "npm run build" first)' : ''}`);
    continue;
  }
  const p = parseForm(readFileSync(path, 'utf8'));
  if (p.error) {
    fail(`${s.label}: ${p.error}`);
    continue;
  }
  parsed.push({ ...s, ...p });
}

for (const p of parsed) {
  if (p.formAttrs['data-netlify'] !== 'true') fail(`${p.label}: data-netlify must be "true"`);
  if (p.formAttrs['data-netlify-honeypot'] !== 'bot-field') fail(`${p.label}: data-netlify-honeypot must be "bot-field"`);
  if ((p.formAttrs.method ?? '').toLowerCase() !== 'post') fail(`${p.label}: method must be POST`);
  if (p.formName !== 'contact') fail(`${p.label}: hidden form-name input must have value "contact"`);
  if (!p.names.includes('bot-field')) fail(`${p.label}: honeypot input "bot-field" is missing`);
  if (p.action !== undefined && p.formAttrs.action !== p.action) {
    fail(`${p.label}: action is "${p.formAttrs.action}", expected "${p.action}"`);
  }
}

const expectedNames = ['bot-field', 'business-type', 'email', 'form-name', 'message', 'name', 'package'];
const base = parsed[0];
for (const p of parsed) {
  if (p.names.join() !== expectedNames.join()) {
    fail(`${p.label}: field names are [${p.names.join(', ')}], expected [${expectedNames.join(', ')}]`);
  }
  if (base && p.packageValues.join('|') !== base.packageValues.join('|')) {
    fail(`${p.label}: package options [${p.packageValues.join(', ')}] differ from ${base.label} [${base.packageValues.join(', ')}]`);
  }
}

if (errors.length) {
  console.error('verify:forms FAILED');
  for (const e of errors) console.error(`  - ${e}`);
  process.exit(1);
}
console.log(`verify:forms OK: "contact" form matches in ${parsed.length} files`);
console.log(`  fields: ${expectedNames.join(', ')}`);
console.log(`  package values: ${parsed[0].packageValues.map((v) => v || '(empty)').join(', ')}`);
