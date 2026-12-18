import { test } from 'node:test';
import assert from 'node:assert/strict';
import { packages, notSureFormValue } from '../src/data/packages.ts';
import { home } from '../src/i18n/home.ts';

test('package form values remain compatible with the Netlify detection copy', () => {
  assert.deepEqual(packages.map((p) => p.formValue), ['Starter', 'Standard', 'Store']);
  assert.equal(notSureFormValue, 'Not sure');
});

test('every package has two support terms; revisions are shared in both languages', () => {
  for (const locale of ['en', 'ar']) {
    for (const p of packages) {
      assert.deepEqual(Object.keys(p[locale].terms), ['turnaround', 'support']);
      assert.ok(p[locale].terms.support);
    }
    assert.equal(home[locale].services.inclusions.length, 4);
    for (const perk of home[locale].services.inclusions) assert.ok(perk.title && perk.text);
    assert.equal(home[locale].services.addons.length, 4);
  }
  assert.ok(home.en.services.inclusions.some((perk) => perk.title === 'Two rounds of changes'));
  assert.ok(home.ar.services.inclusions.some((perk) => perk.title === 'جولتين تعديل'));
});

test('the process is three short steps, and the proposal names the price, in both languages', () => {
  assert.deepEqual(home.en.services.flow, ['You email me', 'I send a written proposal with the price', 'I build the site and hand it over']);
  assert.deepEqual(home.ar.services.flow, ['ترسل لي', 'أرسل لك عرض مكتوب فيه السعر', 'أبني الموقع وأسلمك إياه']);
});
