import { z } from 'astro/zod';
import { ui, type UIKey } from '../i18n/ui.ts';
import { hasDigits } from './chart.ts';
import { dataKinds, getSeries, seriesIds, type SeriesShape } from './series.ts';

const text = z.string().min(1);
/** Percentages measured from the media box's logical start, not the window bar. */
export const showcaseNote = z.union([text, z.object({
  text,
  at: z.object({ x: z.number().min(0).max(100), y: z.number().min(0).max(100) }),
})]);
export type ShowcaseNote = z.infer<typeof showcaseNote>;
const recording = z.object({
  webm: text,
  mp4: text,
  // Like case-study Video: relative to src/assets, resolved at build time.
  poster: text,
  labelKey: z.enum(Object.keys(ui.en) as [UIKey, ...UIKey[]]),
});

/** Each chart draws fixed fields, so it needs a series of one shape. */
export const chartShapes = { zones: 'weekly', 'pace-hr': 'runs' } as const satisfies Record<string, SeriesShape>;
export type ChartId = keyof typeof chartShapes;

const dashboardView = z.object({
  chart: z.enum(Object.keys(chartShapes) as [ChartId, ...ChartId[]]),
  series: z.enum(seriesIds),
  label: text,
  caption: text,
  notes: z.array(showcaseNote).length(3).optional(),
});

export const dashboardMedia = z.object({
  kind: z.literal('dashboard'),
  title: text,
  /** The one disclosure level: drives the frame stamp and the model-card stamp. */
  dataKind: z.enum(dataKinds),
  source: z.object({ label: text, href: z.url().optional() }),
  views: z.array(dashboardView).min(1).max(4),
}).superRefine((media, ctx) => {
  if (media.dataKind === 'public' && !media.source.href) {
    ctx.addIssue({ code: 'custom', path: ['source', 'href'], message: 'Public data needs a source link.' });
  }
  media.views.forEach((view, i) => {
    const series = getSeries(view.series);
    if (series.shape !== chartShapes[view.chart]) {
      ctx.addIssue({ code: 'custom', path: ['views', i, 'series'], message: `Chart "${view.chart}" needs a ${chartShapes[view.chart]} series; "${view.series}" is ${series.shape}.` });
    }
    // A project may only show a series as its own kind, or hide its values.
    if (media.dataKind !== 'hidden' && media.dataKind !== series.data.dataKind) {
      ctx.addIssue({ code: 'custom', path: ['dataKind'], message: `Series "${view.series}" is ${series.data.dataKind} data; show it as "${series.data.dataKind}" or "hidden".` });
    }
  });
  // Hidden means shape only: no number may reach the page through the text either.
  if (media.dataKind === 'hidden') {
    if (media.views.some((view) => view.notes?.some((note) => typeof note !== 'string'))) {
      ctx.addIssue({ code: 'custom', path: ['views'], message: 'A hidden dashboard cannot show numbered callout markers.' });
    }
    const texts = [media.title, media.source.label, ...media.views.flatMap((view) => [view.label, view.caption,
      ...(view.notes ?? []).map((note) => typeof note === 'string' ? note : note.text)])];
    if (texts.some(hasDigits)) {
      ctx.addIssue({ code: 'custom', path: ['dataKind'], message: 'A hidden dashboard cannot carry numbers in its title, source, labels, captions or notes.' });
    }
  }
});

/** Omission means the existing cover. */
export const showcaseMedia = z.discriminatedUnion('kind', [
  z.object({ kind: z.literal('image') }),
  z.object({
    kind: z.literal('video'),
    title: text,
    recordings: z.object({ en: recording, ar: recording }),
  }),
  dashboardMedia,
]);

export type ShowcaseMedia = z.infer<typeof showcaseMedia>;
export type DashboardMedia = z.infer<typeof dashboardMedia>;

/** Hidden dashboard notes must remain shape-only, including project-level fallbacks. */
export function assertHiddenNotes(slug: string, media: ShowcaseMedia | undefined, notes: ShowcaseNote[] = []): void {
  if (media?.kind !== 'dashboard' || media.dataKind !== 'hidden') return;
  const allNotes = [...notes, ...media.views.flatMap((view) => view.notes ?? [])];
  if (allNotes.some((note) => typeof note !== 'string' || hasDigits(note))) {
    throw new Error(`Project "${slug}" hides its dashboard values, so its notes cannot carry numbers or positions.`);
  }
}

export function assertMatchingMedia(slug: string, media: (ShowcaseMedia | undefined)[]): void {
  if (new Set(media.map((item) => item?.kind ?? 'image')).size > 1) {
    throw new Error(`Project "${slug}" must use the same media kind in both languages.`);
  }
  // Both languages must disclose the same data the same way.
  const dashboards = media.filter((item): item is DashboardMedia => item?.kind === 'dashboard');
  const shape = (item: DashboardMedia) => JSON.stringify([item.dataKind, item.views.map((view) => [view.chart, view.series])]);
  if (new Set(dashboards.map(shape)).size > 1) {
    throw new Error(`Project "${slug}" must use the same dashboard dataKind, charts and series in both languages.`);
  }
}

/** The model card shares the dashboard's dataKind, so a hidden dashboard's card must be number-free too. */
export function assertHiddenModelCard(slug: string, media: ShowcaseMedia | undefined, cardTexts: string[]): void {
  if (media?.kind === 'dashboard' && media.dataKind === 'hidden' && cardTexts.some(hasDigits)) {
    throw new Error(`Project "${slug}" hides its dashboard values, so its model card cannot carry numbers either.`);
  }
}
