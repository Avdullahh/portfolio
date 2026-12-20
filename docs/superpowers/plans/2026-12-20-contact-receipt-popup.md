# Contact receipt pop-up Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the post-send redirect with a receipt-shaped modal that opens only after Netlify confirms receipt; a failed send shows a line under Send.

**Architecture:** The send result comes from a pure, unit-tested helper (`src/scripts/contact-submit.ts`), and the form script calls it. The receipt is its own component (`ReceiptDialog.astro`), rendered by `ContactForm.astro` after the `<form>` and filled in by the form script. The no-JS redirect stays.

**Tech Stack:** Astro 7, TypeScript strict, vanilla client script, `node --test`.

**Spec:** `docs/superpowers/specs/2026-12-20-contact-receipt-popup-design.md`

## Global Constraints
- Tokens only from `src/styles/tokens.css`; no hex/rgb elsewhere. Logical properties only. `:hover` inside `@media (hover: hover)`.
- All visible text in `src/i18n/ui.ts`, in both languages. New Arabic gets a row in `docs/arabic-review.md`.
- Form fields, `action` and Netlify attributes are unchanged (`npm run verify:forms` passes).
- Close label: EN "Done", AR "تخطي". Failure line: EN "Your message didn't go through. Please try again." / AR "ما وصلت رسالتك. جرّب مرة ثانية."
- Timeout: 15000 ms. Success means `response.ok` and nothing else.
- Reduced motion is honoured in both CSS and JS.

## Review Focus
- Server answers 404/500 (the form isn't registered, or Netlify is down): show the failure line, never the receipt (test: `non-2xx is failed`).
- The connection drops or `fetch` rejects: failure line, input kept (test: `network error is failed`).
- The request hangs: failure after 15 s and the button comes back (test: `timeout is failed`, using a short injected timeout).
- No package chosen: the package row is hidden (browser check in Task 3).
- Double-clicking Send while a request is in flight: one request only (browser check in Task 3).

---

### Task 1: Submission helper

**Files:**
- Create: `src/scripts/contact-submit.ts`
- Test: `tests/contact-submit.test.mjs`

**Interfaces:**
- Produces: `submitContact(body: URLSearchParams, opts?: { fetchFn?: typeof fetch; timeoutMs?: number; url?: string }): Promise<'sent' | 'failed'>`, plus `SUBMIT_TIMEOUT_MS = 15000`.

- [ ] Write the tests:
  - 200 → `'sent'`
  - 404 and 500 → `'failed'`
  - a rejected fetch → `'failed'`
  - a fetch that never resolves, with `timeoutMs: 20` → `'failed'`
  - the request has method POST, the urlencoded content-type, and `url` defaulting to `'/'`
- [ ] Run `node --test tests/contact-submit.test.mjs` and confirm it fails (the module is missing).
- [ ] Implement the helper with an AbortController and a timer. Clear the timer in `finally`. Never throw.
- [ ] Run the tests again and confirm they pass.
- [ ] Commit `feat: contact submit helper that only reports success on a 2xx`.

### Task 2: Strings and the receipt component

**Files:**
- Modify: `src/i18n/ui.ts` (keys `contact.err.send`, `receipt.title`, `receipt.date`, `receipt.status`, `receipt.close`)
- Create: `src/components/home/ReceiptDialog.astro` (markup, styles and motion ported from the approved preview, minus the ref row, the sample line and the turnaround row)
- Modify: `docs/arabic-review.md`

**Interfaces:**
- Produces: a `<dialog data-receipt>` with these slots:
  - `[data-r-name]`, `[data-r-business]`, `[data-r-package]`
  - `[data-r-package-row]`
  - `time[data-r-date]`, `time[data-r-stamp-date]`
  - `[data-r-close]`
- The dialog takes props `{ locale: Locale }`.

- [ ] Add the keys and the component.
- [ ] Run `npm run check` and expect 0/0/0.
- [ ] Commit `feat: receipt dialog component and strings`.

### Task 3: Wire the form

**Files:**
- Modify: `src/components/home/ContactForm.astro`: render `<ReceiptDialog>` after `</form>`; add `<p class="send-err" role="alert" data-send-error>` under Send. The submit handler calls `preventDefault`, then `submitContact`, then fills and opens the receipt or shows the error. Remove `SEND_RECOVER_MS` and the `pageshow` reset. On success, run `form.reset()`.

- [ ] Implement the wiring.
- [ ] Run `npm run qa` and confirm build, check, verify and tests all pass.
- [ ] In the browser, with `fetch` stubbed, check the following in AR and EN, at 375px and desktop:
  - Success opens the receipt with the typed values.
  - With no package chosen, the row is hidden.
  - Esc and تخطي close it, and focus returns to Send.
  - A 500 response shows the failure line and keeps the input.
  - Double-clicking Send makes one request.
- [ ] Delete `src/pages/dev-popup-options.astro`. It is never committed.
- [ ] Commit `feat: contact form shows a receipt instead of redirecting`.
