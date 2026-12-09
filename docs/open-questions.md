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
