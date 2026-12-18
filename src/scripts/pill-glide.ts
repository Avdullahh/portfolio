/**
 * A pill that glides behind the active item of a segmented group (Work filter,
 * case-study tabs, island nav) instead of the background jumping between items.
 *
 * One absolutely positioned span covers the group and is clipped to the active
 * item with clip-path: inset(). Each inset is its own registered custom property
 * (global.css), so the edge in the direction of travel can move first and the
 * trailing edge catches up a moment later: the pill stretches, then lands.
 * The values are written to the pill only, never to the group's subtree.
 *
 * The group's own state attributes stay the source of truth: the pill follows
 * any change to them, so callers don't have to notify it. Without JS (or until
 * this runs) the items keep their own active background.
 */
export function pillGlide(group: HTMLElement, itemSelector: string, isActive: (item: HTMLElement) => boolean) {
  const pill = document.createElement('span');
  pill.className = 'glide-pill is-instant';
  pill.setAttribute('aria-hidden', 'true');
  group.prepend(pill);

  let lastLeft: number | null = null;
  let lastKey = '';

  const place = (instant: boolean) => {
    const active = Array.from(group.querySelectorAll<HTMLElement>(itemSelector)).find(isActive);
    if (!active || !active.offsetParent) {
      pill.hidden = true;
      lastLeft = null;
      return;
    }
    const g = group.getBoundingClientRect();
    const a = active.getBoundingClientRect();
    // Insets from each side of the group's padding box (the pill's containing block)
    const top = a.top - g.top - group.clientTop;
    const left = a.left - g.left - group.clientLeft;
    const insetRight = group.clientLeft + group.clientWidth - (a.right - g.left);
    const insetBottom = group.clientTop + group.clientHeight - (a.bottom - g.top);
    const key = [top, left, insetRight, insetBottom].map((n) => n.toFixed(1)).join();
    if (key === lastKey && !pill.hidden) return;
    lastKey = key;

    const appearing = !!pill.hidden || lastLeft === null;
    pill.hidden = false;
    pill.classList.toggle('is-instant', instant || appearing);
    // The edge in the direction of travel leads; vertical-only moves (wrapped rows) don't lag
    pill.dataset.lead = lastLeft === null || left === lastLeft ? '' : left > lastLeft ? 'right' : 'left';
    lastLeft = left;

    pill.style.setProperty('--gp-t', `${top}px`);
    pill.style.setProperty('--gp-l', `${left}px`);
    pill.style.setProperty('--gp-r', `${insetRight}px`);
    pill.style.setProperty('--gp-b', `${insetBottom}px`);
    pill.style.setProperty('--gp-radius', getComputedStyle(active).borderStartStartRadius);
  };

  place(true);
  group.classList.add('has-glide');

  // State changes glide; layout changes (resize, wrapping, fonts, the island's own morph) jump
  new MutationObserver((records) => {
    if (records.some((r) => r.target !== pill)) place(false);
  }).observe(group, {
    subtree: true,
    attributes: true,
    attributeFilter: ['class', 'aria-pressed', 'aria-selected', 'aria-current'],
  });
  new ResizeObserver(() => place(true)).observe(group);
  document.fonts?.ready.then(() => place(true)).catch(() => {});
}
