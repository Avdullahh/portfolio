import { niceDomain, rowTotals } from './chart.ts';
import { getSeries, type WeeklySeries, type RunsSeries } from './series.ts';
import type { ChartId } from './showcase-media.ts';

/** Fixed media-box plot bounds; shared by DashboardFrame's inline geometry.
 * Plot stays LTR; only the marker's logical coordinate mirrors on Arabic pages. */
export const dashboardPlot = { x: 25, y: 18, width: 71, height: 38 } as const;

export function dashboardCallout(chart: ChartId, seriesId: string, locale: 'en' | 'ar') {
  const series = getSeries(seriesId);
  let x: number;
  let y: number;
  if (chart === 'zones') {
    const rows = (series.data as WeeklySeries).rows;
    const totals = rowTotals(rows.map((row) => [row.Z1, row.Z2, row.Z3, row.Z4, row.Z5]));
    const peak = Math.max(...totals);
    x = (totals.indexOf(peak) + 0.5) / rows.length;
    y = 1 - peak / niceDomain(totals, 30, true)[1];
  } else {
    const rows = (series.data as RunsSeries).rows;
    const longest = rows.reduce((a, b) => a.km >= b.km ? a : b);
    const px = niceDomain(rows.map((row) => row.pace_s), 15);
    const py = niceDomain(rows.map((row) => row.hr), 5);
    x = (longest.pace_s - px[0]) / (px[1] - px[0]);
    y = 1 - (longest.hr - py[0]) / (py[1] - py[0]);
  }
  const physicalX = dashboardPlot.x + x * dashboardPlot.width;
  return { x: locale === 'ar' ? 100 - physicalX : physicalX, y: dashboardPlot.y + y * dashboardPlot.height };
}
