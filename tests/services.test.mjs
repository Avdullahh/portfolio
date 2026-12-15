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
    assert.equal(home[locale].services.inclusions.length, 5);
    assert.equal(home[locale].services.addons.length, 4);
  }
  assert.ok(home.en.services.inclusions.includes('2 revision rounds'));
  assert.ok(home.ar.services.inclusions.includes('جولتين تعديل'));
});

test('the original process steps remain unchanged', () => {
  assert.deepEqual(home.en.services.steps, [
    { title: 'First email', text: 'Tell me what you need. I reply with a few questions to check I’m the right fit.' },
    { title: 'Proposal', text: 'Scope, price and timeline in writing before any work starts.' },
    { title: 'Build and handover', text: 'Regular check-ins, then everything handed over and explained.' },
  ]);
  assert.deepEqual(home.ar.services.steps, [
    { title: 'أول رسالة', text: 'قل لي إيش تحتاج. أرد عليك بكم سؤال عشان نتأكد إني الشخص المناسب.' },
    { title: 'العرض', text: 'قبل ما نبدأ، يوصلك نطاق العمل والسعر والمدة كتابة.' },
    { title: 'التنفيذ والتسليم', text: 'نتابع مع بعض بانتظام، وبالأخير أسلمك كل شيء وأشرحه لك.' },
  ]);
});
