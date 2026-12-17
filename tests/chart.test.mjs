import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  bands, barPath, endTicks, formatDay, formatNumber, formatPace, hasDigits, linearScale,
  niceDomain, rectPath, rowTotals, scatterPath, stackedBarPaths,
} from '../src/lib/chart.ts';
import { getSeries, runsSeries, seriesIds, weeklySeries } from '../src/lib/series.ts';
import { dashboardMedia, showcaseMedia, assertMatchingMedia, assertHiddenModelCard } from '../src/lib/showcase-media.ts';

const size = { width: 100, height: 50 };

test('linear scales map ends to ends and invert for y', () => {
  const y = linearScale([0, 10], [50, 0]);
  assert.equal(y(0), 50);
  assert.equal(y(10), 0);
  assert.equal(y(5), 25);
  assert.equal(linearScale([3, 3], [0, 100])(3), 0);
});

test('nice domains widen outward to the step; end ticks are the two ends only', () => {
  assert.deepEqual(niceDomain([142, 174], 5), [140, 175]);
  assert.deepEqual(niceDomain([349, 569], 15), [345, 570]);
  assert.deepEqual(niceDomain([12, 88], 20, true), [0, 100]);
  assert.deepEqual(niceDomain([5, 5], 5), [5, 10]);
  assert.deepEqual(endTicks([140, 175]), [140, 175]);
  assert.throws(() => niceDomain([], 5));
});

test('bands split the width evenly and centre each bar', () => {
  assert.deepEqual(bands(2, 100, 0.5), [{ x: 12.5, w: 25 }, { x: 62.5, w: 25 }]);
  assert.deepEqual(bands(0, 100), []);
});

test('bar and stacked bar paths sit on the baseline', () => {
  assert.equal(rectPath({ x: 1, y: 2, w: 3, h: 4 }), 'M1 2h3v4h-3Z');
  assert.equal(barPath([10, 5], 10, size, 0.5), 'M12.5 0h25v50h-25ZM62.5 25h25v25h-25Z');
  const [bottom, top] = stackedBarPaths([[5, 5], [10, 0]], 10, size, 0.5);
  assert.equal(bottom, 'M12.5 25h25v25h-25ZM62.5 0h25v50h-25Z');
  // A zero layer draws nothing.
  assert.equal(top, 'M12.5 0h25v25h-25Z');
  assert.deepEqual(rowTotals([[1, 2], [3, 4]]), [3, 7]);
});

test('scatter dots are zero-length segments inside the plot', () => {
  assert.equal(scatterPath([[0, 0], [10, 10]], [0, 10], [0, 10], size), 'M0 50h0M100 0h0');
});

test('numbers, pace and dates follow the page digits', () => {
  assert.equal(formatNumber('en', 18.01, 2), '18.01');
  assert.equal(formatNumber('ar', 28), '٢٨');
  assert.equal(formatPace('en', 349), '5:49');
  assert.equal(formatPace('en', 540), '9:00');
  assert.equal(formatPace('ar', 349), '٥:٤٩');
  assert.match(formatDay('en', '2026-09-14'), /^14 Sep$/);
  assert.equal(formatDay('en', '2026-12-14', true), '14 Dec 2026');
  assert.ok(!/[0-9]/.test(formatDay('ar', '2026-12-14', true)));
  assert.ok(hasDigits('٢٨') && hasDigits('28') && !hasDigits('Values hidden'));
});

test('series files parse with distinct shapes; m_per_beat may be null', () => {
  assert.ok(seriesIds.includes('running-weekly') && seriesIds.includes('running-runs'));
  const weekly = getSeries('running-weekly');
  const runs = getSeries('running-runs');
  assert.equal(weekly.shape, 'weekly');
  assert.equal(runs.shape, 'runs');
  assert.equal(weekly.data.rows.length, 14);
  assert.equal(runs.data.rows.length, 37);
  assert.ok(runs.data.rows.some((row) => row.m_per_beat === null));
  assert.equal(weekly.data.rows.reduce((sum, row) => sum + row.runs, 0), runs.data.rows.length);
  // The shapes are not interchangeable.
  assert.equal(weeklySeries.safeParse(runs.data).success, false);
  assert.equal(runsSeries.safeParse(weekly.data).success, false);
  assert.throws(() => getSeries('missing'), /Unknown series "missing"/);
});

const dashboard = {
  kind: 'dashboard',
  title: 'Running',
  dataKind: 'personal',
  source: { label: "Owner's Apple Watch" },
  views: [
    { chart: 'zones', series: 'running-weekly', label: 'Weekly volume', caption: 'Minutes per zone' },
    { chart: 'pace-hr', series: 'running-runs', label: 'Pace vs heart rate', caption: 'One dot per run' },
  ],
};

test('dashboard media validates series ids, chart shapes and disclosure', () => {
  assert.equal(showcaseMedia.safeParse(dashboard).success, true);
  const views = (patch) => ({ ...dashboard, views: [{ ...dashboard.views[0], ...patch }] });
  assert.equal(dashboardMedia.safeParse(views({ series: 'missing' })).success, false);
  assert.equal(dashboardMedia.safeParse(views({ series: 'running-runs' })).success, false);
  // Personal series cannot be relabelled as sample or public data.
  assert.equal(dashboardMedia.safeParse({ ...dashboard, dataKind: 'sample' }).success, false);
  assert.equal(dashboardMedia.safeParse({ ...dashboard, dataKind: 'public', source: { label: 'x', href: 'https://example.com' } }).success, false);
  // Hidden is always allowed, but then no text may carry numbers.
  assert.equal(dashboardMedia.safeParse({ ...dashboard, dataKind: 'hidden' }).success, true);
  assert.equal(dashboardMedia.safeParse({ ...dashboard, dataKind: 'hidden', title: '37 runs' }).success, false);
});

test('both languages must disclose the same dashboard the same way', () => {
  assert.doesNotThrow(() => assertMatchingMedia('running', [dashboard, dashboard]));
  assert.throws(() => assertMatchingMedia('running', [dashboard, { ...dashboard, dataKind: 'hidden' }]), /same dashboard/);
  assert.throws(() => assertMatchingMedia('running', [dashboard, { ...dashboard, views: dashboard.views.slice(0, 1) }]), /same dashboard/);
});

test('dashboard views label the domain ends in the page digits', async () => {
  const { buildChart } = await import('../src/lib/dashboard.ts');
  const zones = buildChart('zones', 'running-weekly', 'en', 'personal');
  assert.equal(zones.layers.length, 5);
  assert.match(zones.ticks?.xStart ?? '', /^14 Sep$/);
  assert.equal(zones.ticks?.yStart, '0');
  assert.equal(zones.table?.rows.length, 14);
  const scatter = buildChart('pace-hr', 'running-runs', 'ar', 'personal');
  assert.equal(scatter.table?.rows.length, 37);
  assert.equal(scatter.ticks?.yStart, '١٤٠ نبضة/دقيقة');
  assert.ok(!/[0-9]/.test(scatter.aria));
});

test('a hidden dashboard keeps the shape but serialises no values', async () => {
  const { buildChart } = await import('../src/lib/dashboard.ts');
  for (const locale of ['en', 'ar']) {
    for (const [chart, series] of [['zones', 'running-weekly'], ['pace-hr', 'running-runs']]) {
      const model = buildChart(chart, series, locale, 'hidden');
      assert.equal(model.ticks, null);
      assert.equal(model.table, null);
      assert.equal(hasDigits(model.aria), false, model.aria);
      assert.ok(model.legend.every((item) => !hasDigits(item.label)));
      assert.ok(model.layers.every((layer) => layer.d.length > 0));
    }
  }
});

test('a hidden dashboard also keeps numbers off its model card', () => {
  const hidden = { ...dashboard, dataKind: 'hidden' };
  assert.throws(() => assertHiddenModelCard('running', hidden, ['Apple Watch, 37 runs']), /model card cannot carry numbers/);
  assert.doesNotThrow(() => assertHiddenModelCard('running', hidden, ['Apple Watch runs']));
  assert.doesNotThrow(() => assertHiddenModelCard('running', dashboard, ['Apple Watch, 37 runs']));
});
