# AGENTS.md

Project guidance for AI coding agents (Codex reads this file directly; Claude Code imports it from CLAUDE.md). Global preferences live in each tool's user-level file; this file holds only what is specific to this repo.

aoalhazmi.com: a fully static Astro 7 portfolio (TypeScript strict, no UI framework), Arabic default at `/`, English at `/en/`, deployed on Netlify. `README.md` is the public overview; `docs/maintaining.md` has the step-by-step recipes (add a project, a page, a UI string) and the deployment and launch checklists; `docs/BUILD_BRIEF.md` is the original requirement set and still the authority when in doubt. Don't duplicate either here.

## Commands

Node 24 (`.nvmrc`). Install with `npm ci`.

- `npm run dev` / `npm run build` / `npm run preview`
- `npm run check`: `astro check`; must stay at 0 errors, 0 warnings, 0 hints.
- `npm test`: `node --test "tests/*.test.mjs"`. Single file: `node --test tests/lang-choice.test.mjs`.
- `npm run verify`: runs `verify:forms`, `verify:seo`, `verify:links`. These read the built `dist/`, so run `npm run build` first.
- `npm run qa`: build, check, verify, test in order. Run before committing anything that touches pages, content or styles.

## Architecture

**Bilingual routing.** Astro i18n with `defaultLocale: 'ar'`, `prefixDefaultLocale: false`, `trailingSlash: 'always'`. Every page is a shared component in `src/components/pages/` taking a `locale` prop, mounted by two thin route files (`src/pages/x.astro` for Arabic and `src/pages/en/x.astro` for English). A page identifies itself with a locale-neutral path (`/`, `/projects/amwaj/`); `localeUrl(locale, path)` and `alternateUrls()` in `src/i18n/utils.ts` derive real URLs, canonical, hreflang (ar, en, x-default pointing to Arabic) and the language toggle from it. `Base.astro` owns `<html lang dir>`, meta, Open Graph, JSON-LD, the language banner and font preloads. Never link to a hard-coded `/en/...`.

**Strings.** Short UI text lives only in `src/i18n/ui.ts`: English defines the key set, Arabic is typed `Record<UIKey, string>`, so a missing translation fails `npm run check`. Long-form home copy is in `src/i18n/home.ts`, packages in `src/data/packages.ts`, site facts (names, socials) in `src/config/site.ts`. No visible text hard-coded in components.

**Content.** `src/content.config.ts` defines the `projects` collection (schema from the brief; optional extras `kicker`, `tagline`, `meta`). Files are `src/content/projects/{ar,en}/<slug>.mdx`; `src/lib/projects.ts` pairs languages and throws at build if a slug exists in only one. The home rows, filter buttons, "next project" chain, project routes and sitemap all derive from the collection, so adding a project is one file per language and nothing else. Case-study bodies use MDX blocks from `src/components/case-study/`, registered in `index.ts` so content needs no imports (reference: `docs/case-study-blocks.md`). Block image `src` values are paths inside `src/assets/` and fail the build if missing.

**Styling.** `src/styles/tokens.css` is the only place for colours, fonts, spacing, radii, shadows and easing; no hex/rgb elsewhere (the SVG favicon, placeholder SVGs and generated OG image are the documented exceptions). CSS logical properties only (no left/right) so one stylesheet serves RTL and LTR. Font sizes are `calc(var(--fs-x) * var(--script-scale))`; `:lang(ar)` sets the scale to 1.08, removes letter-spacing and italics. Fonts are self-hosted via `@fontsource` with size-adjusted fallbacks in `fonts.css` (tuned to limit layout shift; re-measure CLS if you touch them).

**Client scripts** are vanilla and small, inside components (typewriter, island nav, star chart scroll tie, filter, tabs/slides, form validation messages) plus `src/scripts/lang-choice.ts` (pure, unit-tested logic for the language banner). Everything must work without JS (content visible, anchors, native form validation) and honour `prefers-reduced-motion` in both CSS and JS.

**Language banner.** Never redirects. Suggests the other language only when the browser language says so (Arabic pages: no Arabic anywhere in `navigator.languages`; English pages: first language is Arabic), remembers any choice or toggle click in localStorage inside try/catch, and is rendered `hidden` so no-JS users see nothing. Details in `docs/language-banner.md`.

**Contact form.** Static Netlify form `name="contact"` in `ContactForm.astro` (both languages, same field names, honeypot `bot-field`), posting to `/thanks/` or `/en/thanks/` without JS. With JS it is sent in the background (`src/scripts/contact-submit.ts`, unit-tested) and only a 2xx from Netlify opens the receipt pop-up (`ReceiptDialog.astro`); anything else shows a line under Send. Keep both paths. `public/__forms.html` is a hand-maintained detection copy: any change to the form must be mirrored there; `verify:forms` fails on drift.

## Gotchas

- `design-export/` (and `design-reference/`) are local-only, git-ignored reference material from the design tool (`.dc.html`, not renderable). Don't build from, edit or import them; Echo (`CaseStudy.dc.html`) and `TypeOptions.dc.html` are intentionally ignored.
- Scroll-driven animation must use `animation-*` longhands with `animation-timeline: view()`; the `animation:` shorthand containing `view()` is dropped by Chromium after build minification.
- A noindex page needs three things together: `noindex` on `Base`, an exclusion in the sitemap `filter` in `astro.config.mjs`, and `Disallow` lines in `public/robots.txt` (`verify:seo` enforces it).
- No Content-Security-Policy on purpose (inline scripts and styles); headers live in `netlify.toml`.
- Wrap every `:hover` style in `@media (hover: hover)` (touch screens otherwise leave it stuck after a tap), keeping `:focus-visible` and state classes outside it.
- Don't drive per-frame scroll effects through a custom property on a large subtree (it restyles every descendant); write to the one element that moves, as `StarChart.astro` does.
- `.gitattributes` forces LF; keep new files LF.
- Browser/Lighthouse audit tooling (Playwright, Lighthouse) is not a repo dependency; install it in a temp directory outside the repo.

## Working rules for this project

- Never invent facts, numbers, client names, testimonials or an email address. Missing data becomes a `TODO(owner)` comment plus an entry in `docs/open-questions.md`; Arabic you author yourself gets a row in `docs/arabic-review.md`. Both files are append-only logs of decisions the owner has yet to review.
- Don't display prices, phone numbers, WhatsApp or booking links. Contact is the Netlify form only: no email address, `mailto:`, phone or booking link anywhere in the source (the owner's address lives only in Netlify's form notification settings).
- Real images live in `src/assets/<project>/` (originals in the git-ignored `portfolio-images/`); a new project without images uses `src/assets/placeholders/` marked `TODO(owner)`.
- Commit in small steps with clear messages; the project's commits end with the `Co-Authored-By` trailer given by the harness. The repo commits as `Avdullahh`. Don't push.

## Review guidelines

- Flag: Arabic/English parity breaks (a string, page or project in one language only), RTL layout bugs, accessibility regressions, invented facts, any email/phone/price in source, form changes not mirrored in `public/__forms.html`.
- Skip pure style nitpicks.
