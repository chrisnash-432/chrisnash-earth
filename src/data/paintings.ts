// The painted pictures: round icons for the landscapes and threads, and one card for each thread.
// Made with Gemini to Chris's direction, a chosen exception to the field photography rule.
import type { ImageMetadata } from 'astro';
import type { Picture, Thread } from './work';
const pick = (files: Record<string, { default: ImageMetadata }>) =>
  Object.fromEntries(Object.entries(files).map(([f, m]) => [f.split('/').pop()!.replace(/\.\w+$/, ''), m.default]));

/** By landscape slug, and `thread-` plus the slug for a thread. */
export const icons = pick(import.meta.glob<{ default: ImageMetadata }>('../assets/art/icons/*.png', { eager: true }));
/** By thread slug. */
export const cards = pick(import.meta.glob<{ default: ImageMetadata }>('../assets/art/cards/*.jpg', { eager: true }));
/** Where to hold each card when it is cropped tall. */
export const focus: Record<string, string> = {
  'nature-tech': '20% 50%',
  'bioregional-strategy': '50% 50%',
  'ecological-design': '74% 50%',
  'landscape-restoration': '26% 50%',
  'ecovillage-design': '83% 50%',
  'syntropic-agroforestry': '22% 50%',
  'urban-greening': '70% 50%',
  'regenerative-leadership': '78% 50%',
};
/** The painted card for a thread, or its photo until one is painted. */
export const cardOf = (t: Thread): Picture => (cards[t.slug] ? { img: cards[t.slug], alt: '', focus: focus[t.slug], painted: true } : t.photo);
