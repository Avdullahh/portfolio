import { test } from 'node:test';
import assert from 'node:assert/strict';
import { showcaseMotion } from '../src/scripts/showcase-motion.ts';

function fixture(withTransitions) {
  const copies = new Set();
  const transitions = [];
  const element = () => {
    const classes = new Set();
    const el = {
      classList: { add: (...names) => names.forEach(n => classes.add(n)), remove: (...names) => names.forEach(n => classes.delete(n)), contains: name => classes.has(name) },
      removeAttribute() {}, setAttribute() {}, querySelectorAll: () => [],
      remove: () => copies.delete(el), cloneNode: () => element(),
    };
    return el;
  };
  const reduced = { matches: false, addEventListener: (_, cb) => { reduced.change = cb; } };
  const stage = { current: element(), querySelector: () => stage.current, append: el => copies.add(el), style: { removeProperty: () => { delete stage.style.viewTransitionName; } } };
  globalThis.getComputedStyle = () => ({ getPropertyValue: () => '1ms' });
  globalThis.document = {};
  if (withTransitions) document.startViewTransition = cb => {
    let rejectReady, resolveFinished;
    const transition = {
      ready: new Promise((_, reject) => { rejectReady = reject; }),
      finished: new Promise(resolve => { resolveFinished = resolve; }),
      skipTransition() { this.skipped = true; rejectReady(new Error('skipped')); resolveFinished(); },
      complete() { cb(); resolveFinished(); },
    };
    transitions.push(transition);
    return transition;
  };
  const animate = showcaseMotion(stage, reduced);
  return { animate, stage, reduced, copies, transitions, element };
}

test('transition snapshots never defer live DOM updates; rapid selection cancels and cleans up', async () => {
  const f = fixture(true);
  let updates = 0;
  const select = () => f.animate(() => { updates++; f.stage.current = f.element(); });
  select();
  assert.equal(updates, 1);
  assert.equal(f.copies.size, 1);
  assert.equal(f.stage.current.classList.contains('panel-pending'), true);
  const firstIncoming = f.stage.current;
  select();
  assert.equal(updates, 2);
  assert.equal(f.transitions[0].skipped, true);
  assert.equal(firstIncoming.classList.contains('panel-pending'), false);
  assert.equal(f.copies.size, 1);
  // A skipped transition's delayed callback cannot remove the latest visual copy.
  f.transitions[0].complete();
  await new Promise(resolve => setImmediate(resolve));
  assert.equal(f.copies.size, 1);
  assert.equal(f.stage.style.viewTransitionName, 'showcase-panel');
  f.transitions[1].complete();
  assert.equal(f.stage.current.classList.contains('panel-pending'), false);
  await new Promise(resolve => setTimeout(resolve, 10));
  assert.equal(f.copies.size, 0);
  assert.equal(f.stage.style.viewTransitionName, undefined);
});

test('skipping a snapshot for reduced motion reveals the incoming panel immediately', () => {
  const f = fixture(true);
  f.animate(() => { f.stage.current = f.element(); });
  assert.equal(f.stage.current.classList.contains('panel-pending'), true);
  f.reduced.matches = true;
  f.reduced.change();
  assert.equal(f.stage.current.classList.contains('panel-pending'), false);
  assert.equal(f.copies.size, 0);
});

test('class fallback finishes, and reduced motion immediately cancels or skips all motion', async () => {
  const f = fixture(false);
  const select = () => f.animate(() => { f.stage.current = f.element(); });
  select();
  assert.equal(f.stage.current.classList.contains('panel-enter'), true);
  await new Promise(resolve => setTimeout(resolve, 10));
  assert.equal(f.copies.size, 0);
  assert.equal(f.stage.current.classList.contains('panel-enter'), false);
  select();
  f.reduced.matches = true;
  f.reduced.change();
  assert.equal(f.copies.size, 0);
  select();
  assert.equal(f.copies.size, 0);
  assert.equal(f.stage.current.classList.contains('paper-settle'), false);
});
