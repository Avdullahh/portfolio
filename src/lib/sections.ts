/** Home-page sections in display order (Build first). The collection schema enum derives from this. */
export const sectionIds = ['build', 'strategy', 'toolkit'] as const;
export type Section = (typeof sectionIds)[number];
