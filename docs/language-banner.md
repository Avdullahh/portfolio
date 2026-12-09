# Language suggestion banner

The site never redirects by browser language. When the browser's languages suggest the other
language, a small banner offers it; the visitor decides.

## When it shows

| Page | Banner language | Shown when |
|---|---|---|
| Arabic (`/...`) | English | the browser's preferred languages (`navigator.languages`, else `navigator.language`) contain **no** Arabic (primary subtag `ar`, so `ar`, `ar-SA`; not `arn`) |
| English (`/en/...`) | Arabic | the browser's **first** preferred language is Arabic |

It offers a link to the equivalent page of the current page (built from the page's locale-neutral
`path` with `localeUrl`, so `/projects/amwaj/` offers `/en/projects/amwaj/`, thanks pages included),
a "stay" button and a close button. Escape also closes it.

## Remembered choice

- localStorage key: **`aoalhazmi.lang-choice`**, value `ar` or `en` (the language the visitor chose).
- Written when the visitor clicks the banner's offer (the language they chose to go to), clicks
  "stay", dismisses it (close button or Escape), or uses the language toggle (any `[data-lang-toggle]`
  link). The toggle and the offer stay plain links: the choice is recorded on click, then the browser
  navigates normally.
- Once any valid value exists the banner never shows again.
- Every storage access is in try/catch (reading `window.localStorage` itself can throw). If storage
  is blocked the banner still works for that page view; it just cannot be remembered.

## Not disruptive

- Rendered on every page by `Base.astro` with the `hidden` attribute. Without JavaScript nothing is
  shown and nothing changes. Only the script reveals it, after the check.
- Fixed to the bottom (`--z-banner`, safe-area inset), compact, opacity-only entrance (off under
  `prefers-reduced-motion`). It adds no layout shift: a fixed box moves nothing, and while it is up
  the page gets bottom padding equal to its height so the last content is never covered.
- `role="region"` with a name in the banner's own language, and `lang`/`dir` of the banner's
  language on the banner element (an English banner inside an Arabic page is `lang="en" dir="ltr"`).
  It is never focused automatically.

## Where things are

- `src/scripts/lang-choice.ts`: the pure logic (detection, storage helpers, the key).
- `src/components/LangBanner.astro`: markup, styles, reveal script. Strings: `banner.suggestEn.*`
  (English text, shown on Arabic pages) and `banner.suggestAr.*` (Arabic text, shown on English
  pages) in `src/i18n/ui.ts`; both dictionaries hold the same text for these keys.
- `src/components/LangToggle.astro`: small script that records the toggle click.
- `tests/lang-choice.test.mjs`: `npm test` (Node's built-in runner, Node 24 loads the `.ts` file).
