# Design and visual audit, 2026-12-14

Source: Codex (`gpt-6-astra`, high reasoning, read-only) on a fresh production build, with screenshots of all 14 pages. Nothing on the site was changed.

## Checks on the report (Claude)

- Confirmed: contrast ratios (recomputed from the tokens), the `#work` anchor, the preview replacing the nav with no Escape, the no-JS hero gap, and no 404 page in the build.
- Do not do: finding 11 suggests removing the unused price renderer. `BUILD_BRIEF.md` asks for prices to be addable later and `README.md` documents it. Keep it.
- Take care: findings 2 and 4 touch the morphing nav and typewriter line, which `BUILD_BRIEF.md` asks to keep. Fix their behaviour rather than removing them.
- Minor: the unguarded `:hover` at `Island.astro:113` only restates the active style, so it has no visible effect.
- Added, and stronger than the third "bigger idea" below suggests: on desktop Arabic with reduced motion, the constellation lines run through the name in the hero.
- Finding 5 is not a defect: it is a choice already logged in `docs/open-questions.md`, for the owner to keep or change.
- Narrower than stated: the tobacco stat suffix in finding 1 only falls short where it renders small (phones and card stats). The employer line in About fails at every width.
- Also noted: on phones, delivery times, revision terms and "Not included" on the package cards are 13px.

## Codex report

**1. Overall verdict**

The site has a distinctive, coherent identity worth keeping: warm colours, editorial typography, restrained ornament, consistent image frames, and Arabic that feels deliberately designed. The home-page sequence—work, services, background, contact—is sensible. Leading with Amwaj is particularly effective because it directly supports the offer to small businesses.

The biggest weaknesses are **unnecessarily complicated project navigation, case studies that make visitors work to find the result, and a few accessibility gaps**. The visual system is more consistent than its implementation: many spacing, radius and motion values bypass the tokens.

I reviewed the source, documentation and supplied captures across both languages, all five projects, home and thank-you pages, including responsive, motion, focus, banner and no-JS states. Nothing was changed. Findings below distinguish source-confirmed behaviour from visual judgment; this was not a fresh live submission or screen-reader test.

Keep these strengths:

- The Arabic body scale of **1.08** and separate display scale of **1.2** are sensible optical adjustments. Equal pixel sizes would not produce equal visual weight.
- Body copy generally has comfortable leading and line length. The darker Standard package remains readable.
- The supplied metrics report **no horizontal overflow or console errors** at the recorded widths. The small-target warning appears to concern the hidden honeypot, not a visible control.
- Keyboard focus and the skip link are visible in the supplied focus captures.
- Language suggestions are dismissible, avoid automatic redirects and disappear without JS. Reduced-motion users receive a static hero.
- The contact form has persistent labels, localized validation, native validation fallback and sensible package preselection. The thank-you page clearly confirms completion and states the response expectation; its simplicity is appropriate.

I have not treated the documented sharing-image placeholder, missing report links, font payload, small schema labels, orphaned spark or pending Netlify submission checks as new discoveries. The fixed-background seams in sliced screenshots are capture artifacts.

**2. Findings ranked by severity**

Effort: **S** = localized change; **M** = several related components or content changes; **L** = broader restructuring.

**High — 1. Some meaningful text and form boundaries have insufficient contrast**

**Confirmed:** code and screenshots, with calculated ratios.

Evidence: [tokens.css:5](../src/styles/tokens.css#L5), [About.astro:64](../src/components/home/About.astro#L64), [ContactForm.astro:118](../src/components/home/ContactForm.astro#L118), [Stat.astro:41](../src/components/case-study/Stat.astro#L41). Visible in `mobile-en-04.jpg` and `desktop-home-04.jpg`.

Ratios calculated from the token colours, before decorative overlays:

| Actual pairing | Contrast | Assessment |
|---|---:|---|
| Walnut text / parchment | 11.49:1 | Strong |
| Oxblood secondary text / parchment | 7.69:1 | Strong |
| Oxblood / paper cards | 8.70:1 | Strong |
| Sand text / walnut | 8.17:1 | Strong |
| Tobacco / parchment | **3.41:1** | Fails normal-sized text |
| Tobacco / paper | **3.86:1** | Fails normal-sized text |
| Darkened placeholder / parchment | 5.18:1 | Passes |
| Sand field border / paper card | **1.59:1** | Too weak to identify the field boundary |
| Sand field border / parchment fill | **1.41:1** | Too weak |
| Parchment field fill / paper card | **1.13:1** | Does not compensate for the weak border |

The employer/location lines use tobacco at 15px before script scaling. Small statistic suffixes also use tobacco. Large tobacco headlines meet the large-text threshold; they do not all need darkening. [WCAG text-contrast guidance](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html).

The empty name field particularly depends on its boundary to reveal where to type. Its customized boundary should reach 3:1 against the adjacent surface. Decorative card outlines need not all meet this requirement. [WCAG non-text contrast guidance](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html).

**Suggested change:** use the existing `--text-faint` for small tobacco text. Add a dedicated control-border token with sufficient contrast, leaving decorative rules light. **Effort: S.**

**High — 2. Project previews replace essential navigation without a reliable interaction path**

**Confirmed:** code; the supplied focus captures cover the initial navigation, not this later preview state.

Evidence: [Island.astro:242](../src/components/Island.astro#L242).

Hovering or keyboard-focusing a project row hides the navigation—including Contact and the language toggle—and replaces it with a preview. There is no Escape handler or explicit dismissal. Pointer users have only 150ms to cross from the row to the distant island before it closes.

For keyboard users, the preview’s Open link sits earlier in document order than the triggering row. Ordinary forward tabbing cannot reach it from that row; focus departure also schedules its closure.

**Suggested change:** keep the primary navigation permanently available. Prefer a preview beside its project row, or remove the redundant preview. If retained, provide explicit dismissal and a predictable keyboard route. Content that replaces existing content on hover/focus needs careful dismissal and persistence behaviour. [WCAG hover/focus guidance](https://www.w3.org/WAI/WCAG22/Understanding/content-on-hover-or-focus.html). **Effort: M.**

**Medium — 3. “View work” targets the hero instead of the work**

**Confirmed:** code.

Evidence: [Hero.astro:48](../src/components/home/Hero.astro#L48), [Work.astro:77](../src/components/home/Work.astro#L77), [CaseHeader.astro:20](../src/components/case-study/CaseHeader.astro#L20).

`#work` belongs to the section containing the hero itself. Consequently, “View work,” the navigation’s Work link and case-study “All work” links target the introductory area rather than the gallery.

**Suggested change:** target the actual gallery heading or showcase, with the existing navigation offset expressed through `scroll-margin-block-start`. Update scroll tracking and return links together. **Effort: S.**

**Medium — 4. The animated hero never offers a pause**

**Confirmed:** code and motion captures.

Evidence: [Hero.astro:155](../src/components/home/Hero.astro#L155), `motion-mobile-en_home-1.jpg`, `banner-on-ar.jpg`.

The principal proposition repeatedly deletes and rewrites itself. Visitors can arrive while it is incomplete, and the animation continues indefinitely. Reduced-motion handling is correctly implemented, but visitors without that preference have no page-level way to stop it.

**Suggested change:** keep the principal offer permanently readable. Either remove the repeated typing or provide a pause/stop control for the continuing animation. Preserve the existing static reduced-motion behaviour. [WCAG pause/stop/hide guidance](https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html). **Effort: S–M.**

**Medium — 5. Project rows look like navigation but initially act as selection**

**Confirmed:** code; usability judgment. **Already documented as an intentional tradeoff.**

Evidence: [Work.astro:405](../src/components/home/Work.astro#L405), [open-questions.md:19](../docs/open-questions.md#L19), `mobile-en-01.jpg`.

Clicking an unselected project replaces the showcase and can scroll upward. Only another activation opens the case study. Without JS, the same row navigates immediately. On mobile, the inactive rows provide little visible explanation of this distinction.

**Suggested change:** make the project title/row consistently open its case study. If preview selection is valuable, give it a separately labelled control. With only five projects, the extra interaction is difficult to justify. **Effort: S–M.**

**Medium — 6. Case-study openings prioritize metadata over understanding**

**Confirmed:** code and screenshots; proposed hierarchy is a judgment call.

Evidence: [CaseHeader.astro:22](../src/components/case-study/CaseHeader.astro#L22), [flight-punctuality.mdx:33](../src/content/projects/en/flight-punctuality.mdx#L33), `mobile-en_projects_flight-punctuality-01.jpg`.

The project name and long tagline share the largest heading treatment. A tagline suppresses the summary entirely. Four metadata fields then stack vertically on phones, followed in some projects by another long stack of statistics.

The flight project subsequently presents the pipeline, cleaning and schema before the dashboards. This suits someone inspecting the implementation, but delays the answer to a prospective client’s question: “What did this work achieve?”

At intermediate widths, metadata can also become a visually awkward three-plus-one arrangement.

**Suggested change:** use a shorter title, subordinate tagline and concise visible summary. Bring one representative result or artifact forward, alongside the owner’s role. Compact short metadata fields while allowing long tool lists to span the width. Keep technical depth further down. Use only outcomes already supported by the project material. **Effort: M.**

**Medium — 7. Case studies finish by sending visitors to another project, without a contact invitation**

**Confirmed:** code and page endings.

Evidence: [ProjectPage.astro:48](../src/components/pages/ProjectPage.astro#L48).

After reading the evidence, the prominent next step is “Next project.” Contact remains accessible through the fixed navigation, but the page ending does not connect demonstrated capability to an enquiry.

**Suggested change:** add a short, localized project-to-contact invitation before the secondary next-project link. Link to the existing form; do not introduce another contact channel. **Effort: S.**

**Medium — 8. Several evidence images cannot be meaningfully inspected on a phone**

**Confirmed:** code and screenshots.

Evidence: [Figure.astro:49](../src/components/case-study/Figure.astro#L49), [Slides.astro](../src/components/case-study/Slides.astro); the flight dashboards, Jeddah presentation slides and MindVault technical screenshots.

The frames look polished, but dense desktop screenshots become thumbnails on a narrow screen. The figures do not provide a full-size viewing link. Visitors can recognize that an artifact exists without being able to inspect the proof it contains.

**Suggested change:** provide a normal link to a sufficiently large image, usable without JS. Where a particular detail matters, pair the complete artifact with a focused crop and a short textual explanation. Keep the original evidence intact. **Effort: M.**

**Medium — 9. Packages explain scope more effectively than they help someone choose**

**Confirmed:** screenshots and content; judgment call.

Evidence: [Services.astro:31](../src/components/home/Services.astro#L31), [packages.ts:89](../src/data/packages.ts#L89), `mobile-en-02.jpg`, `mobile-en-03.jpg`.

On mobile, the three packages occupy several screens of similarly weighted detail. “Ready to look established” is less useful as a selection criterion than the concrete difference between one page, multiple pages and a store.

The “Not sure which fits?” panel offers help but contains no action. Standard’s “30 days” of edits and “14 days” of support also need a clearer distinction.

**Suggested change:** lead each card with the business need and principal scope, then turnaround and selection. Put supplementary detail in native `<details>` if necessary. Make the uncertainty panel link to the form with “Not sure” selected. Ask the owner to define support versus edits before revising that wording. **Effort: M.**

**Medium — 10. There is no designed 404 recovery page**

**Confirmed:** source inventory; production fallback appearance was not tested.

Evidence: `src/pages/` contains home, project and thank-you routes in both languages, but no 404 page; [netlify.toml:1](../netlify.toml#L1) contains no custom recovery routing.

A mistyped or outdated project link has no repository-defined experience that helps visitors recover.

**Suggested change:** add a restrained bilingual 404 with a clear explanation, home/work links and language choice. Preserve the actual 404 response status; avoid silently redirecting missing pages to home. **Effort: M.**

**Medium — 11. The design system is centralized in principle, but not consistently in code**

**Confirmed:** code.

Examples:

- [Work.astro:148](../src/components/home/Work.astro#L148): literal section spacing.
- [Services.astro:92](../src/components/home/Services.astro#L92): literal padding; line 206 adds an 18px radius.
- [Island.astro:87](../src/components/Island.astro#L87): another radius outside the token set.
- [Hero.astro:86](../src/components/home/Hero.astro#L86): literal easing, timing and locally derived shadow colours.
- [Island.astro:113](../src/components/Island.astro#L113): a `:hover` selector outside its required media guard.
- About, Contact and Work use physical `scroll-margin-top`; StarChart and Flow include physical positioning properties.

This makes global rhythm changes harder and permits small differences between otherwise related components.

**Suggested change:** consolidate repeated spacing and frame treatments, and define missing semantic tokens centrally. Move hover overrides inside the guard and use logical properties. Preserve the intentionally unmirrored star-chart composition rather than changing its appearance accidentally.

Also remove dormant scaffolding: the unused `.mono`/`.serif` utilities, unreferenced `--shade-line`, and the optional package-price renderer and `.amt` styles. No package prices currently render, but that dormant path conflicts with the current policy.

Scroll-driven animation already uses the required longhands; retain that implementation. **Effort: M.**

**Low — 12. The no-JS hero reserves space for phrases it will never show**

**Confirmed:** code and screenshots.

Evidence: [Hero.astro:35](../src/components/home/Hero.astro#L35), `nojs-mobile-home.jpg`, `nojs-mobile-en_home.jpg`.

Invisible copies of every phrase reserve the height of the longest one. Reduced-motion CSS removes the unnecessary copies, but ordinary no-JS rendering does not, leaving a conspicuous gap beneath the static proposition.

**Suggested change:** make the compact static layout the default. Enable full phrase-height reservation only when the script actually starts cycling. **Effort: S.**

**Low — 13. Switching language loses the current section**

**Confirmed:** code; usability judgment.

Evidence: [LangToggle.astro:22](../src/components/LangToggle.astro#L22).

The toggle correctly opens the equivalent page, but drops section context. Someone comparing packages or approaching the contact form returns to the other home page’s beginning.

**Suggested change:** preserve a valid section hash when switching language. Keep the ordinary equivalent-page link as the no-JS fallback. Do not persist contact-form contents merely to solve navigation continuity. **Effort: S.**

**3. Bigger design ideas worth considering**

- **Separate client relevance from disciplinary breadth.** Keep Amwaj prominent, then offer a clear distinction between delivered websites/apps and research/analysis. The latter demonstrate depth, but “Strategy” and “Analysis” are less immediately useful categories for a shop owner deciding whom to hire. This is a positioning choice, not a defect in the current filters.

- **Give every case study a consistent short opening story.** A compact “need → contribution → delivered result” introduction would connect Amwaj, MindVault and the research projects without forcing identical page bodies. Retain each project’s bespoke diagrams and evidence below it. Additional impact claims would require owner-supplied evidence.

- **Refine the decorative layer locally rather than replacing the identity.** The unmirrored chart is an intentional documented choice. In Arabic, it occupies more of the same space as the hero text than it does in English. A slightly quieter local treatment behind headings could improve separation while preserving the composition. Judge this using real scrolling captures, not the full-page seams.

**4. The top five changes I would make first**

1. **Fix text and form-boundary contrast** using existing or centrally defined tokens.
2. **Correct the Work anchors** so every work-related CTA reaches the gallery.
3. **Simplify project interaction:** keep navigation visible and make project links navigate consistently.
4. **Keep the hero proposition stable**, with no uncontrolled continuous typing.
5. **Rework case-study openings and endings:** show the result sooner, then provide a clear route to the contact form.