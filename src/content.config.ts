import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { sectionIds } from './lib/sections';
import { showcaseMedia, showcaseNote } from './lib/showcase-media';

const text = z.string().min(1);
const artifactRow = z.object({ label: text, value: text });
const artifact = z.discriminatedUnion('kind', [
  z.object({
    kind: z.literal('receipt'), ariaLabel: text, header: text, subtitle: text,
    date: text, time: text, item: text, quantity: text, footer: text,
  }),
  z.object({
    kind: z.literal('label'), ariaLabel: text, stamp: text, year: text,
    rows: z.array(artifactRow).length(3), linkLabel: text,
  }),
  z.object({
    kind: z.literal('ticket'), ariaLabel: text, kicker: text, title: text,
    rows: z.array(artifactRow).length(3), stats: z.array(artifactRow).length(2), footer: text,
  }),
  z.object({
    kind: z.literal('envelope'), ariaLabel: text, kicker: text,
    duration: artifactRow, recommendation: artifactRow, score: artifactRow, cost: artifactRow,
  }),
  z.object({
    kind: z.literal('pass'), ariaLabel: text, kicker: text,
    route: z.array(artifactRow).length(2), stats: z.array(artifactRow).length(4),
    delay: artifactRow, years: text,
  }),
  // Model card (data and AI projects). Row labels come from ui.ts; the stamp mirrors
  // the dashboard's dataKind. Deliberately no metrics field: strict() rejects one.
  z.object({
    kind: z.literal('modelcard'), ariaLabel: text,
    model: text, data: text, task: text, intendedUse: text, caveats: text,
  }).strict(),
]);

/**
 * One content file per project per language (.md, or .mdx for case studies with rich blocks):
 *   src/content/projects/<locale>/<slug>.mdx   (entry id = "<locale>/<slug>")
 * Required frontmatter fields fail the build when missing or malformed.
 */
const projects = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/projects' }),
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
      // Home showcase extras. A new project can omit both.
      notes: z.array(showcaseNote).length(3).optional(),
      artifact: artifact.optional(),
      showcase: z.object({ media: showcaseMedia.optional() }).optional(),
      // Optional case-study header details (see docs/case-study-blocks.md); a project without them still renders
      kicker: z.string().min(1).optional(),
      tagline: z.string().min(1).optional(),
      meta: z.array(z.object({ label: z.string().min(1), value: z.string().min(1) })).optional(),
    }),
});

export const collections = { projects };
