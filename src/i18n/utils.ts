import { getRelativeLocaleUrl } from 'astro:i18n';
import { defaultLocale, locales, type Locale } from './ui';

export function isLocale(value: string | undefined): value is Locale {
  return !!value && (locales as readonly string[]).includes(value);
}

export function otherLocale(locale: Locale): Locale {
  return locale === 'ar' ? 'en' : 'ar';
}

/**
 * Locale-neutral page paths ("/", "/projects/amwaj/") are the single way
 * pages name themselves; this turns one into the real URL for a locale.
 */
export function localeUrl(locale: Locale, path = '/'): string {
  return getRelativeLocaleUrl(locale, path.replace(/^\//, ''));
}

/** Absolute URLs for every language version of a page, plus x-default (Arabic). */
export function alternateUrls(site: URL, path: string) {
  const abs = (l: Locale) => new URL(localeUrl(l, path), site).href;
  return {
    byLocale: Object.fromEntries(locales.map((l) => [l, abs(l)])) as Record<Locale, string>,
    xDefault: abs(defaultLocale),
  };
}
