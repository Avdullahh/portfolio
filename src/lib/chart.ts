/**
 * Pure chart helpers for build-time SVG (DashboardFrame). No DOM, no Astro:
 * tests run this file directly under Node.
 *
 * Coordinates live in a fixed viewBox (see `plotSize`); the SVG is stretched to
 * its box with preserveAspectRatio="none", so dots are drawn as zero-length
 * round-capped strokes (`scatterPath`) that stay round at any size.
 * Ticks are the two domain ends only; the component prints them as HTML at the
 * corners of the plot, so no text ever sits inside the stretched SVG.
 */

export type ChartLocale = 'ar' | 'en';
export type Domain = readonly [number, number];
export type Rect = { x: number; y: number; w: number; h: number };

/** The viewBox every plot is drawn in. */
export const plotSize = { width: 1000, height: 600 } as const;

/** One decimal is plenty for a 1000-unit viewBox and keeps the HTML small. */
export const round = (value: number): number => Math.round(value * 10) / 10;

/** Linear map from a domain to a range; a zero-width domain maps to the range start. */
export function linearScale(domain: Domain, range: Domain): (value: number) => number {
  const [d0, d1] = domain;
  const [r0, r1] = range;
  const span = d1 - d0;
  return (value) => (span === 0 ? r0 : r0 + ((value - d0) / span) * (r1 - r0));
}

/** Data extent widened outward to multiples of `step` (e.g. bpm to 5, pace to 15 s). */
export function niceDomain(values: readonly number[], step: number, fromZero = false): Domain {
  if (!values.length) throw new Error('niceDomain needs at least one value');
  if (!(step > 0)) throw new Error('niceDomain needs a positive step');
  const min = fromZero ? 0 : Math.floor(Math.min(...values) / step) * step;
  let max = Math.ceil(Math.max(...values) / step) * step;
  if (max === min) max = min + step;
  return [min, max];
}

/** End-only ticks: the two domain ends, nothing in between. */
export const endTicks = (domain: Domain): [number, number] => [domain[0], domain[1]];

/** Equal bands across `width` for `count` bars, with `gap` (0..1) of each band left empty. */
export function bands(count: number, width: number, gap = 0.25): { x: number; w: number }[] {
  if (count <= 0) return [];
  const band = width / count;
  const w = band * (1 - gap);
  return Array.from({ length: count }, (_, i) => ({ x: i * band + (band - w) / 2, w }));
}

/** One closed rectangle as path data. */
export const rectPath = ({ x, y, w, h }: Rect): string =>
  `M${round(x)} ${round(y)}h${round(w)}v${round(h)}h${round(-w)}Z`;

/** Simple bars from a zero baseline at the bottom of the plot, one path for all bars. */
export function barPath(values: readonly number[], yMax: number, size = plotSize, gap = 0.25): string {
  const y = linearScale([0, yMax], [size.height, 0]);
  return bands(values.length, size.width, gap)
    .map((band, i) => rectPath({ x: band.x, y: y(values[i] ?? 0), w: band.w, h: size.height - y(values[i] ?? 0) }))
    .join('');
}

/**
 * Stacked bars: `rows[i][k]` is the value of layer k in bar i. Returns one path
 * per layer (bottom layer first), so each layer takes one colour class.
 */
export function stackedBarPaths(rows: readonly (readonly number[])[], yMax: number, size = plotSize, gap = 0.25): string[] {
  const layers = Math.max(0, ...rows.map((row) => row.length));
  const y = linearScale([0, yMax], [size.height, 0]);
  const slots = bands(rows.length, size.width, gap);
  const paths = Array.from({ length: layers }, () => '');
  rows.forEach((row, i) => {
    let base = 0;
    for (let k = 0; k < layers; k++) {
      const value = row[k] ?? 0;
      if (value > 0) {
        const top = y(base + value);
        paths[k] += rectPath({ x: slots[i].x, y: top, w: slots[i].w, h: y(base) - top });
      }
      base += value;
    }
  });
  return paths;
}

/** Sum of each stacked row (for the y domain). */
export const rowTotals = (rows: readonly (readonly number[])[]): number[] =>
  rows.map((row) => row.reduce((sum, value) => sum + value, 0));

/** Scatter dots as zero-length segments; draw with stroke-linecap: round. */
export function scatterPath(points: readonly (readonly [number, number])[], x: Domain, y: Domain, size = plotSize): string {
  const sx = linearScale(x, [0, size.width]);
  const sy = linearScale(y, [size.height, 0]);
  return points.map(([px, py]) => `M${round(sx(px))} ${round(sy(py))}h0`).join('');
}

/** The forced numbering system the page uses (Arabic-Indic digits on Arabic pages, as Work.astro). */
export const numberLocale = (locale: ChartLocale): string => (locale === 'ar' ? 'ar-u-nu-arab' : 'en');

export function formatNumber(locale: ChartLocale, value: number, digits = 0): string {
  return new Intl.NumberFormat(numberLocale(locale), {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  }).format(value);
}

/** Seconds per km as m:ss in the page's digits ("5:49", "٥:٤٩"). */
export function formatPace(locale: ChartLocale, seconds: number): string {
  const whole = Math.round(seconds);
  const pad = new Intl.NumberFormat(numberLocale(locale), { minimumIntegerDigits: 2, useGrouping: false });
  return `${formatNumber(locale, Math.floor(whole / 60))}:${pad.format(whole % 60)}`;
}

/** An ISO date (YYYY-MM-DD) as "14 Sep" or "14 Sep 2026" (day first, as the site writes dates), read in UTC. */
export function formatDay(locale: ChartLocale, iso: string, withYear = false): string {
  const parts = new Intl.DateTimeFormat(locale === 'ar' ? numberLocale(locale) : 'en-US', {
    day: 'numeric',
    month: 'short',
    ...(withYear ? { year: 'numeric' } : {}),
    timeZone: 'UTC',
  }).formatToParts(new Date(`${iso}T00:00:00Z`));
  const part = (type: string) => parts.find((p) => p.type === type)?.value ?? '';
  return [part('day'), part('month'), withYear ? part('year') : ''].filter(Boolean).join(' ');
}

/** True if a string carries any digit, Western or Arabic-Indic (used to keep "hidden" charts number-free). */
export const hasDigits = (text: string): boolean => /[0-9٠-٩۰-۹]/.test(text);
