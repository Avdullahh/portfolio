/**
 * Hover effects have a tap version on touch screens. A touch (or pen) press on an element marked
 * [data-tap] adds .is-tapped, which plays the same one-shot effect its :hover plays on desktop (icon
 * draw, card lift, bounce); the class removes itself so nothing stays stuck after the tap. A second
 * tap restarts it. Never prevents the default, so links and buttons still work on the first tap.
 * Mouse hover is left to CSS (inside @media (hover: hover)).
 */
const timers = new WeakMap<HTMLElement, number>();

document.addEventListener(
  'pointerdown',
  (e) => {
    if (e.pointerType !== 'touch' && e.pointerType !== 'pen') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const target = e.target instanceof Element ? e.target.closest<HTMLElement>('[data-tap]') : null;
    if (!target) return;
    window.clearTimeout(timers.get(target));
    target.classList.remove('is-tapped');
    void target.offsetWidth; // restart the animations
    target.classList.add('is-tapped');
    const dur = getComputedStyle(target).getPropertyValue('--dur-tap').trim();
    timers.set(
      target,
      window.setTimeout(() => target.classList.remove('is-tapped'), (parseFloat(dur) || 0) * (dur.endsWith('ms') ? 1 : 1000)),
    );
  },
  { passive: true },
);
