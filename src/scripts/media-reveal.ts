/**
 * Skeleton handoff for case-study images and recording posters ([data-reveal]).
 *
 * Media that is already there when this runs is left alone. Otherwise the element
 * shows a soft shimmer in its own reserved box (.media-wait, global.css) until its
 * picture arrives, and the same soft edge then sweeps across in the reading
 * direction to uncover it (.media-in) instead of the picture popping in.
 *
 * Fails open: an error, a decode rejection or reduced motion shows the media
 * straight away, and without JS nothing is ever hidden. Nothing changes size,
 * so this adds no layout shift.
 */
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
// Turning reduced motion on mid-reveal: show everything now rather than leave a mask in place
reduced.addEventListener('change', () => {
  if (reduced.matches) document.querySelectorAll('.media-in').forEach((el) => el.classList.remove('media-in'));
});

function show(el: HTMLElement) {
  el.classList.remove('media-wait');
  if (reduced.matches) return;
  el.classList.add('media-in');
  let timer = 0;
  const done = () => {
    window.clearTimeout(timer);
    el.classList.remove('media-in');
    el.removeEventListener('animationend', onEnd);
  };
  const onEnd = (e: AnimationEvent) => {
    if (e.target === el) done();
  };
  el.addEventListener('animationend', onEnd);
  // Backup for a cancelled or skipped animation; must not leave the picture masked
  const dur = getComputedStyle(el).getPropertyValue('--dur-image').trim();
  timer = window.setTimeout(done, (parseFloat(dur) || 0) * (dur.endsWith('ms') ? 1 : 1000) + 100);
}

function giveUp(el: HTMLElement) {
  el.classList.remove('media-wait', 'media-in');
}

function watch(el: HTMLElement, img: HTMLImageElement) {
  // Already there, or already failed (its error event is gone): show as is
  if (img.complete) return;
  el.classList.add('media-wait');
  // Only while still waiting: a late load must not re-run the reveal after a play or an error
  const stillWaiting = () => el.classList.contains('media-wait');
  img.addEventListener(
    'load',
    () => {
      if (!stillWaiting()) return;
      const decoded = typeof img.decode === 'function' ? img.decode() : Promise.resolve();
      decoded.then(
        () => { if (stillWaiting()) show(el); },
        () => giveUp(el),
      );
    },
    { once: true },
  );
  img.addEventListener('error', () => giveUp(el), { once: true });
}

export function revealMedia() {
  document.querySelectorAll<HTMLElement>('[data-reveal]:not([data-reveal-bound])').forEach((el) => {
    el.dataset.revealBound = '';
    if (el instanceof HTMLImageElement) {
      watch(el, el);
    } else if (el instanceof HTMLVideoElement && el.poster) {
      // A poster has no load events of its own: load the same URL (shared cache) to know when it's there
      const probe = new Image();
      probe.src = el.poster;
      watch(el, probe);
      // Playing before the poster arrives makes the poster irrelevant
      el.addEventListener('play', () => giveUp(el), { once: true });
    }
  });
}
