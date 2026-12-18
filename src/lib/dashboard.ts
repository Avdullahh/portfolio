/**
 * Turns one dashboard view (chart id + series id) into everything DashboardFrame
 * renders: SVG path data per colour layer, the four end-tick labels, the
 * aria-label and the rows of the visually hidden table. Pure, so `npm test`
 * can check that a "hidden" dashboard puts no data values into the page.
 */
import { fmt, ui, type Locale, type UIKey } from '../i18n/ui.ts';
import {
  formatDay, formatNumber, formatPace, niceDomain, rowTotals, scatterPath, stackedBarPaths,
} from './chart.ts';
import { getSeries, type DataKind, type RunsSeries, type WeeklySeries } from './series.ts';
import type { ChartId } from './showcase-media.ts';

export type ChartModel = {
  chart: ChartId;
  /** One <path> each; `tone` is a CSS class (z1..z5 for zones, dot for scatter). */
  layers: { tone: string; d: string }[];
  /** Colour key, bottom layer first (empty for single-colour charts). */
  legend: { tone: string; label: string }[];
  /** The domain ends, printed at the plot corners; null when values are hidden. */
  ticks: { xStart: string; xEnd: string; yStart: string; yEnd: string } | null;
  aria: string;
  /** Same data as text; null when values are hidden. */
  table: { head: string[]; rows: string[][] } | null;
};

const zones = ['Z1', 'Z2', 'Z3', 'Z4', 'Z5'] as const;

export function buildChart(chart: ChartId, seriesId: string, locale: Locale, dataKind: DataKind): ChartModel {
  const t = (key: UIKey) => ui[locale][key];
  const n = (value: number, digits = 0) => formatNumber(locale, value, digits);
  const hidden = dataKind === 'hidden';
  const series = getSeries(seriesId);

  if (chart === 'zones') {
    const rows = (series.data as WeeklySeries).rows;
    const values = rows.map((row) => zones.map((zone) => row[zone]));
    const [, yMax] = niceDomain(rowTotals(values), 30, true);
    const first = rows[0].week;
    const last = rows[rows.length - 1].week;
    const zoneLabel = (i: number) => fmt(t('chart.zone'), { n: n(i + 1) });
    return {
      chart,
      layers: stackedBarPaths(values, yMax).map((d, i) => ({ tone: `z${i + 1}`, d })),
      legend: hidden ? [] : zones.map((_, i) => ({ tone: `z${i + 1}`, label: zoneLabel(i) })),
      ticks: hidden ? null : {
        xStart: formatDay(locale, first),
        xEnd: formatDay(locale, last, true),
        yStart: n(0),
        yEnd: fmt(t('chart.unit.min'), { n: n(yMax) }),
      },
      aria: hidden ? t('chart.zones.ariaHidden') : fmt(t('chart.zones.aria'), {
        from: formatDay(locale, first),
        to: formatDay(locale, last, true),
        top: n(Math.max(...rowTotals(values))),
      }),
      table: hidden ? null : {
        head: [t('chart.col.week'), ...zones.map((_, i) => fmt(t('chart.col.zone'), { n: n(i + 1) })), t('chart.col.km')],
        rows: rows.map((row) => [formatDay(locale, row.week, true), ...zones.map((zone) => n(row[zone], 1)), n(row.km, 1)]),
      },
    };
  }

  const rows = (series.data as RunsSeries).rows;
  const paces = rows.map((row) => row.pace_s);
  const rates = rows.map((row) => row.hr);
  const x = niceDomain(paces, 15);
  const y = niceDomain(rates, 5);
  const pace = (seconds: number) => fmt(t('chart.unit.pace'), { n: formatPace(locale, seconds) });
  const bpm = (value: number) => fmt(t('chart.unit.bpm'), { n: n(value) });
  return {
    chart,
    layers: [{ tone: 'dot', d: scatterPath(rows.map((row) => [row.pace_s, row.hr] as const), x, y) }],
    legend: [],
    ticks: hidden ? null : { xStart: pace(x[0]), xEnd: pace(x[1]), yStart: bpm(y[0]), yEnd: bpm(y[1]) },
    aria: hidden ? t('chart.paceHr.ariaHidden') : fmt(t('chart.paceHr.aria'), {
      count: n(rows.length),
      fast: formatPace(locale, Math.min(...paces)),
      slow: formatPace(locale, Math.max(...paces)),
      low: n(Math.min(...rates)),
      high: n(Math.max(...rates)),
    }),
    table: hidden ? null : {
      head: [t('chart.col.date'), t('chart.col.km'), t('chart.col.pace'), t('chart.col.hr')],
      rows: rows.map((row) => [formatDay(locale, row.date, true), n(row.km, 2), formatPace(locale, row.pace_s), n(row.hr)]),
    },
  };
}
