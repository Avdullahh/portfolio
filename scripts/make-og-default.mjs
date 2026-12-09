// Generates public/og-default.png (1200x630), the default social sharing image.
// It is a PLACEHOLDER: replace public/og-default.png with your own artwork any time
// (keep 1200x630 and update the og:image:alt text in src/i18n/ui.ts).
//
// Run only when you want to regenerate it:  node scripts/make-og-default.mjs
// Text is converted to outlines with opentype.js so the result does not depend on
// fonts installed on the machine (and Arabic, which needs shaping, is deliberately
// not used: the image carries the Latin site name only).
// A standalone SVG/PNG cannot read CSS custom properties, so these colours mirror
// --color-parchment, --color-walnut, --color-oxblood, --color-sand in src/styles/tokens.css.
import { readFileSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import opentype from 'opentype.js';
import sharp from 'sharp';
import { stars } from '../src/lib/star-data.ts';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const c = { parchment: '#ede2cf', walnut: '#302622', oxblood: '#67343a', sand: '#d4be9d' };
const W = 1200;
const H = 630;

const fontFile = (weight) => {
  const buf = readFileSync(resolve(root, `node_modules/@fontsource/ibm-plex-sans/files/ibm-plex-sans-latin-${weight}-normal.woff`));
  return opentype.parse(buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength));
};
const semibold = fontFile(600);
const regular = fontFile(400);
// opentype.js's own toPathData() emitted NaN for one glyph here, so serialise the outline ourselves
const n = (v) => Number(v.toFixed(2));
const outline = (path) =>
  path.commands
    .map((cmd) => {
      switch (cmd.type) {
        case 'M': case 'L': return `${cmd.type}${n(cmd.x)} ${n(cmd.y)}`;
        case 'Q': return `Q${n(cmd.x1)} ${n(cmd.y1)} ${n(cmd.x)} ${n(cmd.y)}`;
        case 'C': return `C${n(cmd.x1)} ${n(cmd.y1)} ${n(cmd.x2)} ${n(cmd.y2)} ${n(cmd.x)} ${n(cmd.y)}`;
        default: return 'Z';
      }
    })
    .join('');
const text = (font, str, x, y, size, fill) =>
  `<path fill="${fill}" d="${outline(font.getPath(str, x, y, size))}"/>`;

// The four-point star from the site's star chart, in a 1000x1000 field of small stars
const star = 'M0,-9 C0.9,-2 2,-0.9 9,0 C2,0.9 0.9,2 0,9 C-0.9,2 -2,0.9 -9,0 C-2,-0.9 -0.9,-2 0,-9 Z';
const field = stars
  .map(([cx, cy, r, o]) => `<circle cx="${(cx * 0.63 + 560).toFixed(1)}" cy="${(cy * 0.63).toFixed(1)}" r="${(r * 1.6).toFixed(1)}" fill="${c.oxblood}" fill-opacity="${o}"/>`)
  .join('');

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <rect width="${W}" height="${H}" fill="${c.parchment}"/>
  ${field}
  <path transform="translate(930 315) scale(19)" fill="${c.walnut}" d="${star}"/>
  <path transform="translate(1075 120) scale(4.5)" fill="${c.oxblood}" d="${star}"/>
  <path transform="translate(790 520) scale(3)" fill="${c.oxblood}" d="${star}"/>
  <rect x="28" y="28" width="${W - 56}" height="${H - 56}" rx="18" fill="none" stroke="${c.sand}" stroke-width="2"/>
  ${text(semibold, 'Abdullah Alhazmi', 84, 330, 76, c.walnut)}
  ${text(regular, 'Websites, apps and strategy', 86, 398, 38, c.oxblood)}
  ${text(regular, 'aoalhazmi.com', 86, 520, 28, c.oxblood)}
</svg>`;

await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toFile(resolve(root, 'public/og-default.png'));
console.log('wrote public/og-default.png');
