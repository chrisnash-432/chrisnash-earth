// Photo reels for the project pages. Captions name the place and, where it is known, the month or year.
import type { ImageMetadata } from 'astro';
const files = import.meta.glob<{ default: ImageMetadata }>('../assets/reels/*.jpg', { eager: true });
export interface Frame { img: ImageMetadata; alt: string; caption: string; }
const photos = import.meta.glob<{ default: ImageMetadata }>(['../assets/photos/*.jpg', '../assets/screens/*.png', '../assets/figures/uilenkraal-*.jpg'], { eager: true });
const f = (name: string, caption: string, alt: string): Frame => {
  const file = files[`../assets/reels/${name}.jpg`] ?? photos[`../assets/photos/${name}.jpg`] ?? photos[`../assets/screens/${name}.png`] ?? photos[`../assets/figures/${name}.jpg`];
  if (!file) throw new Error(`No reel photo called ${name}`);
  return { img: file.default, caption, alt };
};

export interface Reel { intro: string; credit: string; frames: Frame[]; }
export const reels: Record<string, Reel> = {
  'green-zones': {
    intro: 'One from each green zone.', credit: 'Photos: Greenpop',
    frames: [
      f('hgz-philippi-above', 'Philippi Village, Cape Town', 'A round garden seen from the air, with a painted walkway at its centre and planted beds in rings around it'),
      f('hgz-lawley', 'Sakhikhaya, Lawley, January 2025', 'An open wooden pavilion beside a green lawn, a paved path and young trees'),
      f('hgz-eldorado-park', 'Go Green Go Clean, Eldorado Park, January 2025', 'A curving path between dense beds of indigenous plants and a lawn'),
      f('hgz-durban-farm', 'Sisonke City Farm, Durban, July 2025', 'Rows of vegetables in dark soil, with papaya and banana trees and tall white city towers behind in low sun'),
      f('hgz-lavender-hill', 'Rise Above Development, Lavender Hill, March 2025', 'Young indigenous plants in a mulched bed beside a round shelter, with mountains in the distance'),
      f('hgz-soshanguve', 'Speak Life, Soshanguve, December 2025', 'A long bed of ferns, aloes and leafy plants beside a white wall'),
      f('hgz-ga-rankuwa', 'Faith & Hope, Ga-Rankuwa, June 2026', 'A shaded stage with a bright mural, a lawn and benches on red earth'),
      f('hgz-suthani', 'Suthani Farm, Alexandra, December 2025', 'Curved stone terraces around a new lawn, with people working in the distance'),
      f('hgz-indoni', 'Indoni Beautiful Seeds, Alexandra, December 2025', 'Newly planted curving beds of a medicine garden under a clear sky'),
      f('hgz-inanda', 'eNanda Adventures, Inanda, June 2026', 'Low sun behind a painted container building, with stone-edged steps curving through the grass')
    ]
  },
  lithos: {
    intro: 'Building soil, water and gardens on the farm, 2014 to 2017.', credit: 'Photos: Bio-Harmonic Permaculture',
    frames: [
      f('lit-garden-2017', 'The garden at Lithos, November 2017', 'Log-edged vegetable beds fanning out from a round bed ringed with stones, with tall pines behind'),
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
  uilenkraal: {
    intro: 'Clearing, growth, fire and growth again, 2022 to 2026.', credit: 'Photos: Greenpop',
    frames: [
      f('uil-before-2022', 'Cleared ground above the valley, 2022', 'Cut branches on cleared ground, with green thicket and mountains beyond'),
      f('uil-young-slope', 'Planting among the brushwood', 'Young plants and marker poles on a slope covered in cut branches, with thicket behind'),
      f('uil-tracks', 'Someone passed this way, June 2023', 'Animal tracks pressed into sandy soil between pieces of mulch'),
      f('uil-river', 'The river below the dam, July 2024', 'Green wetland and shrubs along the floor of the valley'),
      f('uil-slope', 'A slope filling in, July 2024', 'Dense young shrubs and grasses under a bright blue sky'),
      f('uil-evening', 'Evening in the valley, October 2025', 'A narrow path through thick green growth toward a hill, with the sun low behind cloud'),
      f('uil-gully', 'A gully turning green again, October 2025', 'Tall grasses and trees filling a shaded gully'),
      f('uil-after-fire', 'After the fire', 'Burnt ground and bare branches below a green hill'),
      f('uil-replanting', 'Planting again, April 2026', 'Rows of small green seedlings in a mulched, fire-cleared slope'),
      f('uil-regrowth', 'Regrowth, October 2026', 'Yellow flowers and thick new shrubs in full sun')
    ]
  },
  kraaibosch: {
    intro: 'From cleared ground to new water, 2019 to 2025.', credit: 'Photos: Chris Nash and the Pachamama Project',
    frames: [
      f('kra-cleared-2019', 'Cleared ground, October 2019', 'Bare mulched ground between tall gum trees, with the first beds marked out'),
      f('kra-set-out', 'Trees set out beside their holes, November 2021', 'Young trees in black bags standing next to rows of freshly dug holes'),
      f('kra-food-forest', 'The food forest, July 2022', 'Bananas, vegetables and young trees growing together in a sunny clearing'),
      f('kra-beds-marked', 'New beds, August 2022', 'Dark, freshly dug soil edged with logs, with a banana tree beside it'),
      f('kra-beds-ready', 'Fed and ready to plant, August 2022', 'Long beds topped with dark compost, running toward the trees'),
      f('kra-flower', 'August 2022', 'A yellow and white daisy with a dark centre, close up'),
      f('kra-planting-day', 'Planting day, October 2022', 'Many people planting young trees on a mulched slope below tall gum trees'),
      f('kra-young-trees', 'Grass and young trees, October 2022', 'Fresh green growth and small trees filling a clearing edged with logs'),
      f('kra-lily', 'A water lily, October 2022', 'A deep pink water lily, fully open'),
      f('kra-banana', 'First bananas, July 2023', 'A purple banana flower hanging in the sun'),
      f('kra-pond', 'A newer dam, dug after my time there, June 2025', 'A still pond with young shrubs around it and forest behind, in early light'),
      f('kra-fungi', 'Fungi in the wood chips, June 2025', 'Small mushrooms growing out of old wood chips')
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
      f('ffl-from-above', 'Garden Route planting from above, October 2022', 'A patch of cleared and planted ground surrounded by trees, seen from a drone'),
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

// Home, below "One letter, four landscapes": the work and the land it happens in. Only Chris is recognisable in these.
export const homeReel: Reel = {
  intro: 'Townships and villages, gardens, forests and mountains, from the Cape to Kenya, India and Thailand.', credit: 'Photos: Chris Nash, Greenpop, Bio-Harmonic Permaculture and friends from Gaia Ashram',
  frames: [
    f('escarpment-light-rays', 'Light through the cloud, Drakensberg near Underberg, January 2025', 'Light breaking through cloud over a wide green valley, with mountains behind'),
    f('kiambu-agroforestry', 'Every layer at work, Kiambu, Kenya, 2026', 'Rows of kale and leafy crops between bananas and tall young trees'),
    f('inanda-homes', 'Homes above the water, Inanda, Durban, November 2025', 'Houses spread over a green hillside, with trees and a calm sheet of water below'),
    f('gaia-planting', 'Planting on the ecovillage course, Gaia Ashram, Thailand, August 2019', 'People in sun hats digging and planting young trees and tall leafy plants in open, freshly turned soil'),
    f('lit-garden-2017', 'The garden at Lithos, November 2017', 'Log-edged vegetable beds fanning out from a round bed ringed with stones, with tall pines behind'),
    f('eldorado-walk', 'Walking the ground before the green zone, Eldorado Park, Johannesburg, November 2023', 'Four people, seen from behind, walking a dirt path under a power line between houses and garden walls'),
    f('mulanje-massif', 'Tea below Mulanje, Malawi, August 2025', 'Tea fields in soft light with the long wall of Mulanje behind'),
    f('alexandra-jukskei', 'The Jukskei River in Alexandra, Johannesburg, September 2025', 'Brick homes with satellite dishes on their roofs, above a stone-walled river with green banks'),
    f('kraaibosch-seed', 'Mixed seed, Kraaibosch', 'An open hand holding mixed seed for sowing'),
    f('auro-matrimandir', 'At the Matrimandir, Auroville, India, December 2023', 'Chris Nash in a dark blue shirt in the sun, with red earth and the golden dome of the Matrimandir behind'),
    f('garden-route-pond', 'The newer dam at Kraaibosch, June 2025', 'A still pond with young shrubs around it and forest behind, in early light'),
    f('mul-village-trees', 'A village below Mulanje, Malawi, August 2025', 'Mango trees, a palm and a small brick house in a village, with the cloud-topped mountain behind'),
    f('nbo-chameleon', 'A neighbour, Limuru, Kenya, 2026', 'A small chameleon walking over red soil'),
    f('hgz-durban-farm', 'Sisonke City Farm, Durban, July 2025', 'Rows of vegetables in dark soil, with papaya and banana trees and tall white city towers behind in low sun'),
    f('gaia-rice', 'Rice fields by Gaia Ashram, Thailand, August 2019', 'Bright green young rice standing in water, with trees and a small shelter beyond'),
    f('lavender-hill-garden', 'The food garden in Lavender Hill, Cape Town, September 2024', 'Rows of spinach, lettuce and cabbage, with blocks of flats and mountains behind'),
    f('uil-evening', 'Evening in the Uilenkraal valley, October 2025', 'A narrow path through thick green growth toward a hill, with the sun low behind cloud'),
    f('ffl-mistbelt-view', 'Hogsback, April 2025', 'A wooden deck looking across forest to a mountain in evening sun'),
    f('soshanguve-tree', 'The big tree before the green zone, Soshanguve, Pretoria, June 2024', 'A wide old tree with the low sun behind its trunk, on bare red ground beside a small pink building and a thatched roof'),
    f('auro-banyan', 'A banyan in Auroville, India, December 2023', 'A wide old banyan tree with a curtain of hanging roots and climbing plants'),
    f('mulanje-pool', 'Where the water starts, Mulanje', 'A small waterfall dropping into a clear green rock pool'),
    f('kra-food-forest', 'The food forest at Kraaibosch, July 2022', 'Bananas, vegetables and young trees growing together in a sunny clearing'),
    f('crags-yellowwood', 'Garden Route forest, April 2026', 'A very tall old tree with evening light on its trunk and crown'),
    f('cape-town-last-light', 'Last light on the mountain, Cape Town', 'Orange evening light on Table Mountain and Lion’s Head, seen across dark rock and sea')
  ]
};

// Bioregional Strategy: screens from the guest edition of the Uilenkraal baseline. Never take them from the team copy.
export const baselineReel: Reel = {
  intro: 'Screens from the Uilenkraal baseline, from the first page to the questions it leaves open.', credit: 'Greenpop, December 2026. A desk study that the people of the valley have not checked yet.',
  frames: [
    f('baseline-start', 'Start here: the whole valley in a ten-minute walk.', 'The opening page, titled A river, a forest and a fire that comes back too soon, with a five-step walk through the baseline'),
    f('baseline-shape', 'Seven dimensions: what was found in each, and how sure we are of it.', 'A radar chart of assets and risks in seven dimensions, beside bars that show how confident each finding is'),
    f('uilenkraal-rivers', 'Rivers and dams: more than half of the valley drains into one dam.', 'Map of the Uilenkraal catchment. About 203 square kilometres, 54 percent, drains to the Kraaibosch Dam and about 174 square kilometres, 46 percent, lies below it'),
    f('uilenkraal-vegetation', 'What grows here by nature: three kinds of fynbos, each on its own rock.', 'Map of natural vegetation types in the Uilenkraal catchment, with sandstone fynbos in purple, ferricrete fynbos in brown and limestone fynbos in yellow. Source: SANBI National Vegetation Map, 2018'),
    f('baseline-matrix', 'Assets and risks: what the valley has, and what could harm it.', 'The asset and risk matrix, with green chips for assets and red chips for risks, grouped by dimension'),
    f('baseline-layers', 'Maps in layers: lay fire over rare fynbos and see where they meet.', 'A map of the catchment with three rare kinds of fynbos in colour and the burnt area hatched over them'),
    f('baseline-now', 'How it is now: new readings, set beside the baseline as the place changes.', 'A page of recent readings, including dam level and the share of the catchment that burnt'),
    f('baseline-conclusion', 'The conclusion: a place to start the conversation.', 'The conclusion page, titled A baseline, not a plan'),
    f('baseline-field', 'Questions to take outside: what a desk cannot answer, and who might know.', 'A numbered list of open questions, each with the people to ask')
  ]
};
