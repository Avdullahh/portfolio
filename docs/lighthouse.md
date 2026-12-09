# Lighthouse results

Measured on 9 December 2026 (step 11), on the build at commit "Case-study figures and slides:
responsive widths and sizes for real images" plus the docs commits after it.

- **Tool:** Lighthouse 13.7.0 (Node API), Chrome 158 (headless, `--headless=new`), Node 24.12, Windows 11.
- **Throttling:** Lighthouse's default simulated throttling. Mobile preset = Moto G Power emulation, slow 4G, 4x CPU slowdown; desktop preset = Lighthouse's desktop config.
- **Pages:** the home page in Arabic (`/`) and English (`/en/`).
- **Runs:** 3 per page and preset; the table shows the median score of the 3 (the lowest single run was 99, noted below).
- **Server:** the built `dist` folder served locally, two ways. (a) A small static server that copies what Netlify does: brotli/gzip for HTML, CSS, JS and SVG, plus the cache and security headers from `netlify.toml`. (b) `astro preview`, which sends no compression and no cache headers. Both give the same scores.
- **Not measured:** the deployed site. Localhost has no real network, CDN or HTTP/2; run it again after the first deploy.

## Scores (median of 3, server with Netlify-style compression and headers)

| Page | Preset | Performance | Accessibility | Best practices | SEO | LCP | CLS | TBT |
|---|---|---|---|---|---|---|---|---|
| Arabic `/` | Mobile | 100 | 100 | 100 | 100 | 1.44 s | 0.0009 | 0 ms |
| Arabic `/` | Desktop | 100 | 100 | 100 | 100 | 0.25 s | 0.0006 | 0 ms |
| English `/en/` | Mobile | 100 | 100 | 100 | 100 | 1.37 s | 0.0004 | 0 ms |
| English `/en/` | Desktop | 100 | 100 | 100 | 100 | 0.25 s | 0.0001 | 0 ms |

Single runs: performance was 99 in one of three mobile runs for each language (LCP 2.2 s, from run-to-run variation in the simulated throttling); every other run of every category was 100.

## Plain `astro preview` (no compression, no cache headers), median of 3

| Page | Preset | Performance | Accessibility | Best practices | SEO |
|---|---|---|---|---|---|
| Arabic `/` | Mobile | 100 | 100 | 100 | 100 |
| Arabic `/` | Desktop | 100 | 100 | 100 | 100 |
| English `/en/` | Mobile | 100 | 100 | 100 | 100 |
| English `/en/` | Desktop | 100 | 100 | 100 | 100 |

## What the first measurement found and what changed

The first run (before any change) already scored 97 to 100 everywhere, so nothing was needed to reach 90. Lighthouse still listed these, and they were fixed:

- The first showcase image (the largest element on the mobile first screen) was loaded eagerly but without `fetchpriority="high"`. Added.
- "Label in name" (an unscored check): the language link and the project rows' screen-reader names did not contain their visible text. Fixed (see `docs/open-questions.md`, step 11).
- The Arabic page downloaded the 147 KB Newsreader Italic file for the star chart's tiny numerals. They are upright in Arabic now, in line with the site's no-italics rule for Arabic.

Left as is: three small render-blocking stylesheets (estimated 40 to 140 ms, no score impact) and the network dependency tree note.

## Repeat the measurement

```
npm run build
npx astro preview --port 4401
# in another folder outside the repository, so the repo gets no Lighthouse dependency:
npm i lighthouse chrome-launcher
npx lighthouse http://localhost:4401/en/ --preset=desktop --only-categories=performance,accessibility,best-practices,seo --view
```

Leave `--preset` out for mobile. Run it 3 times and take the median, because single runs vary by a few points.
