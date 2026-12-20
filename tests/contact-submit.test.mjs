// Run with `npm test` (node --test). Node >= 24 loads the .ts module directly.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { submitContact, SUBMIT_TIMEOUT_MS } from '../src/scripts/contact-submit.ts';

const body = new URLSearchParams({ 'form-name': 'contact', name: 'A' });
const respond = (status) => async () => new Response('', { status });

test('waits 15 seconds by default', () => {
  assert.equal(SUBMIT_TIMEOUT_MS, 15000);
});

test('2xx is sent', async () => {
  assert.equal(await submitContact(body, { fetchFn: respond(200) }), 'sent');
});

test('non-2xx is failed', async () => {
  assert.equal(await submitContact(body, { fetchFn: respond(404) }), 'failed');
  assert.equal(await submitContact(body, { fetchFn: respond(500) }), 'failed');
});

test('network error is failed', async () => {
  const fetchFn = async () => {
    throw new TypeError('Failed to fetch');
  };
  assert.equal(await submitContact(body, { fetchFn }), 'failed');
});

test('timeout is failed', async () => {
  // Never answers on its own; only the abort signal ends it
  const fetchFn = (_url, init) =>
    new Promise((_resolve, reject) => init.signal.addEventListener('abort', () => reject(init.signal.reason)));
  assert.equal(await submitContact(body, { fetchFn, timeoutMs: 20 }), 'failed');
});

test('posts the form urlencoded to / by default', async () => {
  let seen;
  const fetchFn = async (url, init) => {
    seen = { url, init };
    return new Response('', { status: 200 });
  };
  await submitContact(body, { fetchFn });
  assert.equal(seen.url, '/');
  assert.equal(seen.init.method, 'POST');
  assert.equal(seen.init.headers['Content-Type'], 'application/x-www-form-urlencoded');
  assert.equal(seen.init.body, body.toString());
});
