// Run with `npm test` (node --test). Node >= 24 loads the .ts module directly.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  LANG_CHOICE_KEY,
  isArabicTag,
  preferredLanguages,
  languageSuggests,
  readChoice,
  writeChoice,
  shouldShowBanner,
} from '../src/scripts/lang-choice.ts';

const memory = () => {
  const data = new Map();
  return {
    getItem: (k) => (data.has(k) ? data.get(k) : null),
    setItem: (k, v) => void data.set(k, String(v)),
    data,
  };
};
const blocked = () => {
  throw new DOMException('The operation is insecure.', 'SecurityError');
};
const throwingStorage = {
  getItem: () => { throw new Error('quota'); },
  setItem: () => { throw new Error('quota'); },
};

test('isArabicTag matches the Arabic primary subtag only', () => {
  for (const t of ['ar', 'ar-SA', 'AR', 'ar_EG', 'ar-u-nu-latn', ' ar-AE ']) assert.equal(isArabicTag(t), true, t);
  for (const t of ['en', 'en-US', 'arn', 'ara', 'fr-AR', '', undefined, null, 42]) assert.equal(isArabicTag(t), false, String(t));
});

test('preferredLanguages prefers languages, falls back to language, tolerates nothing', () => {
  assert.deepEqual(preferredLanguages({ languages: ['en-US', 'ar'], language: 'en-US' }), ['en-US', 'ar']);
  assert.deepEqual(preferredLanguages({ languages: [], language: 'ar-SA' }), ['ar-SA']);
  assert.deepEqual(preferredLanguages({ language: 'fr' }), ['fr']);
  assert.deepEqual(preferredLanguages({}), []);
  assert.deepEqual(preferredLanguages(undefined), []);
  assert.deepEqual(preferredLanguages(null), []);
});

test('Arabic page: suggest English only when no preferred language is Arabic', () => {
  assert.equal(languageSuggests('ar', ['en-US']), true);
  assert.equal(languageSuggests('ar', ['fr', 'de']), true);
  assert.equal(languageSuggests('ar', ['ar-SA', 'en']), false);
  assert.equal(languageSuggests('ar', ['en', 'ar']), false); // Arabic anywhere in the list
  assert.equal(languageSuggests('ar', ['en-GB', 'ar-EG']), false);
  assert.equal(languageSuggests('ar', []), true); // nothing says Arabic
});

test('English page: suggest Arabic only when the FIRST preferred language is Arabic', () => {
  assert.equal(languageSuggests('en', ['ar-SA', 'en']), true);
  assert.equal(languageSuggests('en', ['ar']), true);
  assert.equal(languageSuggests('en', ['en-US', 'ar']), false);
  assert.equal(languageSuggests('en', ['en']), false);
  assert.equal(languageSuggests('en', []), false);
});

test('readChoice and writeChoice round-trip and ignore junk', () => {
  const s = memory();
  assert.equal(readChoice(() => s), null);
  assert.equal(writeChoice(() => s, 'en'), true);
  assert.equal(s.data.get(LANG_CHOICE_KEY), 'en');
  assert.equal(readChoice(() => s), 'en');
  s.data.set(LANG_CHOICE_KEY, 'garbage');
  assert.equal(readChoice(() => s), null);
});

test('blocked localStorage never throws', () => {
  // accessing window.localStorage itself throws
  assert.equal(readChoice(blocked), null);
  assert.equal(writeChoice(blocked, 'ar'), false);
  // methods throw
  assert.equal(readChoice(() => throwingStorage), null);
  assert.equal(writeChoice(() => throwingStorage, 'ar'), false);
  // the banner still shows for the session when the browser calls for it
  assert.equal(shouldShowBanner('ar', { languages: ['en-US'] }, blocked), true);
  assert.equal(shouldShowBanner('en', { languages: ['ar-SA'] }, () => throwingStorage), true);
});

test('a stored choice means the banner never shows again', () => {
  const s = memory();
  assert.equal(shouldShowBanner('ar', { languages: ['en-US'] }, () => s), true);
  writeChoice(() => s, 'ar');
  assert.equal(shouldShowBanner('ar', { languages: ['en-US'] }, () => s), false);
  const s2 = memory();
  writeChoice(() => s2, 'en');
  assert.equal(shouldShowBanner('en', { languages: ['ar-SA', 'en'] }, () => s2), false);
});
