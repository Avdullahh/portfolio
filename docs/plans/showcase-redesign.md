# Showcase redesign plan (ideas 1–8 of `docs/showcase-ideas.md`)

Branch `showcase-redesign`, cut from `showcase-catalogue` (PR #5). A second PR against `main`, so the owner can compare the two Netlify previews.

## Owner decisions (17 Dec 2026)

- Chart time runs **left to right** on Arabic pages too (`dir="ltr"` on the plot only; captions stay RTL).
- Chart labels on Arabic pages use **Arabic-Indic digits** (`Intl.NumberFormat('ar-SA')` at build time, as the rest of the page).
- Dashboard pilot: a **new project** built from the owner's own claude.ai dashboard "Pace vs Heart Rate: Last 3 Months". Real personal data from the owner's Apple Watch (Apple Health export), runs 17 Sep–17 Dec 2026. The owner approved publishing it. Data is already in the repo:
  - `src/data/series/running-weekly.json`: 14 weeks, `km`, `runs`, minutes in heart-rate zones `Z1`..`Z5`.
  - `src/data/series/running-runs.json`: 37 runs, `date`, `km`, `pace_s` (s/km), `hr` (avg bpm), `m_per_beat` (null for treadmill runs).
  - `dataKind` for this project is `personal`: the stamp reads "Personal data" (not sample, not hidden). Source line: "Owner's Apple Watch, 37 runs, 17 Sep – 17 Dec 2026".
- No GPS, routes, times of day or max heart rate are published.

## Global rules (from CLAUDE.md, every stage)

Tokens only in `src/styles/tokens.css`. Logical properties only. Font sizes `calc(var(--fs-x) * var(--script-scale))`. Every `:hover` inside `@media (hover: hover)`. UI strings only in `src/i18n/ui.ts` (EN defines keys, AR typed). Works without JS. Honours `prefers-reduced-motion` in CSS and JS. Scroll-driven animation uses `animation-*` longhands. No invented facts or numbers: anything missing becomes `TODO(owner)` + an entry appended to `docs/open-questions.md`; Arabic we write gets a row appended to `docs/arabic-review.md` (both append-only). Don't touch `design-export/`, `design-reference/`. `npm run qa` must pass (check 0/0/0) at the end of every stage. Each stage = one or more small commits.

## Corrections from Codex plan review (binding)

- Stages run strictly A → B → C; each ends with `npm run qa` passing and local commits.
- Section for the pilot is `toolkit` (shown as "Analysis"); `src/lib/sections.ts` has only `build`, `strategy`, `toolkit`.
- Arabic digits: reuse the existing forced numbering system (`ar-u-nu-arab`, see `Work.astro`), not `ar-SA`.
- Series files get a real schema: either a `series` content collection (`file()`/`glob()` loader) or zod-parsed imports in `src/lib/`, with distinct weekly/run shapes, nullable `m_per_beat`, and a build failure if a project references a missing series or field.
- Video media descriptor must keep Amwaj's two recordings (EN/AR), locale default, controls, unique panel ids and the no-JS "show both" fallback; `VideoFrame` changes must not break `case-study/Video.astro`.
- Media stability ≠ panel stability: fix the media box aspect for every kind, and give the panel a stable minimum height (or aside/summary reserve) so switching projects does not jump; verify both.
- Phone reading order needs DOM restructuring (title + summary before the media), not CSS `order` alone.
- Disclosure: `dataKind` is the single source for both the frame stamp and the model-card stamp. `hidden` means shape-only: no numeric labels, no data table values, no numbers serialised into the HTML.
- Without JS every dashboard view is reachable (all views rendered stacked, tabs only enhance).
- Callouts: coordinates are per media (and per dashboard view), relative to the fixed-aspect box with `object-fit: cover` accounted for; notes become focusable only if they get real interaction (button or `tabindex=0` with a visible focus style).
- Crossfade must keep the current contract: outgoing panel's media is paused/deactivated immediately (`work:change` fires at once), focus moves at once, rapid re-selection cancels the previous transition.
- Push: the owner explicitly asked for this branch to get its own PR, so pushing `showcase-redesign` and opening the PR is approved for this task only.

## Stage A: shell (ideas 1, 2, 3, 8). Executor: Codex

1. **`showcase.media` field** (idea 3). Add an optional discriminated union to the project schema: `image` (default, uses the existing cover), `video` (Amwaj: replaces the hard-coded slug check in `Work.astro`), `dashboard` (Stage B fills it in; schema can be added now with `series`, `views`, `dataKind`, `source`). Pairing check in `src/lib/projects.ts`: same `media.kind` in both languages.
2. **One frame for every project** (idea 1). A single `ShowcaseFrame.astro` (or extend `VideoFrame.astro`) with the dot bar, a title/URL slot, a controls slot and one shadow token. Image, video and dashboard media all sit inside it, so every project looks like the same kind of object.
3. **Fixed-aspect stage** (idea 2). The media area has one aspect ratio (token, e.g. 16 / 10) with `object-fit` so switching projects never changes the panel height. Check no layout shift when switching.
4. **Legible aside and phone order** (idea 8). Paper text floor 12px via tokens; aside widened (`--showcase-aside-size`) or paper overlapping the frame's lower inline-end corner, whichever reads better in both directions. On phones: title + summary, frame, notes, paper (grid `order`, DOM order stays sensible). `<bdi>` around Latin codes in Arabic papers where bidi breaks.

## Stage B: dashboard (ideas 4, 5) + pilot project. Executor: Claude subagent

1. **`src/lib/chart.ts`** (pure, unit-tested in `tests/chart.test.mjs`): scales, SVG path builders for line/area/bar/scatter, tick picking (ends only), locale number formatting (`ar` → Arabic-Indic).
2. **`DashboardFrame.astro`** inside the Stage A frame: build-time inline SVG, `role="img"` + `aria-label`, a visually hidden `<table>` of the same data, an always-visible caption + source line + data stamp from `ui.ts` (`sample` / `public` / `personal` / `hidden`). Views as tabs using the same `aria-pressed` pattern as the Amwaj language switch; without JS the first view shows and the others are listed or hidden accessibly. Chart colour tokens `--chart-line`, `--chart-area`, `--chart-grid`, `--chart-z1..z5` mixed from existing palette tokens. Plot area `dir="ltr"`.
3. **Pilot project `running`** (`src/content/projects/{en,ar}/running.mdx`, section "Analysis", today's date). Two views: "Weekly volume" (stacked zone minutes or km bars per week) and "Pace vs heart rate" (scatter, one dot per run). Title "Pace vs heart rate" / Arabic equivalent. Summary, notes and body must only state facts from the data files (37 runs, 3 months, weekly km, etc.) or be `TODO(owner)`. Cover image: a placeholder from `src/assets/placeholders/` marked `TODO(owner)` for the OG/cover only; the showcase uses the dashboard.
4. **Model-card artifact** (idea 5): new `artifact.kind: modelcard` with rows Model, Data, Task, Intended use, Caveats, a stamp mirroring `dataKind`, no metrics field. The pilot uses it with honest values (Model: "None, descriptive statistics" or `TODO(owner)`; Data: Apple Watch, 37 runs; etc.).
5. Register the dashboard as an MDX block for case studies; document in `docs/case-study-blocks.md`.

## Stage C: callouts and motion (ideas 6, 7). Executor: Codex

1. **Numbered callouts** (idea 6): `notes` accept `string | { text, at: { x, y } }`. Markers on the media use logical inset; hovering/focusing a note highlights its marker. Opt in only where a position is clearly right (at least the running dashboard and one screenshot project); others keep plain notes.
2. **Motion** (idea 7): panel crossfade on selection (~250ms, paper settles a beat later) via View Transitions where supported, class-driven fallback; one scroll reveal of the frame with `animation-timeline: view()` longhands inside `@supports` + `prefers-reduced-motion: no-preference`. Content never starts hidden outside those guards. Charts stop work when their panel is hidden (`work:change`).

## Final QA (Claude + Codex)

- Claude: `npm run qa`, browser check `/` and `/en/` at desktop and 375px, both languages, no-JS check, reduced motion check, video and dashboard tab behaviour, no layout jump on switching, case-study page for `running`.
- Codex (read-only): review the full diff `showcase-catalogue..showcase-redesign` against CLAUDE.md rules and this plan; report defects only.
- Fix, then push `showcase-redesign` and open the PR against `main`.
