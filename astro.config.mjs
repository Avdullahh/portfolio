// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://aoalhazmi.com',
  output: 'static',
  trailingSlash: 'always',
  i18n: {
    locales: ['ar', 'en'],
    defaultLocale: 'ar',
    routing: { prefixDefaultLocale: false },
  },
  integrations: [
    sitemap({
      // The thank-you pages are noindex and must not be listed
      filter: (page) => !new URL(page).pathname.endsWith('/thanks/'),
      i18n: { defaultLocale: 'ar', locales: { ar: 'ar', en: 'en' } },
    }),
  ],
});
