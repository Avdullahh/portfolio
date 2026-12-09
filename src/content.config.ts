import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { sectionIds } from './lib/sections';

/**
 * One Markdown file per project per language:
 *   src/content/projects/<locale>/<slug>.md   (entry id = "<locale>/<slug>")
 * Required frontmatter fields fail the build when missing or malformed.
 */
const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string().min(1),
      summary: z.string().min(1),
      section: z.enum(sectionIds),
      featured: z.boolean(),
      order: z.number(),
      cover: z.object({
        src: image(),
        alt: z.string().min(1),
      }),
      tags: z.array(z.string().min(1)),
      date: z.coerce.date(),
      links: z.array(z.object({ label: z.string().min(1), href: z.url() })).optional(),
    }),
});

export const collections = { projects };
