/**
 * Chart series: small JSON files in src/data/series/, parsed with zod at import
 * time so a malformed file fails the build (and `npm test`). Each file has its
 * own shape; a dashboard view names the series it draws and the build checks
 * that the chart and the series shape agree (see showcase-media.ts).
 *
 * To add a series: add the JSON file, give it a schema (or reuse one) and add
 * it to `seriesFiles` below.
 */
import { z } from 'astro/zod';
import runningWeekly from '../data/series/running-weekly.json' with { type: 'json' };
import runningRuns from '../data/series/running-runs.json' with { type: 'json' };

export const dataKinds = ['sample', 'public', 'personal', 'hidden'] as const;
export type DataKind = (typeof dataKinds)[number];

const isoDate = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'expected YYYY-MM-DD');
const minutes = z.number().nonnegative();
const meta = {
  title: z.string().min(1),
  source: z.string().min(1),
  // The series' own disclosure level. A project may show it as is, or as "hidden".
  dataKind: z.enum(dataKinds),
  unit: z.record(z.string(), z.string()),
};

/** One row per week: minutes in heart-rate zones Z1..Z5, distance and number of runs. */
export const weeklySeries = z.object({
  ...meta,
  rows: z.array(z.object({
    week: isoDate,
    Z1: minutes, Z2: minutes, Z3: minutes, Z4: minutes, Z5: minutes,
    km: z.number().nonnegative(),
    runs: z.number().int().nonnegative(),
  }).strict()).min(1),
}).strict();

/** One row per run: distance, pace (s/km), average heart rate; m_per_beat is null for treadmill runs. */
export const runsSeries = z.object({
  ...meta,
  rows: z.array(z.object({
    date: isoDate,
    km: z.number().positive(),
    pace_s: z.number().positive(),
    hr: z.number().positive(),
    m_per_beat: z.number().positive().nullable(),
  }).strict()).min(1),
}).strict();

export type WeeklySeries = z.infer<typeof weeklySeries>;
export type RunsSeries = z.infer<typeof runsSeries>;
export type SeriesShape = 'weekly' | 'runs';
export type Series =
  | { shape: 'weekly'; data: WeeklySeries }
  | { shape: 'runs'; data: RunsSeries };

const parse = <T>(id: string, schema: z.ZodType<T>, raw: unknown): T => {
  const result = schema.safeParse(raw);
  if (!result.success) {
    throw new Error(`Series "${id}" (src/data/series/${id}.json) is malformed: ${result.error.message}`);
  }
  return result.data;
};

const seriesFiles = {
  'running-weekly': { shape: 'weekly', data: parse('running-weekly', weeklySeries, runningWeekly) },
  'running-runs': { shape: 'runs', data: parse('running-runs', runsSeries, runningRuns) },
} satisfies Record<string, Series>;

export type SeriesId = keyof typeof seriesFiles;
export const seriesIds = Object.keys(seriesFiles) as [SeriesId, ...SeriesId[]];

export function getSeries(id: string): Series {
  const series = (seriesFiles as Record<string, Series>)[id];
  if (!series) throw new Error(`Unknown series "${id}"; add src/data/series/${id}.json and register it in src/lib/series.ts`);
  return series;
}
