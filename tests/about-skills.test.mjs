import { test } from 'node:test';
import assert from 'node:assert/strict';
import { home } from '../src/i18n/home.ts';
import { skillCount } from '../src/i18n/ui.ts';

test('skillCount picks the plural form and Arabic-Indic digits per locale', () => {
  assert.equal(skillCount('en', 10), '10 skills');
  assert.equal(skillCount('ar', 4), '٤ مهارات');
  assert.equal(skillCount('ar', 10), '١٠ مهارات');
  assert.equal(skillCount('ar', 11), '١١ مهارة');
});

test('skill groups have the same shape and icons in both languages', () => {
  const icons = {};
  for (const locale of ['en', 'ar']) {
    const groups = home[locale].about.skills;
    assert.deepEqual(groups.map((g) => g.id), ['build', 'business', 'ai']);
    assert.deepEqual(groups.map((g) => g.skills.length), [10, 11, 4]);
    icons[locale] = groups.map((g) => g.skills.map((s) => s.icon));
    const all = icons[locale].flat();
    assert.equal(new Set(all).size, all.length, `${locale}: skill icons are unique`);
    for (const g of groups) {
      assert.ok(g.title && g.desc && g.icon, `${locale}/${g.id}: title, desc and icon are set`);
      for (const s of g.skills) assert.ok(s.name, `${locale}/${g.id}: skill name is set`);
    }
  }
  assert.deepEqual(icons.ar, icons.en);
  assert.deepEqual(home.ar.about.skills.map((g) => g.icon), home.en.about.skills.map((g) => g.icon));
});

test('every English group description is at most 5 words', () => {
  for (const g of home.en.about.skills) {
    assert.ok(g.desc.trim().split(/\s+/).length <= 5, `${g.id}: "${g.desc}"`);
  }
});

test('education is complete in both languages', () => {
  assert.equal(home.en.about.education.degree, 'BSc (Hons) Computer Science');
  for (const locale of ['en', 'ar']) {
    for (const [key, value] of Object.entries(home[locale].about.education)) {
      assert.ok(value.trim().length > 0, `${locale}.education.${key} is empty`);
    }
  }
});
