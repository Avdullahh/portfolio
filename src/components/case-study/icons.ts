/**
 * Icons for Card and Chips: the design's inline line icons (24x24 viewBox,
 * stroke = currentColor). Add a new one here, then use `icon="name"`.
 */
export const icons = {
  globe:
    '<circle cx="12" cy="12" r="9"></circle><path d="M3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3z"></path>',
  shield: '<path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6l7-3z"></path>',
  box: '<path d="M3 7l9-4 9 4-9 4-9-4zM3 7v10l9 4 9-4V7M12 11v10"></path>',
  check: '<path d="M5 12.5l4.5 4.5L19 7.5"></path>',
  walk: '<circle cx="13" cy="4" r="2"></circle><path d="M10 21l2-6 3 3v3M8 12l2-4 4 1 2 4M12 15l-2-2"></path>',
  car: '<path d="M5 16V11l2-5h10l2 5v5M3 16h18v3H3zM7 19v1M17 19v1M5 11h14"></path><circle cx="8" cy="14" r=".6"></circle><circle cx="16" cy="14" r=".6"></circle>',
  download: '<path d="M12 4v12M7 11l5 5 5-5M5 20h14"></path>',
  code: '<path d="M8 8l-4 4 4 4M16 8l4 4-4 4M13.5 5l-3 14"></path>',
} as const;

export type IconName = keyof typeof icons;
