import { test } from 'node:test';
import assert from 'node:assert/strict';
import { showcaseNote, showcaseMedia, assertHiddenNotes } from '../src/lib/showcase-media.ts';
import { dashboardCallout } from '../src/lib/dashboard-callouts.ts';
import { readFileSync } from 'node:fs';

test('notes preserve strings and validate coordinates in the media box', () => {
  assert.equal(showcaseNote.parse('Plain note'), 'Plain note');
  assert.deepEqual(showcaseNote.parse({ text: 'Target', at: { x: 25, y: 60 } }), { text: 'Target', at: { x: 25, y: 60 } });
  for (const at of [{ x: -1, y: 0 }, { x: 0, y: 101 }, { x: '25%', y: 0 }]) {
    assert.equal(showcaseNote.safeParse({ text: 'Target', at }).success, false);
  }
});

test('shape-only dashboards cannot acquire numeric labels through callout markers', () => {
  const hidden = {
    kind: 'dashboard', title: 'Hidden', dataKind: 'hidden', source: { label: 'Private export' },
    views: [{ chart: 'zones', series: 'running-weekly', label: 'Volume', caption: 'Shape only', notes: ['Plain', { text: 'Peak', at: { x: 50, y: 20 } }, 'Plain'] }],
  };
  assert.equal(showcaseMedia.safeParse(hidden).success, false);
  hidden.views[0].notes = ['Plain', 'Plain', 'Plain'];
  assert.equal(showcaseMedia.safeParse(hidden).success, true);
});

test('hidden dashboards reject digits and positioned project or view notes at build time', () => {
  const hidden = {
    kind: 'dashboard', dataKind: 'hidden',
    views: [{ notes: ['Shape only'] }],
  };
  for (const note of ['37 runs', '\u0663\u0667 runs', { text: 'Peak', at: { x: 50, y: 20 } }]) {
    assert.throws(() => assertHiddenNotes('private-project', hidden, [note]), /private-project.*notes.*(numbers|position)/);
    assert.throws(() => assertHiddenNotes('private-project', { ...hidden, views: [{ notes: [note] }] }), /private-project.*notes.*(numbers|position)/);
  }
  assert.doesNotThrow(() => assertHiddenNotes('private-project', hidden, ['Shape only']));
  assert.doesNotThrow(() => assertHiddenNotes('running', { ...hidden, dataKind: 'personal' }, ['37 runs']));
});

test('authored callout positions still match the series and the shared plot geometry', () => {
  for (const locale of ['en', 'ar']) {
    const content = readFileSync(new URL(`../src/content/projects/${locale}/running.mdx`, import.meta.url), 'utf8');
    const coords = [...content.matchAll(/at: \{ x: ([\d.]+), y: ([\d.]+) \}/g)].map((m) => ({ x: Number(m[1]), y: Number(m[2]) }));
    assert.deepEqual(coords, [dashboardCallout('zones', 'running-weekly', locale), dashboardCallout('pace-hr', 'running-runs', locale)]);
  }
});

test('running callouts derive from the tallest stack and longest run, with RTL box coordinates', () => {
  const peak = dashboardCallout('zones', 'running-weekly', 'en');
  assert.ok(Math.abs(peak.x - (25 + 71 * 12.5 / 14)) < 0.001);
  assert.ok(Math.abs(peak.y - (18 + 38 * (1 - 298.8 / 300))) < 0.001);
  const run = dashboardCallout('pace-hr', 'running-runs', 'en');
  assert.ok(Math.abs(run.x - (25 + 71 * (430 - 345) / (570 - 345))) < 0.001);
  for (const chart of ['zones', 'pace-hr']) {
    const series = chart === 'zones' ? 'running-weekly' : 'running-runs';
    const en = dashboardCallout(chart, series, 'en');
    const ar = dashboardCallout(chart, series, 'ar');
    assert.equal(ar.x, 100 - en.x);
    assert.equal(ar.y, en.y);
  }
});
