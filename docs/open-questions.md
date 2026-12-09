# Open questions

Decisions Claude could not settle without you. Each is marked `TODO(owner)` in the code or content.

## Step 4: project content collection

- **Project dates.** The design only gives the year (2026) for Amwaj, MindVault, Post-quantum and UK flight punctuality, so their `date` is `2026-01-01`. Jeddah Last Mile uses `2026-08-23` (the "Presented" date in its design page). Give real dates if you want them shown or used for ordering (ordering currently uses `section` then `order`, not `date`).
- **Cover images.** All ten project files point at the shared `src/assets/placeholders/project-cover.svg`. Replace the `cover.src` in each file once you supply real images. Alt text is already the design's per-project alt text.
- **Case-study body text.** Resolved in steps 7a and 7b: all five case studies now have full body text in both languages (`src/content/projects/{en,ar}/*.mdx`).
- **Post-quantum and UK flight punctuality links.** The design points their buttons ("Code and data", "Read the report (PDF)") at uploaded files that are not in the export. Their `links` are omitted (a `TODO(owner)` comment is in each file). Supply public URLs or the files.
- **Tags.** The design's first tag is the category word ("build", "toolkit"), which duplicates `section`. Kept verbatim; a later step may drop it from display.

## Carried to later steps

- Step 9: Open Graph/Twitter/og:image meta and the sitemap x-default alternates are done (see "Step 9" below).

## Step 5: home page (hero, work, about, footer, nav, star chart)

- **Showcase swap vs. plain links.** In the design, a project row outside the showcase is a button that puts that project in the big showcase frame; only the selected row is a link. The brief wants every row to link to its page, so rows are real links and JS adds the swap: clicking a row that is not in the showcase shows it there (one pre-rendered panel per project), clicking the selected row (or the showcase) opens the project page. Without JS every row simply opens its page. If you would rather have rows always navigate, delete the row click handler in `src/components/home/Work.astro`.
- **Image fit per project.** The design styles each project's showcase image as cover, contain or white-backed contain. That is not in the content schema, so every cover is shown at its natural ratio (max 620px high). Add a `fit` field later if real images need it.
- **Browser frame.** The design shows the browser bar only for Amwaj, with `www.amwajk.com`. It now appears for the `featured` project and takes its host from the project's first link.
- **Socials moved to the footer.** The design puts the LinkedIn and GitHub pills in the contact section; per the step brief they are in the footer (`SocialLinks.astro`, reusable by the contact section in step 6). The email is still empty in `site.ts`, so no mailto renders.
- **Availability wording.** `footer.available` ("Available for new projects") was replaced by `availability.label` using the design's "Available for freelance projects" in the hero and footer.
- **Star chart is not mirrored in RTL.** The design places the chart outside the RTL wrapper, so it sits right of centre in both languages (behind the hero text in Arabic, softened by the halo). Kept as designed; a mirror would be one `scaleX(-1)`/offset change in `StarChart.astro`.
- **Not replicated (defined in the design but unused there).** The ripple-dots banner (`.banner`, `.dots`, `ripple`) has CSS but no markup in Main.dc.html, so it is not built. The prototype's inline contact form and its `{ email, message }` script belong to step 6.
- **Nav on a short page.** The active item follows scroll position; because the services and contact sections are placeholders (short), "Services" only highlights briefly until step 6 fills them. The last item is also forced active at the very bottom of the page.

## Step 6: services, contact form, thank-you pages

- **Prices.** None are displayed. `src/data/packages.ts` has an optional `price` per package (`{ en, ar }`); the services section renders it only when set. Nothing sets it. TODO(owner): add prices when you decide to show them. Step 02 of "how it works" still says "Scope, price and timeline in writing" (your wording), which is not a price.
- **Contact is email only; what was removed from the design's contact block.** The design has no phone number, WhatsApp link or call booking in the contact section, so none were removed for that reason. What I did drop: the "Contact me" button that reveals the form (the form is always visible, so it works without JS and the package buttons can scroll to it), the Cancel button, `novalidate`, the prototype's JS "Sending..." and "Message sent" states (replaced by a real post to the thank-you page), and the LinkedIn/GitHub pills (step 5 already moved them to the footer).
- **WhatsApp and call wording stays in the package features.** "WhatsApp, call and map buttons" and "a WhatsApp button" describe what the client's site or store gets, not how people contact you, so they are kept verbatim.
- **Fields.** The design's form had only email and message. Per the brief it now has name, email, business type, package of interest (optional) and message. Required: name, email, business type, message. Package values are `Starter`, `Standard`, `Store`, `Not sure` (English in both languages, empty if skipped).
- **Owner email.** `site.email` is still empty, so no mailto link renders in the contact section (or the footer). TODO(owner): fill it in `src/config/site.ts`; both appear automatically.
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
- **Amwaj's white bar.** The design draws a white box over part of the third phone screenshot (the Amazon.sa listing), presumably hiding a detail. Kept as `redactTop`/`redactHeight` on that figure. If you supply an already-redacted image, delete those two props in both language files.
- **Design details not replicated.** The design's `.code` block style exists but no page uses it (fenced code blocks are styled anyway). The Amwaj and MindVault buttons in the design were plain links; they now open in a new tab like the other external links. The browser frame's language switch is now a labelled tab group (`role=tablist`) instead of two toggle buttons.
- **Images the owner must supply** (all are the shared `src/assets/placeholders/figure.svg` for now; each use has a `TODO(owner)` comment in its content file, in both languages). To swap one, put the file in `src/assets/` and change the `src` in the `.mdx` (and keep `width`/`height` equal to its pixel size):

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
- **Jeddah slide viewer: five slide images.** Shared placeholder `src/assets/placeholders/figure.svg` for now (`TODO(owner)` comment in both files). Letterboxed on the design's navy.
- **Spacing row in the Arabic cleaning table.** The design's Arabic page had a single space in the "before" chip, so before and after looked identical. I used the same double-spaced string as the English page. Copy is otherwise verbatim.
- **Small tobacco text is a little darker than the design** (`--text-faint`): the design's tobacco on paper is about 3.4:1; labels like "01 · Raw data" and column tags now reach 4.5:1. Big numerals keep the original colour.
- **Screen-reader extras.** The cleaning table has hidden "Before:/After:" words (Arabic logged in arabic-review.md), the slide viewer announces the new slide, and the scored table's scroll box is keyboard focusable. These are the only text additions to the design copy.
- **Stat "120,559"** is set at 78% size (all long values are), because at full size it wrapped onto two lines in a four-across row.

  Images the owner must supply (all are the shared placeholder for now; sizes are the design's own aspect ratios where it had one):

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
- **Per-project sharing images.** Every project page uses the default image, because the cover is a placeholder. Base.astro already accepts `image`, `imageAlt`, `imageWidth` and `imageHeight` props; wiring an optional frontmatter field to them is a few lines once you have real images. Not done to avoid a schema change.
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
