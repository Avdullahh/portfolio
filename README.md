# aoalhazmi.com

Personal portfolio of Abdullah Alhazmi: websites for businesses, in Arabic and English.

**Live site:** [aoalhazmi.com](https://aoalhazmi.com) (Arabic) · [aoalhazmi.com/en](https://aoalhazmi.com/en/) (English)

<p>
  <img src="docs/images/home-en.png" alt="English home page: name, tagline, call-to-action buttons and the project showcase" width="49%">
  <img src="docs/images/home-ar.png" alt="Arabic home page, laid out right to left" width="49%">
</p>

## Highlights

- **Bilingual, Arabic first.** Arabic at `/`, English at `/en/`, from one set of components. One stylesheet
  serves right-to-left and left-to-right through CSS logical properties; every page carries canonical and
  hreflang links.
- **Works without JavaScript.** Content, navigation and the contact form all work with scripts off. The few
  scripts are small, vanilla, and respect `prefers-reduced-motion`.
- **Case studies as content.** Each project is one MDX file per language. The build fails if a language is
  missing, a required field is malformed or an image doesn't exist.
- **Checked on every build.** Type checks, unit tests, and scripts that verify forms, SEO tags and every
  internal link in the built site.
- **Fast.** Lighthouse 100 in all four categories on mobile and desktop, measured on a local production
  build ([method](docs/lighthouse.md)).

## Tech stack

[Astro 7](https://astro.build) (static output) · TypeScript (strict) · MDX · plain CSS with design tokens ·
self-hosted fonts via Fontsource · Netlify (hosting and forms). No UI framework.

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
docs/                   notes, the original brief and the maintainer guide (see "Docs" below)
public/                 served as-is: favicon.svg, og-default.png, robots.txt, __forms.html
scripts/                verify-forms / verify-seo / verify-links, make-og-default (placeholder sharing image)
tests/                  language-banner logic and Services content contracts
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

Maintainer recipes (add a project, a page or a UI string), conventions and the deployment checklist are in
[docs/maintaining.md](docs/maintaining.md).

## Docs

| File | Contents |
|---|---|
| [docs/maintaining.md](docs/maintaining.md) | Recipes (add a project, a page, a UI string), conventions, deployment and the launch checklist |
| [docs/BUILD_BRIEF.md](docs/BUILD_BRIEF.md) | The original requirements |
| [docs/case-study-blocks.md](docs/case-study-blocks.md) | The MDX blocks, their props and the writing rules |
| [docs/language-banner.md](docs/language-banner.md) | When the language suggestion shows, what is stored |
| [docs/lighthouse.md](docs/lighthouse.md) | Scores, method and how to repeat the measurement |
| [docs/open-questions.md](docs/open-questions.md) | Decisions made without the owner, by step, and the launch checklist |
| [docs/arabic-review.md](docs/arabic-review.md) | Arabic strings written by Claude that need a native check |

## License

© Abdullah Alhazmi. All rights reserved. The code is public to read, but no licence is granted to copy,
modify or redistribute it, its text or its images.
