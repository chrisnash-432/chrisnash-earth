// A simplified copy of the Uilenkraal "How it all connects" map (Greenpop desk study, December 2026).
// Only things that rise and fall, links and circles. No amounts, payers, people or source notes.
// s: '+' means more of the first leads to more of the second, '-' means more leads to less.
export type Node = { id: string; n: string; say: string };
export type Link = { from: string; to: string; s: '+' | '-'; say?: string };
export type Loop = { id: string; n: string; path: string[]; state: string; say: string; push: string };

// Clockwise from the top: land and water, living things, people, work, structures, agreements.
export const nodes: Node[] = [
  { id: 'fire', n: 'Fires too close together', say: 'Fynbos needs fire, but not this often.' },
  { id: 'dry', n: 'Hotter, drier years', say: 'Most climate models expect a warmer valley, with somewhat less rain by the middle of the century.' },
  { id: 'flow', n: 'Fresh water in the river', say: 'Water that gets all the way down to the estuary.' },
  { id: 'sand', n: 'Sand behind the river mouth', say: 'Sand settles where the river no longer pushes it out.' },
  { id: 'mouth', n: 'River mouth shut by sand', say: 'The mouth closes at times, and has opened again each time we have seen.' },
  { id: 'alien', n: 'Invasive trees', say: 'Gum, hakea, rooikrans and wattle along slopes and rivers.' },
  { id: 'seed', n: 'Invasive seedlings after a fire', say: 'Fire opens the ground, and its heat wakes buried seed.' },
  { id: 'estuary', n: 'Life in the estuary', say: 'Eelgrass, saltmarsh, birds and young fish.' },
  { id: 'edge', n: 'Thicket at the forest edge', say: 'The belt between forest and fynbos. It slows fire.' },
  { id: 'forest', n: 'Old milkwood forest', say: 'Safest where fire stays out.' },
  { id: 'fynbos', n: 'Fynbos', say: 'It slowly makes its seed between fires, and needs time to do it.' },
  { id: 'voice', n: 'Workers and residents heard', say: 'The people most affected having a say in what is decided.' },
  { id: 'jobs', n: 'Steady local work', say: 'Clearing, planting and caring for land can all pay wages.' },
  { id: 'homes', n: 'Homes and roads hit by fire', say: 'Fire cuts power and closes roads, and harms the least protected homes most.' },
  { id: 'owners', n: 'Landowners who act together', say: 'Neighbours who already share the care of the land.' },
  { id: 'take', n: 'Water used by town and farms', say: 'What people and crops draw from the same river.' },
  { id: 'clear', n: 'Clearing, then clearing again', say: 'Cutting once is not enough. The seed in the ground means someone must return.' },
  { id: 'pay', n: 'Steady money for upkeep', say: 'Starting is easier to pay for than returning.' },
  { id: 'visit', n: 'Visitors and nature businesses', say: 'Lodges, forest walks and flowers that depend on living land.' },
  { id: 'dam', n: 'Water kept in the dam', say: 'More than half of the catchment drains into it.' },
  { id: 'proof', n: 'Proof that the water came back', say: 'A gauge in the river, read often enough to trust.' },
  { id: 'breaks', n: 'Firebreaks and water points', say: 'What crews need close to the fire line.' },
  { id: 'table', n: 'One table for the whole valley', say: 'A place where everyone who shapes the river can meet.' },
  { id: 'fireplan', n: 'One shared fire plan', say: 'Written, agreed and signed by all who fight fire here.' },
  { id: 'law', n: 'The river’s share, checked', say: 'The law keeps some water for the estuary. Someone has to check that it arrives.' }
];

export const links: Link[] = [
  { from: 'dry', to: 'fire', s: '+' }, { from: 'dry', to: 'flow', s: '-' }, { from: 'dry', to: 'take', s: '+' },
  { from: 'alien', to: 'fire', s: '+', say: 'Thick stands make the next fire harder to fight.' },
  { from: 'fire', to: 'seed', s: '+', say: 'The heat of a fire wakes the buried seed.' },
  { from: 'seed', to: 'alien', s: '+', say: 'Seedlings that nobody pulls become the next stand.' },
  { from: 'alien', to: 'flow', s: '-', say: 'More of these trees means less water left for the river.' },
  { from: 'alien', to: 'fynbos', s: '-' }, { from: 'alien', to: 'edge', s: '-' }, { from: 'fire', to: 'edge', s: '-' },
  { from: 'edge', to: 'alien', s: '-' }, { from: 'edge', to: 'forest', s: '+' }, { from: 'fire', to: 'forest', s: '-' },
  { from: 'fire', to: 'fynbos', s: '-' },
  { from: 'fire', to: 'homes', s: '+' }, { from: 'fire', to: 'visit', s: '-' },
  { from: 'take', to: 'dam', s: '-' }, { from: 'dam', to: 'take', s: '+' }, { from: 'dam', to: 'flow', s: '-' },
  { from: 'take', to: 'flow', s: '-', say: 'The more we draw, the less reaches the sea.' },
  { from: 'flow', to: 'mouth', s: '-' }, { from: 'mouth', to: 'sand', s: '+' }, { from: 'sand', to: 'mouth', s: '+' }, { from: 'flow', to: 'sand', s: '-' },
  { from: 'flow', to: 'estuary', s: '+', say: 'Fresh water is what the estuary needs most.' },
  { from: 'mouth', to: 'estuary', s: '-' }, { from: 'estuary', to: 'visit', s: '+' },
  { from: 'estuary', to: 'law', s: '-', say: 'A struggling estuary should make someone call for its share.' },
  { from: 'law', to: 'take', s: '-', say: 'When the share is checked, less can be taken.' },
  { from: 'law', to: 'dam', s: '-' }, { from: 'law', to: 'proof', s: '+' },
  { from: 'flow', to: 'proof', s: '+', say: 'Returned water only counts once a gauge can see it.' },
  { from: 'proof', to: 'pay', s: '+', say: 'Proof makes it easier to ask those who gain to help.' },
  { from: 'pay', to: 'clear', s: '+', say: 'Steady money lets the same team come back.' },
  { from: 'clear', to: 'alien', s: '-', say: 'Clearing brings the stands down, if someone returns.' },
  { from: 'clear', to: 'seed', s: '-' },
  { from: 'clear', to: 'jobs', s: '+', say: 'Clearing is paid work, close to home.' },
  { from: 'jobs', to: 'pay', s: '+', say: 'Jobs that are counted help to win the next grant.' },
  { from: 'forest', to: 'visit', s: '+' }, { from: 'fynbos', to: 'visit', s: '+' }, { from: 'visit', to: 'jobs', s: '+' },
  { from: 'homes', to: 'fireplan', s: '+', say: 'After a bad fire, people come to the same room.' },
  { from: 'fireplan', to: 'breaks', s: '+', say: 'A plan that is signed can get breaks and water points built.' },
  { from: 'breaks', to: 'homes', s: '-', say: 'Water and breaks near the fire line help crews to hold it.' },
  { from: 'fireplan', to: 'fire', s: '-' },
  { from: 'voice', to: 'fireplan', s: '+', say: 'A plan is better when it hears from the homes most at risk.' },
  { from: 'fireplan', to: 'table', s: '+', say: 'One signed plan shows that the valley can agree.' },
  { from: 'table', to: 'voice', s: '+', say: 'A wider table has seats for workers and residents.' },
  { from: 'table', to: 'clear', s: '+' }, { from: 'table', to: 'law', s: '+' },
  { from: 'owners', to: 'table', s: '+' }, { from: 'owners', to: 'clear', s: '+' }, { from: 'owners', to: 'fynbos', s: '+' }
];

export const loops: Loop[] = [
  { id: 'fire', n: 'Fire feeds the trees that feed the fire', path: ['fire', 'seed', 'alien'], state: 'Turning now', say: 'Each fire can plant the next one.', push: 'Pull the seedlings on burnt ground in the first two years, before they set seed.' },
  { id: 'water', n: 'Water that pays for its own clearing', path: ['clear', 'alien', 'flow', 'proof', 'pay'], state: 'Not turning yet', say: 'Clearing could give water back, and that water could help to pay for the next round.', push: 'Put a gauge in the river before the big stands are cut.' },
  { id: 'work', n: 'Work that wins more work', path: ['clear', 'jobs', 'pay'], state: 'Possible', say: 'Caring for land is a livelihood. It can also run backwards: less money, less clearing, fewer jobs.', push: 'Count the jobs: who holds them, and for how long.' },
  { id: 'table', n: 'A first win that builds the table', path: ['fireplan', 'table', 'voice'], state: 'Not started yet', say: 'Fire crosses every fence, so it is a good place to begin agreeing.', push: 'Be careful who is invited first. Workers and residents belong there from the start.' },
  { id: 'together', n: 'A bad fire pulls people together', path: ['homes', 'fireplan', 'breaks'], state: 'Half turning', say: 'People meet after a fire. As the harm fades, so does the wish to plan.', push: 'Agree the plan while people still remember.' },
  { id: 'river', n: 'The law that can protect the river', path: ['take', 'flow', 'estuary', 'law'], state: 'Half seen', say: 'A living river has a legal share of its own water. The circle only closes when someone checks.', push: 'Measure what reaches the estuary, and share the reading.' }
];
