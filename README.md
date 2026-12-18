# aoalhazmi.com

Personal portfolio for Abdullah Alhazmi. An Astro 7 static site (TypeScript strict, no UI framework),
Arabic by default at `/`, English at `/en/`, deployed on Netlify. Case studies are MDX content files;
everything else is Astro components, one stylesheet of design tokens and a few vanilla scripts.

## Quick start

Needs Node 24 (`.nvmrc`, `engines`, and Netlify all say 24).

```sh
nvm use          # picks Node 24 from .nvmrc
npm ci           # install from the lockfile
npm run dev      # dev server with hot reload (http://localhost:4321)
```

| Command | What it does |
|---|---|
| `npm run dev` | Astro dev server. |
| `npm run build` | Static build into `dist/` (what Netlify runs). Fails on invalid content. |
| `npm run preview` | Serves `dist/` locally. Run `build` first. |
| `npm run check` | `astro check`: TypeScript and Astro diagnostics. Must be 0 errors, 0 warnings, 0 hints. |
| `npm test` | Node's built-in test runner on `tests/*.test.mjs` (language-banner logic and Services content contracts). |
| `npm run verify` | After a build: `verify:forms` (Netlify form identical in both pages and `public/__forms.html`), `verify:seo` (titles, descriptions, h1, canonical, hreflang, sitemap, robots, og tags), `verify:links` (every internal href, src, anchor, sitemap URL and ARIA reference resolves in `dist/`). |
| `npm run qa` | Everything in order: build, check, verify, test. Run this before pushing. |

## Project structure

```
astro.config.mjs        site URL, i18n (ar default, no prefix; en under /en/), MDX, sitemap (+ x-default)
netlify.toml            build command, Node version, cache and security headers
BUILD_BRIEF.md          the original requirements
public/                 served as-is: favicon.svg, og-default.png, robots.txt, __forms.html
scripts/                verify-forms / verify-seo / verify-links, make-og-default (placeholder sharing image)
tests/                  language-banner logic and Services content contracts
docs/                   notes (see "Docs" below)
src/
  config/site.ts        site-wide facts: URL, names, social links
  i18n/ui.ts            every short UI string, both languages (typed); locales, localeMeta, useTranslations
  i18n/home.ts          long-form home copy: typewriter lines, services strips, About
  i18n/utils.ts         localeUrl(), otherLocale(), alternateUrls() (hreflang)
  data/packages.ts      the three service packages (both languages; stable form values)
  content.config.ts     the `projects` collection and its frontmatter schema
  content/projects/
    ar/<slug>.mdx       one case study per language,
    en/<slug>.mdx       same slug in both
  lib/                  projects.ts (queries, language check), sections.ts, assets.ts, star-data.ts
  components/
    home/               Hero, Work, Services, About, Contact, ContactForm
    case-study/         MDX blocks (Section, Stats, Cards, Figure, Tabs, Slides ...), index.ts maps them
    pages/              shared page bodies taking `locale`: HomePage, ProjectPage, ThanksPage
    Island, LangToggle, LangBanner, SiteFooter, SocialLinks, StarChart   site chrome
  layouts/Base.astro    <html lang dir>, meta, canonical, hreflang, Open Graph, skip link, banner
  pages/                Arabic routes: index, projects/[slug], thanks
  pages/en/             English routes, mirror of the above
  scripts/lang-choice.ts   pure logic of the language suggestion banner
  styles/               tokens.css (all colours, fonts, spacing), global, shared, case-study, fonts
  assets/<project>/     the real case-study images (amwaj, mindvault, jeddah-last-mile, post-quantum, flight-punctuality)
  assets/placeholders/  project-cover.svg and figure.svg, for a new project until its images arrive
```

Route files are thin: they pass `locale` to a component in `src/components/pages/`. Pages name
themselves with a locale-neutral path (`/`, `/projects/amwaj/`); `localeUrl(locale, path)` turns that into
the real URL (`/projects/amwaj/` or `/en/projects/amwaj/`).

## Add a project

One file per language, same slug. Nothing else needs editing: not the home page, routes, nav, sitemap or
filters. The home rows, the filter buttons, the project page, the "next project" link and the sitemap
all derive from the content collection.

1. Put the cover image in `src/assets/` (for example `src/assets/my-project/cover.png`). Until you
   have one, point at `../../../assets/placeholders/project-cover.svg`.
2. Create `src/content/projects/en/my-project.mdx` and `src/content/projects/ar/my-project.mdx`.
   The file name is the slug and the URL (`/projects/my-project/`, `/en/projects/my-project/`).
3. Fill in the frontmatter (this is the real header of `en/amwaj.mdx`):

```yaml
---
title: 'Amwaj Alkhaleej'
summary: 'A bilingual website, a secured domain and email, and an Amazon.sa store ...'  # also the meta description
section: build            # build | strategy | toolkit
featured: true            # true = shown in the large showcase frame on the home page
order: 1                  # position within its section
cover:
  src: ../../../assets/placeholders/project-cover.svg   # path relative to this file
  alt: 'Amwaj Alkhaleej homepage'
tags: ['build', 'Astro']
date: 2026-01-01
links:                    # optional, header buttons; the first is the dark one
  - label: 'Visit amwajk.com'
    href: https://www.amwajk.com
kicker: 'BUILD · FAMILY BUSINESS'     # optional header extras
tagline: 'a shop, taken online.'
meta:
  - { label: 'Role', value: 'Set up and run the digital side' }
---
```

   Required: `title`, `summary`, `section`, `featured`, `order`, `cover.src`, `cover.alt`, `tags`, `date`.
   Optional: `links`, `kicker`, `tagline`, `meta`, `notes`, `artifact`, `showcase.media`.
   Omit `showcase.media` (or set `kind: image`) to use the cover in the shared home frame.
   Notes keep three entries: plain strings or `{ text, at: { x, y } }` for numbered
   callouts. Coordinates are percentages of the media box, measured from its logical
   start (mirror x in Arabic). The media box takes the image's or video's own aspect
   ratio, so there is no mat to account for.
   Dashboards put their notes on each `views[]` entry; see the `running` pilot in
   commit 019940a (removed from the site for now) and
   `src/lib/dashboard-callouts.ts` for data-derived coordinates and plot geometry.
   For video, use `kind: video`, `title` (host or project name), and `recordings.en` plus
   `recordings.ar`, each with `webm`, `mp4` (public paths), `poster` (relative to `src/assets/`)
   and `labelKey` (an existing translated key in `src/i18n/ui.ts`). See Amwaj for a full example.
   The page locale selects the initial recording; native controls and both recordings remain
   available without JS. Both languages must use the same effective media kind (omission means
   image). For a dashboard, use `kind: dashboard` with `title`, `dataKind`
   (`sample | public | personal | hidden`), `source.label` (plus `source.href`, required for
   public data) and 1 to 4 `views`, each `{ chart, series, label, caption }`. Charts: `zones`
   (stacked weekly heart-rate-zone minutes, needs a weekly series) and `pace-hr` (one dot per run,
   needs a runs series). Series are JSON files in `src/data/series/`, validated and registered in
   `src/lib/series.ts`; a missing series, a chart/series mismatch, a `dataKind` that differs from
   the series (other than `hidden`) or numbers in a hidden dashboard's text fail the build. Both
   languages must use the same `dataKind`, charts and series. A `modelcard` artifact needs a
   dashboard (its stamp reads `dataKind`). The `running` pilot in commit 019940a is a full
   example; its series stay in `src/data/series/` for the chart tests.
   Write both files in their own language (title,
   summary, alt, tags, body); `section`, `featured`, `order`, `date` and the slug should match.
4. Write the body below the frontmatter: Markdown prose plus the blocks in
   [docs/case-study-blocks.md](docs/case-study-blocks.md). They need no imports; wrap everything in
   `<Section>`. A plain `.md` file also works but has no blocks.
5. Run `npm run dev` or `npm run qa`.

How it behaves:

- **Order.** Projects are sorted by section (Build, Strategy, Toolkit), then `order`, then slug.
  Only sections that have projects get a filter button. `featured` projects are the ones the showcase
  frame opens with; the rest swap in when chosen.
- **Build checks.** The build fails with a message when a required field is missing or malformed, when
  `section` is not one of the three, when `cover.src` is not a real file, when a `links` href is not
  a URL, or when a slug exists in only one language ("Project X has no ar version"). An `src` in a
  block that does not exist in `src/assets` also fails.
- Case-study images: `src="my-project/home.png"` is relative to `src/assets/`; always give the real
  `width` and `height`.

Checked: a throwaway project (one `.mdx` per language, nothing else edited) appeared in the home
rows of `/` and `/en/`, built its own page in both languages with the right titles, joined the
sitemap with alternates, and passed `npm run verify`. Removing the `summary` line, or deleting the
Arabic file, failed the build with the messages above.

## Add a page

Pages are one shared component plus two thin route files.

1. Add the strings to `src/i18n/ui.ts` in `en` and `ar` (see the next section), for example
   `privacy.title` and `privacy.description`.
2. Create `src/components/pages/PrivacyPage.astro`. Take a `locale` prop, define the locale-neutral
   `path`, and pass it to `Base` and `LangToggle` (use `ThanksPage.astro` as the template):

```astro
---
import Base from '../../layouts/Base.astro';
import LangToggle from '../LangToggle.astro';
import { site } from '../../config/site';
import { useTranslations, type Locale } from '../../i18n/ui';

interface Props { locale: Locale }
const { locale } = Astro.props;
const t = useTranslations(locale);
const path = '/privacy/';
---
<Base locale={locale} path={path} title={`${t('privacy.title')} | ${site.name[locale]}`} description={t('privacy.description')}>
  <header class="container"><LangToggle locale={locale} path={path} /></header>
  <main id="main" class="container"><h1>{t('privacy.title')}</h1></main>
</Base>
```

3. Add the routes, `src/pages/privacy.astro` (`<PrivacyPage locale="ar" />`) and
   `src/pages/en/privacy.astro` (`<PrivacyPage locale="en" />`), importing from `../components/pages/`
   and `../../components/pages/` respectively.

What you get for free: the canonical URL, `hreflang` ar/en/x-default and Open Graph tags (all built
from `path`), the language toggle pointing at the other language's version, the skip link, the language
banner (it offers this same page in the other language), and a sitemap entry with alternates.
Every page needs exactly one `<h1>`, a unique title and a description; `verify:seo` fails otherwise.

- **Keep a page out of search:** add `noindex` to `<Base>`. Then also exclude it from the sitemap
  (`filter` in `astro.config.mjs`, currently matching `/thanks/`) and add `Disallow:` lines for both
  URLs to `public/robots.txt`. `verify:seo` fails until both are done.
- **Nav link:** the island nav only holds the four home-page sections (`items` in `Island.astro`; each
  `id` must be a section on the home page). For a link to a new page, the footer (`SiteFooter.astro`)
  is the natural place: `<a href={localeUrl(locale, '/privacy/')}>{t('privacy.title')}</a>` (this footer
  link was not tested).
- A page with a dynamic route follows `src/pages/projects/[slug].astro`.

Checked: a throwaway `/privacy/` page built this way gave the right canonical and hreflang in both
languages, a working language toggle and a sitemap entry; `npm run check` failed while the Arabic
strings were missing; with `noindex` added, `verify:seo` failed until the sitemap filter and
`robots.txt` were updated, then passed with 0 sitemap entries for it.

## Add or change a UI string

All short interface text lives in `src/i18n/ui.ts`. English (`en`) defines the keys; Arabic (`ar`) is
typed `Record<UIKey, string>`, so a missing key fails `npm run check`.

1. Add `'footer.privacy': 'Privacy'` to `en`, then the same key to `ar`.
2. Use it: `const t = useTranslations(locale);` then `{t('footer.privacy')}`. For placeholders,
   write `{tier}`-style placeholders in the string and fill it with `fmt(t('services.pick'), { tier })` (`fmt` is exported from `ui.ts`). Unknown keys are a
   type error.
3. Never hard-code visible text in a component. Content (case-study prose) belongs in the `.mdx` files.
4. If you wrote the Arabic yourself and want a native check, add a row (key, Arabic, why unsure) to
   [docs/arabic-review.md](docs/arabic-review.md). It lists everything that is not the owner's own wording.

Other copy:

- **Long-form home copy** (typewriter lines, "how a project runs" steps, About text) is in
  `src/i18n/home.ts`; English defines the shape, Arabic must match it.
- **Packages** (Starter, Standard, Store) are in `src/data/packages.ts`; the Services cards and the
  contact form's package list both read from it. Edit both languages together. Each card has a tier,
  name, `forWhom`, features, `terms.turnaround`, `terms.support` and exclusions. Revision rounds are
  in the shared `services.inclusions` array in `src/i18n/home.ts`, alongside `services.addons` and
  the unchanged nudge/process copy. Short Services labels live in `src/i18n/ui.ts`.
  No prices are supported or displayed. Keep submission values `Starter`, `Standard`, `Store` and
  `Not sure` stable; any form value change must be mirrored in `public/__forms.html` (see Deployment).
  Record changed commitments in `docs/open-questions.md` and Arabic copy in `docs/arabic-review.md`.
  Cards reveal on desktop hover/keyboard focus. Touch uses disclosure buttons, one open card at a
  time; Choose stays above details and uses the existing contact preselection script. No-JS touch
  shows all details. See [Services browser checks](docs/services-redesign.md) when changing this interaction.
- **Name and socials:** `src/config/site.ts`. There is deliberately no email address in the code.

## Add a language (outline, not tested)

Two languages are assumed in several places, so this is a real change rather than a config flip.
Roughly:

1. `astro.config.mjs`: add the code to `i18n.locales` and to the sitemap `i18n.locales` map. A
   non-default language gets a `/<code>/` prefix.
2. `src/i18n/ui.ts`: add it to `locales`, add an entry to `localeMeta` (`dir`, `htmlLang`, `ogLocale`),
   write a full dictionary and include it in `ui`. Do the same for `home.ts` and `packages.ts` (both
   hard-code `en` and `ar` fields).
3. `src/i18n/utils.ts` and `LangToggle.astro`: `otherLocale()` is a two-way switch; with three languages
   the toggle needs a menu or list.
4. Content: a new folder `src/content/projects/<code>/` with every slug (the build enforces it), and
   route files in `src/pages/<code>/`.
5. The language banner (`src/scripts/lang-choice.ts`, `LangBanner.astro`, `docs/language-banner.md`) is
   written for ar/en: its rules, strings and tests would need redesigning.
6. Typography: `--script-scale` is set per language in `tokens.css` (`:lang(ar)`), `fonts.css` and the
   font preload in `Base.astro` need the new script's fonts (add `@fontsource` packages).
7. Hreflang and the sitemap follow `locales` automatically; also review `public/robots.txt`,
   `verify-*.mjs` (they hard-code `/en/`) and `__forms.html`/the thanks pages.

## Conventions

- **Tokens only.** Every colour, font, size, space, radius, shadow and easing is a custom property in
  `src/styles/tokens.css`. No hex or rgb anywhere else; add a token instead.
- **Logical properties.** `margin-inline`, `padding-block`, `inset-inline`, `text-align: start`, never
  left/right, so one stylesheet serves RTL and LTR.
- **`--script-scale`.** Font sizes are `calc(var(--fs-x) * var(--script-scale))` (Arabic is 1.08, display
  sizes use `--script-scale-display`). Arabic has no letter-spacing and no italics.
- **Reduced motion.** Every animation and transition is off under `prefers-reduced-motion`
  (`global.css`), and JS animations check it too.
- **No hard-coded UI text.** Strings come from `ui.ts` via `useTranslations`.
- **No prices displayed.** Packages show scope and terms only.
- **Contact is the email only.** No phone, WhatsApp or booking. There is no email address
  or `mailto:` link in the source; the contact form is the only way in.
- **The language banner never redirects.** It only suggests, and a stored choice stops it
  ([docs/language-banner.md](docs/language-banner.md)).
- **Never invent facts.** Missing data is a `TODO(owner)` comment plus an entry in `docs/open-questions.md`.
- Case-study images go through Astro's image pipeline; the placeholders are marked `TODO(owner)`.

## Deployment (Netlify)

`netlify.toml` holds the settings, so a connected repository needs no manual build config:

- Build command `npm run build`, publish directory `dist`, `NODE_VERSION = "24"`.
- Headers: `/_astro/*` is cached for a year (`immutable`); every path gets `X-Content-Type-Options`,
  `Referrer-Policy`, `X-Frame-Options: SAMEORIGIN` and a `Permissions-Policy`. There is no
  Content-Security-Policy on purpose (the pages use inline scripts and styles; see `docs/open-questions.md`).

**Contact form.** The form (`name="contact"`, `data-netlify`, a honeypot field) is in
`src/components/home/ContactForm.astro`, rendered on both home pages, and posts to `/thanks/` or
`/en/thanks/`. Netlify finds forms by scanning the HTML at deploy time, so `public/__forms.html` carries a
hidden copy as a fallback. **Keep the two in sync** (form name, attributes, field names, package values).
After editing either, run `npm run build && npm run verify:forms`; it compares both built pages and the
fallback and fails on any difference.

**First deploy**

1. In Netlify: Add new site, import the repository. Confirm the build uses Node 24 (the log prints it).
2. Forms: check that "contact" is detected. Under Forms > Form notifications, add an email notification
   to the address that should receive messages (notifications are not on by default). Send one real
   message in each language. Consider Akismet or reCAPTCHA if spam arrives.
3. Check the response headers on a live page (browser dev tools, Network tab) against `netlify.toml`.
4. Domain: add `aoalhazmi.com` and `www`, point DNS at Netlify (Netlify DNS, or an A/ALIAS record for the
   apex and a CNAME for `www`), wait for the HTTPS certificate, then choose the primary domain so the
   other redirects to it. `site` in `astro.config.mjs` is already `https://aoalhazmi.com`, so canonicals,
   hreflang, the sitemap and `og:image` URLs are right once the domain is live.
5. Run Lighthouse on the live URLs (home in both languages, mobile and desktop); method and the
   localhost results (all 100) are in [docs/lighthouse.md](docs/lighthouse.md). Real network and real
   images can change the numbers. Submit `https://aoalhazmi.com/sitemap-index.xml` to Search Console.

No Netlify form submission has been tested yet; only the markup checks run.

## Before launch

The full list, with reasoning, is "Before launch (owner checklist)" at the end of
[docs/open-questions.md](docs/open-questions.md). In short:

- [x] Contact email: intentionally not in the source; the form is the only contact route (set the notification address in Netlify).
- [x] Real images: all covers, figures and slides are in `src/assets/<project>/` with real `width` and `height` (see "Images step" in `docs/open-questions.md`). The unprocessed originals are git-ignored in `portfolio-images/`.
- [ ] Sharing image: replace `public/og-default.png` (1200 x 630).
- [ ] Arabic review: go through [docs/arabic-review.md](docs/arabic-review.md).
- [ ] Missing project links (PDF and code for Post-quantum and UK flight punctuality), real dates, prices
      if wanted.
- [ ] Netlify: form detected, notification email set, a real test message in each language.
- [ ] Domain, DNS and HTTPS; submit the sitemap; run Lighthouse on the live site.
- [ ] Details left out rather than invented: Twitter/X handle, job title and employer for the structured data.

## Docs

| File | Contents |
|---|---|
| [docs/case-study-blocks.md](docs/case-study-blocks.md) | The MDX blocks, their props and the writing rules |
| [docs/language-banner.md](docs/language-banner.md) | When the language suggestion shows, what is stored |
| [docs/lighthouse.md](docs/lighthouse.md) | Scores, method and how to repeat the measurement |
| [docs/open-questions.md](docs/open-questions.md) | Decisions made without the owner, by step, and the launch checklist |
| [docs/arabic-review.md](docs/arabic-review.md) | Arabic strings written by Claude that need a native check |
