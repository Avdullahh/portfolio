/**
 * Language suggestion: the pure logic, shared by the banner and the language
 * toggle. No DOM access happens at import time, so Node can test it
 * (`npm test`). Only erasable TypeScript syntax is used for the same reason.
 *
 * Nothing here ever navigates. See docs/language-banner.md.
 */

/** localStorage key holding the visitor's language choice ("ar" or "en"). */
export const LANG_CHOICE_KEY = 'aoalhazmi.lang-choice';

export type Lang = 'ar' | 'en';

/** Anything that returns a Storage (or throws, as a blocked localStorage does). */
export type StorageGetter = () => Pick<Storage, 'getItem' | 'setItem'>;

export interface NavigatorLike {
  languages?: readonly string[] | null;
  language?: string | null;
}

/** True for "ar", "ar-SA", "AR_sa". The primary subtag must be exactly "ar" ("arn" is not Arabic). */
export function isArabicTag(tag: unknown): boolean {
  if (typeof tag !== 'string') return false;
  return /^ar(?:[-_]|$)/i.test(tag.trim());
}

/** The visitor's preferred languages, most preferred first (`languages`, else `language`). */
export function preferredLanguages(nav: NavigatorLike | undefined | null): string[] {
  if (!nav) return [];
  if (Array.isArray(nav.languages) && nav.languages.length > 0) return [...nav.languages];
  return typeof nav.language === 'string' && nav.language ? [nav.language] : [];
}

/**
 * Whether the browser's languages call for a suggestion on a page in `pageLocale`:
 *  - Arabic page: only when NO preferred language is Arabic.
 *  - English page: only when the FIRST preferred language is Arabic.
 */
export function languageSuggests(pageLocale: Lang, languages: readonly string[]): boolean {
  if (pageLocale === 'ar') return !languages.some(isArabicTag);
  return languages.length > 0 && isArabicTag(languages[0]);
}

/** The stored choice, or null when none exists or storage is unavailable. Never throws. */
export function readChoice(getStorage: StorageGetter): Lang | null {
  try {
    const value = getStorage().getItem(LANG_CHOICE_KEY);
    return value === 'ar' || value === 'en' ? value : null;
  } catch {
    return null;
  }
}

/** Remembers a choice. Returns false (and does nothing else) when storage is blocked. Never throws. */
export function writeChoice(getStorage: StorageGetter, lang: Lang): boolean {
  try {
    getStorage().setItem(LANG_CHOICE_KEY, lang);
    return true;
  } catch {
    return false;
  }
}

/** The full decision: no stored choice, and the browser's languages call for a suggestion. */
export function shouldShowBanner(
  pageLocale: Lang,
  nav: NavigatorLike | undefined | null,
  getStorage: StorageGetter,
): boolean {
  if (readChoice(getStorage) !== null) return false;
  return languageSuggests(pageLocale, preferredLanguages(nav));
}
