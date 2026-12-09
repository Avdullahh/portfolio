# Open questions

Decisions Claude could not settle without you. Each is marked `TODO(owner)` in the code or content.

## Step 4: project content collection

- **Project dates.** The design only gives the year (2026) for Amwaj, MindVault, Post-quantum and UK flight punctuality, so their `date` is `2026-01-01`. Jeddah Last Mile uses `2026-08-23` (the "Presented" date in its design page). Give real dates if you want them shown or used for ordering (ordering currently uses `section` then `order`, not `date`).
- **Cover images.** All ten project files point at the shared `src/assets/placeholders/project-cover.svg`. Replace the `cover.src` in each file once you supply real images. Alt text is already the design's per-project alt text.
- **Case-study body text.** Only MindVault has body text (its intro line, copied verbatim). The other four have an empty body (the `TODO(owner)` note is a YAML comment in their frontmatter, so nothing renders); the full case studies come in step 7.
- **Post-quantum and UK flight punctuality links.** The design points their buttons ("Code and data", "Read the report (PDF)") at uploaded files that are not in the export. Their `links` are omitted (a `TODO(owner)` comment is in each file). Supply public URLs or the files.
- **Tags.** The design's first tag is the category word ("build", "toolkit"), which duplicates `section`. Kept verbatim; a later step may drop it from display.

## Carried to later steps

- Step 9: add Open Graph/Twitter/og:image meta to Base.astro (not yet present)

## Step 5: home page (hero, work, about, footer, nav, star chart)

- **Showcase swap vs. plain links.** In the design, a project row outside the showcase is a button that puts that project in the big showcase frame; only the selected row is a link. The brief wants every row to link to its page, so rows are real links and JS adds the swap: clicking a row that is not in the showcase shows it there (one pre-rendered panel per project), clicking the selected row (or the showcase) opens the project page. Without JS every row simply opens its page. If you would rather have rows always navigate, delete the row click handler in `src/components/home/Work.astro`.
- **Image fit per project.** The design styles each project's showcase image as cover, contain or white-backed contain. That is not in the content schema, so every cover is shown at its natural ratio (max 620px high). Add a `fit` field later if real images need it.
- **Browser frame.** The design shows the browser bar only for Amwaj, with `www.amwajk.com`. It now appears for the `featured` project and takes its host from the project's first link.
- **Socials moved to the footer.** The design puts the LinkedIn and GitHub pills in the contact section; per the step brief they are in the footer (`SocialLinks.astro`, reusable by the contact section in step 6). The email is still empty in `site.ts`, so no mailto renders.
- **Availability wording.** `footer.available` ("Available for new projects") was replaced by `availability.label` using the design's "Available for freelance projects" in the hero and footer.
- **Star chart is not mirrored in RTL.** The design places the chart outside the RTL wrapper, so it sits right of centre in both languages (behind the hero text in Arabic, softened by the halo). Kept as designed; a mirror would be one `scaleX(-1)`/offset change in `StarChart.astro`.
- **Not replicated (defined in the design but unused there).** The ripple-dots banner (`.banner`, `.dots`, `ripple`) has CSS but no markup in Main.dc.html, so it is not built. The prototype's inline contact form and its `{ email, message }` script belong to step 6.
- **Nav on a short page.** The active item follows scroll position; because the services and contact sections are placeholders (short), "Services" only highlights briefly until step 6 fills them. The last item is also forced active at the very bottom of the page.
