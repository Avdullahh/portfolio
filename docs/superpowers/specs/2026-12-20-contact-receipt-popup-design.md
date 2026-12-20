# Contact form: receipt pop-up instead of the thank-you redirect

Approved by the owner on 20 Dec 2026, after picking option 04 "Stamped receipt" from a Codex-built preview.

## Intent
A visitor who sends the contact form stays on the page and sees a confirmation in place. The confirmation must never claim a message was sent when it wasn't. A failed send shows a short line under the Send button.

## Goals
- Success: a modal shaped like a paper receipt, the same in Arabic (RTL) and English (LTR).
- Failure: one short message under Send, in the page's language. The visitor's input is kept.
- No false positives: the receipt only opens when Netlify confirms it received the submission.

## Non-goals and anti-goals
- No prices, totals, or contact details on the receipt (site rules).
- No fake reference number: Netlify issues none, so a number the visitor can't use would mislead.
- No change to the form's fields, `action` or Netlify attributes (`public/__forms.html` stays in sync).
- Don't break the no-JS path.

## Approaches considered
1. **Modal receipt on fetch success (picked).** Submit with `fetch` and open a `<dialog>` on a 2xx response. This keeps the visitor on the page, and the browser's native dialog handles focus.
2. Keep the redirect and restyle the thank-you page as a receipt. Rejected: the owner explicitly asked for a pop-up instead of a redirect.
3. An inline success panel that replaces the form. Rejected: the owner asked for a pop-up.

## Design
- **Submit.** JS cancels the native submit after validation passes. It POSTs the form as `application/x-www-form-urlencoded` to `/`, as in Netlify's AJAX recipe.
  - **Success:** `response.ok` only.
  - **Failure:** a non-2xx response, a network error, or no answer within 15 s (AbortController).
  - The existing sending bar runs during the request, and double submits stay blocked.
- **Success.**
  - Values are read before `form.reset()`. Any inline errors are cleared.
  - The receipt opens with `showModal()`. Focus moves to the close button once the entrance ends, and goes back to Send when the receipt closes.
  - Esc, the close button and a backdrop click all close it.
- **Receipt content.**
  - The owner's name and "Inquiry receipt" / "إيصال الطلب".
  - Date (Gregorian; Arabic-Indic digits in Arabic) and Status: Sent.
  - Name, business type, and package. The package row is hidden when no package was chosen.
  - A stamp with "Message sent" and the date on its own line. There is no middle dot: in Arabic it reads as the zero digit "٠".
  - `thanks.eyebrow` and `thanks.title`, a CSS barcode, and the close button: "Done" / "تخطي" (the owner's choice).
  - The "Reply within" row from the preview is dropped because it repeats the headline.
- **Failure.**
  - Shown under Send as `role="alert"`: EN "Your message didn't go through. Please try again." / AR "ما وصلت رسالتك. جرّب مرة ثانية."
  - It is cleared on the next submit.
- **No JS.** The native POST and the redirect to `/thanks/` and `/en/thanks/` stay as they are.
- **Motion.**
  1. The receipt slides up and its rows appear in sequence.
  2. The stamp presses on, then the footer settles.
  3. Closing slides it down.
  - Under reduced motion, it appears and disappears without animation (CSS and JS).
- **Strings.** New keys go in `ui.ts` for both languages. The new Arabic gets a row in `docs/arabic-review.md`.

## Left to the builder
- Component split: a `ReceiptDialog.astro` next to `ContactForm.astro`.
- Exact animation timings, taken from the preview.

## Verification limit
`astro dev` and `astro preview` don't process Netlify forms. Locally, success and failure are exercised by stubbing `fetch`. The real send can only be checked on the Netlify deploy preview.
