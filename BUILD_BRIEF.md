# Build brief: aoalhazmi.com portfolio

## Goal
Turn my finished design into a production Astro site deployed on Netlify. The foundation must be clean and easy to extend: new projects, pages and languages should be additions, not rewrites.

## Working rules
- Plan first. Before writing code, reply with your proposed file structure, dependencies and step order, and wait for my approval.
- Work in small steps and commit after each one with a clear message.
- Ask me before any decision this brief doesn't cover. Never invent facts, numbers, client names or testimonials.
- Use the latest stable Astro, TypeScript in strict mode, and no UI framework unless a component truly needs one.
- Keep the output fully static (no server adapter).

## Design source
- `design-reference/` holds my exported design (local only, git-ignored; it is not in the repository). The `.dc.html` files use a design-tool format with a missing `support.js`, so they won't render directly. Read them for layout, copy, CSS, colours, fonts and interactions, and rebuild them faithfully as Astro components.
- Build from: Main (home), Amwaj, MindVault, JeddahLastMile, PostQuantum, FlightPunctuality, StarChart (background component).
- Ignore: CaseStudy.dc.html (Echo, parked) and TypeOptions.dc.html (reference only).
- Preserve the look: light old-library palette (walnut, oxblood, tobacco, parchment), Newsreader headings, IBM Plex Sans and Mono for text, Markazi Text and IBM Plex Sans Arabic for Arabic, the scroll-tied star chart background, ambient hero with typewriter line, morphing pill nav, featured project plus numbered project rows, playful micro-interactions.
- Respect `prefers-reduced-motion` for every animation.
- Store all colours, fonts and spacing as CSS custom properties in `src/styles/tokens.css`. No hard-coded colours in components.

## Languages
- Arabic is the default at `/`. English lives under `/en/`. Use Astro's built-in i18n routing with locales `ar` and `en`, defaultLocale `ar`, prefixDefaultLocale false.
- Keep project slugs in English in both languages, for example `/projects/amwaj/` and `/en/projects/amwaj/`.
- Set `lang` and `dir` on `<html>` per language (`dir="rtl"` for Arabic). Use CSS logical properties (inline-start/end) so one stylesheet works in both directions. Check the nav, the star chart and the typewriter in RTL.
- Put all interface strings in `src/i18n/ui.ts` with a typed helper. No hard-coded UI text in components.
- Write the Arabic naturally for a Saudi business audience, not as a word-for-word translation. Mark any Arabic you're unsure of in a list for my review.
- The language toggle links to the same page in the other language.

## Language suggestion banner (no automatic redirects)
- Never redirect visitors by browser language.
- On Arabic pages: if the browser's preferred languages contain no Arabic, show a small, dismissible banner in English offering "View this site in English" (linking to the equivalent /en/ page) and "Stay in Arabic".
- On English pages: if the browser's first preferred language is Arabic, show the same banner in Arabic, offering the Arabic page.
- Remember the visitor's choice (banner choice or toggle use) in localStorage, wrapped in try/catch, and don't show the banner again after a choice.
- The banner must not shift the layout or block content, and must work with JavaScript disabled (simply not shown).
- Add hreflang links for ar, en and x-default (pointing to the Arabic version) on every page and in the sitemap.

## Content structure
- Projects are a content collection defined in `src/content.config.ts`, with Markdown files in `src/content/projects/ar/` and `src/content/projects/en/`.
- Schema (validated, build fails if missing): title, summary, section (build | strategy | toolkit), featured (boolean), order (number), cover image with alt text, tags, date, optional external links.
- One dynamic route renders every project page. Adding a project must mean adding one Markdown file per language and nothing else.
- Sections on the home page: Build (shown first), Strategy, Toolkit. Amwaj is the featured project.
- Put the site name, contact email and social links in `src/config/site.ts`.

## Services and contact
- The home page includes a services section with my three packages (Starter, Standard, Store) describing what each includes. Do not display prices. Store the package data in one data file so prices can be added later.
- Contact is email only: no phone number and no call booking.
- Build a contact form with Netlify Forms: a static form with `data-netlify="true"`, name "contact", a honeypot field, and the fields name, email, business type, package of interest (optional) and message. Both languages use the same form name and fields.
- Add a hidden copy of the form in `public/__forms.html` as a detection fallback.
- After submitting, send visitors to a thank-you page in their language.

## SEO and sharing
- `site: "https://aoalhazmi.com"` in the Astro config.
- Sitemap via @astrojs/sitemap with i18n support, plus robots.txt.
- Unique title and meta description per page and language, canonical URLs, Open Graph and Twitter tags, and a default sharing image I can replace.
- Semantic HTML, one h1 per page, alt text on every image, visible focus states.

## Netlify and tooling
- `netlify.toml` with build command `npm run build`, publish directory `dist`, and a pinned Node version (also in `.nvmrc`).
- `.gitignore` covering node_modules, dist, .astro and env files.
- Scripts: dev, build, preview, check (astro check).
- Optimise images with Astro's image component. Load fonts efficiently with font-display swap, and tell me if you recommend self-hosting.

## Definition of done
- `npm run build` and `npm run check` pass with no errors or warnings.
- Every page works in both languages, on desktop and at 375px width, with no horizontal scroll.
- No broken internal links. The form markup is detectable by Netlify.
- Lighthouse scores of 90+ for performance, accessibility, best practices and SEO on the home page in both languages; report the scores.
- Finish with a short README describing how to add a project, a page, or a UI string.
- Then run /init so CLAUDE.md records these conventions.