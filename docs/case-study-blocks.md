# Case-study blocks

Case studies are MDX: one `.mdx` file per project per language in
`src/content/projects/<ar|en>/<slug>.mdx`. Markdown prose plus the blocks below,
which need **no imports** (the page passes `caseStudyComponents` from
`src/components/case-study/index.ts` to the MDX `<Content components>`).
Adding a project is still: one file per language, nothing else. A plain `.md`
file also works (it just has no blocks).

## Frontmatter

The existing fields (`title`, `summary`, `section`, `featured`, `order`, `cover`,
`tags`, `date`, `links`) are unchanged. Three optional extras feed the page header:

| Field | Shown as |
|---|---|
| `kicker` | small mono line above the title ("BUILD · IOS APP") |
| `tagline` | muted second half of the H1 ("an app where ideas turn into plans.") |
| `meta` | list of `{ label, value }` under the title (Role, Stack, Year...) |

`links` become the header buttons (first one dark, the rest outlined; they open in a new tab).
Without `tagline` the summary is shown under the title instead.

## Writing rules (MDX)

- Wrap everything in `<Section>`. Top-level Markdown outside a Section has no width/container.
- Put a blank line between a block's tag and its Markdown children, and between sibling blocks.
- Short strings go in props (`title="..."`, `label="..."`); prose goes between the tags on its own lines.
- Write curly quotes yourself (’ “ ”) and Arabic digits as the design has them; props are not smart-quoted, prose is.
- Comments: `{/* TODO(owner): ... */}`.
- Images: `src` is a path inside `src/assets` (e.g. `src="amwaj/home-en.png"`); the build fails with a clear message if it is missing. Always give `width` and `height` (the real pixel size) so no layout shifts.

## Blocks

| Block | Props | Use |
|---|---|---|
| `<Section>` | `title`, `lead`, `id`, `space="tight"` | Page width, vertical rhythm, H2 and lead line |
| `<Stats cols="four\|two">` + `<Stat value label unit?>` | | Big numbers with captions |
| `<Cards cols="three\|two">` + `<Card icon? kicker? title?>` | | Raised cards; a lone `<Card title>` is a plain panel. Body = Markdown inside |
| `<Chips items icon?>` | | Dark check pills |
| `<Checklist>` | | Wrap a Markdown list; gets star bullets |
| `<Callout label? title? muted?>` | | Dark takeaway band |
| `<Figure>` | `src alt width height variant url caption redactTop redactHeight altLang backdrop sizes` | Framed image. `variant`: `browser` (URL bar, at most 540px tall), `phone`, `tablet`, `plain`. `sizes` only for a figure narrower than the column (a Split) |
| `<FigureGrid min?>` | | Figures side by side (phones) |
| `<Tabs id label title? initial? videoControls? locale?>` + `<Tab label title? line?>` | | Switch between panels. `initial` = index shown first (Amwaj's Arabic page starts on the Arabic screenshot). `videoControls` adds one play/pause button beside the switch for the `Video` panels (pass the page `locale`) |
| `<Video url? webm mp4 poster label>` | | Screen recording in the browser frame, full 1280×726 frame (no crop). `webm`/`mp4` are paths under `public/`, `poster` is a path inside `src/assets/`. Starts paused; without JS it shows native controls |

Icons for `Card`/`Chips` are in `icons.ts` (globe, shield, box, check, walk, car, download, code).
Shared primitives for building new blocks are global classes in `src/styles/case-study.css`
(`cs-kicker`, `cs-h2`, `cs-h3`, `cs-lead`, `cs-small`, `cs-surface`, `cs-frame`/`cs-shot`, `cs-tag`)
plus `.halo`, `.rise`, `.btn` from `shared.css`.

To add a block: create `src/components/case-study/<Name>.astro` (tokens only, logical
properties, font sizes as `calc(var(--fs-x) * var(--script-scale))`, display sizes with
`--script-scale-display`), then add it to `index.ts`.

## Blocks added in step 7b

All take plain props (arrays/objects are written as MDX expressions, `rows={[{ ... }]}`) and read
the page language themselves where they need a UI string (`Astro.currentLocale`), so content files
still need no imports. Strings that are content stay in the `.mdx`; only fixed UI words (slide
counter, button labels, "Before:/After:") live in `src/i18n/ui.ts`.

| Block | Props | Use |
|---|---|---|
| `<Steps>` + `<Step n title>` | `n` is the printed numeral (`01` / `٠١`) | Numbered rows; renders an `<ol>`, the numeral is `aria-hidden` |
| `<Slides width height slides>` | `slides: { src, title, caption, alt }[]` | Slide viewer: prev/next, thumbnails (`aria-pressed`), live caption, swipe on touch screens (mirrored in Arabic). No JS: every slide stacked with its caption, controls hidden |
| `<Brief label items>` | `items: { term, value }[]` | Labelled term/value panel |
| `<Recommendation label title>` | body = Markdown | Dark card with a big serif sentence |
| `<Matrix label cols rows total legend>` | see the block's header comment | Scored table: a real `<table>` in its own focusable scroll box (`role=region`), a colour key below. On phones the next column peeks in, row labels stay pinned and columns snap |
| `<Legend items>` | `{ tone: hi\|mid\|lo\|crypto\|network, label }[]` | Colour key (also usable under `Bars`) |
| `<Bars rows>` | `{ label, aria, segs: { w, k: crypto\|network\|total }[], value }[]` | CSS bars; each track is `role=img` with `aria`, the value line is real text |
| `<Costs items>` | `{ value, label }[]` | Big figure + one-line explanation, divided by rules |
| `<Split ratio="even\|wide">` | | Two blocks side by side, stacked under 860px |
| `<Flow steps>` | `{ n, title, note }[]` | Process of numbered steps joined by arrows; the arrows mirror in RTL, vanish under 860px (2 columns) |
| `<Fixes rows>` | `{ what, from: string[], to }[]` | Struck-through "bad" chips to a dark "good" chip. Chips are `dir="auto"`, spaces kept, sr-only "Before:/After:" |
| `<Schema>` + `<SchemaTable area name count cols note fact?>` | `area`: `f d a l s`; `cols`: `{ key?, name, bold? }` or `{ sep: true }` | Star schema grid (fact table dark) |
| `<ErrorChip>` | | Mono error line, always left to right |
| `<Tags items>` | | Row of outlined pills |
| `<Finding kicker title>` | body = a `<Checklist>` | Kicker and big sentence beside the supporting points |
| `<Note>` | body = Markdown paragraph | Small muted closing note with a halo |
| `<Dashboard media id?>` | `media` = a dashboard descriptor, normally `{frontmatter.showcase.media}` | The home showcase dashboard in its window frame: build-time SVG charts from `src/data/series/`, `role=img` + `aria-label`, a visually hidden data table, an always-visible caption, source line and data stamp (`sample \| public \| personal \| hidden`). Views switch with `aria-pressed` buttons; no JS: every view stacked with its label. Plot area is always left to right; `hidden` draws shape only (no tick values, no table). Re-validated with the `showcase.media` schema, so a bad descriptor fails the build. `id` prefixes the view ids (default `case-dashboard`) |

Changes to older blocks (all optional props, nothing existing changed): `Section space="snug"`;
`Card variant="feature\|roomy"` and `strong`; `Checklist rule small` (and bold lead-ins render);
`Stat compact` (and a long value such as `120,559` is set a little smaller so it stays on one line);
`Figure backdrop="white"` (and the `plain` variant now letterboxes instead of cropping).

New tokens: `--color-deck` (the navy behind the slides), `--text-faint` (small tobacco text darkened
to 4.5:1), `--fs-stat-sm`, `--fs-step`, `--fs-big`.

### How the three pages use them

- **Jeddah Last Mile**: `Stats`, `Steps`, `Cards cols="two"` of `Card variant="feature"` with `Checklist rule small`, `Callout title muted`, `Slides`, `Note`.
- **Post-quantum**: `Cards cols="two"` holding `Brief` and `Recommendation`, `Stats` with `unit`, `Matrix`, two `Card variant="roomy"` with `Bars` + `Legend`, `Callout label`, `Split ratio="wide"` with a `Figure variant="plain"` and a `Card` of `Checklist` + `Costs`. The header has no buttons until the owner supplies the PDF and code URLs (see open-questions).
- **UK flight punctuality**: `Stats`, `Flow`, `Fixes`, `Schema`, `Cards` (`Checklist` with bold lead-ins; `ErrorChip` + `Stat compact`), `Tabs` of `Figure variant="plain" backdrop="white"` + `Finding`, `Tags`.
