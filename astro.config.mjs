// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import mdx from '@astrojs/mdx';

export default defineConfig({
  site: 'https://aoalhazmi.com',
  output: 'static',
  trailingSlash: 'always',
  markdown: {
    // Code blocks are styled by our own tokens, not Shiki's inline hex colours
    syntaxHighlight: false,
  },
  i18n: {
    locales: ['ar', 'en'],
    defaultLocale: 'ar',
    routing: { prefixDefaultLocale: false },
  },
  integrations: [
    // Case studies are MDX: Markdown prose plus the block components in src/components/case-study/
    mdx(),
    sitemap({
      // The thank-you pages are noindex and must not be listed
      filter: (page) => !new URL(page).pathname.endsWith('/thanks/'),
      i18n: { defaultLocale: 'ar', locales: { ar: 'ar', en: 'en' } },
    }),
  ],
});
