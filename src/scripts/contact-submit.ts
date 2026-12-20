/**
 * Sends the contact form to Netlify in the background (its AJAX recipe: a
 * urlencoded POST to `/`) and says whether it arrived.
 *
 * Only a 2xx answer counts as sent. A 404 (form not registered), a 5xx, a
 * network error, or no answer within the timeout are all failures, so the
 * page never confirms a message that did not arrive. Never throws.
 * Pure apart from the injected fetch, so it is unit-tested (tests/contact-submit.test.mjs).
 */
export const SUBMIT_TIMEOUT_MS = 15000;

export type SubmitResult = 'sent' | 'failed';

export async function submitContact(
  body: URLSearchParams,
  { fetchFn = fetch, timeoutMs = SUBMIT_TIMEOUT_MS, url = '/' }: { fetchFn?: typeof fetch; timeoutMs?: number; url?: string } = {},
): Promise<SubmitResult> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetchFn(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: body.toString(),
      signal: controller.signal,
    });
    return res.ok ? 'sent' : 'failed';
  } catch {
    // Network error or timeout: the caller shows the failure line
    return 'failed';
  } finally {
    clearTimeout(timer);
  }
}
