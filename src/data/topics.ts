// Topic pages: one subject each, drawn from Chris's own field notes and records, with outside sources named.
// To add one: an entry here, a line in seo.ts and links.ts, and a line in public/llms.txt.
import type { Numbers, Picture } from './work';
import type { Section } from './thread-sections';
import { films } from './films';
import logs from '../assets/reels/kra-logs.jpg';
import planks from '../assets/reels/kra-planks.jpg';
import setOut from '../assets/reels/kra-set-out.jpg';
import bedsReady from '../assets/reels/kra-beds-ready.jpg';
import bedsMarked from '../assets/reels/kra-beds-marked.jpg';
import sunflower from '../assets/reels/lit-sunflower.jpg';
import strawBeds from '../assets/reels/lit-open-block.jpg';
import circle from '../assets/reels/lit-circular-garden.jpg';
import cleared from '../assets/reels/kra-cleared-2019.jpg';
import youngTrees from '../assets/reels/kra-young-trees.jpg';
import pond from '../assets/reels/kra-pond.jpg';
import afterFire from '../assets/reels/uil-after-fire.jpg';
import replanting from '../assets/reels/uil-replanting.jpg';
import regrowth from '../assets/reels/uil-regrowth.jpg';
import foodForest from '../assets/reels/kra-food-forest.jpg';
import banana from '../assets/reels/kra-banana.jpg';
import layers from '../assets/reels/nbo-layers.jpg';
import seedTrays from '../assets/reels/lit-seed-trays.jpg';
import nurseryFrame from '../assets/reels/lit-nursery-frame.jpg';
import seedHand from '../assets/photos/kraaibosch-seed.jpg';
import settlement from '../assets/photos/kraaibosch-settlement.jpg';
import mapsTable from '../assets/photos/saca-flipchart.jpg';
import mountainPool from '../assets/photos/mulanje-pool.jpg';
import baselineScreen from '../assets/figures/baseline-screen-uilenkraal.png';
import facilitating from '../assets/photos/saca-facilitating.jpg';

export interface Topic {
  slug: string; title: string; photo: Picture; lead: string;
  opening: { title: string; body: string[] };
  numbers?: Numbers;
  sections: Section[];
  learned: { title: string; items: { title: string; text: string }[] };
  open: string;
  sources: [text: string, href?: string][];
  projects: string[]; threads: string[];
  offer?: [label: string, href: string];
}

export const topics: Topic[] = [
  {
    slug: 'soil-and-compost', title: 'Soil and compost',
    photo: { img: bedsReady, alt: 'Long beds topped with dark compost at Kraaibosch, running toward the trees', focus: '50% 70%' },
    lead: 'A compost heap is the smallest restoration I know. You gather what nobody wants, and it comes back as soil.',
    opening: {
      title: 'It began with a heap',
      body: [
        'I made my first compost heap twelve or thirteen years ago, and it turned my life in a new direction. I still wonder how much of that was me and how much was the microorganisms. I began to feel myself in relationship with the plants, the animals, the fungi and the ground under my feet.',
        'The food I eat depends on that ground, and it was there long before I arrived. I find it hard to stand in front of a handful of living soil and feel that I own it. What I can do is ask what it needs from me. Making compost is one way of answering.'
      ]
    },
    sections: [
      {
        id: 'living-soil', title: 'What makes a soil alive?',
        body: [
          'Living soil is minerals, water and air, held together by organic matter and by the creatures that feed on it. Plants help to make it. They turn sunlight into sugars and let some of those sugars out through their roots. Bacteria and fungi gather there to feed, and minerals and water come back to the plant.',
          'When those small lives end, some of what is left clings to the finest particles of clay and silt, and it can stay there for a very long time. A good part of the carbon held in soil is what remains of microbes. I love that thought, that the ground is partly made of everyone who has lived in it.',
          'Sandy soils, like many around the Cape, have little clay to hold on to all this. Some even shed water when they are dry, because of the waxes that plants leave behind. They need covering, and they need patience.'
        ]
      },
      {
        id: 'compost-heap', title: 'How do you make a compost heap?',
        body: ['This is how I teach it. My own notes from 2017 asked for a richer mix, at 20 parts carbon to one of nitrogen. That is too rich, and the heap loses its goodness to the air as smell. I have changed it here.'],
        steps: [
          ['Gather brown and green', 'Straw, dry leaves and woodchip carry the carbon. Kitchen scraps, fresh cuttings and manure carry the nitrogen. Aim for 25 to 30 parts carbon to one part nitrogen, which usually means much more brown than green.'],
          ['Build it big enough to warm up', 'At least a metre wide, a metre deep and a metre high, in layers, wetting each one as you go.'],
          ['Keep it damp', 'Like a sponge you have just wrung out. If it smells sour, it needs air.'],
          ['Turn it, or wait', 'For a hot heap, leave it four days, then turn it every second day for about eighteen days. For a cold one, leave it alone for three to six months.'],
          ['Use it with care', 'Heat only deals with germs when the whole heap gets hot enough for long enough: 55 degrees or more over fifteen days, with at least five turnings. Keep fresh manure and cold manure compost away from salad beds.']
        ]
      },
      {
        id: 'feeding-the-ground', title: 'How do you feed ground you already have?',
        body: [
          'Three things do most of the work: something growing, something covering, and something being returned. Living roots feed the soil from below. Mulch shades it and slows the rain. Prunings, leaves and compost go back on top.',
          'For a new bed I like to leave the spade in the shed. Lay down cardboard, then twigs, manure or kitchen scraps, straw, compost and a last layer of mulch. Open a pocket in the mulch and plant into soil. Ask first whether the hay or manure was ever sprayed, because some weedkillers last a long time in it.',
          'Deep sand asks for the opposite. On the Cape Flats a raised bed dries out quickly, so it can help to go down: dig out about half a metre, fill it with organic matter, and plant into the hollow where the water gathers.'
        ]
      },
      {
        id: 'two-farms', title: 'What two pieces of land taught me',
        body: [
          'At Lithos, in Sir Lowry’s Pass, we began on bare, stony ground. Sunflowers went in first, to cover it, and we buried whole logs in the trenches we dug to hold water. That winter we sowed a cover crop. On 25 August 2015 we planted the kitchen garden, and in under four weeks it was full. Our young family ate from it.',
          'The trees taught me something harder. On one terrace the planting was weak, and when I looked at why, I wrote that the soil had needed far more compost, woodchip and ground cover before any tree went in.',
          'At Kraaibosch the topsoil is thin, over heavy clay. There we tried to waste nothing that was cleared. Invasive trees became planks, poles and firewood, and what was left became woodchip, charcoal and compost. In 2021 we made about fifteen cubic metres of compost, most of it with the help of chickens scratching through woodchip.',
          'I had a name for that way of working, the Holistic Organic Matter Management Model, and it has a page of its own.',
          'Did it heal the soil? I would love to say so. We timed how fast water sank in at eighteen points in 2021, and went back in early 2023. Eight were faster, six were slower, and the rest were the same or could not be compared. So I can tell you what we did, and I am still learning what it did.'
        ],
        figures: [
          { img: sunflower, alt: 'One large yellow sunflower in front of a bare block of orange, stony soil, with pines behind', caption: 'The first cover on bare ground at Lithos, February 2015.' },
          { img: strawBeds, alt: 'Rows of planting beds covered in straw, with green plants coming through and a fenced line of young trees', caption: 'Beds under straw at Lithos, May 2016.' },
          { img: bedsMarked, alt: 'Dark, freshly dug soil edged with logs, with a banana tree beside it', caption: 'New beds at Kraaibosch, August 2022, edged with logs from the clearing.' }
        ]
      },
      {
        id: 'where-compost-does-not-belong', title: 'Where does compost not belong?',
        body: [
          'Some landscapes are rich because their soil is poor. Fynbos is one of them. Its plants are made for lean, sandy ground, and extra food mostly helps the weeds and grasses that crowd them out. So I keep compost for gardens, farms and land that has already been changed, and leave wild fynbos and wetlands as they are.'
        ]
      }
    ],
    learned: {
      title: 'What I would tell myself at the start',
      items: [
        { title: 'Feed the soil before the tree', text: 'Compost, woodchip, ground cover and companions first. Then plant.' },
        { title: 'Keep it covered', text: 'Bare ground bakes, washes and blows. Straw, leaves or a living crop will hold it while you think.' },
        { title: 'Think twice before the bonfire', text: 'What you cleared can be a pole, a path, a mulch or a heap. In fire country, keep the piles small and away from young trees.' },
        { title: 'Hold the fashionable things lightly', text: 'I have taught people to brew compost tea, and I still like it. The studies so far are too few to say what it does for a harvest. Compost and cover come first.' },
        { title: 'Test before you begin', text: 'I never had the soil at Lithos tested. A simple test, and a jar of water poured into the ground and timed, would have told me so much more.' }
      ]
    },
    open: 'How would we farm, and how would we live, if we met the soil as a community we belong to?',
    sources: [
      ['My own notes and records from Lithos, 2014 to 2018, and Pachamama at Kraaibosch, 2019 to 2023.'],
      ['Compost mix, heat and turning: University of Illinois Extension', 'https://extension.illinois.edu/livestock/manure-composting'],
      ['Microbes and soil carbon: Sokol and others, 2022, Nature Reviews Microbiology', 'https://link.springer.com/article/10.1038/s41579-022-00695-z'],
      ['Compost tea and harvests: Curadelli and others, 2023, Sustainability', 'https://mdpi.com/2071-1050/15/2/1357']
    ],
    projects: ['lithos', 'kraaibosch'], threads: ['ecological-design', 'syntropic-agroforestry']
  },
  {
    slug: 'organic-matter', title: 'Holistic Organic Matter Management Model',
    photo: { img: logs, alt: 'A stack of cut pine logs in front of an open sawmill shed at Kraaibosch', focus: '50% 70%', credit: 'The Pachamama Project' },
    lead: 'A cleared tree is stored sunlight. This is a model for keeping that energy in the landscape, adding value to it at each stage, and putting the value back into restoration.',
    opening: {
      title: 'Energy is never lost, only transformed',
      body: [
        'Energy cannot be created or destroyed. It can only change form. Nature catches it, stores it in leaves, wood and soil, and passes it on from one life to the next. That is where my paper on this model begins, and everything else in it follows from there.',
        'Now picture a piece of land being cleared of pine, eucalyptus and wattle. Left standing or lying, all that dry wood adds to the fuel load, and a wildfire burns hotter and is harder to stop. So the usual choice is to burn the piles where they lie, or to pay someone to cart them away. Either way the land loses the energy it spent years gathering, and the landowner is left with a bill.',
        'I first wrote an answer down in June 2017, for Sir Lowry’s Pass, and called it waste management. By the second version, in March 2019, the word waste had become matter. That same month I moved to Pachamama, on the Garden Route, and we spent the next four years trying it on real land.'
      ]
    },
    numbers: {
      title: 'What came off the land, and what went back',
      list: [
        ['20 m³', 'Timber milled', 'In 2021 and 2022, from cleared trees.'],
        ['15 m³', 'Compost made', 'In 2021, the one year with a figure.'],
        ['4,500', 'Trees planted', 'On three sites with Greenpop, from 2020 to 2022.']
      ],
      source: 'Rounded, from the project’s own reports and Greenpop’s records. Much else was never weighed.'
    },
    sections: [
      {
        id: 'the-idea', title: 'What is the model?',
        body: [
          'It is a value chain that bends round into a circle. Organic matter comes in at one end as a problem, and moves through primary, secondary and tertiary processes. At every step something is made that can be used on the land or sold, and what it earns goes back into the clearing and planting where it all began.',
          'The vision, as I wrote it in 2019, was “a holistic and circular system in which the full potential of the energy stored in organic matter is realised”. I hoped it would create economic value, build a healthy and balanced soil ecology, strengthen food security, store carbon, and bring indigenous landscapes back.',
          'Raw woodchip is worth very little. Compost made from that woodchip is worth more, and a tree raised in that compost is worth more again. The further along the chain the matter travels, the more value and energy it holds.'
        ],
        diagrams: ['chain']
      },
      {
        id: 'the-stages', title: 'What happens at each stage?',
        body: ['Each stage feeds the next. A project can stop at any of them, and still be better off than with a bonfire. Working across all of them is what gives it flexibility: when one product sells slowly, the same wood can take another path.'],
        steps: [
          ['Primary processes: clearing and sorting', 'Invasive trees are felled and sorted by what they are good for. Straight trunks are kept as logs. Thinner wood is chopped for firewood. Branches go through the chipper, and what cannot be chipped, such as half-burnt wood after a fire, is charred with very little oxygen. Logs, firewood, woodchip and raw char carry the least value in the chain, but they can be sold quickly, and everything later depends on them.'],
          ['Secondary processes: transforming', 'The logs are milled into beams and planks, and stacked to dry. Woodchip is composted, together with manure, kitchen scraps and char. Char is mostly empty pores, and in the compost those pores fill with nutrients and microbes. That is when it becomes biochar. Worms make castings, and coarse chip becomes mulch. Woodchip can also grow mushrooms, which on paper was the most valuable step of all.'],
          ['Tertiary processes: growing and making', 'The compost feeds a nursery, which raises trees, herbs and food plants. It feeds gardens and agroforestry, which feed people. The planks go to the carpentry workshop, and become buildings and furniture. The paper also had room for teas, tinctures and soaps from the herb garden. These are the most valuable things in the chain, and they need the most skill and care.'],
          ['Reinvestment: back to the land', 'Young trees go into the ground where the invasive ones stood, with mulch and compost around them. Income from the other stages helps to pay for the next piece of clearing.'],
          ['Alongside: services', 'Clearing, chipping, firebreaks and landscaping can be offered to neighbours. Courses, volunteers and visitors bring in people who learn by doing the work, and they bring income too.']
        ]
      },
      {
        id: 'technical', title: 'The same model, in technical terms',
        body: [
          'Everything above can be said more precisely, and it helps to know the terms when you talk to an engineer, a soil scientist or a funder. This part is for people who want to design one.',
          'In the language of the circular economy this is a cascade. Biomass is turned into a product, used, and used again as material or energy. Most cascades end in a boiler. In this one the last step is soil, and the nutrients and carbon that reach it start the next round of growth.'
        ],
        steps: [
          ['Service to product', 'The paper calls this a service to product model. Clearing, firebreaks and chipping are sold first, as services. They bring in cash early, and the feedstock arrives at little or no cost. That income then pays for the secondary and tertiary stages, where value and energy density are higher and the set-up costs more.'],
          ['Carbon to nitrogen ratio', 'Microbes work best when a heap starts near 30 parts carbon to 1 part nitrogen by weight. Wood chips sit somewhere between 100 and 500 to 1, so chip alone stays cool and rots slowly. Manure and kitchen scraps supply the missing nitrogen. As the heap matures, about two thirds of the carbon leaves as carbon dioxide, and the ratio settles at around 10 to 15 to 1.'],
          ['Thermophilic composting', 'A well-built heap passes through a hot phase, between about 40 and 60 °C, and then a slower curing phase. It wants 50 to 60 percent moisture and enough air in the pores. Holding it above 55 °C for part of the hot phase is what brings pathogens down. A thermometer and a squeeze of the hand tell you most of what you need.'],
          ['Pyrolysis', 'Heat wood with very little oxygen and it cannot burn properly. Gases leave, and a porous solid rich in carbon stays behind. That carbon is slow to break down. A review of 24 studies put 97 percent of it in a pool that lasts for about 556 years on average. The rest is gone within months.'],
          ['Inoculation', 'Fresh char has a very large inner surface and few nutrients, so it can take nitrogen up from the soil before it gives any back. Composting it first, or soaking it in worm leachate or compost tea, fills the pores with nutrients and microbes. In the paper that is the line between raw char, a primary product, and biochar, a secondary one.'],
          ['Nitrogen immobilisation', 'The same carbon to nitrogen gap matters on the ground. As fresh chip breaks down, its microbes draw in nitrogen from around it. Spread on the surface, that can be useful. After logging in a New York forest, wood chips held back part of the nitrate that would have washed away. Dug into a vegetable bed, the same effect can starve the crop, so fresh chip belongs on top, around trees and on paths.']
        ]
      },
      {
        id: 'fireside', title: 'The longer version, by the fire',
        body: ['In February 2023 I walked through the whole value chain with John D. Liu and the Ecosystem Restoration Communities, on one of their monthly fireside chats. The trial was in its fourth year. The findings on this page come from going back through the records since.'],
        film: films.fireside
      },
      {
        id: 'the-trial', title: 'What did we try at Pachamama?',
        body: [
          'Most of the chain. There was already a sawmill and a chipper when I came, and we built the rest around them. The primary stage ran every year. In the secondary stage we milled timber and made compost, biochar and worm castings. In the tertiary stage the nursery and the agroforestry took root beside the food gardens, and some of our own planks went into the kitchen, as cladding, cupboards and shelves. Mushrooms never got as far as a sale.',
          'The loop closed. Cleared trees became mulch and compost, the compost fed the nursery, and young trees went back into the ground they had come from.'
        ],
        even: true,
        figures: [
          { img: planks, alt: 'Three stacks of planks drying outdoors with thin sticks between the layers', caption: 'Planks from cleared trees, stacked to dry.' },
          { img: bedsReady, alt: 'Long beds topped with dark compost, running toward the trees', caption: 'Compost on the new beds.' },
          { img: setOut, alt: 'Young trees in black bags set out beside freshly dug holes', caption: 'Young trees, set out for planting.', credit: 'Photos: the Pachamama Project' }
        ]
      },
      {
        id: 'what-grew', title: 'What grew?',
        body: [
          'The project’s income did. In 2021 it was well over twice what it had been in 2019. That is everything the place brought in: visitors, courses, grants, members’ contributions and wood. In 2022 it dipped, mostly because there was no permaculture course that year, and it still came to double the first year.',
          'The part that came from the wood grew fastest. We milled about 70 percent more timber in 2022 than in 2021, and timber sales went up four times. What we sold covered 3 percent of the cash cost of the work in 2020, then 30 percent, then 40.',
          'The land filled in as well. On the first site, open ground went from 68 percent in July 2020 to about 12 percent two years later. In 2021 the space for growing food became four times larger, and early in 2022 the nursery raised its biggest batch of seedlings so far. By then 31 people had finished a permaculture design course there.'
        ],
        diagrams: ['trend']
      },
      {
        id: 'did-it-pay', title: 'Did it pay for the restoration?',
        body: [
          'Part of it, and a larger part each year. At that size it did not pay for all of it. Timber sold best, and it was also costly to make. Firewood barely covered the work of cutting it. Grants, volunteers and a partner’s machines carried the rest.',
          'Some parts earned money, and others did a job that the whole place needed. The nursery, the soils and the garden, taken together, ended four years with a small surplus. The land needs clearing either way, and the wood can help to pay for that. I would not plan on it paying for the whole forest.'
        ]
      },
      {
        id: 'the-soil', title: 'Did it heal the soil?',
        body: [
          'A huge amount of organic matter was processed at Pachamama, cycled, and returned to the landscape. Early on, most of the open ground on the first site was covered with woodchip mulch. In 2021 we made about fifteen cubic metres of compost for the nursery, the beds and the new trees. Compost feeds the life in the soil, mulch protects bare ground, and both help the land to hold more water. So I believe that it did build soil health.',
          'What we lack is the proof, because our monitoring had gaps. We timed water soaking into the ground at eighteen points in 2021 and went back in early 2023, and those readings showed no clear change. Much of what we returned was never weighed. We also left no piece of land untouched to compare with, so I cannot say how much would have grown back without us.',
          'In monitoring terms, we had a before and after design without a control. A stronger one is called BACI: before, after, control, impact. You measure the treated plot and an untreated one, both before the work and after it, and the difference between the two changes is your effect. Bulk density, infiltration rate and soil organic carbon, taken at fixed points and fixed depths, would have answered most of what I still wonder about.'
        ]
      },
      {
        id: 'the-books', title: 'How did we keep track?',
        body: ['I had started a set of books at the wine farm. At Pachamama two volunteers who understood money helped me rebuild them, so that they showed how each part of the place supported the others. It was one of the most useful things we made.', 'An accountant would call it double entry with internal transfer prices. Each enterprise is its own cost centre, and what passes between them is priced as if it had been bought. That is how you find a part of the system that looks like a cost in the bank account and is holding up three others.'],
        steps: [
          ['Give each part its own page', 'Sawmill, soils, nursery, garden, kitchen and forest.'],
          ['Write every exchange down twice', 'When compost goes to the nursery, the soils page gains and the nursery page pays, even though no money moves.'],
          ['Look at both totals', 'One with money only, and one with everything the parts exchanged. The difference shows who is quietly carrying whom.']
        ]
      },
      {
        id: 'the-people', title: 'What held it back?',
        body: [
          'People, more than wood. Somebody has to run the mill, turn the heap, water the nursery and write it all down. Those roles kept changing hands, and we had little money to pay for them.',
          'I said so that evening by the fire: a place like this needs to be able to carry on without one or two key people. We were still trying to solve it.'
        ]
      },
      {
        id: 'a-whole-landscape', title: 'Could it work across a whole landscape?',
        body: ['That was where my talk ended up. One property struggles to keep a sawmill and a chipper busy, and a valley might not. Neighbours could share the machines, the compost yard and the buyers, perhaps through a cooperative that belongs to them. Our trial never got to test this, so for now it is only an idea.']
      }
    ],
    learned: {
      title: 'If you want to try it',
      items: [
        { title: 'Walk it before you quote', text: 'How thick the trees stand decides the time, the cost and what you can make from them.' },
        { title: 'Know what a plank costs you', text: 'Work out each batch before you mill it. Treat firewood as a way to clear the site.' },
        { title: 'Pay the people who hold it', text: 'One to manage and one to run the machines, before anything else is bought.' },
        { title: 'Weigh things from day one', text: 'We wrote down less as we got busier, and those numbers cannot be got back.' },
        { title: 'Leave one piece alone', text: 'It is the only way to know what your compost and mulch really did.' }
      ]
    },
    open: 'How do we steward organic matter so that every exchange creates more value, for the land and for the people on it?',
    sources: [
      ['My own papers on the model, June 2017 and March 2019, and the Pachamama Project’s records, 2019 to 2023.'],
      ['Income: the project’s own yearly books and annual reports, 2019 to 2022. They were working books, and were not audited. Borrowed money is left out.'],
      ['Ground cover, planting and the water test: monitoring by Greenpop and the Pachamama Project, 2020 to 2023.'],
      ['The carbon to nitrogen ratio and compost chemistry: Cornell Waste Management Institute', 'https://www.css.cornell.edu/cwmi/compost/chemistry.html'],
      ['Heat, moisture and air in a compost heap: Cornell Waste Management Institute', 'https://www.css.cornell.edu/cwmi/compost/physics.html'],
      ['How long biochar lasts: Wang, Xiong and Kuzyakov, “Biochar stability in soil”, 2016', 'https://research.bangor.ac.uk/en/publications/biochar-stability-in-soil-meta-analysis-of-decomposition-and-prim/'],
      ['Wood chips and nitrogen: Homyak and others, Forest Ecology and Management, 2008', 'https://www.esf.edu/srm/yanai/documents/homyak-2008-forecolmanage.pdf'],
      ['Cascading use of wood: Forest Information System for Europe', 'https://forest.eea.europa.eu/resources/glossary/cascading/'],
      ['Fireside Chat with John D. Liu and Pachamama, Ecosystem Restoration Communities, 15 February 2023', 'https://www.youtube.com/watch?v=Uqp52T4AUvs']
    ],
    projects: ['kraaibosch', 'lithos'], threads: ['landscape-restoration', 'ecological-design']
  },
  {
    slug: 'forest-after-fire', title: 'Forest after fire',
    photo: { img: afterFire, alt: 'Burnt ground and bare branches below a green hill in the Uilenkraal valley', focus: '50% 60%' },
    lead: 'Three months after the fire, Kraaibosch looked lifeless. Along the edges, the forest had already begun again.',
    opening: {
      title: 'What I walked into',
      body: [
        'In the spring of 2018 fire went through the Garden Route. It took lives, homes and forest. I first came to Kraaibosch in January 2019, three months later, with sixty-six young trees and a great deal to learn.',
        'The land lies right beside ancient indigenous forest, and the fire had pierced its edge deeper than ever before. It was devastated, and wide open. When I looked closely, the forest’s pioneers were coming up. So were the invasive trees, thick and fast. I had arrived in the middle of a race that would run for years.'
      ]
    },
    sections: [
      {
        id: 'does-it-come-back', title: 'Does a forest come back by itself?',
        body: [
          'In part, and it depends on the tree. About two years after one of the 2018 fires, researchers went into the burnt forest between George and Knysna and looked at 1,378 trees. Close to half were alive. Nearly a third of all of them had sprouted again from their own stems.',
          'Stinkwood was especially good at it. Yellowwoods mostly were not, and small trees of every kind fared worse than large ones. By the researchers’ rough estimate, a young tree may need two hundred years to grow thick enough to have a good chance in a fire.',
          'That study came out three years after our first planting. Forty-four of the sixty-six trees I had brought were yellowwoods. We did not know it then, but we were bringing back a tree that finds it hard to come back alone.'
        ]
      },
      {
        id: 'who-comes-first', title: 'Who gets there first?',
        body: [
          'Fire opens the ground to everyone. Keurbooms come up quickly from seed, feed the soil and make shade for the slower trees. Wattles, pines and gums do the same work for themselves, and they can close over the open ground before the forest reaches it.',
          'They also change the next fire. In the Knysna fire of 2017, land taken over by invasive trees burnt 13 percent more plant matter than natural fynbos. So pulling a wattle seedling after a fire is forest work and fire work at once. It is a small job in the first year, and a chainsaw job by the fifth.'
        ]
      },
      {
        id: 'forest-and-fynbos', title: 'Forest and fynbos want different fires',
        body: [
          'Fynbos needs to burn. On the Garden Route it does well with a good fire every ten to twenty years, which wakes its seeds and clears the old growth. Burn it too often and the slow plants never get to flower. The forest beside it needs the fire to stay out.',
          'Between the two there is often a belt of scrub that can look like damaged land. It is worth leaving alone. Around Platbos and Grootbos it shelters the forest from fire, and it is where the forest moves forward when it is ready. A study there advises planting trees only where that belt is missing, or where nothing is returning by itself.',
          'I find that humbling. Sometimes the best thing to do with a burnt edge is to take out the invasive trees, and wait.'
        ]
      },
      {
        id: 'kraaibosch', title: 'What we did at Kraaibosch',
        body: [
          'We planted the first forty trees together, quick keurbooms around slow yellowwoods. Then, with Greenpop and a great many volunteers, we cleared more than a hectare of invasive trees by hand and planted in three rounds, in 2020, 2021 and 2022. We laid the cut branches along the contour to hold the soil, and turned the rest into timber, firewood and mulch.',
          'When Greenpop went back in 2024 the three plantings had gone three different ways. In the first, most of the planted trees were gone and fynbos was leading. The second was patchy. The third was growing well. They are close neighbours, and each had made up its own mind.',
          'Some of it was our doing. We drilled planting holes into heavy clay, and in the wet they held water like buckets, and trees drowned in them. We were slow to tag the trees, so the early counts looked better than they were.'
        ],
        figures: [
          { img: cleared, alt: 'Bare mulched ground between tall gum trees, with the first beds marked out', caption: 'Kraaibosch, October 2019: cleared ground under a mulch of its own branches.' },
          { img: youngTrees, alt: 'Fresh green growth and small trees filling a clearing edged with logs', caption: 'October 2022: grass, pioneers and young trees.' },
          { img: pond, alt: 'A still pond with young shrubs around it and forest behind, in early light', caption: 'A newer dam at Kraaibosch, June 2025.' }
        ]
      },
      {
        id: 'uilenkraal', title: 'Uilenkraal: planting where fire will come again',
        body: [
          'In October 2025 fire came through the Uilenkraal valley, near Gansbaai, where Greenpop and its neighbours have been planting since 2011. It reached most of the outer edge of the old forest at Platbos. The wide firebreaks held. They lowered the flames, and gave the crews, mostly landowners and their teams, a way in. Fire did cross a small vehicle track, and burnt about 30 percent of that year’s planting site. An estimated 1,500 young trees were lost.',
          'The mulch that had been keeping those young trees damp burnt too. Afterwards the wattle seedlings came up thickest where the mulch had been piled. By April 2026 people were on that ground again, planting.',
          'I still count it as a good result. It could have been a lot worse if it weren’t for the proactive planning, the firebreaks and the fire management. Wind, slope and brave people had a part in it too, and no firebreak takes all the risk away. It has changed how I think about laying out a planting.'
        ],
        figures: [
          { img: replanting, alt: 'Rows of small green seedlings in a mulched, fire-cleared slope', caption: 'Planting again, April 2026.' },
          { img: regrowth, alt: 'Yellow flowers and thick new shrubs in full sun', caption: 'Regrowth, October 2026.' }
        ]
      }
    ],
    learned: {
      title: 'If you are looking after burnt land',
      items: [
        { title: 'Walk it before you plant it', text: 'Mark what is sprouting and what is seeding. Give the land a season to show you, wherever you can.' },
        { title: 'Pull the invasives while they are small', text: 'Go back in each of the first three growing seasons. This may be the most useful thing you do.' },
        { title: 'Plant in blocks, with real breaks', text: 'A track is easily crossed. Keep the breaks wide, and keep them clean before the dry season.' },
        { title: 'Remember that mulch is also fuel', text: 'Spread it thin, and move the big piles away from young trees before fire season.' },
        { title: 'Loosen clay, and check the drainage', text: 'Fill a planting hole with water and see how long it stands. A tree cannot swim.' },
        { title: 'Tag trees from the first day', text: 'Then return to the same trees, year after year, and say plainly what lived.' },
        { title: 'Plan with the neighbours', text: 'Join your local Fire Protection Association, and speak to them and to CapeNature before you burn or cut a break.' }
      ]
    },
    open: 'When does a burnt forest need our hands, and when does it need us to wait?',
    sources: [
      ['My own records from Kraaibosch, 2019 to 2023, and Greenpop’s field reports from Kraaibosch and Uilenkraal.'],
      ['Trees after the 2018 fire: Giddey and others, 2022, Fire Ecology', 'https://link.springer.com/article/10.1186/s42408-022-00128-5'],
      ['The Knysna fire of 2017: Kraaij and others, 2018, Fire Ecology', 'https://link.springer.com/10.1186/s42408-018-0001-0'],
      ['How often coastal fynbos burns: Kraaij, Cowling and van Wilgen, 2013, Koedoe', 'https://koedoe.co.za/index.php/koedoe/article/view/1104'],
      ['Advice for landowners: CapeNature’s guide to fire management', 'https://www.capenature.co.za/uploads/files/Engage-Nature/Fire-Prevention-images/Landowners-Guide-to-Fire-Management-Fact-Sheet-English-1.pdf'],
      ['The edge between forest and fynbos at Grootbos and Platbos: Fouche, 2023, master’s dissertation, University of Cape Town', 'https://open.uct.ac.za/bitstreams/bb0094e9-687a-41b7-8442-900177e1ff24/download']
    ],
    projects: ['kraaibosch', 'uilenkraal'], threads: ['landscape-restoration', 'syntropic-agroforestry']
  },
  {
    slug: 'food-forests', title: 'Food forests',
    photo: { img: foodForest, alt: 'Bananas, vegetables and young trees growing together in a sunny clearing at Kraaibosch', focus: '45% 50%' },
    lead: 'A garden planted the way a woodland grows, with something to eat on every level.',
    opening: {
      title: 'Learning to plant upwards',
      body: [
        'The first food forest I helped to plant went in at Lithos in December 2017, with about fifteen people on a permaculture course. The second was at Kraaibosch, on ground where gum trees had just come down. We planted about 400 trees there, of about 50 varieties, with vegetables between them. I still have a picture of the first banana flower.',
        'The best place to learn about them is an indigenous forest. If you stand still in one, you start to see how the plants share it: who takes the light, who is happy in the shade, who climbs. A food forest begins with that kind of looking.'
      ]
    },
    sections: [
      {
        id: 'what-is-a-food-forest', title: 'What is a food forest?',
        body: [
          'A food forest is a planting of trees, shrubs, herbs, roots and climbers that share one piece of ground and give food through the year. Most of the plants are perennial, so the soil is seldom dug. As the trees grow, their shade and fallen leaves take over some of the work that a gardener does in a vegetable bed. Syntropic agroforestry is one way of growing one, with close planting, a planned sequence and a great deal of pruning.',
          'People in Africa have grown this way for a very long time. On the slopes of Kilimanjaro, Chagga families tend gardens of banana and coffee under tall trees. One survey found about 520 kinds of plants living in them, most of which nobody had planted. When I say I am learning to do this, that is the kind of teacher I have in mind.'
        ],
        steps: [
          ['Tall trees', 'The roof. Timber, nuts, large fruit, and support trees that feed the soil.'],
          ['Smaller fruit trees', 'Citrus, guava, fig and others that like some shelter.'],
          ['Bananas and shrubs', 'Quick cover, berries, and a great deal of material to cut and lay down.'],
          ['Herbs and vegetables', 'Food in the first season, while the trees are still small.'],
          ['Roots, ground cover and climbers', 'Sweet potato, pumpkin, granadilla. They keep the soil covered and fill the gaps.']
        ]
      },
      {
        id: 'how-to-begin', title: 'How do you begin one?',
        body: [
          'Begin with whatever is hardest about the site. At Lithos I wanted fruit trees, and the slope was offering me wind and poor soil. So the windbreak and the tough pioneers should come first, and the fruit a year or more later, when there is some shelter to grow into.',
          'Then plant for the soil as well as for yourself. In our plantings the trees that take nitrogen from the air stood right beside the yellowwoods and the fruit. We cut them back and laid the branches at the feet of their neighbours, so that they fed the soil from below and from above.',
          'Many of the drawings in food forest books come from places with rain in summer. In the Western Cape the summers are dry. Give the trees more room, and know where the water is coming from before you plant. A small patch, well watered and well mulched, will teach you more than a big one you cannot get to.'
        ]
      },
      {
        id: 'does-it-work', title: 'Does it work?',
        body: [
          'There is good evidence that growing in layers can give more from one piece of land. In Bolivia, researchers have run a cacao trial for fifteen years. The plots planted in succession, with up to 22 crops, gave about three times the harvest of the plots with cacao alone. Each had less cacao, and much more of everything else.',
          'That is one place, with rain and heat that we do not have in the Cape. Field trials from Africa are still hard to find, which is a good reason to weigh and write down what we pick.',
          'I did not do that well enough. The garden at Kraaibosch fed a course of thirteen people in December 2021, and beyond that I have no harvest records to show you. I can tell you it was beautiful, and that we ate from it.'
        ],
        figures: [
          { img: banana, alt: 'A purple banana flower hanging in the sun', caption: 'First bananas at Kraaibosch, July 2023.' },
          { img: layers, alt: 'Rows of vegetables between young trees and bananas in low sun', caption: 'Vegetables under trees in Kiambu, Kenya, where growers are teaching me a great deal.' }
        ]
      },
      {
        id: 'who-will-tend-it', title: 'Who will tend it in year five?',
        body: [
          'This is the question I wish I had asked first. A young food forest needs somebody nearly every week, to water, weed, prune and pick. After my time at Kraaibosch the planting had no steady hand, and by 2024 the wattles had come back into it.',
          'People sometimes describe a food forest as a garden that looks after itself. It does get easier, once the canopy closes. The first three years ask the most, in hours and in money, and they come before most of the fruit. So plan the person along with the plants.'
        ]
      }
    ],
    learned: {
      title: 'What I would do next time',
      items: [
        { title: 'Shelter first, fruit second', text: 'Windbreak, water, soil and pioneers. Then the trees you dream about.' },
        { title: 'Plant food for this season too', text: 'Vegetables between the rows give people a reason to come back while the trees are small.' },
        { title: 'Prune with purpose', text: 'Every branch you cut can become mulch where it falls. Learn this by hand, beside someone who knows it.' },
        { title: 'Start with a size you can walk every day', text: 'Let it grow outward from the kitchen door.' },
        { title: 'Weigh the harvest', text: 'A hanging scale and a notebook. In five years it could be the most useful thing in the garden.' },
        { title: 'Name the steward before you plant', text: 'Agree who cares for it, how they are supported, and who comes after them.' }
      ]
    },
    open: 'Who will eat from the trees we plant this year, and how do we help them to know the story?',
    sources: [
      ['My own notes and planting records from Lithos and Kraaibosch, 2015 to 2023.'],
      ['Fifteen years of cacao and agroforestry in Bolivia: Rüegg and others, 2025, Agronomy for Sustainable Development', 'https://link.springer.com/article/10.1007/s13593-025-01073-8'],
      ['The Chagga gardens of Kilimanjaro: Hemp, 2006', 'https://www.doi.org/10.1007/978-1-4020-5208-8_9']
    ],
    projects: ['kraaibosch', 'lithos', 'syntropic-agroforestry'], threads: ['syntropic-agroforestry', 'ecological-design']
  },
  {
    slug: 'tree-nurseries-and-seed', title: 'Tree nurseries and seed',
    photo: { img: seedTrays, alt: 'Trays of seedlings on a long bench made of wine barrels, inside a shade cloth nursery at Lithos', focus: '60% 60%' },
    lead: 'Every forest I have helped to plant was first a row of small pots that somebody watered.',
    opening: {
      title: 'Benches on old wine barrels',
      body: [
        'We built the nursery at Lithos in six weeks, in the spring of 2015: a timber frame, a shade net, and long benches resting on old wine barrels. It stood close to the house, because a nursery wants to be looked at every day. By 2017 there were about 1,700 trees in it, and thousands of cuttings.',
        'When my time on the farm ended, the trees could travel, and I have always loved that about a nursery. Sixty-six of them came with me to Kraaibosch in January 2019, and about a thousand plants followed that year. A forest can begin again from the back of a truck.'
      ]
    },
    sections: [
      {
        id: 'seed-or-cutting', title: 'Seed or cutting?',
        body: [
          'A cutting is a copy. It grows into the same plant it was taken from, which is just what you want from a good fig or a lavender. Five hundred cuttings from one tree are still one tree, though, with the same strengths and the same weaknesses.',
          'Every seed is new. For a forest that has to live through droughts and fires we have not met yet, that variety matters. So for restoration I would choose seed, gathered a little at a time from many parents. The international guidance for wild seed asks for fifty or more where there are that many.',
          'Write down where it came from. A tree can be indigenous to South Africa and still be a stranger to your valley. A place, a date and the name of the plant, on a label that will last, are worth more than they look.'
        ]
      },
      {
        id: 'simple-nursery', title: 'How do you run a small nursery?',
        body: ['These are the habits I would pass on.'],
        steps: [
          ['Put it on your daily path', 'Near the house and the tap, with morning sun and some shelter in the afternoon.'],
          ['Mix simply', 'For seed, equal parts of sifted compost and coarse sand. For cuttings, about one part compost to three of sand.'],
          ['Water every day, and look while you do it', 'Most problems are small when you first see them.'],
          ['Label everything', 'Species, source and date. You will not remember.'],
          ['Move plants on in time', 'Pot them up before the roots start to circle, because a tree can carry that knot for life.'],
          ['Toughen them slowly', 'Give young trees three to four weeks of more sun and less water before they go out to the field.']
        ]
      },
      {
        id: 'saving-seed', title: 'How do you start saving seed?',
        body: [
          'Start in the vegetable garden, with beans, peas, lettuce and tomatoes. They mostly pollinate themselves, so the children look like the parents. Mark your best plants early, before somebody eats them. Let the seed ripen well past the point where you would pick it, dry it in the shade, and keep it cool, dark and labelled.',
          'Squash and pumpkin cross easily with their relatives. If a home-saved one tastes bitter, spit it out and throw it away, because the bitterness is a poison.',
          'I have taught seed saving because it lowers the cost, and because it gives people back something that is theirs. A handful of seed is next year, held in your palm. It belongs to whoever has saved it, and it is very easy to give away.'
        ],
        figures: [
          { img: nurseryFrame, alt: 'A timber frame, ladders and spades on cleared ground beside a dry stone wall, with vines and pines behind', caption: 'The nursery going up at Lithos, September 2015.' },
          { img: seedHand, alt: 'An open hand holding mixed seed for sowing at Kraaibosch', caption: 'Mixed seed at Kraaibosch.' }
        ]
      },
      {
        id: 'many-growers', title: 'When a whole community grows the forest',
        body: [
          'At Platbos, seedlings that come up on the forest floor are gathered, raised in a small nursery for two years, and planted back nearby. The forest supplies its own children, and people carry them through the hard part.',
          'Around Hogsback, the Cape Parrot Project works with more than forty local growers. They raise indigenous trees at home or in shared nurseries, and the project buys them back and plants them. Greenpop supports this work. In 2025, forty-eight growers raised 3,000 trees for one planting.',
          'I have come to think of a nursery as three things at once: a supply of trees, a school, and somebody’s work all year round. It is also fragile. If the only customer is the project that built it, it can end when the project does.'
        ]
      }
    ],
    learned: {
      title: 'What the nursery taught me',
      items: [
        { title: 'Expect to lose many', text: 'In a trial of about a thousand cuttings in 2021, one in four took root. Plan your numbers with that in mind.' },
        { title: 'Count what lives in the field', text: 'I counted pots carefully, and for years I did not count what survived after planting.' },
        { title: 'Check the invasive list', text: 'I once grew poplars. Look up every species before you raise it, and again a few years later.' },
        { title: 'Grow for a place', text: 'Know where each tree is going before you sow it, and gather seed close to there.' },
        { title: 'Find a second customer', text: 'A nursery with several buyers has a better chance of outliving its first grant.' }
      ]
    },
    open: 'What would it take for every valley to have someone who knows its seeds by name?',
    sources: [
      ['My own nursery records from Lithos and Kraaibosch, 2015 to 2022, and Greenpop’s records from Platbos and Hogsback.'],
      ['Gathering wild seed: International Standards for Native Seeds in Ecological Restoration, 2020, Restoration Ecology', 'https://espace.curtin.edu.au/handle/20.500.11937/80991']
    ],
    projects: ['lithos', 'forests-for-life', 'uilenkraal'], threads: ['landscape-restoration', 'ecological-design']
  },
  {
    slug: 'learning-centres', title: 'Learning centres and BioHubs',
    photo: { img: settlement, alt: 'Pachamama at Kraaibosch from the air: a few homes, gardens, a nursery and paths in a clearing, with forest all around', focus: '45% 60%' },
    lead: 'A place where the work is the classroom, and where a whole landscape can come to learn from itself.',
    opening: {
      title: 'Morning circle, half past eight',
      body: [
        'At Pachamama, in Kraaibosch, the day began with a circle. We tuned in, said how we were, and shared out the work. Then people went off to the nursery, the sawmill, the planting or the kitchen. The hope was always that someone who had never held a spade would soon be showing the next person how to plant a tree.',
        'About fifty volunteers came through in 2021 and about forty in 2022. We held two permaculture design courses, with thirty-one graduates, and a weekend on ecovillage design with nine local project leaders. We called it a living learning centre, for hearts, heads and hands. The land needed people, and the people needed somewhere to learn.'
      ]
    },
    sections: [
      {
        id: 'what-is-a-biohub', title: 'What is a BioHub?',
        body: [
          'A BioHub is a real place, such as a farm, a campus or a community centre, that exists to help the whole region around it recover. People use the word in several ways. I follow a 2026 study of 152 of these places in 44 countries. It used three tests, and a place had to pass all of them.',
          'I use the word beside an older one, bioregional learning centre. The learning centre is the living community of people and practice. The BioHub is its home on the ground.'
        ],
        steps: [
          ['It has a home', 'Ground to stand on, where the work can be seen, touched and tasted.'],
          ['It looks outward', 'It measures itself by what changes beyond its own fence. Many beautiful farms and ecovillages stop at the gate.'],
          ['It connects', 'It brings together people who would not otherwise meet: farmers, schools, scientists, elders, councils and businesses.']
        ]
      },
      {
        id: 'what-happens-there', title: 'What happens in one?',
        body: [
          'You can taste what the land grows. You can learn to graft a tree, read a river or run a meeting. There is a nursery, a kitchen, a room big enough for a difficult conversation, and somewhere to keep what the place has learned so that it is not lost when someone leaves.',
          'Each one should look like where it is. One landscape needs a seed bank and a sawmill. Another needs a clinic garden and a stage. I would spend the first months listening to what people there already care about, and to what they are already doing about it.',
          'How long people stay matters as well. A day can inspire you. A season, with its mistakes and its washing up, is more likely to change how you live.'
        ],
        diagrams: ['hub']
      },
      {
        id: 'five-jobs', title: 'What is it for?',
        body: ['For a whole bioregion, I think of a learning centre as having five jobs. It brings people together and weaves their work. It does not own it.'],
        steps: [
          ['Show', 'Try restoration on real ground, where people can walk through it.'],
          ['Teach', 'Short courses, long stays, school visits and plenty of practice.'],
          ['Open doors', 'Help people from practice into green skills and paid work.'],
          ['Remember', 'Look after the shared knowledge of the place, on terms its people set.'],
          ['Hold together', 'Keep the many projects in touch, so that they add up.']
        ]
      },
      {
        id: 'how-one-begins', title: 'How does one begin?',
        body: [
          'Usually with something small that people already care about. Osa Conservation in Costa Rica began in 2003 with a few people watching over sea turtle nests on one beach. Today its work reaches across a whole peninsula.',
          'So I would look for the energy that is already there: a river people miss, a craft, a school garden, a group of farmers who meet anyway. Begin with that, do it well, and let the next need show itself. The study found no centre that had stayed with only one kind of work.',
          'If you come from outside, as I often do, the first months are for listening. The writer Tyson Yunkaporta gives the order in his book Sand Talk: respect, connect and reflect, and only then direct.'
        ]
      },
      {
        id: 'what-went-wrong', title: 'What I would do differently',
        body: [
          'In 2022 we held no courses at all. Too much of the centre rested on me. When my time ran short the teaching stopped, and the income from it stopped too.',
          'The study found the same pattern elsewhere. Money is the obstacle people name most often, above all for the quiet work of holding everyone together. Funders will often pay for a project and not for the person who makes the tea and keeps the peace. And it takes about five years for a community to be ready to carry a centre as its own, which is longer than most grants.',
          'I carry that number with me now. If we cannot see a way to five years, then it may be kinder to begin smaller.'
        ]
      },
      {
        id: 'a-network', title: 'A network across Africa',
        body: [
          'What I would love to help grow is a network of these places across Southern and East Africa. Each would be rooted in its own landscape and language. They would teach one another, share what they measure, and stand together when they look for support.',
          'It is early. There are places I admire and conversations I am grateful for, and nobody has it all worked out. If you are holding a place like this, I would love to hear what you are learning.'
        ]
      }
    ],
    learned: {
      title: 'If you are starting one',
      items: [
        { title: 'Listen before you build', text: 'Find out what people already gather around. The centre can grow from there.' },
        { title: 'Pay the person who weaves', text: 'Somebody has to hold the relationships. Put them in the budget from the first year.' },
        { title: 'Share the load early', text: 'Have at least two people who can open the gate, teach the course and read the accounts.' },
        { title: 'Treat volunteers as learners', text: 'Give each one a plan, someone to learn from and a proper ending. We kept to five hours of work a day.' },
        { title: 'Show something in two years', text: 'A garden, a course, a first few jobs. People need to see it to believe in the next three.' },
        { title: 'Keep the rhythm', text: 'A short circle at the start of the day, and a longer one each week to hear how people are.' }
      ]
    },
    open: 'What would the place you live in teach, if it had a school of its own?',
    sources: [
      ['My own records from the living learning centre at Pachamama, 2020 to 2022.'],
      ['BioHubs: A Pathway to Regional Resilience, by Gladek, Joury, Beilharz, Roland and Michaelsen, 2026. It is a study by practitioners and is not peer reviewed', 'https://www.biohub.earth/']
    ],
    projects: ['kraaibosch', 'mulanje', 'syntropic-agroforestry'], threads: ['bioregional-strategy', 'ecovillage-design']
  },
  {
    slug: 'knowledge-commons', title: 'The knowledge commons',
    photo: { img: mapsTable, alt: 'Chris Nash writing on a flipchart at a workshop: research and data, with lines to economic and climate', focus: '40% 40%' },
    lead: 'What a landscape knows about itself, gathered with care and looked after by the people it belongs to.',
    opening: {
      title: 'A thesis nobody read',
      body: [
        'When we begin a baseline, the first weeks go into finding what is already known. There is usually more than anyone expects. It might be a student who once counted the fish, a farmer who writes down the rain every morning, or a grandmother who knows where the spring used to be.',
        'Very little of it has ever been in the same room. And when a project ends, a good part can leave in somebody’s laptop. I have come to think that keeping this knowledge together, and close to home, is restoration work too.'
      ]
    },
    sections: [
      {
        id: 'what-is-it', title: 'What is a knowledge commons?',
        body: [
          'A commons is something people share and look after together, like a grazing field or a spring. A knowledge commons does the same for what is known about a place. It needs three things.',
          'A folder of reports is only the middle one. Without the people and the agreements, it soon goes stale.'
        ],
        steps: [
          ['A community', 'People who use it, add to it and answer for it.'],
          ['Something held together', 'Maps, counts, stories, recordings, plans, and the honest gaps between them.'],
          ['Agreements', 'Who may add, who may see, who decides, and how a mistake is put right.']
        ]
      },
      {
        id: 'who-decides', title: 'Who decides what is shared?',
        body: [
          'The people whose knowledge it is. They choose what is open to everyone, what stays with a few, and what is never written down. Burial grounds, sacred places and the homes of the rarest plants stay off our public maps.',
          'We also have to be honest about limits. Someone can change their mind, and we can stop sharing from that day. We cannot call back a copy that has already travelled. So the careful conversation comes first, and the recording comes after it.',
          'The method can travel from one landscape to the next. The knowledge stays home unless it is invited out.'
        ]
      },
      {
        id: 'an-example', title: 'What could one look like?',
        body: [
          'The baseline for the Uilenkraal valley is the nearest thing we have to a first deposit. It holds maps, readings and the story of the valley in one place. Each finding says where it came from and how sure we are of it. At the end is a list of questions a desk cannot answer, with a note of who might know.',
          'It is not yet a commons. The people of the valley still have to read it, correct it and decide what they want to do with it. That is the part I look forward to.'
        ],
        figures: [
          { img: baselineScreen, alt: 'The Uilenkraal bioregional baseline on screen, with a relief map of the catchment, its rivers, wetlands and farmed ground, and a side bar listing seven dimensions', caption: 'The Uilenkraal baseline, December 2026. Open it larger, or see its wheel of assets and risks on the nature tech page.', credit: 'Greenpop', zoom: true }
        ],
        link: ['Explore the wheel and the maps', '/threads/nature-tech/#baseline']
      },
      {
        id: 'keeping-it-alive', title: 'How does it stay alive?',
        body: [
          'Elinor Ostrom spent her life studying people who share forests, fisheries and water, and who manage it well for generations. She found that they set clear edges, make their own rules, keep an eye on things themselves and settle quarrels early. I think a store of knowledge needs the same.',
          'It also needs a person. Somebody has to answer the message, fix the broken link and visit the elder who does not use a phone. That job belongs in the budget.',
          'The tools can be simple. Ours are plain text notes that link to one another, and maps. AI helps us search them and find the gaps, and it only sees what people have agreed to share with it.'
        ],
        link: ['How I set up these systems', '/work-with-me/ai-operating-systems/']
      }
    ],
    learned: {
      title: 'If you are starting one',
      items: [
        { title: 'Begin with a question', text: 'Ask what people wish they knew about their place. Gather around that.' },
        { title: 'Agree the terms first', text: 'Who owns this, who may see it, and how to take it back. Do it before the first recording.' },
        { title: 'Say where it came from', text: 'Every note names its source and how sure you are.' },
        { title: 'Keep the gaps in view', text: 'A list of what nobody knows yet is one of the most useful pages.' },
        { title: 'Give it back', text: 'Print it, read it aloud, translate it. People should meet their own knowledge again.' },
        { title: 'Name a keeper', text: 'One person with time for it, and a second who can step in.' }
      ]
    },
    open: 'Who in your valley holds something that should not be lost, and has anyone asked them?',
    sources: [
      ['My own practice with Greenpop’s bioregional baselines and shared knowledge base, 2025 to 2026.'],
      ['Governing the Commons, by Elinor Ostrom, Cambridge University Press, 1990.'],
      ['The knowledge commons work of r3.0, which describes a commons as a community, a body of shared wealth and a set of agreements', 'https://www.r3-0.org/knowledge-commons/']
    ],
    projects: ['uilenkraal', 'mulanje'], threads: ['bioregional-strategy', 'nature-tech']
  },
  {
    slug: 'bioregional-financing', title: 'Bioregional financing facilities',
    photo: { img: mountainPool, alt: 'A clear green pool below a waterfall on Mount Mulanje, with sunlight moving on the rocks under the water', focus: '50% 70%' },
    lead: 'How money could come to belong to a place, and stay long enough to do some good.',
    opening: {
      title: 'When the grant ends',
      body: [
        'At Pachamama I learned how quickly good work goes quiet when the income stops. It is a common story. A project goes well, the young trees are just beginning to hold their own, and the funding comes to an end. The team moves on, and the land goes back to waiting.',
        'A forest takes decades, and most grants last a few years. So I have been asking what it would look like for the money to be as patient, and as rooted, as the work.'
      ]
    },
    sections: [
      {
        id: 'what-is-it', title: 'What is a bioregional financing facility?',
        body: [
          'It is an institution that belongs to a place. It gathers different kinds of money around the whole family of projects there, and the people who live there have a real say in where it goes. The idea comes from Samantha Power and Leon Seefeld of the BioFi Project. Their 2024 book, Bioregional Financing Facilities, sets it out, and it is free to download.',
          'One wetland or one food forest is rarely big enough to finance alone. Together with the farms, the nursery and the water they protect, they can be.'
        ],
        diagrams: ['money']
      },
      {
        id: 'four-kinds', title: 'Does it have to be a bank?',
        body: ['No. The book describes four forms, and a place can begin with the simplest. They can build on one another as projects grow stronger.'],
        diagrams: ['ladder']
      },
      {
        id: 'what-africa-knows', title: 'What does Africa already know about this?',
        body: [
          'A good deal. Conservation trust funds have been at work here for decades, and one of them looks after Mount Mulanje. A 2022 evaluation of eight such funds, six of them African, found them well run and short of capital. Good governance alone did not fill the pot.',
          'Near Cape Town, a water fund grew out of the drought years. Those who depend on the water help to pay for clearing thirsty invasive trees in the mountains it comes from. It is one of the clearest examples I know of a city and its catchment looking after each other.',
          'I have not yet found a full bioregional financing facility running on this continent. There may be one I have missed. Either way, anything new should begin by learning from the people who have been doing this for years.'
        ]
      },
      {
        id: 'what-comes-first', title: 'What has to come first?', linked: true,
        body: ['People building these elsewhere say the hard part is being ready. The authors of the book warn that money which arrives before trust can do harm that is difficult to undo. So this is what I would look for.'],
        steps: [
          ['Trust', 'People who have worked together, disagreed, and stayed in the room.'],
          ['A shared picture', 'A bioregional baseline, a knowledge commons and good data, open to everyone who lives there.'],
          ['A shared strategy', 'Where the place wants to go, agreed by the people it belongs to.'],
          ['Real projects', 'A few that are already working, and can use money well.'],
          ['Clear rules', 'Who decides, who benefits, and how the accounts are shown to everyone.'],
          ['Honest measuring', 'A simple way to tell whether the land and the people are better for it.']
        ]
      },
      {
        id: 'worries', title: 'What worries me about it',
        body: [
          'Money has its own habits. Critics of this idea warn that it could turn living places into something to be bought and sold, with better words on the label. I think they are right to keep saying so.',
          'So the people of the place need to hold the pen, and to be able to say no. Some things should stay outside the market altogether. And sometimes a village savings group, or neighbours sharing a tractor, will do more than a fund.'
        ]
      }
    ],
    learned: {
      title: 'Questions I would ask first',
      items: [
        { title: 'Who already moves money here?', text: 'Savings groups, co-operatives, water users, the council. Begin with them.' },
        { title: 'Who depends on this land?', text: 'Those downstream may have good reason to help pay for what happens upstream.' },
        { title: 'Who decides?', text: 'If the answer is people far away, it is an ordinary fund.' },
        { title: 'What stays here?', text: 'Look at wages, skills, ownership and what is bought locally.' },
        { title: 'What would we never sell?', text: 'Agree on it early, and write it down.' },
        { title: 'Who does the weaving?', text: 'Pay for the meetings, the phone calls and the lifts as well as the trees.' }
      ]
    },
    open: 'What would change in your valley if the money stayed as long as the trees need it to?',
    sources: [
      ['Bioregional Financing Facilities: Reimagining Finance to Regenerate Our Planet, by Samantha Power and Leon Seefeld, 2024', 'https://www.bfi.org/programs/bfi-design-lab/the-biofi-project/'],
      ['An evaluation of eight conservation trust funds by the French development agency AFD and the French environment facility FFEM, December 2022.'],
      ['The Greater Cape Town Water Fund, published studies, 2018 to 2024.'],
      ['Notes on this subject gathered for Greenpop in October 2026, including our own search for examples in Africa.']
    ],
    projects: ['mulanje', 'uilenkraal'], threads: ['bioregional-strategy', 'landscape-restoration'],
    offer: ['Compare notes with me', '/work-with-me/consulting-with-greenpop/']
  },
  {
    slug: 'theory-u', title: 'Theory U',
    photo: { img: facilitating, alt: 'Chris Nash speaking beside a flip chart with two handwritten lists, in a bright wooden room', focus: '50% 30%' },
    lead: 'A way for a group to slow down, listen to what a place and its people are asking for, and then try something small together.',
    opening: {
      title: 'A quarter of an hour of silence',
      body: [
        'In July 2026 I opened a new agroforestry project in Limuru, above Nairobi. Twenty-eight people came, from nineteen organisations. Before we planned anything we walked into the garden, each person alone and without speaking, for a quarter of an hour. Then we talked in pairs, and only after that as a whole group.',
        'I do not think we would have had the same conversation if we had gone straight to the table. That short walk is Theory U as I use it. I trained in it with Ubuntu.Lab, between 2024 and 2025, in a programme that met in local groups across Africa and taught the method through an African lens.'
      ]
    },
    sections: [
      {
        id: 'what-is-theory-u', title: 'What is Theory U?',
        body: [
          'Theory U is a way of leading change that Otto Scharmer and colleagues developed at MIT. Most plans take the past and stretch it forward. This one asks a group to pause first, and to pay attention to what wants to begin. It is drawn as a U because the group goes down one side, rests at the bottom, and comes up the other.',
          'Scharmer calls the five parts of the journey movements, and the names in the drawing are Scharmer’s own. The first, co-initiating, begins like this: “Stop and listen to others and to what life calls you to do.” Scharmer’s own summary, linked at the foot of this page, takes you through all five.'
        ],
        diagrams: ['u']
      },
      {
        id: 'from-the-future', title: 'Starting from the future',
        body: [
          'What I love most about Theory U is where it lets you begin. One way of thinking runs from the past to the future. It looks for patterns, finds the problem and tries to solve it. The other runs from the future back to the present. It is creative and imaginative. You connect with the future you would most love to see, and then design the pathway back from there.',
          'I feel a lot more inspired and passionate when I work from that place. The first way can turn into endless problem solving, with stress and worry underneath: if I don’t fix this, something bad is going to happen.'
        ],
        diagrams: ['two-ways']
      },
      {
        id: 'behind-it', title: 'The work behind it, in more technical terms',
        body: [
          'Several people have studied this, each from their own side. The ideas and their names are theirs, and the short descriptions are mine.',
          'They are not all the same thing. Scharmer’s practice listens for a future, and backcasting designs the way back from one. In a vision workshop I use them one after the other.'
        ],
        steps: [
          ['Learning from the emerging future', 'Otto Scharmer describes two sources of learning. One is past experience, which most of our methods are built on. The other is the future as it emerges. When a challenge is new, the first is not enough by itself.'],
          ['Creative tension', 'Peter Senge, 1990, building on Robert Fritz. In problem solving, the energy comes from wanting to get away from something. In creative tension it comes from the vision, held next to an honest picture of how things are now.'],
          ['Backcasting', 'John B. Robinson, 1982. A forecast carries today’s trends forward. Backcasting describes a future you want, and works back step by step to see how it could be reached from here.'],
          ['Mental contrasting', 'Gabriele Oettingen, and a useful caution. Only dreaming about a good future can lower the effort people make. Picturing it, then the obstacles in the way, and then a plan for them, helps. A review of 21 studies in 2021 found a small to medium effect.']
        ]
      },
      {
        id: 'four-ways-of-listening', title: 'Four ways of listening',
        body: ['If you take only one thing from Theory U, take this. The names are Scharmer’s, and the lines under them are how I explain them to a group. You can name the four at the start of a day, and invite people to try the last two.'],
        steps: [
          ['Downloading', 'I am waiting for my turn, and collecting reasons that I am right.'],
          ['Factual listening', 'I notice something that does not fit what I believed.'],
          ['Empathic listening', 'For a moment I see it through your eyes, and it surprises me.'],
          ['Generative listening', 'The room goes quiet. Something is being said that belongs to all of us.']
        ]
      },
      {
        id: 'on-the-land', title: 'Why it belongs on the land',
        body: [
          'Permaculture asks us to observe before we design. Theory U asks the same, and adds the person who is doing the observing. What am I bringing into this valley? What have I already decided?',
          'So before a design meeting, walk the site in silence with the people who will live with the result. Say only what you saw. If there is time, leave a night in between, and design in the morning.',
          'It sits easily beside older ways of meeting. Many communities I have worked with already know how to sit in a circle, let the elders and the young ones speak, and wait until something is clear. I try to remember who taught whom.'
        ]
      },
      {
        id: 'limits', title: 'Where it falls short',
        body: [
          'A half day will not transform anyone, and I say so at the beginning. What it can do is open a door, and move a group from defending to listening. That is already a good day.',
          'It has its critics. The sociologist Stefan Kühl argues that Theory U can cover real conflicts of interest with a warm feeling of shared vision. I think that is a fair warning. In a landscape, a farmer, a funder and a family without title to their land do not want the same thing just because they walked together.',
          'So I try to name the tensions out loud, and to ask the quiet people first. I also try to notice when “what wants to emerge” sounds suspiciously like what I wanted anyway. And it does not replace a budget, or a soil test.'
        ]
      }
    ],
    learned: {
      title: 'If you want to try it this week',
      items: [
        { title: 'Begin with a check-in', text: 'One sentence each on how you are arriving. Anyone may pass.' },
        { title: 'Ask a question people can feel', text: 'I like this one: what does the world you want to leave your grandchildren look like?' },
        { title: 'Walk alone, then in pairs', text: 'Fifteen minutes of silence, then a conversation with one other person, then the whole circle.' },
        { title: 'Name one tension', text: 'Say the thing people are walking around. The room usually breathes out.' },
        { title: 'Leave with something small', text: 'One trial, one name beside it, and a date to come back and look.' }
      ]
    },
    open: 'What might we hear, if the river and the forest were part of the circle too?',
    sources: [
      ['My own workshops, and my training with Ubuntu.Lab, 2024 to 2025.'],
      ['The five movements and the quotation: C. Otto Scharmer, Addressing the Blind Spot of Our Time, an executive summary of Theory U: Leading from the Future as It Emerges, Society for Organizational Learning, 2007', 'https://mitsloan.mit.edu/shared/ods/documents?PublicationDocumentID=10093'],
      ['The four kinds of listening: C. Otto Scharmer, Leading from the Future, The Systems Thinker', 'https://thesystemsthinker.com/leading-from-the-future-a-new-social-technology-for-our-times/'],
      ['Two sources of learning: Otto Scharmer, from an excerpt of Theory U, quoted by Eugene Eric Kim, 2007', 'https://eekim.com/2007/04/otto-scharmers-theory-u/'],
      ['Creative tension: Peter M. Senge, The Leader’s New Work: Building Learning Organizations, MIT Sloan Management Review, 1990', 'https://sloanreview.mit.edu/?p=2600'],
      ['Backcasting, and John B. Robinson’s part in it: Wikipedia', 'https://en.wikipedia.org/wiki/Backcasting'],
      ['Mental contrasting: Wang, Wang and Gai, Frontiers in Psychology, 2021', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8149892'],
      ['Tools and courses: the u-school, by the Presencing Institute', 'https://www.u-school.org/'],
      ['A critical view: Stefan Kühl, 2020, The Blind Spots in Theory U, Journal of Change Management', 'https://core.ac.uk/download/288492175.pdf']
    ],
    projects: ['syntropic-agroforestry', 'mulanje'], threads: ['regenerative-leadership', 'ecovillage-design'],
    offer: ['Ask me to hold the room for your group', '/work-with-me/facilitation/']
  }
];

/** The topics that a thread or a project leads to. */
export const topicsFor = (slug: string) => topics.filter((t) => t.threads.includes(slug) || t.projects.includes(slug));
