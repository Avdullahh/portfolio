import { test } from 'node:test';
import assert from 'node:assert/strict';
import { showcaseMedia, assertMatchingMedia } from '../src/lib/showcase-media.ts';

const recording = (language) => ({
  webm: `/media/amwaj/scroll-${language}.webm`,
  mp4: `/media/amwaj/scroll-${language}.mp4`,
  poster: `amwaj/video-poster-${language}.jpg`,
  labelKey: `video.amwaj.${language}`,
});
const video = { kind: 'video', title: 'www.amwajk.com', recordings: { en: recording('en'), ar: recording('ar') } };

test('covers remain the default; explicit images pair with omitted media', () => {
  assert.deepEqual(showcaseMedia.parse({ kind: 'image' }), { kind: 'image' });
  assert.doesNotThrow(() => assertMatchingMedia('example', [undefined, { kind: 'image' }]));
});

test('video descriptors preserve both recordings and require real UI keys', () => {
  assert.deepEqual(showcaseMedia.parse(video), video);
  assert.equal(showcaseMedia.safeParse({ ...video, recordings: { en: recording('en') } }).success, false);
  assert.equal(showcaseMedia.safeParse({ ...video, recordings: { ...video.recordings, ar: { ...recording('ar'), labelKey: 'missing' } } }).success, false);
});

test('different effective media kinds fail pairing with a useful project name', () => {
  assert.throws(() => assertMatchingMedia('example', [undefined, video]), /example.*same media kind/);
  assert.doesNotThrow(() => assertMatchingMedia('amwaj', [video, video]));
});
