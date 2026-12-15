# Services redesign

The owner's 15 December 2026 prototype is the copy and visual reference. Keep the
existing Astro component, bilingual data and contact preselection mechanism.
Work stays uncommitted on `services-redesign`.

## Implementation plan

- [x] Add regression coverage for disclosures, first-tap selection, no-JS content,
  keyboard dismissal, responsive layout and unchanged form values.
- [x] Port package copy and shared inclusions/add-ons into the existing data files;
  append the commitments and every prototype Arabic line to the review logs.
- [x] Build compact icon cards, header CTA, shared chips and extras. Use tokens and
  logical CSS. Preserve the three process steps exactly.
- [x] Enhance a real heading button with ARIA state. On touch, only explicit taps
  toggle one card at a time; Choose remains above expanding details to stay still.
  Enhanced desktop uses hover/focus with an overlay; narrow/touch cards expand in flow.
  No-JS touch keeps details visible. Escape dismisses without losing focus.
- [x] Update the package recipe, run build/check/verify/test and browser checks in
  both languages, then review the diff. No commit, push or branch change.

## Browser regression checks

Browser tooling is external to this repository. With Playwright installed in a
temporary directory, run `npm run build` and start `npm run preview -- --host 127.0.0.1`, then set
`PLAYWRIGHT_MODULE` to that installation's `playwright/index.mjs` (or
`playwright-core/index.mjs`) and run `node scripts/test-services-browser.mjs`.
`SERVICES_TEST_URL` defaults to `http://127.0.0.1:4321`; set it to the URL printed
by preview if that port is already occupied. On Windows PowerShell with script
execution disabled, use `npm.cmd` for the npm commands.

The checks use real pointer/touch/keyboard input in both locales, including
desktop and narrow hover, wide touch, no JavaScript, reduced motion, and 125%/200%
text sizes. No form is submitted. The ordinary Node suite checks the bilingual content contract.

## Implementation notes and verification

- The supplied design and constraints were implemented directly on the requested
  branch. No branch switch, commit, push or dependency change was made.
- Choose precedes expanded details visually on stacked cards, preserving its tap
  position. Focus loss does not collapse a touch card: otherwise a preceding card
  could close during pointerdown and move another card's Choose before click.
- Escape closes mouse-only hover overlays as well as focused disclosures. It
  restores the heading button only when focus was already inside an open card.
- A ResizeObserver measures only always-visible card content to reserve the
  collapsed height after fonts, viewport or text size change. It does not observe
  animated details. Without JavaScript desktop cards expand in flow, so enlarged
  text remains readable. Touch no-JS details are always visible; its hint is hidden.
- Layout compensation on touch is instantaneous, including under reduced motion;
  CSS transitions are disabled for reduced motion and in-flow details.
- Build: 14 pages. Check: 0 errors, 0 warnings, 0 hints. Verify: forms match in all
  three copies, SEO passes, 718 internal references pass. Node tests: 10 passed.
- Chrome browser regression: 22 scenarios passed against the production build,
  across both locales. Separate review found mouse-only Escape and enlarged-text
  overlap issues; both were reproduced by failing tests, fixed and verified.
- Review logs were checked to retain their entire previous content as a prefix;
  new files use LF. The pre-existing untracked `AGENTS.md` was preserved.
- Not tested: a physical phone, Safari/Firefox, deployed Netlify submission or a
  deployment. New commercial commitments and Arabic wording remain for owner
  confirmation in the append-only logs.
