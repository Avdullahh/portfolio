# Open questions

Decisions Claude could not settle without you. Each is marked `TODO(owner)` in the code or content.

## Step 4: project content collection

- **Project dates.** The design only gives the year (2026) for Amwaj, MindVault, Post-quantum and UK flight punctuality, so their `date` is `2026-01-01`. Jeddah Last Mile uses `2026-08-23` (the "Presented" date in its design page). Give real dates if you want them shown or used for ordering (ordering currently uses `section` then `order`, not `date`).
- **Cover images.** ~~All ten project files point at the shared placeholder.~~ Done (images step): every project file now uses a real cover (see "Images step" below). Alt text is the design's per-project alt text.
- **Case-study body text.** Resolved in steps 7a and 7b: all five case studies now have full body text in both languages (`src/content/projects/{en,ar}/*.mdx`).
- **Post-quantum and UK flight punctuality links.** The design points their buttons ("Code and data", "Read the report (PDF)") at uploaded files that are not in the export. Their `links` are omitted (a `TODO(owner)` comment is in each file). Supply public URLs or the files.
- **Tags.** The design's first tag is the category word ("build", "toolkit"), which duplicates `section`. Kept verbatim; a later step may drop it from display.

## Carried to later steps

- Step 9: Open Graph/Twitter/og:image meta and the sitemap x-default alternates are done (see "Step 9" below).

## Step 5: home page (hero, work, about, footer, nav, star chart)

- **Showcase swap vs. plain links.** In the design, a project row outside the showcase is a button that puts that project in the big showcase frame; only the selected row is a link. The brief wants every row to link to its page, so rows are real links and JS adds the swap: clicking a row that is not in the showcase shows it there (one pre-rendered panel per project), clicking the selected row (or the showcase) opens the project page. Without JS every row simply opens its page. If you would rather have rows always navigate, delete the row click handler in `src/components/home/Work.astro`.
- **Image fit per project.** The design styles each project's showcase image as cover, contain or white-backed contain. That is not in the content schema, so every cover is shown at its natural ratio (max 620px high). Checked with the real covers (images step): all five are landscape and the frame takes its width from the cover's own ratio, so nothing is cropped or letterboxed and no `fit` field is needed.
- **Browser frame.** The design shows the browser bar only for Amwaj, with `www.amwajk.com`. It now appears for the `featured` project and takes its host from the project's first link.
- **Socials moved to the footer.** The design puts the LinkedIn and GitHub pills in the contact section; per the step brief they are in the footer (`SocialLinks.astro`, reusable by the contact section in step 6). The footer has no email or mailto: the owner chose the contact form as the only route.
- **Availability wording.** `footer.available` ("Available for new projects") was replaced by `availability.label` using the design's "Available for freelance projects" in the hero and footer.
- **Star chart is not mirrored in RTL.** The design places the chart outside the RTL wrapper, so it sits right of centre in both languages (behind the hero text in Arabic, softened by the halo). Kept as designed; a mirror would be one `scaleX(-1)`/offset change in `StarChart.astro`.
- **Not replicated (defined in the design but unused there).** The ripple-dots banner (`.banner`, `.dots`, `ripple`) has CSS but no markup in Main.dc.html, so it is not built. The prototype's inline contact form and its `{ email, message }` script belong to step 6.
- **Nav on a short page.** The active item follows scroll position; because the services and contact sections are placeholders (short), "Services" only highlights briefly until step 6 fills them. The last item is also forced active at the very bottom of the page.

## Step 6: services, contact form, thank-you pages

- **Prices.** None are displayed. `src/data/packages.ts` has an optional `price` per package (`{ en, ar }`); the services section renders it only when set. Nothing sets it. TODO(owner): add prices when you decide to show them. Step 02 of "how it works" still says "Scope, price and timeline in writing" (your wording), which is not a price.
- **Contact is email only; what was removed from the design's contact block.** The design has no phone number, WhatsApp link or call booking in the contact section, so none were removed for that reason. What I did drop: the "Contact me" button that reveals the form (the form is always visible, so it works without JS and the package buttons can scroll to it), the Cancel button, `novalidate`, the prototype's JS "Sending..." and "Message sent" states (replaced by a real post to the thank-you page), and the LinkedIn/GitHub pills (step 5 already moved them to the footer).
- **WhatsApp and call wording stays in the package features.** "WhatsApp, call and map buttons" and "a WhatsApp button" describe what the client's site or store gets, not how people contact you, so they are kept verbatim.
- **Fields.** The design's form had only email and message. Per the brief it now has name, email, business type, package of interest (optional) and message. Required: name, email, business type, message. Package values are `Starter`, `Standard`, `Store`, `Not sure` (English in both languages, empty if skipped).
- **Owner email.** Decided: no email address or mailto anywhere in the source. The form is the only contact route; the receiving address is set in Netlify (Forms > Form notifications).
- **Netlify setup you must do.** After the first deploy, in the Netlify UI open Forms, check "contact" is detected, and set the notification email under Forms > Form notifications. Spam: the honeypot is `bot-field`; consider enabling Netlify's reCAPTCHA/Akismet if spam appears. I could not test a real submission (no Netlify in this environment); I confirmed the markup, the `action` and the POST body the browser sends.
- **Keep `public/__forms.html` in sync** with `src/components/home/ContactForm.astro`. Run `npm run build && npm run verify:forms`; it compares the form name, attributes, field names and package options across `dist/index.html`, `dist/en/index.html` and the fallback, and fails if they differ.
- **Validation messages.** Native constraint validation does the checking (works with no JS). With JS, errors appear inline in the page's language using the design's two error strings (plus two new ones), because the browser's own bubbles follow the browser's language, not the page's. Without JS the browser's bubbles are used.
- **Per-package button.** Each package card has a "Choose {tier}" link (not in the design) that scrolls to the form and, with JS, pre-selects that package. Without JS it just scrolls.
- **Design details dropped or changed.** The Starter card's inline `height: 98px` on the terms block was a design-tool artifact; removed (terms are pinned to the card bottom instead). The package feature star is hidden from screen readers. The dark card's shadow uses the existing 18% token instead of a one-off value. Arabic eyebrows, form labels and package terms use the body face instead of Plex Mono, whose wide space made Arabic phrases look gappy (the `.eyebrow` change in `shared.css` also affects the step 5 About eyebrow).
- **Thank-you pages.** `/thanks/` and `/en/thanks/` are `noindex` and excluded from the sitemap. Their copy is the design's own "Message sent / Thanks, I'll reply within one business day." in both languages.
- **Resolved from step 5.** The nav "short page" caveat is gone: with the real Services section, each of the four nav items is active over a long scroll range at 375px and 1440px in both languages.

## Step 7a: case-study infrastructure, Amwaj, MindVault

- **MDX instead of Markdown (for you to veto).** The brief says projects are Markdown, but the case studies need rich blocks. `@astrojs/mdx` is added (an Astro integration, not a UI framework). Each project is still ONE file per language, now `<slug>.mdx` (a `.md` file still works), and the blocks need no imports. Authoring guide: `docs/case-study-blocks.md`. To go back to pure Markdown you would lose the stat rows, tabs, cards and figures.
- **Optional frontmatter extras.** `kicker`, `tagline` and `meta` (list of label/value) are optional and feed the page header (the design's "BUILD · FAMILY BUSINESS", the muted half of the title, and the Role/Stack/Year list). Nothing required was added.
- **Base layout change.** `Base.astro` gained a named `head` slot (used for a `<noscript>` style so tab panels show without JavaScript). Nothing else in it changed.
- **Case pages vs the earlier simple page.** The old placeholder page (cover image, tags, links list) is replaced by the design's layout. The design's case pages show no cover image and no tag list, so neither is shown; tags and cover remain home-page data. The first tag is shown on the "Next project" row, as in the design.
- **Island nav on case pages.** It links back to the home sections (`/#work`, ...), marks "Work" as current and has the language link for this page; the scroll tracking and project preview exist only on the home page.
- **Tabs start on the page's language (Amwaj).** The design's English/Arabic switch opens on the page's own language, so the Arabic page opens on the Arabic screenshot. Set per file with `initial`.
- **Tabs without JavaScript.** Every panel is shown, stacked, each under its own label, and the buttons are hidden. With JavaScript they are tabs with arrow-key, Home and End support (arrows follow the screen direction in Arabic).
- **Amwaj's white bar.** Resolved in the images step: the real screenshot is already clean, so the bar was removed (see below). Originally: the design draws a white box over part of the third phone screenshot (the Amazon.sa listing), presumably hiding a detail. Kept as `redactTop`/`redactHeight` on that figure. If you supply an already-redacted image, delete those two props in both language files.
- **Design details not replicated.** The design's `.code` block style exists but no page uses it (fenced code blocks are styled anyway). The Amwaj and MindVault buttons in the design were plain links; they now open in a new tab like the other external links. The browser frame's language switch is now a labelled tab group (`role=tablist`) instead of two toggle buttons.
- **Images the owner must supply** (~~placeholders~~ all supplied in the images step, see below; the original table follows for reference; they were the shared `src/assets/placeholders/figure.svg`; each use has a `TODO(owner)` comment in its content file, in both languages). To swap one, put the file in `src/assets/` and change the `src` in the `.mdx` (and keep `width`/`height` equal to its pixel size):

  | Page | Image | Size |
  |---|---|---|
  | Amwaj | Home page in English, browser frame (alt "Amwaj Alkhaleej homepage in English") | about 1440 x 900, cropped from the top |
  | Amwaj | Home page in Arabic, browser frame | about 1440 x 900 |
  | Amwaj | Arabic homepage on a phone | 1206 x 2142 |
  | Amwaj | Mixers and basins category on a phone | 1206 x 2142 |
  | Amwaj | Amazon.sa product listing on a phone (white bar drawn over it, see above) | 1206 x 2142 |
  | MindVault | Home screen with counts and Today's Move | 2260 x 1652 |
  | MindVault | Ideas list with search | 2260 x 1652 |
  | MindVault | Project page with an AI task plan | 2260 x 1652 |
  | MindVault | Mind map | 2260 x 1652 |

  Sizes marked "about" are my guess: the design's own files are missing, so the browser-frame image size is not known. Any size works because it is cropped to a 540px-tall frame; set `width`/`height` to the real pixels.

## Step 7b: Jeddah Last Mile, Post-quantum, UK flight punctuality

- **Header buttons omitted (files not in the export).** Post-quantum: "Read the report (PDF)" and "Code and data"; UK flight punctuality: "Read the report (PDF)". The design points them at uploaded files (`/_blob/...`) that are not in the export; the "Code and data" button in the design also points at an in-page `#files` anchor that does not exist anywhere in the page. No label is kept as plain text. To add them, put `links:` entries in the page's frontmatter (both languages) with public URLs; each file has a `TODO(owner)` comment with the exact labels. The English "Read the report (PDF)" and Arabic "اقرأ التقرير (PDF، بالإنجليزية)" notes that the PDF is in English.
- **Post-quantum demo images not built.** The design's script defines three CrypTool demo screenshots (Diffie-Hellman, BB84 clean, BB84 with Eve) with captions and a tab switcher, but the page markup never uses them and the script has English text only (no Arabic). They are not on the page. If you want them: supply three screenshots and Arabic captions; `Tabs` + `Figure` is ready.
- **Jeddah slide viewer: five slide images.** The five real slide images (`src/assets/jeddah-last-mile/slide-1.jpg` to `slide-5.jpg`) are in place, letterboxed on the design's navy.
- **Spacing row in the Arabic cleaning table.** The design's Arabic page had a single space in the "before" chip, so before and after looked identical. I used the same double-spaced string as the English page. Copy is otherwise verbatim.
- **Small tobacco text is a little darker than the design** (`--text-faint`): the design's tobacco on paper is about 3.4:1; labels like "01 · Raw data" and column tags now reach 4.5:1. Big numerals keep the original colour.
- **Screen-reader extras.** The cleaning table has hidden "Before:/After:" words (Arabic logged in arabic-review.md), the slide viewer announces the new slide, and the scored table's scroll box is keyboard focusable. These are the only text additions to the design copy.
- **Stat "120,559"** is set at 78% size (all long values are), because at full size it wrapped onto two lines in a four-across row.

  Images the owner must supply (all supplied in the images step, see below; originally the shared placeholder; sizes are the design's own aspect ratios where it had one):

  | Page | Image | Size |
  |---|---|---|
  | Jeddah Last Mile | Slide 1 "The city in motion" (alt "Slide: survey findings and the four needs residents named, beside a map of Jeddah") | 1625 x 1125 |
  | Jeddah Last Mile | Slide 2 "Walking is out for three months a year" (heat index across the year) | 1625 x 1125 |
  | Jeddah Last Mile | Slide 3 "The solution for both" (shuttle and parking robot compared) | 1625 x 1125 |
  | Jeddah Last Mile | Slide 4 "What the pilot changes" (two journeys into Jeddah Central) | 1625 x 1125 |
  | Jeddah Last Mile | Slide 5 "Next step" (pilot inside the existing TGA agreement) | 1625 x 1125 |
  | Post-quantum | Architecture diagram: two data centres, HSMs, key management servers, dedicated fibre VLAN | unknown, I assumed 1600 x 1000; any size works, set `width`/`height` to the real pixels |
  | UK flight punctuality | Dashboard 1 "Where": world map of delay by destination | 1410 x 810 |
  | UK flight punctuality | Dashboard 2 "When": monthly average delay by season | 1410 x 810 |
  | UK flight punctuality | Dashboard 3 "How reliable": delay vs volatility scatter | 1410 x 810 |
  | UK flight punctuality | Dashboard 4 "Who's improving": airline slope chart | 1410 x 810 |

## Step 8: language suggestion banner

- **"Arabic" means the `ar` primary subtag.** `ar`, `ar-SA`, `ar-EG` count; tags that merely start with the letters (for example `arn`) do not. Behaviour is documented in `docs/language-banner.md`.
- **Storage key and value.** `aoalhazmi.lang-choice` holds `ar` or `en`; any valid value stops the banner. With storage blocked the choice cannot persist, so the banner can reappear on the next page.
- **Banner copy.** The English text ("This site is also available in English.", "View this site in English", "Stay in Arabic", "Dismiss", "Language suggestion") is mine; the Arabic is listed in `docs/arabic-review.md`.
- **Position.** Bottom-centre, 34rem wide at most. From 768px up the message, both buttons and the close sit on one row (52rem at most); on narrow phones the buttons stack on a second row.
- **Existing layout shift (not caused by the banner).** The English home page at 375px records a layout shift of about 0.023 at first paint (font swap in the hero and showcase header), the same with and without the banner. Left alone as it belongs to an earlier step and is under the 0.1 threshold.

## Step 9: SEO and sharing

- **TODO(owner): replace the default sharing image.** `public/og-default.png` (1200 x 630 px, PNG, under about 300 KB is ideal) is a generated placeholder: parchment background, the four-point star, "Abdullah Alhazmi", "Websites, apps and strategy" and "aoalhazmi.com", Latin text only. Overwrite the file with your own artwork at the same size (keep the name, or change `DEFAULT_IMAGE` in `src/layouts/Base.astro`). `npm run verify:seo` checks that the file's real pixel size matches the declared width and height, so keep both at 1200 x 630 or change them together. The image's alt text lives in `meta.og.imageAlt` in `src/i18n/ui.ts` (Arabic is listed in `docs/arabic-review.md`); update it if the artwork changes. The generator is `scripts/make-og-default.mjs` (`node scripts/make-og-default.mjs`, uses the `opentype.js` dev dependency); you do not need it once you have your own image.
- **Per-project sharing images.** Every project page uses the default image, because there is no per-project sharing artwork (the covers are screenshots, not share cards). Base.astro already accepts `image`, `imageAlt`, `imageWidth` and `imageHeight` props; wiring an optional frontmatter field to them is a few lines once you have real images. Not done to avoid a schema change.
- **Titles and descriptions.** Home keeps your own strings (`meta.home.*`). A project page's title is "{project title} | {site name}" and its description is the project's own `summary` (125 characters at most), both unchanged from step 4. The thank-you pages use "Message sent | name" and the page's own sentence. Nothing was rewritten; all titles are at or under 60 characters and descriptions under 160 (`verify:seo` warns if that changes).
- **Open Graph type.** `website` everywhere except case studies, which are `article` (no article date or author tags are emitted, since the project dates are placeholders).
- **No `twitter:site` / `twitter:creator`.** There is no Twitter/X handle in `site.ts`, and I did not invent one.
- **JSON-LD.** A minimal schema.org `Person` is on both home pages: `name` (the page's language), `alternateName` (the other language), `url`, and `sameAs` from `site.socials`. All values come from `src/config/site.ts`. No job title, employer or description is included on purpose. If you add a social to `site.ts` it appears automatically.
- **Sitemap.** `dist/sitemap-0.xml` lists the 12 indexable URLs (home and five projects, each in both languages) with ar, en and x-default alternates; the thank-you pages are excluded in the config and disallowed in `robots.txt`. Note that a Disallow in `robots.txt` stops crawlers reading the pages, while the `noindex` meta tag on them is what keeps them out of results; both are present.
- **Checks.** `npm run build && npm run verify:seo` fails on a missing or duplicate title or description, an h1 count other than one, a missing canonical, hreflang or Open Graph/Twitter tag, a relative `og:image`, an `<img>` without `alt`, a noindex page in the sitemap, a sitemap URL with no built file, or a sitemap entry without x-default.

## Step 10: reduced motion, RTL, 375px, layout shift

- **Reduced motion now means a still hero line.** Before, the typewriter line swapped to the next phrase every 2.6 seconds under `prefers-reduced-motion`. A line that changes by itself is still movement for these visitors (and WCAG 2.2.2 wants a way to pause anything that updates on its own for more than five seconds), so the first phrase now simply stays. The other phrases are not shown to them; the screen-reader summary (`hero.sr`) and the rest of the page carry the same message. To go back, restore the `swap` timer in `src/components/home/Hero.astro` (see git history, commit "Hero: under reduced motion keep the first line still").
- **Hover nudges still happen, without the animation.** Under reduced motion the CSS removes every transition and animation, so a button hovered, or a row's name nudged 8px, jumps straight to its hover state instead of gliding. The state change is kept (it is feedback, not motion). If you want the nudges gone too, wrap the `:hover` transforms in `@media (prefers-reduced-motion: no-preference)`.
- **The star chart is not mirrored in Arabic (checked).** It sits right of centre in both languages, as in your design. In Arabic the right-aligned hero text lies over its busiest part, and the parchment halo keeps the text legible (looked at 1440 and 375). A mirror is one `scaleX(-1)` plus the offset in `StarChart.astro` if you prefer it.
- **Island height 50px -> 54px.** The nav items were 40px tall; they are now 44px (the brief's tap target), and so is the project preview's "Open" button (was 38px).
- **Font fallbacks.** `src/styles/fonts.css` has a size-adjusted system-font face for each web font (Arial, Arial Bold, Times New Roman, Courier New), referenced from the font stacks in `tokens.css`. They only apply while a web font is loading; on devices without those system fonts (most Android phones, Linux) they are skipped and nothing changes. If you change a web font or its weights, the numbers need re-measuring.
- **Left alone on purpose.** Two small labels in the database diagrams (`SchemaTable`, column keys and counts) are 11px, as in your design; at 375px the hero's spark sits alone on a second line when the first phrase fills the line (it hops back up as the line is typed, about 0.0003 layout shift). A word joiner (U+2060) did not keep it on the line in Chromium, so I reverted that; fixing it properly means wrapping the last word and the spark together.
- **Resolved from step 8: the 0.023 layout shift.** English home at 375px was 0.0233 and is now 0.0007 (1440px: 0.0018 to 0.0000); with the web fonts held back 1.2 seconds it is 0.0018 (was 0.0251). The cause was the first typewriter phrase wrapping differently in the fallback font than in Newsreader Italic, not the banner. **Re-measured after the Newsreader fix (all 14 pages, 375 and 1440px, both languages, fonts loading normally and held back 1.2s, compared with the site before the fallback faces were added):** every page is within 0.005 of its earlier value except the Arabic flight-punctuality page at 1440px (0.0017 to 0.0078 on a normal load, 0.0019 to 0.0071 delayed). Largest others, delayed: Arabic post-quantum 1440px 0.0165 to 0.0210, Arabic flight-punctuality 375px 0.0052 to 0.0084, English post-quantum 1440px 0.0021 to 0.0029, English flight-punctuality 1440px 0.0040 to 0.0022. Eleven page, size and load combinations improved by more than 0.001, among them Arabic Jeddah 1440px (0.0117 to 0.0060) and Arabic post-quantum 375px (0.0118 to 0.0051). The earlier note that other pages move by less than 0.01 was wrong: the first version of the Newsreader fallback (size-adjust 105%) gave 0.0303 on the English flight-punctuality page at 1440px, because Newsreader's width relative to Times New Roman grows with its optical size (100% at 18px, 105% at 40px, 110% at 68px), so the 68px title wrapped to 3 lines in Newsreader and 2 in the fallback and pushed the page down 75px. The regular face is now 109%, tuned for the large titles; italic stays 93% (a higher value brings back the English home 375px shift). Trade-off: small headings are about 5% wider in the fallback than in Newsreader; no page got worse in the 14-page check because of it. **What is left:** the Arabic flight-punctuality page at 1440px still reports about 0.007 to 0.008 when some fonts arrive before others. Holding back only the Plex Mono file and comparing screenshots before and after shows zero changed pixels, so the number comes from the reported text boxes (8px) rather than anything a visitor sees move; a fix would mean re-tuning the Latin fallback faces' vertical metrics against the Arabic page, at the risk of the English pages.
- **The old banner test "10 CLS/overlap" was not a banner bug.** It asserted `cls === 0` next to the geometry checks. The geometry (banner below the island, inside the viewport, end-of-page content clear of it) passed every time; only the zero-shift clause failed, from the font swap. Layout shift was the same with and without the banner and no shifted element was inside it (so it predates step 9). The QC script now allows up to 0.005.

## Step 11: final QA

- **Node on Netlify.** `.nvmrc` (`24`), `netlify.toml` (`NODE_VERSION = "24"`) and `package.json` (`engines.node >= 24`) agree. Netlify's docs use `NODE_VERSION=24` as their example of a major-version pin, so Node 24 is supported by name; I could not start a real Netlify build from here, so the first deploy is the proof. Netlify says an `.nvmrc`, a `.node-version` file or `NODE_VERSION` each override the UI setting and does not say which wins when several are set; the two here are the same value, so it does not matter. If a deploy ever complains about Node, change all three together.
- **`npm ci` from the lockfile works** (checked in a clean copy of the repository: install, build and `astro check` all clean, 0 warnings).
- **Headers added to `netlify.toml`.** `/_astro/*` (hashed build output, fonts and images) is cached for a year as `immutable`; every path gets `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `X-Frame-Options: SAMEORIGIN` and a `Permissions-Policy` that turns off camera, microphone and geolocation. No Content-Security-Policy: the pages use inline scripts and styles (for example the star chart and the typewriter line), so a CSP would need a hash for each of them and would break silently when one changes. I did not add one I could not verify against a real deploy. HTML keeps Netlify's default `max-age=0, must-revalidate`. Netlify applies these headers only on its own servers; I checked them against a local server that copies them, not against Netlify.
- **Lighthouse.** All four scores are 90 or higher on both home pages, mobile and desktop (details and method in `docs/lighthouse.md`). The scores are from localhost, so there is no real network, CDN or HTTP/2 behaviour.
- **Fixes made because of the audits.** (1) The language link's accessible name did not contain its visible text ("EN" / "عربي"), and neither did the project rows or the showcase link; this is WCAG 2.5.3 (Label in Name) and Lighthouse lists it as a failing, unscored check. The language link's name is now "EN, Switch to English" (visible word, then the existing label). The rows and showcase link now take their name from their visible text, and the old "Show X in the showcase" / "Open the X case study" sentence moved to `aria-description`, so it is still announced. If you would rather keep the long names, say so; the cost is the check failing again. (2) The first showcase image, the largest thing on the first screen, now has `fetchpriority="high"` (it was already eager). (3) The Arabic page no longer downloads the 147 KB Newsreader Italic file: the star chart's small numerals were italic even in Arabic, which the site otherwise never does; they are upright in Arabic now (visible only as a slight change of the 16px numerals at 60% opacity).
- **Font weight per language.** Transferred font files, brotli not applicable (woff2 is already compressed): Arabic home 393 KB (Plex Sans Arabic 400/500/600 = 134 KB, Markazi Text Arabic 41 KB, Plex Sans Latin 400/500/600 = 71 KB, Plex Mono 15 KB, Newsreader 132 KB); English home 453 KB (Plex Sans Latin 400/500/600 = 71 KB, Newsreader regular 132 KB and italic 147 KB, Plex Mono 15 KB, Plex Sans Arabic 400 and 600 = 88 KB). All are self-hosted with `font-display: swap`. Only two files are preloaded per language: body regular and the display face for that language. Not changed, but known: the English page downloads the two Plex Sans Arabic files (88 KB) for one word, the "عربي" language link, and the Arabic page downloads Newsreader (132 KB) for Latin numerals and Latin words set in the display face. Dropping them means a system font for those words or a subset font; say if you want it.
- **Render-blocking CSS.** Lighthouse notes three small stylesheets (about 9 KB) that block first paint, with an estimated 40 to 140 ms saving on mobile. It does not lower the score. Astro's `build.inlineStylesheets: 'always'` would inline them; I left it because the scores are already above target and inlining stops browsers reusing the CSS between pages.
- **Responsive case-study images.** `Figure` and `Slides` now pass `widths` and `sizes`, so a real PNG or JPG is converted to WebP with a 480 to 1600px set. I tested this with temporary PNGs; the repository still only has the SVG placeholders, so today's pages have no raster images to optimise. The home-page cover is already responsive (640, 960 and 1280).
- **Link checker.** `npm run verify:links` crawls `dist` (every page in both languages, the sitemap, `robots.txt` and the built CSS) and fails on any internal href, src, srcset, form action, preload, og:image, sitemap URL or `#anchor` with no target, on case mismatches (Netlify is case-sensitive, Windows is not), on aria-labelledby, aria-controls, aria-describedby and `<label for>` ids that do not exist, and on `target="_blank"` links without `rel="noopener"`. External URLs are only listed (four: LinkedIn, GitHub, www.amwajk.com, the MindVault App Store page); they are not fetched, so a dead external link would not be caught. Proved to fail on a deliberately broken copy.
- **No Netlify submission was tested.** The form markup is detected by the script checks only (`verify:forms`). The Arabic and English pages both declare a form named `contact` with different `action` paths (`/thanks/`, `/en/thanks/`); that is the normal way to give each language its own thank-you page, but confirm in Netlify's Forms tab after the first deploy that both submissions land in the one "contact" form.
- **Known small things left alone:** the 0.007 to 0.008 layout-shift number on the Arabic flight-punctuality page at 1440px (see step 10); the hero's spark that can sit alone on a second line at 375px; two 11px labels in the database diagrams; `.woff` fallback files from @fontsource are in `dist/_astro` but no browser downloads them (they are only referenced as a fallback after woff2).

## Images step: real images supplied

All 19 images from `portfolio-images/` are in place: every placeholder in the step 4, 7a and 7b tables above is replaced, none is unmatched and no slot is left empty. Files are in `src/assets/<project>/`; the unprocessed originals stay in `portfolio-images/` (git-ignored). Astro creates the optimised WebP set at build time; the largest single optimised file in `dist/_astro` is about 135 KB (Amwaj's Amazon listing phone shot), nothing is near 300 KB. Phone figures use a `sizes` hint of about a third of the column so the grid loads small copies (`Figure.astro`).

- **Mapping.** Amwaj: `home-en.png` (1907 x 1078) and `home-ar.png` (1903 x 1078) fill the English and Arabic tabs of the browser frame on both language pages (the tab labels name the language, so the English page's "العربية" tab shows the Arabic screenshot); the three phone shots are `phone-home-ar.jpg` (1206 x 2144), `phone-category.jpg` (1206 x 2267), `phone-listing.jpg` (1206 x 2371). MindVault: `home`, `ideas`, `projects`, `mind-map` (about 2260 x 1650). Jeddah: `slide-1` to `slide-5` (1625 x 1125, as the design assumed). Post-quantum: `architecture.jpg` (912 x 764). UK flight punctuality: `delay-map`, `monthly-trends`, `delay-vs-volatility`, `airline-trajectory` (about 1410 x 810). Every `width`/`height` in the content is the real pixel size.
- **Covers** follow the design's home-page showcase: Amwaj = the desktop homepage screenshot (English file on the English page, Arabic file on the Arabic page, as in the design), MindVault = home screen, Jeddah = slide 1 (the survey-findings slide the design uses), Post-quantum = the architecture diagram, UK flight punctuality = the Tableau delay map. No `coverFit` field was added: the showcase frame is sized from the cover's own aspect ratio (capped at 620px high), so landscape covers are never cropped or letterboxed.
- **Amwaj redaction removed.** I looked at all three phone screenshots. The Amazon.sa listing shows only the search bar, the product title and brand, the product photo and the app's bottom bar; the area the white bar used to cover (about 12% to 20% of the image height) is plain white space, with no phone number, name, account detail or email anywhere. The other two shots (Arabic homepage, category page) show the shop's public site with "Call" and "WhatsApp" buttons but no number. So `redactTop`/`redactHeight` were removed from both language files. The Figure feature itself is still there.
- **Alt text.** Every existing alt still describes its real image, so none changed (no Arabic alt was edited, so nothing was added to `arabic-review.md`). Note for you: the listing screenshot shows the product brand "TREDEX" and no seller name, so the alt "Amwaj product listing on Amazon.sa" rests on your word that it is Amwaj's listing.
- **Component changes made because of the real images.** (1) The browser-frame `Figure` was a fixed 540px tall box with a cover crop, which cut the sides off a desktop screenshot at 375px wide (the headline was clipped); it is now at most 540px tall and shows a wide screenshot whole on narrow screens (a taller one is still cropped from the bottom). (2) `FigureGrid` aligns items to the start, so phone screenshots of different heights keep an even bezel instead of stretching the shorter frames. (3) `Figure` has an optional `sizes` prop; the post-quantum diagram, which sits in a narrower Split column, uses it so phones and the column are not sent the 976px size.
- **Weights (bytes actually loaded, 1440px / 375px, hidden tabs and slides load only when opened):** Amwaj case study 250 KB / 80 KB, MindVault 14 KB / 3 KB, Jeddah 127 KB / 74 KB, Post-quantum about 55 KB / 23 KB, UK flight punctuality 40 KB / 10 KB, home page 20 KB / 8 KB (one showcase image, eager and `fetchpriority="high"`, the rest lazy).
- **Still placeholders:** none in the content. `src/assets/placeholders/` is kept because the README's add-a-project recipe uses it. The default sharing image (`public/og-default.png`) is unchanged and is still the placeholder (item 3 below).

## Before launch (owner checklist)

1. ~~**Email address.**~~ Decided: none in the source. Set the receiving address in Netlify (see item 6).
2. ~~**Real images.**~~ Done in the images step: all ten covers (five projects, two languages), every figure and every slide use the supplied images with real `width`/`height`; alts were checked (see "Images step"). Nothing left except the sharing image in item 3.
3. **Sharing image.** Replace `public/og-default.png` (1200 x 630). Update `meta.og.imageAlt` if the artwork changes.
4. **Arabic review.** Go through `docs/arabic-review.md`, which lists everything I wrote in Arabic rather than took from your design (about 30 rows, including the language-banner text).
5. **Project links and files.** Add the PDF and code links for Post-quantum and UK flight punctuality (see step 4 and 7b), and decide on dates and prices (steps 4 and 6).
6. **Netlify form.** After the first deploy: Forms > check "contact" is detected, set Forms > Form notifications to your email, send one real test message in each language, and decide on spam protection (Akismet or reCAPTCHA) if needed.
7. **Domain and DNS.** Add `aoalhazmi.com` (and `www`) in Netlify, point DNS at it (Netlify DNS or an A/ALIAS and CNAME), wait for the HTTPS certificate, then pick the primary domain so `www` redirects to it. `site` in `astro.config.mjs` is already `https://aoalhazmi.com`, so canonicals, hreflang, the sitemap and `og:image` URLs are right once the domain is live.
8. **Search Console.** Submit `https://aoalhazmi.com/sitemap-index.xml`.
9. **Re-run Lighthouse on the deployed site** (`docs/lighthouse.md` has the method). Real network and the real images may change the numbers.
10. **Missing details I did not invent:** Twitter/X handle (no `twitter:site`), job title and employer for the structured data.


## Services redesign — 15 December 2026 (owner confirmation)

The owner-authored prototype has been implemented verbatim. These are confirmations
of its new or changed commitments, not invented scope. Earlier log entries remain
as history; this prototype supersedes the old package presentation.

- **Starter audience and outcome:** a one-page Arabic/English site that gets people calling, messaging or visiting replaces the shops/coaches/salons audience restriction. Confirm that outcome wording.
- **Starter consolidated delivery:** up to six sections with short copy written for the client; domain connection and Google Search Console are now one feature. Arabic uses “الدومين”. Confirm that the consolidation preserves the intended scope.
- **Standard audience and pages:** up to five pages explaining the offering and team, with matching business email; example pages now include team instead of about. Confirm these examples and the new introductory wording.
- **Standard booking/consultation intake:** a form for bookings or consultations is now included as an alternative to linking an existing booking tool. Confirm this additional form scope.
- **Store audience and readiness:** products on Salla ready to take orders and payments in both languages replaces the prerequisite that products/documents are ready. Confirm the promise and whether prerequisites need separate communication.
- **Store theme:** a theme styled to the brand replaces the explicit “free theme” limitation. Confirm who covers any paid theme; no extra promise or price has been added.
- **Store consolidated setup:** payment and shipping setup includes step-by-step Salla and Business Platform verification help. Confirm this combined wording.
- **Store exclusions:** now only Salla plan, domain, card fees and product photos; the Google-listing exclusion and eligibility explanation have been removed as requested. Confirm that removal without assuming Google listing is now included.
- **Shared bilingual scope:** every package now explicitly includes Arabic and English, right to left. Confirm this applies across all package deliverables.
- **Shared phone-first design:** every package now explicitly promises design for phones first. Confirm this commitment.
- **Shared revisions:** two revision rounds moved from individual terms to a chip applying to all packages. Support remains seven/fourteen/seven days; turnaround remains five/ten/five work days after materials arrive.
- **Shared free hosting:** “Free hosting in your name” now applies to every package, including Store (previously only Starter and inherited Standard). Confirm its meaning alongside the excluded Salla subscription.
- **Shared existing domain/email:** every package promises that the current domain and email stay. Confirm preservation and migration boundaries, including Store's domain exclusion.
- **Care plan add-on:** up to four content updates a month, regular site/form checks, cancellable anytime. Confirm scope, frequency of checks and cancellation terms; none have been invented.
- **Extra-page add-on:** additional pages beyond the package scope are offered. Confirm availability.
- **Store-product add-on:** ten more products are offered. Confirm availability and what product materials are required.
- **Standalone Google-listing add-on:** setup or fixes are offered separately. Confirm availability and eligibility handling.
- **Not-sure entry point:** the new “Ask me which fits” link selects the existing “Not sure” form value; the existing market/competitor research nudge is unchanged. No new contact route, prices, addresses or booking links were added.

## Design fixes, step 1: contrast

- Small tobacco text: About's organisation labels and Stat's unit suffix now use the existing --text-faint token. Other tobacco text uses remain large (section headings, case-study titles and step numerals); decorative stars, arrows and chart numerals keep tobacco.
- Form controls now use --control-border, an alias of --color-tobacco, for their default border. Focus retains the walnut border and oxblood glow/outline; invalid fields retain the oxblood border and ring. Card borders stay sand. No copy or Arabic strings changed.

## Design fixes, step 2: section links

- Moved the Work anchor to the gallery heading with the existing nav-offset scroll margin; the hero remains inside the work section. The island already defaults to its first (Work) item above the gallery, so its tracking needs no change.
- Home language toggles carry only #work, #services, #about or #contact. Until the first scrollend or user interaction (excluding interaction with the toggle and Tab, Shift or Enter key presses), the URL hash is carried as is. After that, the island's current section is carried at click time, and the hash is dropped above the gallery heading's scroll landing point. URLs without a hash stay hash-free; other hashes are dropped, and non-home toggles keep their equivalent-page destination. Plain links remain the no-JS fallback and language-choice recording is unchanged. The Work heading's children retain the rise animation while the anchor block stays untransformed. No form contents are persisted and no copy or Arabic strings changed.
- Known, accepted timing gaps: (a) using the toggle within about 200ms of clicking a nav link can drop the hash; (b) after reloading a page scrolled away from its hash, the old hash can occasionally be carried.

## Design fixes, step 3: hero

- The static first phrase uses a compact layout. A synchronous inline typewriter initializer enables sizing copies and the 44px icon button before first paint only when motion is allowed and phrases can cycle. Reduced motion hides both; pausing completes the current phrase and stops its spark, while resuming holds that phrase before continuing. The button uses the plan’s translated action labels and the global visible focus ring.
- A local parchment fade behind the hero name strengthens the existing halo, including in the fully drawn reduced-motion state. The star chart’s position, drawing and unmirrored composition are unchanged. TODO(owner): review the name fade and the two Arabic control labels.
- Placement follow-up: at every width, the pause button follows the availability pill in one nowrap flex group at the end of the meta row. Its 44px hit area uses negative block margins to preserve the row height, with a quiet pill-style circle around the icon; the separator stays grouped with the language text when wrapping. The name fade now hugs the name while retaining its language-specific alignment.

## Design fixes, step 4: island project preview

- The island keeps its four section links and language toggle in a fixed-height top row while the preview expands beneath a subtle divider. At narrow widths the project title and open link stack; on short screens only the preview scrolls, keeping the nav available. Existing palette, spacing and radius tokens style the added layout. TODO(owner): review the open island at 1440px and 320px in both directions.
- Escape dismisses the previewed row, focused or not, and returns focus to it only when focus was inside the preview. Hover stays paused until a real pointer move changes coordinates. Dismissal is released on a real pointer move outside that row even while it still has focus, or on focus leaving it while it is not hovered. A 1px move within the dismissed row keeps it closed; entering it while another preview is open closes that preview. After release, normal hover or keyboard focus can reopen it. The pointer leave grace period is 350ms, and island hover or keyboard focus keeps the preview open. No visible copy or Arabic strings were added.

## Design fixes, step 5: case-study header

- The summary always renders as the lead. The optional tagline stays inside the h1 on its own smaller line, using the existing --fs-lg and --text-faint tokens so the 22px English text retains passing contrast. No content or Arabic strings changed.
- Metadata uses two equal columns below 64rem. Values over 40 characters span both columns; dense placement pairs short fields where a full-width field leaves a gap, while preserving the definition-list source order. At 64rem and above, the existing three or four fields share one row, avoiding the former tablet three-plus-one layout. TODO(owner): review this length-based layout for future metadata values.
- TODO(owner): Jeddah Last Mile repeats the smart-mobility pilot proposition in the tagline and opening summary in both languages (especially the Arabic opening). The other summaries expand on their taglines rather than directly repeating them. Copy remains unchanged.
- Validation: npm run qa passed (Astro check: 0 errors, 0 warnings, 0 hints; 7 tests passed). Chromium checked all five projects in both languages at 390, 768 and 1440px, with JavaScript disabled and reduced motion: all 30 summaries visible, taglines smaller than titles, no horizontal overflow; header screenshots reviewed.

## Design fixes, step 6: routes to the contact form

- Each case study has an invitation panel before Next project, linking to the contact form in the current language. Its heading uses the same typography as case-study section headings.
- The services panel's "Ask me which fits" link leads to the contact form and preselects "Not sure" using the existing package-selection mechanism.

## Design fixes, step 8: designed 404 pages

- Shared bilingual error page uses a paper panel, display heading and wrapping home/work links with existing design tokens. TODO(owner): review the treatment and exact Arabic strings.
- Error documents omit canonical, head hreflang and og:url because they serve arbitrary missing URLs. Both the language toggle and suggestion banner lead to the other language's home page; the toggle does not carry a failed URL's hash. Ordinary pages retain their existing metadata and toggle behavior.
- Confirmed build paths: dist/404.html (Arabic) and dist/en/404/index.html (English). Netlify's unforced /en/* fallback targets the latter with status 404. Both errors are noindex, excluded from the sitemap and disallowed in robots.txt.
- The SEO verifier now includes root 404.html, requires noindex and absent URL identity metadata for error documents, and checks sitemap/robots against actual page paths rather than requiring a canonical. The link verifier needs no exception.

## Design fixes, step 9: design-system cleanup

- Replaced block-axis top/scroll-margin properties with logical equivalents; StarChart remains untouched. Removed unused .mono/.serif utilities and --shade-line after checking source, scripts and MDX.
- Added exact 8px/12px/50% radius tokens (--radius-xs/--radius-tile/--radius-circle), with --radius-tile used for the icon tile and slide image, and a fixed --gap-tight: 6px token after the spacing scale for every 6px gap, including compound gap values; reused existing 1rem/2rem spacing tokens in the no-JS project layout. Kept fixed px units rather than substituting rem tokens. No copy, price data or renderer changes.
- Deliberately left other literal spacing, one-off radii and animation timing alone to keep this pass modest. In particular, CSS ease-out is not the same curve as --ease-out.

## Full-size image links: removed for now

- The owner does not want visitors to open screenshots and slides at full size for the time being, so the links added in step 7 are reverted (the commit "Revert \"Case studies: open any screenshot or slide at full size\"" undoes `e650038`). The Arabic string `figure.full` and the notes on this feature in `docs/case-study-blocks.md` and `docs/arabic-review.md` are gone with it. To bring the feature back, revert that revert.


## Catalogue and showcase objects — owner decisions, 17 Dec 2026

- Receipt shown without price per owner decision, 17 Dec: retain item and quantity; omit both SAR amounts and the entire Item subtotal row.
- Envelope uses “50 years” / “٥٠ سنة” instead of 2076 per owner decision, 17 Dec; row labels are “Keep secret for” / “يبقى سرًا”.
- Amwaj videos (home showcase and case study) start paused per owner decision, 17 Dec; they replace the two homepage screenshots on the Amwaj case study (owner decision). Video files are the prototype's recordings, served from `public/media/amwaj/`.

## Running dashboard pilot (`running`), Stage B — 17 Dec 2026

- TODO(owner): the case study has no paragraph on why you built the dashboard or what it showed you. Only facts from `src/data/series/` are published (37 runs, 14 weeks, weekly distance 8.0–44.1 km, longest run 18.01 km, pace and average heart rate ranges); add your own sentence if you want one.
- TODO(owner): cover image is the placeholder `src/assets/placeholders/project-cover.svg` (used for Open Graph and as the cover field; the home showcase draws the dashboard). Replace with a real image or a screenshot of the dashboard.
- TODO(owner): confirm the model card's "Intended use" wording ("Showing my own training data" / "عرض بيانات تدريبي الشخصية") and add a "Tools" meta row (what the original dashboard was built with).
- Source line reads "My Apple Watch (Apple Health export), 37 runs, 17 Sep – 17 Dec 2026", first person to match the rest of the site, instead of "Owner's Apple Watch". The date range is the export window; the first run in the data is on 19 Sep.
- Heart-rate zone boundaries (bpm) are deliberately not shown: they are usually derived from maximum heart rate, which is not published.
- Chart dates are formatted at build time ("14 Sep", "١٤ سبتمبر"); weekly bars are labelled by the Monday that starts each week.
- On phones (560px and below) the dashboard's frame grows taller than the fixed 16:10 box, because the plot, legend, caption, source and stamp cannot fit legibly in it. That makes the home showcase about 160px taller on phones for every project while the running project is in the list (the showcase reserves the tallest panel). Desktop and tablet keep the fixed box.

## Showcase fixes after review — 18 Dec 2026

- The `running` dashboard entry is removed from the site for now (owner's request). Its MDX is in commit 019940a; the series JSON in `src/data/series/` and the dashboard components stay because the chart tests use them. The TODO(owner) items above for `running` are on hold until it returns.
- The showcase no longer reserves the tallest project's height: each project's panel is as tall as its own content, so the list below moves when you switch projects.
- The media box now takes each image's or video's own aspect ratio (no blank bands). Screenshots with tall ratios (for example Post-quantum, 679×569) make a taller panel than wide ones.
