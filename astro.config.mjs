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
      // Thank-you and error pages are noindex and must not be listed.
      filter: (page) => !/\/(?:thanks\/|404(?:\/|\.html)?)$/.test(new URL(page).pathname),
      i18n: { defaultLocale: 'ar', locales: { ar: 'ar', en: 'en' } },
      // The i18n option emits ar and en alternates but no x-default. Add one to
      // every entry, pointing at the Arabic (default-language) version.
      serialize: (item) => {
        const links = item.links ?? [];
        const arabic = links.find((link) => link.lang === 'ar');
        if (!arabic) return item;
        return { ...item, links: [...links, { url: arabic.url, lang: 'x-default' }] };
      },
    }),
  ],
});
