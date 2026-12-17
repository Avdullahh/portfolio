# Showcase ideas: making the home Work showcase prettier, ready for AI dashboards

Status: research only, nothing implemented. Written 2026-12-17 against commit `9239513` ("plain project list without catalogue details").
Line numbers in `src/components/home/Work.astro` are as of that commit and will drift; the anchors (for example "the `r.slug === 'amwaj'` branch") are the stable reference.
Anything touching `Work.astro` should wait until the list-simplification work has merged.

## What the showcase is today

One pre-rendered `<article data-showcase-item>` per project inside `#showcase`. Each has:

- **media**: `AmwajVideo` for Amwaj, chosen by a hard-coded slug check (`Work.astro:98`); every other project gets a bare `.frame` with its `cover` image;
- **an aside** (240px, `--showcase-aside-size`): a "Notes" kicker, 3 numbered notes, and a paper artifact from `ShowcaseArtifact.astro`;
- **an info row**: kicker, name, summary and an "Open" pill.

Selecting a project in the list toggles `hidden` on the panels instantly. Without JS the featured panel shows. Reduced motion turns off every transition.

| Project | Media | Artifact |
|---|---|---|
| Amwaj (featured) | video, EN/AR screen recordings, browser bar | receipt |
| MindVault | image (iPad screen), no bar | label + App Store link |
| Jeddah Last Mile | image (pitch slide), no bar | ticket |
| Post-quantum | image (architecture diagram), no bar | envelope |
| UK flight punctuality | image (Tableau delay map), no bar | boarding pass |

**Note:** UK flight punctuality is already a dashboard project, with real figures in its frontmatter. It is the natural pilot for anything dashboard-shaped below.

### Main weaknesses (from a code audit)

1. **Two depth systems.** The frame is a flat sand slab with no shadow (`.frame`, `Work.astro` ~259). The paper objects float with 14/26px shadows and a slight rotation. The screen looks less important than its sticker.
2. **Panel height jumps.** `object-fit: contain` under a `min(560px, 64vh)` cap letterboxes portrait and slide covers. Each project is a different height, and the swap is instant, so the page below jumps.
3. **Amwaj looks unlike the rest.** It has a URL bar, controls and a video; the others have no chrome. The frame and bar CSS is duplicated between `Work.astro` and `VideoFrame.astro` with different padding. The Amwaj frame is not a link; the others are.
4. **The aside is cramped and detached.** Three 14px notes and a paper object share a 240px column. Paper labels are 10.5px uppercase mono, and the pass's 4-stat grid is tight. The aside starts 14px lower and has no visual tie to the media.
5. **Long stack on phones.** At ≤560px the order is frame, notes, a centred rotated paper, then the title, so the title comes last.
6. **RTL.** Arabic-Indic digits next to Latin tokens ("CSV → DWH", "X25519MLKEM768") are likely bidi-messy in the pass and envelope; this needs a visual check.

Screenshots were not taken: the in-app browser pane needs approval in the Claude app on the owner's computer (see "Not done" at the end).

---

## Ranked ideas

### 1. One frame system for every project

**What.** Every showcase item gets the same window frame: `VideoFrame.astro`'s thin title bar (host or project name), one radius, and a real drop shadow from a token. Merge the duplicated `.frame/.shot/.bar` CSS out of `Work.astro` into `VideoFrame.astro`, so images, video and (later) dashboards all sit in one shell. Give the frame the same shadow family as the papers (`--shadow-artifact` scale or a new `--shadow-stage`) and drop the flat sand slab, or keep the slab as a "desk mat" with the window floating on it. A tasteful static tilt (no pointer tracking) is optional.

**Why.** It fixes the biggest visual inconsistency (weaknesses 1 and 3) and makes the screen the hero again. Floating windows with a soft shadow are the pattern Raycast and Linear use for product shots (secondhand teardowns: saasframe.io/examples/raycast-landing-page, saasframe.io/examples/linear-landing-page).

**AI dashboards.** The dashboard frame (idea 4) becomes one more child of this shell, with tabs or a "Sample data" stamp in the bar's existing `controls` slot.

**Effort:** S–M. **Files:** `src/components/VideoFrame.astro`, `src/components/home/Work.astro` (frame markup and CSS), `src/components/home/AmwajVideo.astro`, `src/styles/tokens.css` (one shadow token).

```
 before                                   after
┌─────────────────────────────┐          ╭─ ● ● ●  amwajk.com ─────────── ▶ ─╮
│ ░░░░ flat sand slab ░░░░░░░ │          │                                   │
│ ┌─────────────────────────┐ │          │          screenshot / video       │  ┌──────┐
│ │      screenshot         │ │ ┌─────┐  │                                   │  │paper │
│ │      (no bar)           │ │ │paper│  ╰───────────────────────────────────╯  │obj.  │
│ └─────────────────────────┘ │ │obj. │     ▒▒▒▒▒▒▒ soft shadow ▒▒▒▒▒▒▒▒▒▒       └──────┘
└─────────────────────────────┘ └─────┘
  screen sits lower than its sticker       screen and paper share one depth system
```

### 2. A fixed-aspect stage so panels stop jumping

**What.** Give the media area a fixed aspect (16:10 on desktop, 4:3 under 640px) with `aspect-ratio` from a token. Images use `object-fit: cover` with a per-project focal point (`object-position`, optional frontmatter such as `cover.focus: 'top'`), or `contain` on a tinted mat for slides and diagrams.

**Why.** Swapping projects no longer moves the page (weakness 2), and every project reads as part of one set.

**AI dashboards.** Dashboards are designed for wide screens; 16:10 fits them, and the SVG chart (idea 4) can be drawn for an exact viewBox.

**Effort:** S. **Files:** `Work.astro` (`.sc-img` rules), `src/styles/tokens.css` (`--stage-ratio`), optionally `src/content.config.ts` (`cover.focus`).

### 3. Replace the slug check with a `showcase.media` field

**What.** Add an optional `showcase: { media }` union to the projects schema: `image` (the cover, today's default) | `video` (webm, mp4, poster, label) | `dashboard` (idea 4). When the field is missing the cover shows as now, so all existing files stay valid. `Work.astro` switches on `media.kind` instead of `r.slug === 'amwaj'`. Pairing in `src/lib/projects.ts` checks both languages use the same `media.kind`.

**Why.** It is plumbing, not polish, but it is the prerequisite for dashboards and for any second video project. It also removes a special case from `Work.astro`.

**AI dashboards.** This is the hook: a new project picks `kind: dashboard` in frontmatter and nothing else changes in the page code.

**Effort:** S. **Files:** `src/content.config.ts`, `src/lib/projects.ts`, `Work.astro` (the media branch), `src/content/projects/{ar,en}/amwaj.mdx` (move the video into data), `README.md` ("Add a project").

### 4. `DashboardFrame`: a build-time SVG chart with an honest data label

**What.** A new frame component for `media.kind: dashboard`, inside the idea-1 shell:

- **Without JS:** an inline `<svg>` line or area chart drawn at build time from a small JSON series (`src/data/series/<id>.json`, a second content collection, so a missing or malformed file fails the build). Ticks only at the first and last points. `role="img"` plus a visually hidden `<table>` of the same data. If there is no series, the poster image shows instead.
- **Always visible text:** a one-line caption, the data source (with a link for public data), and a "Sample data" or "Values hidden" stamp from `ui.ts` that content cannot switch off.
- **With JS:** view tabs (same `aria-pressed` pattern as the Amwaj language switch), and a keyboard-reachable tooltip that is turned off for redacted data.
- **Reduced motion:** no line-draw animation and no tooltip transitions.
- **Colours:** new `--chart-line`, `--chart-area`, `--chart-grid` and `--chart-hatch` tokens mixed from oxblood, sand and tobacco.

Frontmatter sketch (placeholders only):

```yaml
showcase:
  media:
    kind: dashboard
    poster: { src: ../../../assets/placeholders/project-cover.svg, alt: 'TODO(owner)' }
    dataKind: sample            # sample | public | redacted; public requires source.href
    source: { label: 'TODO(owner): dataset and licence' }
    views:
      - { label: 'TODO(owner)', series: todo-main, caption: 'TODO(owner)' }
```

**Why.** It shows a dashboard as a real, crisp, on-brand object instead of a blurry screenshot, works without JS, and cannot show a number that is not in a data file. Shape-first charts follow Tufte's sparkline idea of showing variation without dense axes (edwardtufte.com, "Sparkline theory and practice"). Demo charts on labelled public datasets are standard practice (Observable's Palmer Penguins examples).

**AI dashboards.** This is the main answer. A live iframe stays **off the home page**: it is slow, can show stale or private data and can break later. Allow it only on case-study pages, loaded on click.

**RTL decision for the owner.** Charts stay `dir="ltr"` (time runs left to right) by default. The evidence leans that way: one study found only about 14% of Arabic news charts start the x-axis on the right (Alebri & Rakotondravony, IEEE VIS 2024), though Datawrapper mirrors axes for Arabic. This needs an entry in `docs/open-questions.md`, together with Latin vs Arabic-Indic digits on chart labels.

**Effort:** M (about a day with tests). **Files:** new `src/components/DashboardFrame.astro`, new `src/lib/chart.ts` + `tests/chart.test.mjs`, `src/content.config.ts` (series collection), `src/i18n/ui.ts` (stamp, source, view labels), `src/styles/tokens.css`, `src/components/case-study/index.ts` + `docs/case-study-blocks.md` (reuse as a block).

```
╭─ ● ● ●  UK flight punctuality ─────────── [ Delays | Routes ] ─╮
│                                                                 │
│   28 ●╲                                         SAMPLE DATA ◇   │  ← stamp only when dataKind is sample
│        ╲____● 27                                                 │
│               ╲________________● 22                              │
│   2023          2024             2025                           │  ← ticks at ends only, dir="ltr"
│                                                                 │
│   July peak delay, minutes.  Source: project data warehouse     │  ← caption + source always visible
╰─────────────────────────────────────────────────────────────────╯
  values above are the real figures already in flight-punctuality.mdx (notes, artifact.delay)
```

### 5. A "model card" paper artifact for AI projects

**What.** A new `artifact.kind: modelcard`: a lab spec sheet with a perforated edge, a rotated stamp (reusing the label's stamp style) that mirrors `dataKind` ("Sample data", "Redacted"), and dashed rows for **Model, Data, Task, Intended use, Caveats**. **No metrics field**: a free-text numbers slot would invite invented results. An optional thin sparkline strip can reuse the first chart series.

**Why.** It continues the paper-object language (receipt, label, ticket, envelope, pass) for a new kind of work, and it gives readers substance without claiming outcomes. Fields follow model cards (Mitchell et al. 2019, arxiv.org/abs/1810.03993) and datasheets for datasets (Gebru et al., arxiv.org/abs/1803.09010).

**AI dashboards.** Built for them.

**Effort:** S. **Files:** `src/content.config.ts` (artifact union), `src/components/home/ShowcaseArtifact.astro` (markup, CSS, `:lang(ar)` rules), `src/i18n/ui.ts` if the row labels are shared.

```
┌┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┐
┊ MODEL CARD    ╱SAMPLE╱ ┊  ← stamp mirrors dataKind
┊ Model ....... TODO     ┊
┊ Data ........ TODO     ┊
┊ Task ........ TODO     ┊
┊ Intended use  TODO     ┊
┊ Caveats ..... TODO     ┊
┊ ⌇⌇⌇ shape-only line ⌇⌇ ┊
└┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┘
```

### 6. Notes as numbered callouts on the media

**What.** Each of the 3 notes can carry an optional anchor point (`notes: [{ text, at: { x: '62%', y: '30%' } }]`, keeping plain strings valid). Small numbered markers (the existing oxblood circles) sit on the screenshot, and hovering or focusing a note highlights its marker. Without JS the markers and list still show; positions use logical properties and are mirrored per language.

**Why.** It ties the aside to the media (weakness 4) and turns the notes into a guided reading of the screen, like product-tour callouts. For a dense image such as the Tableau map it says where to look.

**AI dashboards.** Markers point at the chart region or control that matters, so a dashboard does not need to be read in full.

**Effort:** M (positions must be set per project and per language). **Files:** `src/content.config.ts`, `Work.astro` (notes markup), the frame component from idea 1, all `src/content/projects/{ar,en}/*.mdx` that opt in.

### 7. A gentle panel crossfade and scroll reveal, motion-safe

**What.**
- When a project is selected, the new panel fades and rises 8px over ~250ms, and the paper lands a beat later with a small settle of its rotation. Use the View Transitions API where available, or a class-driven CSS transition otherwise.
- On scroll, the frame lifts into place once. Use `animation-timeline: view()` with `animation-*` longhands (the repo gotcha), inside `@supports (animation-timeline: view())` and `@media (prefers-reduced-motion: no-preference)`. Content is never `opacity: 0` outside those guards.
- Amwaj's loop keeps its current rule (no autoplay under reduced motion, visible pause) per WCAG 2.2.2.

**Why.** Today's instant `hidden` swap feels abrupt, and the swap is the showcase's main interaction. Chrome's and WebKit's scroll-driven animation guides recommend exactly this progressive-enhancement shape.

**AI dashboards.** A chart line can draw in once on reveal, skipped under reduced motion. Panels must also stop any chart work when hidden (listen to `work:change`, as `video-player.ts` does).

**Effort:** S–M. **Files:** `Work.astro` (script and CSS), `src/components/home/ShowcaseArtifact.astro`, `src/styles/tokens.css` (durations and easing already exist).

### 8. A legible aside and a better phone order

**What.**
- Raise the paper label floor from 10.5px to at least 12px (tokens). Widen the aside to about 280px on wide screens, or let the paper overlap the frame's lower inline-end corner like a sticker on a print. That frees the column for the notes and ties the two layers together.
- On phones, put the title and summary first, then the frame, then the notes, then the paper. Use grid `order`, so the DOM order and reading order stay sensible.
- Check the bidi of mixed Arabic and Latin tokens in the pass and envelope, wrapping Latin codes in `<bdi>` where needed.

**Why.** It fixes weaknesses 4–6. The paper objects are the most distinctive thing on the page, and at 10.5px on a phone nobody reads them.

**AI dashboards.** Model-card rows (idea 5) are text-heavy and need this space.

**Effort:** S. **Files:** `Work.astro` (grid CSS), `src/components/home/ShowcaseArtifact.astro`, `src/styles/tokens.css` (`--showcase-aside-size`, paper font sizes).

---

## Not recommended

- **Live iframes on the home page.** Slow, third-party, can show stale or real data, and break silently. Case-study pages only, click to load.
- **Pointer-driven 3D hover tilt.** Needs JS, fights reduced motion, reads as a gimmick next to the paper objects.
- **Blurred real dashboards as decoration.** It reads as hiding something. Prefer labelled sample data or the "Values hidden" shape-only mode.
- **A new "AI" filter section before there are at least two AI projects.** `src/lib/sections.ts` would add a filter button with one item in it.

## Owner decisions to log in `docs/open-questions.md` before building idea 4

1. Chart time direction in Arabic: left to right (default proposed) or mirrored.
2. Chart digits in Arabic: Arabic-Indic (matching the page) or Latin.
3. For each AI project: which dataset can be shown publicly, and whether its showcase uses public, sample or redacted data.

## Recommended first step

Do **ideas 1 and 2 together** (one frame shell plus a fixed-aspect stage), effort S–M, once the list-simplification work has merged. They are the most visible improvement for today's five projects, and every later idea (dashboard frame, callouts, motion) builds on that shell.

Then pilot **ideas 3 and 4 on UK flight punctuality**: give it `media.kind: dashboard` with a series built from the July-peak figures already in its frontmatter (28, 27, 22 minutes; the owner confirms the underlying dataset and its link so `dataKind` and `source` are accurate). That tests the whole dashboard pipeline (schema, build-time SVG, stamp, RTL and no-JS fallback) without inventing a number, before the first AI project arrives.

## Not done

- **No screenshots.** The in-app browser pane needs approval in the Claude app on the owner's computer. A visual pass at desktop and 375px, in Arabic and English, should follow once it is approved, mainly to confirm weaknesses 2, 5 and 6.
- **No code changes.** This file is the only output.
