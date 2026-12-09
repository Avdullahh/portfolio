import type { ImageMetadata } from 'astro';

const assets = import.meta.glob<{ default: ImageMetadata }>('/src/assets/**/*.{svg,png,jpg,jpeg,webp,avif}', {
  eager: true,
});

/**
 * Case-study content names images by their path inside src/assets, e.g.
 * `src="placeholders/figure.svg"`, so content files need no imports.
 */
export function resolveAsset(src: string): ImageMetadata {
  const hit = assets[`/src/assets/${src.replace(/^\/+/, '')}`];
  if (!hit) {
    throw new Error(`Image "${src}" not found. Put it in src/assets/ and reference it relative to that folder.`);
  }
  return hit.default;
}
