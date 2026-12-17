import { z } from 'astro/zod';
import { ui, type UIKey } from '../i18n/ui.ts';

const text = z.string().min(1);
const recording = z.object({
  webm: text,
  mp4: text,
  // Like case-study Video: relative to src/assets, resolved at build time.
  poster: text,
  labelKey: z.enum(Object.keys(ui.en) as [UIKey, ...UIKey[]]),
});

/** Omission means the existing cover. Dashboard rendering belongs to Stage B. */
export const showcaseMedia = z.discriminatedUnion('kind', [
  z.object({ kind: z.literal('image') }),
  z.object({
    kind: z.literal('video'),
    title: text,
    recordings: z.object({ en: recording, ar: recording }),
  }),
]);

export type ShowcaseMedia = z.infer<typeof showcaseMedia>;

export function assertMatchingMedia(slug: string, media: (ShowcaseMedia | undefined)[]): void {
  if (new Set(media.map((item) => item?.kind ?? 'image')).size > 1) {
    throw new Error(`Project "${slug}" must use the same media kind in both languages.`);
  }
}
