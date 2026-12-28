// Photo reels for the project pages. Captions name the place and, where it is known, the month or year.
import type { ImageMetadata } from 'astro';
const files = import.meta.glob<{ default: ImageMetadata }>('../assets/reels/*.jpg', { eager: true });
export interface Frame { img: ImageMetadata; alt: string; caption: string; }
const photos = import.meta.glob<{ default: ImageMetadata }>(['../assets/photos/*.jpg'], { eager: true });
const f = (name: string, caption: string, alt: string): Frame => {
  const file = files[`../assets/reels/${name}.jpg`] ?? photos[`../assets/photos/${name}.jpg`];
  if (!file) throw new Error(`No reel photo called ${name}`);
  return { img: file.default, caption, alt };
};

export interface Reel { intro: string; credit: string; frames: Frame[]; }
export const reels: Record<string, Reel> = {
  lithos: {
    intro: 'Building soil, water and gardens on the farm, 2014 to 2016.', credit: 'Photos: Bio-Harmonic Permaculture',
    frames: [
      f('lit-vineyard', 'Morning over the vines, February 2015', 'Netted vines in the foreground, pine trees and fields beyond, and the sun coming over a dark line of mountains'),
      f('lit-pond', 'A planted island on the farm pond, October 2014', 'Reeds, rushes and water plants growing on a floating island in a green pond with a stony bank'),
      f('lit-sunflower', 'A sunflower on bare, stony ground, February 2015', 'One large yellow sunflower in front of a bare block of orange, stony soil, with pines behind'),
      f('lit-trench-water', 'Water let into a new trench, February 2015', 'Water running along a freshly dug trench in yellow soil, with young sunflowers on one side'),
      f('lit-nursery-frame', 'The nursery goes up, September 2015', 'A timber frame, ladders and spades on cleared ground beside a dry stone wall, with vines and pines behind'),
      f('lit-open-block', 'Beds under mulch, May 2016', 'Rows of planting beds covered in straw, with green plants coming through and a fenced line of young trees'),
      f('lit-circular-garden', 'The circular garden under the pines, June 2016', 'Round vegetable beds edged in stone, with woodchip paths between them and tall pines behind'),
      f('lit-terraces', 'Terraces and pincushions by the cottage, September 2016', 'A low plastered wall set with river stones, with terraces of herbs, shrubs and orange pincushion flowers behind'),
      f('lit-seed-trays', 'Seed trays on old wine barrels, October 2016', 'Trays of seedlings on a long bench made of wine barrels, inside a shade cloth nursery'),
      f('lit-harvest', 'From the garden, 2016', 'Carrots, beetroot, strawberries, tomatoes, gooseberries, a cauliflower and an aubergine on a kitchen counter')
    ]
  },
  mulanje: {
    intro: 'August 2025, around the mountain.', credit: 'Photos: Chris Nash',
    frames: [
      f('mul-from-road', 'The massif from the road', 'A broad grey mountain rising alone above a dry plain under a wide blue sky'),
      f('mul-village-trees', 'Mango, banana and palm below the mountain', 'Village fields with mango trees and a palm, and the cloud-topped mountain behind'),
      f('mul-lowland', 'Looking out over the lowlands', 'Green lowland stretching to the horizon, framed by a palm and a tall tree'),
      f('mul-river-tree', 'A riverbank tree', 'A tall tree standing on a grassy riverbank above shallow brown water'),
      f('mul-understorey', 'Under the trees, on the slopes', 'Long feathery leaves and grasses in the understorey of a mountain woodland'),
      f('mul-slopes', 'The high slopes', 'Forested ridges and valleys below a line of peaks and white cloud'),
      f('mul-summit', 'On the high ground', 'Bare rock and tough grasses near a summit, with clouds building beyond'),
      f('mul-old-tree', 'An old tree above the valley', 'A dark twisted tree on bare rock, looking over a wide mountain valley'),
      f('mul-pool', 'Where the water starts', 'A small waterfall dropping into a clear green rock pool')
    ]
  },
  kraaibosch: {
    intro: 'From cleared ground to pond, 2019 to 2025.', credit: 'Photos: Chris Nash',
    frames: [
      f('kra-cleared-2019', 'Cleared ground, October 2019', 'Bare mulched ground between tall gum trees, with the first beds marked out'),
      f('kra-food-forest', 'The food forest, July 2022', 'Bananas, vegetables and young trees growing together in a sunny clearing'),
      f('kra-beds-marked', 'New beds, August 2022', 'Dark, freshly dug soil edged with logs, with a banana tree beside it'),
      f('kra-beds-ready', 'Fed and ready to plant, August 2022', 'Long beds topped with dark compost, running toward the trees'),
      f('kra-flower', 'August 2022', 'A yellow and white daisy with a dark centre, close up'),
      f('kra-young-trees', 'Grass and young trees, October 2022', 'Fresh green growth and small trees filling a clearing edged with logs'),
      f('kra-lily', 'A water lily, October 2022', 'A deep pink water lily, fully open'),
      f('kra-banana', 'First bananas, July 2023', 'A purple banana flower hanging in the sun'),
      f('kra-pond', 'The pond, June 2025', 'A still pond with young shrubs around it and forest behind, in early light')
    ]
  },
  'forests-for-life': {
    intro: 'Small things and large, across four landscapes.', credit: 'Photos: Chris Nash and Greenpop',
    frames: [
      f('ffl-mistbelt-view', 'Hogsback, April 2025', 'A wooden deck looking across forest to a mountain in evening sun'),
      f('ffl-river-lily', 'River lily, Hogsback', 'A red river lily with a small waterfall behind it'),
      f('ffl-moss', 'Moss, Hogsback', 'Bright green star-shaped moss, close up'),
      f('ffl-lichen', 'Lichen on an old stump, Hogsback', 'Pale lichen and moss covering an old tree stump'),
      f('ffl-tall-tree', 'Garden Route forest, April 2026', 'A very tall old tree with evening light on its trunk and crown'),
      f('ffl-coral-fungus', 'Coral fungus, Garden Route', 'A cream-coloured fungus branching like coral on the forest floor'),
      f('ffl-mushrooms', 'After rain, Garden Route', 'A cluster of small ribbed mushrooms in the leaf litter'),
      f('mul-tea', 'Tea below Mulanje, August 2025', 'Tea fields in soft light with the long wall of Mulanje behind')
    ]
  },
  'syntropic-agroforestry': {
    intro: 'What farmers near Nairobi are already growing, and who lives there.', credit: 'Photos: Chris Nash, July and August 2026',
    frames: [
      f('nbo-layers', 'Vegetables under trees, Kiambu', 'Rows of vegetables between young trees and bananas in low sun'),
      f('nbo-beds', 'Every layer at work, Kiambu', 'Kale and leafy crops below bananas and light-crowned trees'),
      f('nbo-path', 'The path between, Kiambu', 'A red earth path between flowers, vegetables and bananas'),
      f('nbo-strelitzia', 'Room for beauty, Kiambu', 'An orange bird of paradise flower against the sky'),
      f('nbo-chameleon', 'A neighbour, Limuru', 'A small chameleon walking over red soil'),
      f('nbo-bracket', 'Forest at the edge of the city', 'A layered bracket fungus growing on a trunk')
    ]
  }
};

// Home, below "One letter, four landscapes": the work and the land it happens in. No one is recognisable in these.
export const homeReel: Reel = {
  intro: 'Gardens, forests and mountains, from the Cape to Kenya.', credit: 'Photos: Chris Nash and Bio-Harmonic Permaculture',
  frames: [
    f('escarpment-light-rays', 'Light through the cloud', 'Light breaking through cloud over a wide green valley, with mountains behind'),
    f('kiambu-agroforestry', 'Every layer at work, Kiambu, Kenya, 2026', 'Rows of kale and leafy crops between bananas and tall young trees'),
    f('lit-circular-garden', 'The circular garden at Lithos, June 2016', 'Round vegetable beds edged in stone, with woodchip paths between them and tall pines behind'),
    f('mulanje-massif', 'Tea below Mulanje, Malawi, August 2025', 'Tea fields in soft light with the long wall of Mulanje behind'),
    f('kraaibosch-seed', 'Mixed seed, Kraaibosch', 'An open hand holding mixed seed for sowing'),
    f('garden-route-pond', 'The pond at Kraaibosch, June 2025', 'A still pond with young shrubs around it and forest behind, in early light'),
    f('nbo-chameleon', 'A neighbour, Limuru, Kenya, 2026', 'A small chameleon walking over red soil'),
    f('ffl-mistbelt-view', 'Hogsback, April 2025', 'A wooden deck looking across forest to a mountain in evening sun'),
    f('mulanje-pool', 'Where the water starts, Mulanje', 'A small waterfall dropping into a clear green rock pool'),
    f('kra-food-forest', 'The food forest at Kraaibosch, July 2022', 'Bananas, vegetables and young trees growing together in a sunny clearing'),
    f('crags-yellowwood', 'Garden Route forest, April 2026', 'A very tall old tree with evening light on its trunk and crown'),
    f('cape-town-last-light', 'Last light on the mountain, Cape Town', 'Orange evening light on Table Mountain and Lion’s Head, seen across dark rock and sea')
  ]
};
