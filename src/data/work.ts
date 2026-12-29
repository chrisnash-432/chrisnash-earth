// The threads and the projects: one entry here makes a card on Home and a page of its own.
// Scale figures belong to Greenpop and its partners, never to Chris.
import type { ImageMetadata } from 'astro';
import yellowwood from '../assets/photos/crags-yellowwood.jpg';
import eyes from '../assets/figures/nature-tech-landscape.jpg';
import planting from '../assets/photos/planting-day.jpg';
import forestAbove from '../assets/photos/uilenkraal-forest-from-above.jpg';
import matampRegion from '../assets/figures/matamp-bioregion.jpg';
import catchment from '../assets/figures/uilenkraal-3d.jpg';
import massif from '../assets/photos/mulanje-massif.jpg';
import channel from '../assets/photos/kraaibosch-channel.jpg';
import seed from '../assets/photos/kraaibosch-seed.jpg';
import beds from '../assets/photos/kraaibosch-beds.jpg';
import rows from '../assets/photos/kiambu-agroforestry.jpg';
import banyan from '../assets/reels/auro-banyan.jpg';
import replanting from '../assets/reels/uil-replanting.jpg';
import path from '../assets/photos/kiambu-path.jpg';
import mural from '../assets/photos/urban-mural.jpg';
import garden from '../assets/reels/lit-garden-2017.jpg';
import facilitating from '../assets/photos/saca-facilitating.jpg';
import flipchart from '../assets/photos/saca-flipchart.jpg';
import farmWalk from '../assets/photos/saca-farm-walk.jpg';
import room from '../assets/photos/saca-room.jpg';
import farmCoast from '../assets/reels/plett-coast.jpg';
import farmGrass from '../assets/reels/plett-grass.jpg';
import farmModel from '../assets/figures/farm-water.jpg';
import fromAbove from '../assets/photos/kraaibosch-agroforestry.jpg';
import settlement from '../assets/photos/kraaibosch-settlement.jpg';

export interface Picture { img: ImageMetadata; alt: string; focus?: string; credit?: string; painted?: boolean; }
export interface Thread { slug: string; icon: string; title: string; text: string; photo: Picture; lead: string; body: string[]; how: { title: string; text: string }[]; open: string; projects: string[]; }
export interface Numbers { title: string; list: [string, string, string][]; source: string; }
export interface Project {
  slug: string; trip?: string; title: string; card: string; tags: string[]; photo: Picture; lead: string;
  facts: [string, string][]; body: string[]; learned: { title: string; text: string }[]; threads: string[]; links?: [string, string][];
  moment?: { tag: string; title: string; body: string[]; photos: Shot[]; credit: string };
  /** The headline figures: [figure, what it counts, a line about it] */
  numbers?: Numbers;
}
export interface Shot { img: ImageMetadata; alt: string; caption: string }

export const threads: Thread[] = [
  {
    slug: 'nature-tech', icon: 'brain-circuit', title: 'Nature Tech',
    text: 'Knowledge and data systems, living maps and dashboards that help people see their land clearly and learn from their own work.',
    photo: { img: eyes, alt: 'A drawing: a satellite and a drone each scan a strip of ground on Mount Mulanje, shown in three dimensions', credit: 'Drawing over Greenpop’s 3D view of Mount Mulanje. Contains modified Copernicus Sentinel data, May 2026. Heights drawn at twice their true size.' },
    lead: 'Restoration needs a better memory. I build knowledge and data systems that help teams learn from their own work.',
    body: [
      'The land keeps a record of everything we do to it. Organisations often do not. The record sits in a spreadsheet somebody left behind, a message thread and one person’s head, so each new site starts close to zero.',
      'I started building these systems because I needed one. Nature tech, for me, is technology that strengthens the living systems it touches. Here that means tools that hold a memory: a shared knowledge base, living maps and dashboards, and monitoring that carries what was learned into the next decision. AI helps to read, connect and draft. People decide.'
    ],
    how: [
      { title: 'Knowledge first', text: 'Notes that name their source and say how sure we are, so an answer can be checked.' },
      { title: 'Measured, not guessed', text: 'Numbers come from field data and tested code. AI never makes up a figure to fill a gap.' },
      { title: 'Owned by the people it serves', text: 'Who holds the data, who may see it and who benefits are settled before the tool is built.' }
    ],
    open: 'How do we use this technology so that it leaves a community more capable, and not more dependent?',
    projects: ['uilenkraal', 'mulanje', 'matamp', 'regional-resilience-fellowship']
  },
  {
    slug: 'bioregional-strategy', icon: 'map', title: 'Bioregional Strategy',
    text: 'Baseline assessments and strategy that start from understanding the whole place: ecology, culture, economy, governance, infrastructure.',
    photo: { img: catchment, alt: 'The Uilenkraal valley in three dimensions, looking inland from the bay past a dam to the mountains and wheat fields beyond', credit: 'The Uilenkraal valley, from the 3D view in Greenpop’s baseline. Contains modified Copernicus Sentinel data, September 2025. Heights drawn at twice their true size.' },
    lead: 'A river does not stop at a project boundary. Bioregional work begins with the whole living place, and asks what it needs.',
    body: [
      'A bioregion is a landscape held together by its water, soils, species and people, more than by lines on an administrative map. Working at that scale changes the first question from “where shall we plant?” to “what is this place, and what is already caring for it?” People call the practice bioregioning: the everyday, sometimes messy work of learning to live by the place you are in.',
      'I lead baselines that read a place across seven dimensions: physical, biological, social, cultural, economic, political and infrastructural. From there the people of the place shape the strategy together.'
    ],
    how: [
      { title: 'Read the place', text: 'Maps, data, literature and the story of the place, side by side.' },
      { title: 'Map the care first', text: 'Who is already looking after this land, before a list of what is wrong with it.' },
      { title: 'Convene', text: 'Bring people into one room to name a future they want, then work back to the first steps.' }
    ],
    open: 'What would it take for a whole landscape to fund, govern and learn from its own restoration?',
    projects: ['mulanje', 'matamp', 'uilenkraal']
  },
  {
    slug: 'ecological-design', icon: 'drafting-compass', title: 'Ecological Design',
    text: 'Whole system design across backyard, homestead, farm and landscape scales, from a kitchen garden to a food forest.',
    photo: { img: channel, alt: 'A water channel full after rain, running through green growth toward young trees at Kraaibosch' },
    lead: 'Good design puts things in the right relationship, so that each part feeds another and the whole gets easier to tend.',
    body: [
      'Ecological design means arranging water, soil, plants, buildings and people so that each one supports the others. Permaculture was my way in. I took my design certificate in 2014 and began to test it on a working wine farm the same year. Since then I have co-facilitated three design courses, and designed gardens, nurseries, food forests and water systems.',
      'Good design begins with looking. Where does the water come from, where does the wind bite, what does the soil already want to grow, and who will be here to look after it? The drawing comes after that, and it keeps changing once the first season has had its say.'
    ],
    how: [
      { title: 'Water, then soil, then trees', text: 'Slow the water, feed the ground, and the planting has something to stand on.' },
      { title: 'Let one thing do three jobs', text: 'A windbreak that feeds bees and gives timber is worth three single answers.' },
      { title: 'Design for the caretaker', text: 'Every living system needs a steward. The design should name who that is, and what supports them.' }
    ],
    open: 'How do we design places that still thrive when the designer has gone home?',
    projects: ['lithos', 'kraaibosch', 'farm-near-plettenberg-bay']
  },
  {
    slug: 'ecovillage-design', icon: 'house', title: 'Ecovillage Design',
    text: 'Places designed by the people who live in them, with community, livelihood, land and culture planned together.',
    photo: { img: settlement, alt: 'Pachamama at Kraaibosch from the air: a few homes, gardens, a nursery and paths in a clearing, with forest all around', focus: '45% 60%' },
    lead: 'A village is also its agreements, its economy and the story its people share. Those need designing with the same care as the water.',
    body: [
      'An ecovillage is a direction of travel more than a type of village. It is a community that chooses, on purpose, how it wants to live with its land and with one another, and keeps adjusting as it learns.',
      'I came to it through permaculture, once I saw that gardens rarely fail for want of a good plan. They fail when the people around them are tired, unpaid or no longer speaking.'
    ],
    how: [
      { title: 'Start with the people', text: 'Agree how you will decide, and how you will repair things, before the first building.' },
      { title: 'Look from four sides', text: 'Social, economic, ecological, cultural. If one is left until last, it shows.' },
      { title: 'Design for the caretaker', text: 'Name who will tend the place, how they are paid, and who steps in when they rest.' }
    ],
    open: 'What would our towns and farms look like if belonging were designed as carefully as the plumbing?',
    projects: ['kraaibosch', 'lithos']
  },
  {
    slug: 'landscape-restoration', icon: 'trees', title: 'Landscape Restoration',
    text: 'Bringing degraded land back to life at the scale it lives at: forest, river, farm and settlement together.',
    photo: { img: yellowwood, alt: 'A tall old yellowwood in evening light at The Crags on the Garden Route', focus: '50% 30%' },
    lead: 'Restoration is a long relationship with a landscape. Planting is one day in it.',
    body: [
      'Landscape restoration means helping a whole area of damaged land recover: its forests, rivers, farms and settlements together, so that it can hold life and livelihoods again. We take our direction from the ecosystem that belongs there. Sometimes the ground has changed too much for it to return as it was. Then I would rather say rehabilitation: bringing back living soil, water and shelter, without promising the old forest or fynbos.',
      'I came to this in a burnt forest at Kraaibosch, clearing invasive trees and planting indigenous ones by hand. Today I am Head of Restoration at Greenpop, working with partners on forests in the Overberg, the Garden Route, Hogsback and Mulanje.',
      'A single site can be planted and still fail, because fire, water, seed and people all arrive from somewhere else. So I work with the landscape: the forest patch and the farm beside it, the river that joins them, and the neighbours who share a firebreak, a nursery and a plan.',
      'The work is slower and more interesting than a tree count. It is reading what a place is trying to become, taking away what holds it back, planting where planting helps, and coming back for years to see what the land made of it.'
    ],
    how: [
      { title: 'Begin with the landscape', text: 'See how water, fire, wildlife and people move through it, then choose the sites.' },
      { title: 'Remove the pressure', text: 'Clear invasive trees, protect against fire, and give natural regrowth room.' },
      { title: 'Plant what belongs', text: 'Local species, often grown from the forest’s own seedlings.' },
      { title: 'Come back and count', text: 'Tag trees from the first day, return each year, and say plainly what lived and what did not.' }
    ],
    open: 'How do we make the years of care after planting as easy to support as the planting day?',
    projects: ['uilenkraal', 'forests-for-life', 'kraaibosch', 'mulanje']
  },
  {
    slug: 'syntropic-agroforestry', icon: 'sprout', title: 'Syntropic Agroforestry',
    text: 'Dense, layered plantings that grow food and build soil together, designed to work with succession.',
    photo: { img: path, alt: 'A red earth path between rows of bananas, vegetables, flowers and young trees near Nairobi', focus: '50% 60%' },
    lead: 'A forest feeds itself. Syntropic agroforestry asks what happens when we plant food the way a forest grows.',
    body: [
      'Syntropic agroforestry is a way of growing food crops and trees together in dense layers, so that the planting makes its own soil and shade. The method was developed by Ernst Götsch in Brazil. Species are placed by the layer of light they need and the moment in succession when they thrive. They are planted close, and pruned often, so that the prunings feed the soil.',
      'I first planted this way in 2019, on a course at Gaia Ashram in Thailand, and then at Kraaibosch, with about 400 trees of about 50 varieties. Now I am helping to develop a demonstration, research and education programme with Greenpop, across Nairobi and South Africa.'
    ],
    how: [
      { title: 'Layer', text: 'Fill every level of light, from ground cover to the tallest tree.' },
      { title: 'Succession', text: 'Let quick plants make the conditions for slow ones.' },
      { title: 'Prune and return', text: 'Management is the method. Cut, lay it down, and let the ground respond.' }
    ],
    open: 'Farmers and practitioners have seen a great deal. Published field trials from Africa are very hard to find. Can we help to grow that evidence in the open?',
    projects: ['syntropic-agroforestry', 'kraaibosch', 'green-zones']
  },
  {
    slug: 'urban-greening', icon: 'building-2', title: 'Urban Greening',
    text: 'Community-led green zones and rewilding in South Africa’s major cities.',
    photo: { img: mural, alt: 'A bright mural of people carrying harvest baskets, on a wall beside a new green lawn in Lawley, near Johannesburg', focus: '58% 50%' },
    lead: 'A safe, green place to sit, play and grow food should not depend on which suburb you were born in.',
    body: [
      'Urban greening means bringing living, shared green space back into a city: gardens, trees, lawns and places to gather. In South African cities, green space still follows old lines of wealth and exclusion. Urban greening is ecological work, with cooler streets and living soil, and it is also a question of dignity.',
      'I managed the Heineken Green Zones project for Greenpop: ten green zones with ten community partners in Cape Town, Johannesburg, Pretoria and Durban. Each one was shaped by the people who use it.'
    ],
    how: [
      { title: 'Start with a local champion', text: 'Work with a group that is already caring for the place.' },
      { title: 'Design together', text: 'The community shapes the plan from the first sketch.' },
      { title: 'Stay after the launch', text: 'Tools, training and a maintenance plan matter as much as the opening day.' }
    ],
    open: 'What helps a green space stay loved and looked after, five and ten years on?',
    projects: ['green-zones']
  },
  {
    slug: 'regenerative-leadership', icon: 'network', title: 'Regenerative Leadership',
    text: 'How teams and communities listen, decide and learn together, so that the work can outlast any one person.',
    photo: { img: seed, alt: 'An open hand holding mixed seed for sowing at Kraaibosch', focus: '50% 70%' },
    lead: 'Projects rarely run short of ideas. More often, people run short of rest, clarity and each other.',
    body: [
      'By regenerative leadership I mean leading so that the people and the place are in better health at the end of the work than at the start. The land work taught me this the hard way. When too much rests on one pair of shoulders, the trees feel it in the end. So I pay as much attention to how a group works as to what it plants.',
      'I trained in Theory U facilitation with Ubuntu.Lab, and took part in the first international pilot of Kincentric Leadership, which asks how the more-than-human world can have a voice in our decisions. Both shape how I lead and how I hold a room.'
    ],
    how: [
      { title: 'Listen before planning', text: 'Suspend the ready answer for long enough to hear the place and the people.' },
      { title: 'Share the weight', text: 'Clear roles, written agreements and more than one person who knows how things work.' },
      { title: 'Learn in public', text: 'Say what did not work, early and kindly, so that others can build on it.' }
    ],
    open: 'What would our organisations look like if they were tended like a living soil?',
    projects: ['kincentric-leadership', 'kraaibosch', 'green-zones', 'mulanje']
  }
];

export const projects: Project[] = [
  {
    slug: 'lithos', trip: 'lithos', title: 'Lithos wine farm', card: 'Lithos: where it began, on a small wine farm', tags: ['Sir Lowry’s Pass', 'Permaculture'],
    photo: { img: garden, alt: 'Log-edged vegetable beds fanning out from a round bed ringed with stones, with tall pines behind, at Lithos in 2017', focus: '50% 55%' },
    lead: 'Four years on a small family wine farm outside Cape Town, learning permaculture by doing it.',
    facts: [['Where', 'Sir Lowry’s Pass, Cape Town, South Africa'], ['When', '2014 to 2018'], ['My role', 'Farm manager, and founder of Bio-Harmonic Permaculture']],
    body: [
      'I came to Lithos to manage the vineyards, the cellar and the land. It became the first place where I could test what I was learning.',
      'We dug swales on contour to slow the water coming off the farm roads and to hold the soil. We built a circular vegetable garden under the pines, started a nursery, and planted a first food forest. In December 2017 we hosted a permaculture design course there.',
      'Trees from that nursery later went to the Garden Route, and helped to start the next chapter at Kraaibosch.'
    ],
    learned: [
      { title: 'Feed the soil before the tree', text: 'Compost, woodchip, ground cover and companions first. The trees that struggled were asking for soil.' },
      { title: 'Fix the weakest link', text: 'On that slope it was wind and poor ground. Windbreaks and pioneers come before fruit trees.' },
      { title: 'Put water above the trees', text: 'The lower windbreak was much drier than the top one. Slow the water uphill of where you need it.' },
      { title: 'Name the steward', text: 'A living system needs someone to care for it after you leave. Decide who, and how they are supported, at the start.' },
      { title: 'Count what survives', text: 'I counted trees in the nursery and never in the ground. It took me one more project to learn to tag them from the first day.' }
    ],
    threads: ['ecological-design', 'syntropic-agroforestry']
  },
  {
    slug: 'kraaibosch', trip: 'pachamama', title: 'Pachamama, Kraaibosch', card: 'Kraaibosch: starting from the ground up in a burnt forest', tags: ['Garden Route', 'Forest restoration'],
    photo: { img: fromAbove, alt: 'Low over the agroforestry at Kraaibosch: curving rows of vegetables, bananas and young trees in low sun', focus: '50% 60%', credit: 'The Pachamama Project' },
    lead: 'After the 2018 Garden Route fires, we began to help a burnt forest return, and to grow a place of learning around it.',
    facts: [['Where', 'Kraaibosch, Garden Route, Western Cape, South Africa'], ['When', '2019 to 2022'], ['My role', 'Initiator and project manager'], ['With', 'The Pachamama Project, Greenpop, and many volunteers']],
    body: [
      'I first visited about three months after the fire. The land lies right beside ancient indigenous forest, and the fire had pushed its fingers deep into the forest edge. Pioneer species were already coming back there. The invasive trees were germinating too, as if marching to take the ground the fire had opened.',
      'By hand, and with a great many helpers, we cleared more than a hectare of invasive trees, planted about 4,500 trees, nearly all indigenous, and set up an agroforestry system of about 400 trees of about 50 varieties.',
      'A retreat centre, a small sawmill, a wood chipper and some food gardens were already there. Around them we added a nursery, compost and a food forest, held permaculture courses, and began an ecovillage design process with the people who lived there. The sawmill turned cleared wood into something useful.'
    ],
    learned: [
      { title: 'Survey before you clear', text: 'How thick the invasive stand is decides the time and the cost. Walk it and measure it first.' },
      { title: 'Tag trees from day one', text: 'Early counts flatter. Only the same tree, found again years later, tells you what happened.' },
      { title: 'Leave one plot alone', text: 'Without an untouched piece beside your planting, you cannot tell your own work from the land’s recovery.' },
      { title: 'Go back within four months', text: 'The seeds of invasive trees wait in the soil. Pull the seedlings while a hand can still do it.' },
      { title: 'Neighbouring slopes recover differently', text: 'Site by site, the land chose between fynbos and young forest. Plan for more than one outcome.' },
      { title: 'Agree in writing, early', text: 'Roles, ownership and who carries the work next should be settled before the trees go in.' },
      { title: 'Share the load', text: 'Too much rested on one person. Restoration needs paid roles and more than one pair of shoulders.' },
      { title: 'Grants carry part of it', text: 'Name the income that will look after the land in the first three years.' }
    ],
    threads: ['landscape-restoration', 'ecovillage-design', 'syntropic-agroforestry', 'ecological-design', 'regenerative-leadership'], links: [['Read the first letter, “Humble Beginnings”', '/letters/001-humble-beginnings/']]
  },
  {
    slug: 'green-zones', trip: 'greenZones', title: 'Heineken Green Zones', card: 'Green Zones: ten neighbourhoods, ten community partners', tags: ['Four cities', 'Urban greening'],
    photo: { img: mural, alt: 'A bright mural of people carrying harvest baskets, on a wall beside a new green lawn in Lawley, near Johannesburg', focus: '58% 50%' },
    lead: 'Turning neglected city spaces in Cape Town, Johannesburg, Pretoria and Durban into green community places, with the people who live beside them.',
    facts: [['Where', 'Cape Town, Johannesburg, Pretoria and Durban, South Africa'], ['When', '2023 to 2026'], ['My role', 'Project manager for Greenpop'], ['With', 'Ten community organisations and Heineken Beverages South Africa']],
    body: [
      'Ten green zones, each led by a community organisation already doing the work: a youth centre in Lawley, a city farm in Durban, a training hub in Ga-Rankuwa, an adventure park in Inanda. Five opened in 2024 and five more in 2025.',
      'Each has its own shape, and all of them share a few things: a lawn to play on, a biodiversity or medicinal garden, seating, shade and water, and a mural by local artists. Together the zones cover about 3.65 hectares.',
      'The change people spoke about most was one we had not thought to measure. In Eldorado Park, on what used to be a dumpsite, residents told us that families now walk at night. In Lavender Hill, four young men from the building team moved into steady jobs.',
      'Alongside the building came a course, Community-Led Strategies for Lasting Change, the first programme of the Greenpop Academy. People from all ten organisations learned together for eleven weeks in 2026.'
    ],
    numbers: {
      title: 'The headline figures', source: 'From Greenpop’s Heineken Green Zones report, read in December 2026.',
      list: [
        ['10', 'Grassroots champions', 'A local community organisation leads each zone, and uses it in its own work.'],
        ['10', 'Green zones', 'Five built in 2024 and five in 2025 and 2026. Every one was delivered.'],
        ['4', 'Metros', 'Cape Town, Johannesburg, Tshwane (Pretoria) and eThekwini (Durban).'],
        ['5,250', 'Plants and trees', 'Of 193 species, with 133 indigenous trees and 218 fruit and nut trees. At least 7,472 food seedlings came on top.'],
        ['104+', 'People paid on the builds', 'Every zone also had a local caretaker, paid for two years.'],
        ['50+', 'People in the course', 'From all ten partners, over eleven weeks.'],
        ['7 of 10', 'Partners who finished it', 'Each with a revised strategy and an action plan.']
      ]
    },
    learned: [
      { title: 'Community-led lasts', text: 'A garden handed to people fades. A garden they decided on, step by step, gets defended.' },
      { title: 'Choose the partner before the plot', text: 'A committed local group matters more than a perfect site.' },
      { title: 'Budget for the years after', text: 'Partners told us the money for upkeep was too thin. Tools, water, a caretaker and a plan for repairs belong in the first budget.' },
      { title: 'Measure the before', text: 'We set no baseline at the start, and it was the biggest limit on what we could show at the end. Ask about safety, work and food too.' },
      { title: 'Invest in people as well as places', text: 'The course came from seeing that skills and confidence outlive any lawn. Two of the partners now mentor each other.' }
    ],
    threads: ['urban-greening', 'regenerative-leadership', 'syntropic-agroforestry'], links: [['Read the full report', 'https://hgzreport.greenpop.org'], ['My post about the ten partners', 'https://www.linkedin.com/feed/update/urn:li:activity:7471852372944642048']]
  },
  {
    slug: 'forests-for-life', trip: 'forests', title: 'Forests for Life', card: 'Forests for Life: four landscapes, one long commitment', tags: ['South Africa & Malawi', 'Forest'],
    photo: { img: planting, alt: 'Dozens of people planting trees together in a mulched clearing, with tall gum trees behind', credit: 'Festival planting day on the Garden Route, October 2022. Greenpop' },
    lead: 'Greenpop’s work with four forests and the people who look after them, moving from single sites to whole landscapes.',
    facts: [['Where', 'Uilenkraal, the Garden Route and Hogsback in South Africa, and Mulanje in Malawi'], ['When', 'Greenpop since 2011. I have led restoration since January 2025'], ['My role', 'Head of Restoration, Greenpop'], ['With', 'Local landowners, conservation groups, nurseries and communities']],
    body: [
      'Four places, each with its own forest and its own people. In the Uilenkraal Valley, partners look after Africa’s southernmost forest. Around Hogsback, the Cape Parrot Project and local growers are joining up fragments of Mistbelt forest. On the Garden Route, small sites are recovering from fire and invasive trees. In Mulanje, villages are restoring riverbanks below a sacred mountain.',
      'My part is to help these projects learn from one another: shared monitoring, honest records of what survived, and a strategy for each landscape as a whole.'
    ],
    learned: [
      { title: 'Every restored hectare still needs you next year', text: 'Follow-up clearing and care grow with each new site. A year spent looking after what is planted is a good year.' },
      { title: 'Seedlings carry a local economy', text: 'In Hogsback, 48 local growers raised 3,000 trees for one 2025 planting, at home or in shared nurseries.' },
      { title: 'One method, many forests', text: 'Dry coastal forest, Mistbelt and mountain slopes ask different things. Share the questions, and let each place answer.' },
      { title: 'Think in landscapes', text: 'Sites begin to matter to one another when water, fire and people are planned for together.' }
    ],
    threads: ['landscape-restoration', 'bioregional-strategy'], links: [['Uilenkraal', '/projects/uilenkraal/'], ['Mulanje', '/projects/mulanje/']]
  },
  {
    slug: 'uilenkraal', title: 'Uilenkraal', card: 'Uilenkraal: around Africa’s southernmost forest', tags: ['Overberg', 'Forest restoration'],
    photo: { img: forestAbove, alt: 'The old forest at Platbos from straight above, dark green and dense, with a pale firebreak curving around it', credit: 'Platbos forest and its firebreak. Aerial photograph: National Geo-spatial Information, South Africa' },
    lead: 'Fifteen years of patient planting around Platbos, Africa’s southernmost forest, where some trees are more than a thousand years old.',
    facts: [['Where', 'Uilenkraal Valley, near Gansbaai, Overberg, South Africa'], ['When', 'Greenpop and partners since 2011. My part since 2025'], ['My role', 'Head of Restoration, Greenpop'], ['With', 'Platbos Conservation Trust, Tree Liberation Front, Bodhi Khaya, Bodhi Forest and Kleinbos']],
    body: [
      'You would not expect a forest here. The soil is sandy, the rain is light and the fynbos is made to burn. Yet Platbos has stood for centuries, home to leopard, bushbuck and the endangered western leopard toad.',
      'Each spring, seedlings that come up on the forest floor are gathered, raised in a small nursery for two years, and planted back in clusters around old stumps. Greenpop and its partners have planted 162,645 trees across 66 hectares since 2011, joining scattered patches into something that behaves like one landscape.',
      'In October 2025 fire came through the valley and reached most of the outer edge of the old forest. The wide firebreaks held, and gave the landowners and their teams a way in. An estimated 1,500 young trees were lost. I still count that as a good result. It could have been a lot worse if it weren’t for the proactive planning, the firebreaks and the fire management. By April 2026 people were planting there again.'
    ],
    learned: [
      { title: 'Let the forest supply the forest', text: 'Its own seedlings already know the soil.' },
      { title: 'Plan with fire, on fire’s land', text: 'Fynbos needs to burn and forest does not. A firebreak is a clear line between the two.' },
      { title: 'Neighbours are the infrastructure', text: 'Properties sharing a firebreak, a nursery and a plan did what no single farm could.' },
      { title: 'Fifteen years is young', text: 'Tree height, cover and soil change slowly. Keep measuring for longer than the grant.' }
    ],
    threads: ['landscape-restoration', 'bioregional-strategy', 'nature-tech']
  },
  {
    slug: 'mulanje', title: 'Mulanje', card: 'Mulanje: from restoration projects to a bioregion', tags: ['Malawi', 'Bioregional strategy'],
    photo: { img: massif, alt: 'The Mulanje massif in warm haze beyond tea fields and a line of trees', focus: '50% 30%' },
    lead: 'Below a World Heritage mountain in Malawi, a shared vision with a simple name: Beautiful Mulanje.',
    facts: [['Where', 'Mount Mulanje, southern Malawi'], ['When', 'Greenpop and partners since 2019. My part since 2025'], ['My role', 'Head of Restoration, and lead on the bioregional strategy'], ['With', 'Mulanje Mission Hospital, village committees, traditional authorities and local associations']],
    body: [
      'In July 2025 Mount Mulanje became a UNESCO World Heritage cultural landscape. A month later we were on its lower slopes, revisiting villages that have worked on restoration since 2019, to see what had taken root.',
      'Some communities had gone further than anyone planned. In Salamba, a cooperative led by women, with around 150 members, has restored five kilometres of riverbank and set up a savings scheme that now funds its own farming. In Kangoma, residents say a regrown forest strip softened the last storms.',
      'On 11 August 2025, about 45 people from across the mountain met for a bioregional strategy workshop. What came out was a vision: healthy forests, clean rivers, fertile soil, strong local governance, and livelihoods that can hold through a changing climate.'
    ],
    learned: [
      { title: 'Go back and look', text: 'Returning to old sites taught us as much as starting new ones.' },
      { title: 'Find who has gone furthest', text: 'The strategy for the whole landscape grew from what two villages had already made work.' },
      { title: 'Livelihoods hold the forest', text: 'Honey, bananas and savings groups give people a reason and the means to protect the trees.' },
      { title: 'A few words can carry a landscape', text: 'People could gather around Beautiful Mulanje in a way that no project title allows.' }
    ],
    threads: ['bioregional-strategy', 'landscape-restoration', 'regenerative-leadership', 'nature-tech'], links: [['My post about Mulanje', 'https://www.linkedin.com/feed/update/urn:li:activity:7470857212798660608']]
  },
  {
    slug: 'syntropic-agroforestry', trip: 'nairobi', title: 'Syntropic Agroforestry for Climate Adaptation', card: 'Growing food like a forest, in Kenya and South Africa', tags: ['Kenya', 'South Africa', 'Agroforestry'],
    photo: { img: rows, alt: 'Rows of vegetables, bananas and young trees growing in layers under tall trees near Nairobi', focus: '50% 62%' },
    lead: 'A demonstration, research and education programme for growing food like a forest, across Nairobi and South Africa.',
    facts: [['Where', 'Nairobi, Kenya, and the Cape Winelands, South Africa'], ['When', '2026, under way'], ['My role', 'Project development and facilitation for Greenpop'], ['With', 'DHL Africa, and growers, researchers and educators in both countries']],
    body: [
      'The idea is one site done well: a syntropic agroforestry garden where farmers can see the system growing, researchers can measure it, and young people can learn to run one of their own.',
      'It begins in the highlands above Nairobi, where farmers and a forest restoration centre are already growing and learning side by side. A second leg is taking shape in South Africa, around a young food forest in the Cape Winelands. Kenya carries the first research and teaching, and South Africa puts it to work in another climate.',
      'It is designed from the start to be copied. That means simple records, honest costs, species that people here already know and want, and training that travels further than the garden fence.',
      'The programme is at an early stage. I will share what we find here and in the letters as it grows.'
    ],
    moment: {
      tag: 'The inception workshop', title: 'Two questions, then a silent walk.',
      body: [
        'On 31 July 2026 I facilitated the workshop that opened the project, in Limuru, above Nairobi. Twenty-eight people from nineteen organisations came: farmers, foresters, researchers, educators, community groups and our funder.',
        'Everyone answered the same two questions. What is the main challenge in your work? And what does the world you want to leave your grandchildren look like? I wrote the answers side by side on one sheet.',
        'Then we walked into the garden, each person alone and in silence, for a quarter of an hour. After that people talked in pairs, and only then as a whole group, about what they had noticed.',
        'The rest of the day went onto flip charts: the demonstration site, research and data, education, markets, and a community of practice. Those charts still shape the work.'
      ],
      photos: [
        { img: facilitating, alt: 'Chris Nash speaking beside a flip chart with two handwritten lists, in a bright wooden room', caption: 'Two lists side by side: the challenges, and the future people want.' },
        { img: flipchart, alt: 'Chris Nash writing the words Research and Data at the centre of a flip chart', caption: 'Mapping research and data with the room.' },
        { img: farmWalk, alt: 'A wide circle of people listening on a red earth path between vegetables and bananas', caption: 'Walking the garden before making a plan.' },
        { img: room, alt: 'People in conversation around a long wooden table, with trees outside the windows', caption: 'Farmers, foresters, researchers and educators at one table.' }
      ],
      credit: 'Photos: Greenpop, 31 July 2026'
    },
    learned: [
      { title: 'Learn from who is already doing it', text: 'There are farmers near Nairobi growing in beautiful layers today. The first job is to listen to them.' },
      { title: 'Be honest about the evidence', text: 'The method is loved by practitioners, and thinly studied in Africa. Good measurement is part of the gift.' },
      { title: 'One good site before many', text: 'It is tempting to begin in several places. Depth in one makes the others possible.' },
      { title: 'Pruning is the work', text: 'These systems run on skilled hands. Plan for the labour as carefully as the species list.' }
    ],
    threads: ['syntropic-agroforestry', 'ecological-design'], links: [['My post after the workshop', 'https://www.linkedin.com/feed/update/urn:li:activity:7492189026230272000']]
  },
  {
    slug: 'matamp', trip: 'matamp', title: 'Matamp City', card: 'Matamp City: reading a whole place before building in it', tags: ['Sierra Leone', 'Baseline'],
    photo: { img: matampRegion, focus: '58% 50%', alt: 'The Matamp bioregion from above, outlined in pale yellow: green lowland and a winding river, with forested hills on its eastern side. The land around it is darkened.', credit: 'The working bioregion, seven watersheds joined, from Greenpop’s baseline. Painted relief from satellite land cover and the Copernicus terrain model. The edge is a first version, for the people there to test' },
    lead: 'A bioregional baseline across seven dimensions, so that a new city can begin by understanding the land it stands on.',
    facts: [['Where', 'Sierra Leone'], ['When', '2026'], ['My role', 'Bioregional baseline, with Greenpop'], ['With', 'The Matamp City team']],
    body: [
      'Before a place is planned, it deserves to be read. This baseline brings together 250 map layers and a wide review of the literature to describe the bioregion as one living system.',
      'It looks at seven dimensions side by side: physical, biological, social, cultural, economic, political and infrastructural. The value is in the connections: how rainfall, soils, farming, roads, custom and decision-making push and pull on one another.'
    ],
    learned: [
      { title: 'Structure first, conclusions last', text: 'Settle the shape of the whole report early, and write the advice only when every chapter is in.' },
      { title: 'Say how sure you are', text: 'Global data is a good first look. Each finding should carry its confidence and its source.' },
      { title: 'A desk study ends in questions', text: 'The best result is a clear list of what only the people of the place can answer.' },
      { title: 'Some things should not be mapped', text: 'Sacred places and private knowledge belong to their keepers. The report can say so, and leave them be.' }
    ],
    threads: ['bioregional-strategy', 'nature-tech']
  },
  {
    // Public facts only. No fellow person or team member is named (December 2026).
    slug: 'regional-resilience-fellowship', title: 'Regional Resilience Fellowship', card: 'Regional Resilience Fellowship: a year of learning with 13 other organisations', tags: ['Online', 'Shared learning'],
    photo: { img: replanting, alt: 'Rows of small green seedlings in a mulched, fire-cleared slope in the Uilenkraal valley', credit: 'Planting again in the Uilenkraal valley, April 2026. Greenpop' },
    lead: 'A year of learning beside organisations who care for the places they live in.',
    facts: [['Where', 'Online, with organisations working across 19 countries'], ['When', 'November 2025 to November 2026'], ['My role', 'I led Greenpop’s part in it'], ['With', 'Open Future Coalition, and 13 other fellows']],
    body: [
      'Most work on the land is done by small teams with full days. They learn a great deal, and little of it travels. The Regional Resilience Fellowship brings such teams together for a year. Open Future Coalition offers its shared platform, training and regular sessions, and the fellows bring what they know from their own places.',
      'Greenpop was one of 14 fellows. The others work with young people, food cooperatives, Indigenous knowledge, soil and water, from Senegal to Canada and from Uganda to India.',
      'We came with a question from our own landscapes: how do you measure restoration so that the people doing it can learn from the answer? That question has shaped the baselines and tools I work on now.'
    ],
    learned: [
      { title: 'Tools need time around them', text: 'A good platform still needs people with hours to learn it.' },
      { title: 'Keep the doors between tools open', text: 'Each place will build its own, so they should be able to speak to each other.' },
      { title: 'The people are the infrastructure', text: 'What lasts after a programme is who you can call.' }
    ],
    threads: ['bioregional-strategy', 'nature-tech'], links: [['Meet the fellows', 'https://www.openfuturecoalition.org/fellows-2026'], ['Inside a knowledge commons', '/topics/knowledge-commons/']]
  },
  {
    // Public facts only. No other participant is named (December 2026).
    slug: 'kincentric-leadership', title: 'Kincentric Leadership', card: 'Kincentric Leadership: a week in Auroville, and a question that stayed', tags: ['Auroville, India', 'Leadership'],
    photo: { img: banyan, alt: 'A wide old banyan tree with a curtain of hanging roots and climbing plants', focus: '50% 45%', credit: 'A banyan in Auroville, December 2023. Chris Nash' },
    lead: 'How would we decide things if the rest of life were family?',
    facts: [['Where', 'Auroville, India, and online'], ['When', '2023 to 2025, with a week together in December 2023'], ['My role', 'Participant in the first international pilot'], ['With', 'Kincentric Leadership']],
    body: [
      'In December 2023 I spent a week in Auroville, in the south of India, with people who lead in very different ways. We had come to ask one question together: what changes when we treat rivers, forests and animals as relatives, and not only as resources?',
      'The week was called “Leading from within the wider web of life”. It was the last of four retreats in the first Kincentric Leadership pilot, after Colorado, Devon and Findhorn. About 80 people took part in all, and afterwards we kept meeting online.'
    ],
    learned: [
      { title: 'Listening takes practice', text: 'It is a skill like any other, and it gets better with use.' },
      { title: 'Nature is my teacher', text: 'Learning from and with nature had long been at the centre of my journey. The programme affirmed it.' },
      { title: 'Bring what we hear into our decisions', text: 'Into everyday awareness first, and then into the meeting where the budget is decided.' },
      { title: 'The land holds me, and I serve her', text: 'It is a relationship, and it goes both ways.' }
    ],
    threads: ['regenerative-leadership', 'bioregional-strategy'], links: [['The retreat in Auroville', 'https://www.kincentricleadership.org/events/india'], ['Learning from ancient wisdom', '/landscapes/inner/']]
  },
  {
    slug: 'farm-near-plettenberg-bay', trip: 'plett-farm', title: 'A farm near Plettenberg Bay', card: 'Designing with a working farm by the sea', tags: ['Plettenberg Bay', 'Ecological design'],
    photo: { img: farmCoast, alt: 'White surf running into a rocky bay below orange cliffs, with low green fynbos in front', focus: '55% 50%', credit: 'The coast near Plettenberg Bay, November 2026. Chris Nash' },
    lead: 'A landscape design for a working farm on the coast, made with the people who farm it.',
    facts: [['Where', 'Near Plettenberg Bay, Garden Route, South Africa'], ['When', '2026, under way'], ['My role', 'Project lead, for Greenpop'], ['With', 'The farm’s owners and team, and Greenpop’s landscape architect']],
    body: [
      'This is a working farm on the coast near Plettenberg Bay, with pasture, and fynbos along the sea. Its owners want to farm in a way that leaves the land healthier than they found it.',
      'We began with a baseline: soil, water, plants and the shape of the land, gathered into maps the farm can use. The design is next, and it starts with water.',
      'It is early days. I will share more here as the work grows, together with the farm.'
    ],
    moment: {
      tag: 'Two days on the farm', title: 'We brought questions. They had better ones.',
      body: [
        'In November 2026 we took the first baseline back to the farm. I came with a list of questions. The team had their own agenda, and it turned out to be the better one.',
        'We spent the first afternoon out on the land together. The next morning we stood around the maps and worked through them in order: water, then roads and paths, then soil and grazing.'
      ],
      photos: [
        { img: farmGrass, alt: 'Long green grass behind a thin wire fence, running to a low rise with the sea beyond', caption: 'Grass all the way to the sea.' },
        { img: farmModel, alt: 'A three-dimensional model of the farm on screen, with wet ground and streams in blue', caption: 'The farm on screen, with its water drawn in.' }
      ],
      credit: 'Photo: Chris Nash, 2026. Screen: Greenpop'
    },
    learned: [
      { title: 'Let the farm set the agenda', text: 'The people who work the land every day know which question comes first.' },
      { title: 'Start with water', text: 'Decide where water should go, and the roads, trees and fences have something to follow.' },
      { title: 'Try it small, beside a control', text: 'Change one block and leave the one next to it as it was. Then give it two years before deciding.' },
      { title: 'Talk to the neighbours', text: 'Water and seed cross the fence, so the design has to look over it too.' }
    ],
    threads: ['ecological-design', 'nature-tech', 'landscape-restoration'], links: [['Try an idea on the farm simulator', '/threads/nature-tech/#simulator']]
  }
];

export const thread = (slug: string) => threads.find((t) => t.slug === slug)!;
export const project = (slug: string) => projects.find((p) => p.slug === slug)!;
