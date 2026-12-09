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
| `<Figure>` | `src alt width height variant url caption redactTop redactHeight altLang` | Framed image. `variant`: `browser` (URL bar, 540px tall), `phone`, `tablet`, `plain` |
| `<FigureGrid min?>` | | Figures side by side (phones) |
| `<Tabs id label title? initial?>` + `<Tab label title? line?>` | | Switch between panels. `initial` = index shown first (Amwaj's Arabic page starts on the Arabic screenshot) |

Icons for `Card`/`Chips` are in `icons.ts` (globe, shield, box, check, walk, car, download, code).
Shared primitives for building new blocks are global classes in `src/styles/case-study.css`
(`cs-kicker`, `cs-h2`, `cs-h3`, `cs-lead`, `cs-small`, `cs-surface`, `cs-frame`/`cs-shot`, `cs-tag`)
plus `.halo`, `.rise`, `.btn` from `shared.css`.

To add a block: create `src/components/case-study/<Name>.astro` (tokens only, logical
properties, font sizes as `calc(var(--fs-x) * var(--script-scale))`, display sizes with
`--script-scale-display`), then add it to `index.ts`.

## Step 7b: how the remaining three pages map onto this

**Jeddah Last Mile**: `Stats` (4); numbered rows "01 The problem" = NEW `Steps`;
two solutions = `Cards cols="two"` with `icon="walk"`/`"car"`, `kicker`, a paragraph
and a `Checklist`; "Why both?" = `Callout title muted`; slide viewer with prev/next, five
thumbnails and a live caption = NEW `Slides` (buttons must have aria-labels from `ui.ts`;
arrows flip in RTL via `--dir`; thumbnails are real buttons with `aria-pressed`);
closing note = a Markdown paragraph.

**Post-quantum**: header has a PDF link (frontmatter `links`) and a "Code and data" link
(needs a URL, see open-questions); "The brief" `dl` and dark "My recommendation" card = NEW
`Brief` / a dark card; `Stats` with `unit="/5"`; the scored table = NEW `Matrix` (design
uses `role=table` with `display:contents` rows and a horizontal-scroll wrapper) plus its
legend; stacked bars = NEW `Bars` (each bar is `role=img` with an aria-label; widths are
the design's percentages); `Callout label="SO WHAT"`; the architecture diagram = `Figure
variant="plain"` beside a `Card` with a `Checklist` and NEW cost lines. The design has demo
tabs defined in its script but not in its markup; `Tabs` is ready if wanted.

**UK flight punctuality**: `Stats` (4); six-step pipeline = NEW `Flow` (the arrow between
steps must point the other way in RTL; stacks to 2 columns under 860px); cleaning
before/after rows = NEW `Fixes` (struck-through "bad" chip to dark "good" chip; the English
strings are data and stay left-to-right); star schema = NEW `Schema` (table cards, the fact
table dark, grid areas; Latin column names stay `dir="ltr"`); decisions = `Card kicker` +
`Checklist` with bold lead-ins; the error snag = `Card kicker` + an error chip + `Stat`;
dashboards = `Tabs` where each `Tab` holds a `Figure variant="plain"`, a kicker + big title
and a two-point `Checklist`; method tags = a row of `cs-tag` pills.
