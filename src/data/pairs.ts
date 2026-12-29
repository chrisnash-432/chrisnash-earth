// Before and after pairs: the same view, cropped so that a fixed thing in it (a pylon, a wall, a ridge) stays in place.
import type { ImageMetadata } from 'astro';
const files = import.meta.glob<{ default: ImageMetadata }>('../assets/pairs/*.jpg', { eager: true });
export interface Pair { before: ImageMetadata; after: ImageMetadata; from: string; to: string; place: string; text: string; altBefore: string; altAfter: string; credit: string; }
const pair = (name: string, from: string, to: string, place: string, text: string, altBefore: string, altAfter: string, credit: string): Pair => {
  const [before, after] = ['before', 'after'].map((w) => files[`../assets/pairs/${name}-${w}.jpg`]?.default);
  if (!before || !after) throw new Error(`No pair called ${name}`);
  return { before, after, from, to, place, text, altBefore, altAfter, credit };
};
export const bedsPair = pair('beds', 'Just made', 'By November 2021', 'New beds at Kraaibosch', 'The same beds, fed with chips and compost from the cleared trees. Look for the big gum tree behind them.',
  'Long beds of fresh wood chips and dark soil below a tall gum tree', 'The same beds green with vegetables and young trees, with the gum tree behind', 'Photos: the Pachamama Project');
export const greenPairs: Pair[] = [
  pair('eldorado', 'February 2024', 'November 2026', 'Go Green Go Clean, Eldorado Park', 'The ground under the power line had been a dumpsite. Look for the pylon, which stays where it was.',
    'Rough grass scattered with litter under a power line, with bare walls on both sides',
    'The same pylon above a lawn, a curving path, planted beds and a painted wall', 'Photos: Greenpop'),
  pair('lawley', 'November 2023', 'January 2025', 'Sakhikhaya Youth Development Centre, Lawley', 'The tall wall was already there. It needed a painter, and the yard in front of it needed clearing.',
    'A bare plastered wall behind a yard of red soil, rubble and a dead shrub',
    'The same wall painted with people carrying harvest baskets, above a green lawn', 'Photos: Greenpop'),
  pair('philippi', 'January 2024', 'March 2024', 'Philippi Village, Cape Town', 'Seven weeks apart. The tall figure was standing there before the garden grew up around it.',
    'A tall sculpture of a woman, made of wood, standing in dry grass with a gravel track in front',
    'The same sculpture with mulched paths, new beds, bright benches and shade structures around it', 'Photos: Greenpop')
];
