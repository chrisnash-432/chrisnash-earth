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
import terraces from '../assets/reels/lit-terraces.jpg';
import medicineBeds from '../assets/reels/hgz-indoni.jpg';
import lithosGarden from '../assets/reels/lit-garden-2017.jpg';
import facilitating from '../assets/photos/saca-facilitating.jpg';
import harvest from '../assets/reels/lit-harvest.jpg';
import lavender from '../assets/reels/lavender-hill-garden.jpg';
import cityFarm from '../assets/reels/hgz-durban-farm.jpg';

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
          'Living soil is minerals, water and air, held together by organic matter and by the creatures that feed on it. Plants help to make it. They turn sunlight into sugars and let some of those sugars out through their roots. Bacteria and fungi gather there to feed, and minerals and water come back to the plant. That narrow zone around the root is called the rhizosphere, and a good deal of a soil’s trade happens there.',
          'When those small lives end, some of what is left binds to the surfaces of clay and silt. Soil scientists call this mineral-associated organic matter, and it can last for decades, and sometimes for centuries. The other pool is particulate organic matter, the loose fragments of leaf and root, which turn over much faster and are easily lost when the ground is disturbed. The first stores carbon. The second feeds the life that makes the first.',
          'A good part of that long-lived carbon is necromass, the remains of microbes. I love that thought, that the ground is partly made of everyone who has lived in it.',
          'Sandy soils, like many around the Cape, have little clay and silt, so there is less mineral surface for carbon and nutrients to bind to. More of what you add stays in the loose pool, and has to be topped up. Some of these sands turn water repellent when they dry, because waxes from plants coat the grains. They need covering, and they need patience.'
        ]
      },
      {
        id: 'compost-heap', title: 'How do you make a compost heap?',
        body: ['This is how I teach it. My own notes from 2017 asked for a richer mix, at 20 parts carbon to one of nitrogen. That is too rich, and the heap loses its goodness to the air as smell. I have changed it here.'],
        steps: [
          ['Gather brown and green', 'Straw, dry leaves and woodchip carry the carbon. Kitchen scraps, fresh cuttings and manure carry the nitrogen. Aim for 25 to 30 parts carbon to one part nitrogen, which usually means much more brown than green.'],
          ['Build it big enough to warm up', 'At least a metre wide, a metre deep and a metre high, in layers, wetting each one as you go. Much smaller than that, and it loses heat faster than the microbes can make it.'],
          ['Keep it damp', 'Between 50 and 60 percent moisture, which feels like a sponge you have just wrung out. A sour smell means the heap has gone anaerobic, and it needs air.'],
          ['Turn it, or wait', 'For a hot heap, leave it four days, then turn it every second day for about eighteen days. For a cold one, leave it alone for three to six months.'],
          ['Use it with care', 'The hot, thermophilic phase only deals with pathogens when the whole heap gets hot enough for long enough: 55 degrees or more over fifteen days, with at least five turnings. Keep fresh manure and cold manure compost away from salad beds.']
        ]
      },
      {
        id: 'feeding-the-ground', title: 'How do you feed ground you already have?',
        body: [
          'Three things do most of the work: something growing, something covering, and something being returned. Living roots feed the soil from below. Mulch shades it and slows the rain. Prunings, leaves and compost go back on top.',
          'For a new bed I like to leave the spade in the shed. Digging breaks up the aggregates and the fungal threads that give a soil its structure, and it speeds up the loss of organic matter. Lay down cardboard, then twigs, manure or kitchen scraps, straw, compost and a last layer of mulch. Open a pocket in the mulch and plant into soil. Ask first whether the hay or manure was ever sprayed, because some herbicides, such as clopyralid and aminopyralid, can come through a compost heap and still harm your beans and tomatoes.',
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
          'Did it heal the soil? I would love to say so. We measured infiltration, how fast water sinks in, at eighteen points in 2021, and went back in early 2023. Eight were faster, six were slower, and the rest were the same or could not be compared. So I can tell you what we did, and I am still learning what it did.'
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
          'Some landscapes are rich because their soil is poor. Fynbos is one of them. Its plants are made for lean, sandy ground, and extra food mostly helps the weeds and grasses that crowd them out.',
          'Proteas show it well. They grow cluster roots, dense brushes of fine rootlets that can draw phosphorus out of ground where there is almost none. Some species cannot turn that uptake down, so in a phosphorus-rich soil it builds up in the plant and harms it. So I keep compost for gardens, farms and land that has already been changed, and leave wild fynbos and wetlands as they are.'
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
        { title: 'Test before you begin', text: 'I never had the soil at Lithos tested. Texture, pH, organic carbon and nutrients from a laboratory, and infiltration timed in the field, would have told me so much more.' }
      ]
    },
    open: 'How would we farm, and how would we live, if we met the soil as a community we belong to?',
    sources: [
      ['My own notes and records from Lithos, 2014 to 2018, and Pachamama at Kraaibosch, 2019 to 2023.'],
      ['Compost mix, heat and turning: University of Illinois Extension', 'https://extension.illinois.edu/livestock/manure-composting'],
      ['Microbes and soil carbon: Sokol and others, 2022, Nature Reviews Microbiology', 'https://link.springer.com/article/10.1038/s41579-022-00695-z'],
      ['The two pools of organic matter: Cotrufo and Lavallee, 2022, Advances in Agronomy', 'https://desertblooms.nmsu.edu/documents/Cotrufo_2022_SOM-formation-persistence%2C-and-functioning.pdf'],
      ['Cape proteas and phosphorus: Harris, 2006, thesis, University of Cape Town', 'https://open.uct.ac.za/handle/11427/26186'],
      ['Herbicides that survive composting: University of Vermont, 2024', 'https://www.uvm.edu/d10-files/documents/2024-10/PersistentHerbicidesFlyer.pdf'],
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
          'In the language of the circular economy this is a cascade. Biomass is made into a product, used, and used again as material or energy. Most cascades end in a boiler. In this one the last step is soil, and the nutrients and carbon that reach it start the next round of growth.',
          'The vision, as I wrote it in 2019, was “a holistic and circular system in which the full potential of the energy stored in organic matter is realised”. I hoped it would create economic value, build a healthy and balanced soil ecology, strengthen food security, store carbon, and bring indigenous landscapes back.',
          'Raw woodchip is worth very little. Compost made from that woodchip is worth more, and a tree raised in that compost is worth more again. The further along the chain the matter travels, the more value and energy density it holds.',
          'The paper calls it a service to product model. Clearing, firebreaks and chipping are sold first, as services. They bring in cash early, and the feedstock arrives at little or no cost. That income then helps to set up the secondary and tertiary stages, which cost more to build and are worth more.'
        ],
        diagrams: ['chain']
      },
      {
        id: 'the-stages', title: 'What happens at each stage?',
        body: ['Each stage feeds the next. A project can stop at any of them, and still be better off than with a bonfire. Working across all of them is what gives it flexibility: when one product sells slowly, the same wood can take another path.'],
        steps: [
          ['Primary processes: clearing and sorting', 'Invasive trees are felled and sorted by what they are good for. Straight trunks are kept as logs. Thinner wood is chopped for firewood. Branches go through the chipper, and what cannot be chipped, such as half-burnt wood after a fire, is charred by pyrolysis, with very little oxygen. Logs, firewood, woodchip and raw char carry the least value in the chain, but they can be sold quickly, and everything later depends on them.'],
          ['Secondary processes: transforming', 'The logs are milled into beams and planks, and stacked to dry. Woodchip is composted, together with manure, kitchen scraps and char, and the char becomes biochar on the way. Worms make vermicompost, and coarse chip becomes mulch. Woodchip can also grow mushrooms, which on paper was the most valuable step of all.'],
          ['Tertiary processes: growing and making', 'The compost feeds a nursery, which raises trees, herbs and food plants. It feeds gardens and agroforestry, which feed people. The planks go to the carpentry workshop, and become buildings and furniture. The paper also had room for teas, tinctures and soaps from the herb garden. These are the most valuable things in the chain, and they need the most skill and care.'],
          ['Reinvestment: back to the land', 'Young trees go into the ground where the invasive ones stood, with mulch and compost around them. Income from the other stages helps to pay for the next piece of clearing.'],
          ['Alongside: services', 'Clearing, chipping, firebreaks and landscaping can be offered to neighbours. Courses, volunteers and visitors bring in people who learn by doing the work, and they bring income too.']
        ]
      },
      {
        id: 'woodchip-to-compost', title: 'How does woodchip become compost?',
        body: [
          'Slowly, if you leave it to itself. Microbes work best when a heap starts near 30 parts carbon to 1 part nitrogen by weight, and wood chips sit somewhere between 100 and 500 to 1. Manure and kitchen scraps supply the missing nitrogen. As the heap matures, about two thirds of the carbon leaves as carbon dioxide, and the ratio settles at around 10 to 15 to 1.',
          'A well-built heap passes through a thermophilic phase, between about 40 and 60 °C, and then a slower curing phase. It wants 50 to 60 percent moisture and enough air in the pores. Holding it above 55 °C for part of the hot phase is what brings the pathogens down. A thermometer and a squeeze of the hand tell you most of what you need.',
          'The same ratio matters when chip goes straight onto the ground. As it breaks down, its microbes draw in nitrogen from around it, which is called immobilisation. On the surface that can be useful: after logging in a New York forest, wood chips held back part of the nitrate that would have washed away. Dug into a vegetable bed, it can starve the crop. So fresh chip belongs on top, around trees and on paths.'
        ]
      },
      {
        id: 'char-to-biochar', title: 'When does char become biochar?',
        body: [
          'When wood is heated with very little oxygen it cannot burn properly. Gases leave, and a porous solid rich in carbon stays behind. That carbon is slow to break down. A review of 24 studies put 97 percent of it in a pool that lasts for about 556 years on average. The rest is gone within months.',
          'Fresh char has a very large inner surface and few nutrients, so it can take nitrogen up from the soil before it gives any back. It needs to be inoculated first, by composting it, or by soaking it in worm leachate or compost tea, until the pores hold nutrients and microbes. In the model that is the line between raw char, a primary product, and biochar, a secondary one.'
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
          'We had a before and after design without a control. A stronger one is called BACI: before, after, control, impact. You measure the treated plot and an untreated one, both before the work and after it, and the difference between the two changes is your effect. Bulk density, infiltration rate and soil organic carbon, taken at fixed points and fixed depths, would have answered most of what I still wonder about.'
        ]
      },
      {
        id: 'the-books', title: 'How did we keep track?',
        body: ['I had started a set of books at the wine farm. At Pachamama two volunteers who understood money helped me rebuild them, so that they showed how each part of the place supported the others. It was one of the most useful things we made.', 'It is double entry bookkeeping with internal transfer prices. Each enterprise is its own cost centre, and what passes between them is priced as if it had been bought. That is how you find a part of the system that looks like a cost in the bank account and is holding up three others.'],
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
          'In part, and it depends on the tree. About two years after one of the 2018 fires, researchers went into the burnt forest between George and Knysna and looked at 1,378 trees of 40 species. They found 45 percent alive, and 32 percent sprouting again from their own stems.',
          'Species and size decided most of it. More than 70 percent of the stinkwoods resprouted, and fewer than 20 percent of the yellowwoods. A tree had a three in four chance of surviving once its trunk was about 50 centimetres across. These trees thicken by about two millimetres a year, so by the researchers’ rough estimate a young one needs about two hundred years to get there.',
          'That study came out three years after our first planting. Forty-four of the sixty-six trees I had brought were yellowwoods. We did not know it then, but we were bringing back a tree that finds it hard to come back alone.'
        ]
      },
      {
        id: 'who-comes-first', title: 'Who gets there first?',
        body: [
          'Fire opens the ground to everyone. Keurbooms come up quickly, from seed that can lie in the soil for decades until heat wakes it. They are legumes, and fix nitrogen from the air. They live fast, for twelve to twenty years, and forest seedlings usually appear in their shade five to ten years after the stand forms.',
          'Ecologists call this facilitation: one species makes the conditions for the next. A study at four sites in the southern Cape found more nitrogen in the soil under keurbooms than under fynbos, on average, and leaf litter with a carbon to nitrogen ratio of about 23, against 52 in the fynbos. Litter with a lower ratio usually breaks down sooner. The samples were few and the sites differed, so the authors call the link to richer soil tentative.',
          'Wattles, pines and gums can use the same opening, and they can close over the open ground before the forest reaches it.',
          'They also change the next fire. In the Knysna fire of 2017, land taken over by invasive trees burnt 13 percent more biomass than natural fynbos. More fuel means a hotter fire, and more work for the people in front of it. So pulling a wattle seedling after a fire is forest work and fire work at once. It is a small job in the first year, and a chainsaw job by the fifth.'
        ]
      },
      {
        id: 'forest-and-fynbos', title: 'Forest and fynbos want different fires',
        body: [
          'Fynbos needs to burn. On the Garden Route it does well with a good fire every ten to twenty years, which wakes its seeds and clears the old growth. The proteas set the lower limit. They take four to nine years to flower for the first time, so a fire return interval shorter than about nine years can lose them from a slope. The forest beside it needs the fire to stay out.',
          'Where the two meet is an ecotone, often a belt of scrub that can look like damaged land. It is worth leaving alone. Around Platbos and Grootbos it shelters the forest from fire, and it is where the forest moves forward when it is ready. A study there reads the milkwood forests as an alternative stable state: the same ground can carry forest or fynbos, and fire helps to decide which. It advises planting trees only where that belt is missing, or where nothing is returning by itself.',
          'I find that humbling. Sometimes the best thing to do with a burnt edge is to take out the invasive trees, and wait.'
        ]
      },
      {
        id: 'kraaibosch', title: 'What we did at Kraaibosch',
        body: [
          'We planted the first forty trees together, quick keurbooms around slow yellowwoods. Then, with Greenpop and a great many volunteers, we cleared more than a hectare of invasive trees by hand and planted in three rounds, in 2020, 2021 and 2022. We laid the cut branches along the contour to hold the soil, and turned the rest into timber, firewood and mulch.',
          'When Greenpop went back in 2024 the three plantings had gone three different ways. In the first, most of the planted trees were gone and fynbos was leading. The second was patchy. The third was growing well. They are close neighbours, and each had made up its own mind.',
          'Some of it was our doing. We drilled planting holes into heavy clay. An auger can smear and seal the sides of a hole in clay, and in the wet ours held water like buckets, and trees drowned in them. We were slow to tag the trees, so the early counts looked better than they were. Survival can only be measured on the same marked trees, counted again.'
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
      ['Keurboom and the forest edge: Coetsee and Wigley, 2013, Koedoe', 'https://koedoe.co.za/index.php/koedoe/article/view/1128'],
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
          'A food forest is a planting of trees, shrubs, herbs, roots and climbers that share one piece of ground and give food through the year. Most of the plants are perennial, so the soil is seldom dug. As the trees grow, their shade and fallen leaves take over some of the work that a gardener does in a vegetable bed.',
          'Syntropic agroforestry, the method Ernst Götsch developed in Brazil, is one way of growing one. It designs along two lines at once. Stratification places each plant by the light it needs, from the emergent trees down to the lowest layer. Succession places it by when it peaks. Short-lived placenta plants cover the ground for the first year or two, secondary species carry the system for decades, and climax trees inherit it. A group planted together to fill every layer at every stage is called a consortium, and pruning is what moves it along.',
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
          'Then plant for the soil as well as for yourself. In our plantings the legumes, trees that fix nitrogen from the air, stood right beside the yellowwoods and the fruit. Most of that nitrogen only reaches a neighbour once leaves and roots break down. So we cut the legumes back and laid the branches at the feet of the other trees. It is called chop and drop, and in a layered planting it does the work of mulch, compost and light management in one cut.',
          'Many of the drawings in food forest books come from places with rain in summer. In the Western Cape the rain comes in winter, and the trees need most water when there is none. Every extra stem draws on the same store in the soil. Give the trees more room, and know where the water is coming from before you plant. A small patch, well watered and well mulched, will teach you more than a big one you cannot get to.'
        ]
      },
      {
        id: 'does-it-work', title: 'Does it work?',
        body: [
          'There is good evidence that growing in layers can give more from one piece of land. In Bolivia, researchers have run a cacao trial for fifteen years. The successional plots, with 22 crops and no outside inputs, gave 3.3 times the marketable harvest of the plots with cacao alone. Cacao was only 7 percent of it. A 2025 review of 67 studies of syntropic and similar systems found some positive effect in 62 of them, and in 29 at least one result that was neutral or worse. Of the 19 that measured yield, 11 came out ahead.',
          'Most of that work comes from Latin America, with rain and heat that we do not have in the Cape. Only five of the 67 studies are from Africa, which is a good reason to weigh and write down what we pick. A useful measure is the land equivalent ratio: how much land you would need to grow the same harvest as separate crops. Above one, the mixture is using the ground better.',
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
      ['A review of 67 studies: Jacobi and others, 2025, The Lancet Planetary Health', 'https://orgprints.org/id/eprint/55809/1/jaboci-etal-2025-TheLancetPlanetaryHealth-Vol9-Issue4-pe314-e325.pdf'],
      ['Life cycle, stratification and succession: Dayana Andrade, Agenda Gotsch, 2018', 'https://agendagotsch.com/en/?p=11294'],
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
          'A cutting is a clone. It grows into the same plant it was taken from, which is just what you want from a good fig or a lavender. Five hundred cuttings from one tree are still one tree, though, with the same strengths and the same weaknesses.',
          'Every seed is a new mix of its parents. For a forest that has to live through droughts and fires we have not met yet, that genetic diversity matters. So for restoration I would choose seed, gathered a little at a time from many parents. The international guidance for wild seed asks for fifty or more where there are that many.',
          'Write down where it came from. Restorers call this the provenance. A tree can be indigenous to South Africa and still be a stranger to your valley. A place, a date and the name of the plant, on a label that will last, are worth more than they look.'
        ]
      },
      {
        id: 'seed-that-waits', title: 'Why will some seed wait, and some not?',
        body: [
          'Seed has two ways of getting through time. Orthodox seed can be dried and stored for years. Recalcitrant seed stays wet inside, and dies if it dries out. You need to know which one you are holding before you put it in a jar.',
          'Yellowwood seed should be cleaned and sown fresh, because it germinates poorly once it dries. Keurboom is the opposite. Its hard coat keeps water out, so the seed can wait in the ground for a fire. In a nursery we do that work for it: soak it in hot water, or scratch through the coat, which is called scarification.'
        ]
      },
      {
        id: 'simple-nursery', title: 'How do you run a small nursery?',
        body: ['These are the habits I would pass on.'],
        steps: [
          ['Put it on your daily path', 'Near the house and the tap, with morning sun and some shelter in the afternoon.'],
          ['Mix simply', 'For seed, equal parts of sifted compost and coarse sand. For cuttings, about one part compost to three of sand. Roots need air as much as water, and the sand keeps the pores open.'],
          ['Water every day, and look while you do it', 'Most problems are small when you first see them.'],
          ['Label everything', 'Species, source and date. You will not remember.'],
          ['Move plants on in time', 'Pot them up before the roots start to circle, because a root-bound tree can carry that knot for life.'],
          ['Toughen them slowly', 'This is hardening off. Give young trees three to four weeks of more sun and less water before they go out to the field. A sturdy plant with a good root to shoot ratio does better than a tall one.']
        ]
      },
      {
        id: 'saving-seed', title: 'How do you start saving seed?',
        body: [
          'Start in the vegetable garden, with beans, peas, lettuce and tomatoes. They mostly self-pollinate, so the seed comes true to the parent. Mark your best plants early, before somebody eats them. Let the seed ripen well past the point where you would pick it, dry it in the shade, and keep it cool, dark and labelled.',
          'Squash and pumpkin are cross-pollinated by bees, and mix easily with their relatives. Keep varieties well apart, or pollinate by hand and close the flower. If a home-saved one tastes bitter, spit it out and throw it away. The bitterness comes from cucurbitacins, and they are poisonous.',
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
      ['Seed that cannot be dried: Berjak and Pammenter, 2008, Annals of Botany', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC2711015'],
      ['Growing yellowwood and keurboom from seed: South African National Biodiversity Institute, Podocarpus latifolius', 'https://pza.sanbi.org/node/10807'],
      ['And Virgilia, from the same institute', 'https://pza.sanbi.org/virgilia'],
      ['Gathering wild seed: International Standards for Native Seeds in Ecological Restoration, 2020, Restoration Ecology', 'https://espace.curtin.edu.au/handle/20.500.11937/80991']
    ],
    projects: ['lithos', 'forests-for-life', 'uilenkraal'], threads: ['landscape-restoration', 'ecological-design']
  },
  {
    slug: 'physical-healing', title: 'Physical healing',
    photo: { img: harvest, alt: 'Carrots, beetroot, strawberries, tomatoes, gooseberries, a cauliflower and an aubergine on a kitchen counter', focus: '50% 60%' },
    lead: 'Let food be your medicine, and medicine be your food.',
    opening: {
      title: 'It starts in the soil',
      body: [
        'Those words are usually given to Hippocrates. Scholars have looked for them in the old Greek texts and believe it is a misquotation. I am keeping them anyway, because so many food cultures have arrived at the same thought.',
        'Our bodies are made from what we eat, and what we eat is made from soil, water and light. So the health of a person, a farm and a river belong to one conversation. At Lithos we grew food and medicine in the same garden, and it was hard to say where one stopped.',
        'This page is about the outer side of healing: food grown well, close by, by people whose names you know. Food can do a great deal for us. It does not replace a doctor when we need one.'
      ]
    },
    sections: [
      {
        id: 'nutrient-dense', title: 'What makes food nourishing?',
        body: [
          'Nutrient density means how much a food gives us, in minerals, vitamins and protective plant compounds, for the energy it holds. Whole and fresh foods do well by that measure. Ultra-processed ones do badly.',
          'The way food is grown seems to matter too. A review of 343 studies found that organic crops held roughly 20 to 40 percent more of several antioxidant compounds than conventional ones, and about half the cadmium, a toxic metal. A small American study compared neighbouring farms and found more of some vitamins, minerals and plant compounds where the soil had been built up with cover crops and diverse rotations.',
          'These are averages and early findings. The variety, the season and the days since harvest can matter just as much, and long studies that follow people’s health are still missing. What I take from it is simple. Care for the soil, eat many kinds of plants, and eat them fresh.'
        ],
        figures: [
          { img: lavender, alt: 'Rows of spinach, lettuce and cabbage, with blocks of flats and mountains behind', caption: 'The food garden in Lavender Hill, Cape Town, September 2024.' },
          { img: cityFarm, alt: 'Rows of vegetables in dark soil, with papaya and banana trees and tall white city towers behind in low sun', caption: 'Sisonke City Farm, Durban, July 2025.' }
        ]
      },
      {
        id: 'without-poisons', title: 'What does “chemical free” mean?',
        body: [
          'People use it to mean food grown without synthetic pesticides, herbicides and fertilisers. Everything is made of chemicals, of course, so I find it more useful to ask a grower what they use, and what they do when the pests arrive.',
          'The same review found pesticide residues about four times as often in conventional crops. Most residues in food are measured against legal limits. The people most exposed are usually the ones who mix and spray, and the families who live beside the fields.',
          'South Africa has felt this sharply. In 2024 six children in Soweto died after being exposed to terbufos, a farm pesticide sold illegally on the street as rat poison. The country banned it in May 2026.'
        ]
      },
      {
        id: 'agroecology', title: 'What is agroecology?',
        body: [
          'Agroecology is farming that works with living systems, and it is also a way of asking who decides about food. It is a science, a practice and a social movement at once. The Food and Agriculture Organization of the United Nations describes it through ten elements, and only some of them happen in a field.',
          'On the land it can mean diverse crops, trees among the vegetables, animals that feed the soil, compost and saved seed. Around the land it means fair prices, shared knowledge, food traditions and a real say for farmers. Growing food like a forest is one form of it.'
        ],
        steps: [
          ['On the land', 'Diversity, synergies, efficiency, recycling and resilience.'],
          ['Between people', 'Co-creation and sharing of knowledge, human and social values, culture and food traditions.'],
          ['In the wider system', 'Responsible governance, and a circular and solidarity economy.']
        ],
        link: ['Growing food like a forest', '/threads/syntropic-agroforestry/']
      },
      {
        id: 'local-food', title: 'How does a local food system change?',
        body: [
          'South Africa grows and exports a great deal of food. More than one in four of its young children are stunted all the same, and nearly 40 percent of children live below the food poverty line. Overweight among young children has risen quickly in the same years. The trouble lies in who can reach good food, and at what price.',
          'A local food system gets stronger one relationship at a time. A school buys from the garden next door. A clinic starts a herb and vegetable bed. Ten small growers share a cold room and a delivery van. None of it is glamorous, and it keeps money, seed and skill close to home.'
        ],
        steps: [
          ['Eat closer', 'Choose one thing you buy every week and find out who grows it nearby.'],
          ['Buy together', 'A box scheme or a buying group gives a farmer a sure income and brings the price down.'],
          ['Ask your institutions', 'Schools, clinics, crèches and offices buy food every day. Ask where it comes from.'],
          ['Protect the land', 'Speak up for farmland and commonage near the city before it is built over.'],
          ['Grow something', 'A bucket of spinach counts, and it teaches you what a farmer does all day.']
        ]
      },
      {
        id: 'know-your-farmer', title: 'Know your farmer',
        body: [
          'The strongest label I know is a conversation. Visit if you are welcome, and go with curiosity. Growing food is hard work, and most farmers like to be asked about it.'
        ],
        steps: [
          ['How do you feed your soil?', 'Listen for compost, cover crops, manure and mulch.'],
          ['What do you do about pests?', 'Every farm has them. The interesting part is what gets tried first.'],
          ['Where does your seed come from?', 'Some growers save their own, and seed has stories.'],
          ['Who works here, and how are they treated?', 'Healthy food includes the people who pick it.'],
          ['What is in season now?', 'Then cook that.']
        ]
      },
      {
        id: 'find-organic-food', title: 'Find organic food near you',
        body: [
          'No South African law says who may use the word organic on fruit and vegetables, so trust has to be built in other ways. Large farms often pay for an outside certifier. Many small ones use a Participatory Guarantee System, or PGS: farmers, buyers and neighbours visit each farm together and check it against a shared standard.',
          'The South African Organic Sector Organisation, SAOSO, looks after the standard, and PGS South Africa supports the local groups. Their own map shows local groups, markets and shops.'
        ],
        link: ['Find organic food near you, on the PGS South Africa map', 'https://www.pgssa.org.za/find-organic-food/']
      }
    ],
    learned: {
      title: 'Where to begin this week',
      items: [
        { title: 'Eat one more plant', text: 'Add a vegetable, a herb or a bean you do not usually buy.' },
        { title: 'Meet one grower', text: 'Go to a market and ask a question before you ask the price.' },
        { title: 'Cook for somebody', text: 'Food heals in company too.' },
        { title: 'Make compost', text: 'Send your peels back to the ground they came from.' },
        { title: 'Grow a healing herb', text: 'One pot by the kitchen door is enough to start.' }
      ]
    },
    open: 'Whose hands grew the last thing you ate?',
    sources: [
      ['The Hippocrates saying: STAT, 2017', 'https://www.statnews.com/2017/08/07/food-medicine-hippocrates/'],
      ['Organic and conventional crops, 343 studies: Washington State University on Barański and others, 2014', 'https://csanr.wsu.edu/significant-benefits-organic-plant-based-foods/'],
      ['Soil health and nutrient density: Montgomery and others, 2022', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8801175'],
      ['The terbufos ban: Mail & Guardian, May 2026', 'https://mg.co.za/the-green-guardian/2026-05-15-agriculture-minister-bans-toxic-pesticide-tied-to-soweto-child-deaths/'],
      ['The ten elements of agroecology: Food and Agriculture Organization', 'https://www.fao.org/agroecology/overview/10-elements/en'],
      ['Children and food in South Africa: The Conversation, 2026', 'https://theconversation.com/south-africas-food-system-is-failing-children-what-must-change-287198'],
      ['How organic claims are guaranteed in South Africa: PGS South Africa and SAOSO', 'https://www.pgssa.org.za/wp-content/uploads/2022/10/Organic-Certification-landscape_final.pdf']
    ],
    projects: ['green-zones', 'syntropic-agroforestry'], threads: ['syntropic-agroforestry', 'urban-greening']
  },
  {
    slug: 'healing-plants', title: 'Healing plants',
    photo: { img: terraces, alt: 'Terraces of herbs, shrubs and orange pincushion flowers behind a low wall set with river stones, at Lithos', focus: '60% 45%' },
    lead: 'A healing plant belongs to a place and to a people long before it reaches a shelf.',
    opening: {
      title: 'Food and medicine in one garden',
      body: [
        'At Lithos we grew food and medicine together. In October 2017 I hosted a herbalism workshop there called Grow Your Own Medicine, and co-facilitated it with Guerilla House. A second one, on practical herbalism, followed in February 2018.',
        'A garden map of Pachamama from 2017, drawn before my time there, marks wormwood, sutherlandia, imphepho, comfrey and nettle among the vegetables. Somebody had already planted the kitchen and the medicine chest in the same beds.',
        'Health is one of the places where the inner and the outer landscape meet. This page is about growing these plants, and about the people who know them. I write as a grower, so you will find no doses or treatments here.'
      ]
    },
    sections: [
      {
        id: 'what-is-a-healing-plant', title: 'What makes a plant a healing plant?',
        body: [
          'Plants cannot walk away from an insect or a hungry buck, so many of them defend themselves with chemistry. The bitter leaves, strong oils and resins that we notice are often secondary metabolites, compounds a plant makes beyond what it needs simply to grow. Some of them also act on the human body, for good or for harm.',
          'People found this out over a very long time, by watching, tasting and remembering. The study of that relationship is called ethnobotany. The South African National Biodiversity Institute estimates that 2,062 of the country’s indigenous plants are used in traditional medicine. That is about one in every ten.',
          'The same species can differ from one valley to the next. Soil, season, rainfall and parentage all change what is in the leaf. So the place a plant comes from is part of what it is.'
        ]
      },
      {
        id: 'six-plants', title: 'Six plants, and where they belong',
        body: ['All six are indigenous to South Africa. I have given the names people use as well as the botanical ones, because one common name can cover several species.'],
        steps: [
          ['Wilde als, umhlonyane', 'Artemisia afra. A grey, bitter, strongly scented shrub that grows from the Cederberg all the way to Ethiopia, on damp slopes, along streams and at the edge of forests. It is one of the oldest and best known medicinal plants in the country, and one of the easiest to grow.'],
          ['Kooigoed, imphepho', 'Helichrysum petiolare. A soft silver plant of sheltered slopes and forest edges. The Khoikhoi slept on its leaves and flowers, and the Afrikaans name still means bedding. It spreads quickly in full sun and drained soil, and likes to be cut back.'],
          ['Kankerbos, umnwele', 'Lessertia frutescens, long known as sutherlandia. A quick, short-lived shrub of dry country, with red flowers and papery pods. The Khoi, San and Nama used it long before it had a botanical name. The Afrikaans name means cancer bush, and there is no scientific support for the claim that it cures cancer.'],
          ['Buchu', 'Agathosma betulina. An aromatic fynbos shrub from the rocky sandstone slopes of the Cape mountains, used by the San and Khoi for hundreds of years. It regrows from its base after fire or cutting. One small study supported the older custom of leaving a plant three years between harvests.'],
          ['Sceletium, kanna, kougoed', 'Sceletium tortuosum. A low, creeping succulent of the dry country from Namaqualand to Montagu and Aberdeen, often growing in the half shade of a bush. The San and Khoi have chewed it for a very long time to lift the mood and ease hunger and thirst, and kougoed means something to chew. It rests in summer, when it wants no water, and cuttings root readily in sand.'],
          ['Wilde dagga, umfincafincane', 'Leonotis leonurus. A tall shrub with square stems and whorls of furry orange flowers, common in grassland and among rocks across much of the country. Sunbirds come for the nectar. It has a long history in teas, baths and washes, for coughs, fevers and sore muscles among other things. In spite of the name it is not related to cannabis.']
        ],
        figures: [
          { img: medicineBeds, alt: 'Newly planted curving beds of a medicine garden under a clear sky', caption: 'New beds in the medicine garden at Indoni Beautiful Seeds, Alexandra, December 2025.' },
          { img: lithosGarden, alt: 'Log-edged beds fanning out from a round bed ringed with stones, with tall pines behind', caption: 'The garden at Lithos, November 2017.' }
        ]
      },
      {
        id: 'three-fungi', title: 'Three fungi that keep them company',
        body: [
          'Fungi are not plants. They make their living by breaking down wood, by partnering with roots or by feeding on other creatures. Some of them have been medicine and food for a very long time, above all in China, Japan and Korea. All three of these can be grown, so nobody needs to strip a forest for them.',
          'Interest in them has run ahead of the evidence. What we have so far is a great deal of laboratory work and a smaller number of short human trials.'
        ],
        steps: [
          ['Lion’s mane', 'Hericium erinaceus. A white, shaggy mushroom of dead and dying hardwood in North America, Europe and Asia, and a good one to eat. It is being studied for memory and mood. The human trials are small, and their results are mixed.'],
          ['Reishi, lingzhi', 'Ganoderma lucidum. A glossy red bracket, too woody to eat, with a long place in the medicine of China, Japan and Korea. It can be grown on hardwood logs, which take 9 to 18 months before they are ready to fruit. It can increase the risk of bleeding with blood thinners, and liver injury has been reported.'],
          ['Cordyceps', 'The famous one, Ophiocordyceps sinensis, grows out of a caterpillar in the high meadows of the Himalaya and the Tibetan Plateau, and overharvesting and a changing climate are driving it down. Its orange cousin, Cordyceps militaris, can be cultivated, and that is the one to look for.']
        ]
      },
      {
        id: 'each-one', title: 'A page for each one',
        body: ['Names, home ground, history, medicinal properties, how to grow it, and what to be careful of.'],
        plants: true
      },
      {
        id: 'grow-your-own', title: 'How do you begin a healing garden?',
        body: ['Two or three plants that you know well will teach you more than a long list.'],
        steps: [
          ['Be sure of the name', 'Buy from a nursery that labels with the botanical name. If you are not certain what a plant is, do not use it.'],
          ['Match the plant to the ground', 'Wilde als, kooigoed and kankerbos all want full sun. Kooigoed and kankerbos need soil that drains well.'],
          ['Take cuttings', 'Wilde als roots easily from cuttings in spring and summer, and an old clump can be divided. One healthy plant can become a hedge.'],
          ['Sow what grows from seed', 'Soak kankerbos seed overnight and sow it in autumn or spring. It should come up in two to three weeks.'],
          ['Cut it back', 'Prune wilde als hard in winter, and it will answer with fresh growth in spring.'],
          ['Harvest gently', 'Pick on a dry morning, once the dew has gone. Dry the leaves in the shade, and keep them airtight, dark and labelled.']
        ]
      },
      {
        id: 'grow-or-gather', title: 'Why grow them, when they grow wild?',
        body: [
          'Because the wild cannot keep up. The national Red List of 2024 counts 154 commonly used medicinal species at risk of extinction from overuse. How we harvest matters as much as how much we take. A leaf grows back. A root, a bulb or a ring of bark often costs the plant its life. In a survey of herbal shops in Limpopo, half of the plant products on sale were roots.',
          'Sceletium feels this pressure too. It has become a product far beyond the Karoo, and the South African National Biodiversity Institute warns of what wild harvesting is doing to this group of plants. Yet it roots easily from a cutting. A gardener with a pot of sand never needs to dig one out of the veld.'
        ]
      },
      {
        id: 'whose-knowledge', title: 'Whose knowledge is it?',
        body: [
          'Every use of a plant was learned by somebody. For much of our history that knowledge was written down, sold and exported without a word to the people it came from.',
          'Rooibos is where this began to change on the scale of a whole industry. In 2019 the rooibos processors signed an agreement with the South African San Council and the National Khoi-San Council. A levy of 1.5 percent of the farm gate price goes to San and Khoi trusts, in equal shares. This is called access and benefit sharing. In South Africa it is also law, so anyone who wants to trade in an indigenous plant should look into permits first.',
          'The San have written a code of ethics for the researchers who come to them. It asks for respect, honesty, justice and fairness, care, and proper process. I think it is a good code for gardeners and writers too. Ask before you share. Say who taught you. If something was told to you in trust, leave it where it was told.',
          'Language carries this knowledge as well. A study of North America, the Amazon and New Guinea found that more than three quarters of the medicinal uses it counted were known in one language only. When a language falls silent, the plant may still be on the hill, with nobody left who knows what it is for.'
        ]
      },
      {
        id: 'with-care', title: 'Natural does not mean harmless',
        body: [
          'A plant strong enough to help is strong enough to hurt. Comfrey is a good example. It is a fine plant to grow for mulch, and it contains pyrrolizidine alkaloids, which can damage the liver, so it should not be eaten or drunk as a tea.',
          'Herbs can also interfere with medicines, and some are unsafe in pregnancy or for children. Speak to a doctor, a pharmacist or a trained herbalist before you take anything, and tell them what else you are using. Please do not stop a treatment because of something you read here.'
        ],
        link: ['Food as medicine, and where to find it', '/topics/physical-healing/']
      }
    ],
    learned: {
      title: 'If you want to begin',
      items: [
        { title: 'Start with one plant', text: 'Grow it for a year. Learn its smell, its season and its names.' },
        { title: 'Choose leaves over roots', text: 'Take a little from many stems, and let the plant recover before you come back.' },
        { title: 'Leave the wild ones wild', text: 'Buy or propagate nursery plants. Picking in the veld may need a permit, as well as the landowner’s yes.' },
        { title: 'Ask an elder', text: 'Somebody near you knows these plants. Go to listen, and credit what you are given.' },
        { title: 'Give plants away', text: 'A cutting for a neighbour is one less plant pulled from the hill.' }
      ]
    },
    open: 'Which plant outside your door has a name in a language you have never learned?',
    sources: [
      ['My own records of Lithos and Pachamama, 2017 and 2018. The advice on harvesting and drying draws on the booklet for the 2017 workshop, by Guerilla House.'],
      ['How many plants are used, and how many are at risk: South African government news, October 2026', 'https://www.sanews.gov.za/node/84911'],
      ['Wilde als: South African National Biodiversity Institute, Artemisia afra', 'https://pza.sanbi.org/node/9770'],
      ['Kooigoed, from the same institute', 'https://pza.sanbi.org/node/10381'],
      ['Kankerbos, from the same institute', 'https://pza.sanbi.org/node/11023'],
      ['Sceletium, from the same institute', 'https://pza.sanbi.org/node/10920'],
      ['How sceletium has been used, and what is known: Drugs.com, from the Review of Natural Products', 'https://www.drugs.com/npp/sceletium-tortuosum.html'],
      ['Wilde dagga: South African National Biodiversity Institute, Leonotis leonurus', 'https://pza.sanbi.org/node/10505'],
      ['Lion’s mane, the human trials so far: Alzheimer’s Drug Discovery Foundation', 'https://www.alzdiscovery.org/uploads/cognitive_vitality_media/Lion_s-Mane-UPDATE.pdf'],
      ['Reishi, evidence and cautions: Memorial Sloan Kettering Cancer Center', 'https://www.mskcc.org/cancer-care/integrative-medicine/herbs/reishi-mushroom'],
      ['Growing reishi: Oregon State University', 'https://extension.oregonstate.edu/catalog/pub/em-9364-nontimber-forest-products-small-woodland-owners-reishi-mushroom-growing-guide'],
      ['Cordyceps in the wild and in cultivation: a review, 2025', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12734330/'],
      ['How buchu recovers after harvest: a University of Cape Town thesis, 2003', 'https://science.uct.ac.za/media/145531'],
      ['Buchu and its history: People and Plants International', 'https://peopleandplants.org/buchu'],
      ['What the Limpopo herbal shops sell: a survey of 35 shops', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6500648'],
      ['The rooibos agreement', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7065993'],
      ['San Code of Research Ethics', 'https://www.globalcodeofconduct.org/wp-content/uploads/2018/04/San-Code-of-RESEARCH-Ethics-Booklet_English.pdf'],
      ['Languages and medicinal knowledge: Cámara-Leret and Bascompte, 2021', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8214696'],
      ['Comfrey and the liver: Memorial Sloan Kettering Cancer Center', 'https://www.mskcc.org/cancer-care/integrative-medicine/herbs/comfrey']
    ],
    projects: ['lithos', 'green-zones'], threads: ['ecological-design', 'urban-greening']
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
          'How long people stay matters as well. A day can inspire you. A season, with its mistakes and its washing up, is more likely to change how you live. Educators call it experiential learning: you do something, look back at it, draw an idea from it, and try again. On the land each turn of that cycle can take a season, so a short course only gets you through the first one.'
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
          'What I would love to help grow is a network of these places across Southern and East Africa. Each would be rooted in its own landscape and language. They would teach one another, share what they measure, and stand together when they look for support. In governance terms that is polycentric: many centres, each deciding for its own place, with a few agreements about what they share.',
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
          'Two sets of principles help here. Open science asks for data that is FAIR: findable, accessible, interoperable and reusable. The Global Indigenous Data Alliance adds CARE: collective benefit, authority to control, responsibility and ethics. The first looks after the data. The second looks after the people it came from. The standard for asking is free, prior and informed consent, and it means a real chance to say no.',
          'We also have to be honest about limits. Someone can change their mind, and we can stop sharing from that day. We cannot call back a copy that has already travelled. So the careful conversation comes first, and the recording comes after it.',
          'The method can travel from one landscape to the next. The knowledge stays home unless it is invited out.'
        ]
      },
      {
        id: 'an-example', title: 'What could one look like?',
        body: [
          'The baseline for the Uilenkraal valley is the nearest thing we have to a first deposit. It holds maps, readings and the story of the valley in one place. Each finding carries its provenance, the source and the date, and a grade for how confident we are in it. At the end is a list of questions a desk cannot answer, with a note of who might know.',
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
          'Elinor Ostrom spent her life studying people who share forests, fisheries and water, and who manage it well for generations. She drew eight design principles from the ones that last. They have clear boundaries, and rules that fit local conditions. The people affected can change those rules. They do their own monitoring, sanctions start small, and disputes are settled quickly and cheaply. Outside authorities respect their right to organise, and larger systems are nested, layer on layer. I think a store of knowledge needs the same.',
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
      ['The CARE principles: Global Indigenous Data Alliance, 2019', 'https://www.nnigovernance.arizona.edu/sites/default/files/resources/CARE%2520Principles_One%2520Pagers%2520FINAL_Oct_17_2019.pdf'],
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
          'One wetland or one food forest is rarely big enough to finance alone. The cost of checking and managing the deal can outweigh the deal itself. Gathered into a portfolio with the farms, the nursery and the water they protect, they can be large enough, and the risk is spread.',
          'Different money can then do different jobs, which is what people mean by blended finance or a capital stack. Grants pay for trust, design and early losses. Patient loans and investment come in once there is income to repay them. Payments for ecosystem services, such as cleaner or more reliable water, can keep the work going after that.'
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
          'A good deal. Conservation trust funds have been at work here for decades, and one of them looks after Mount Mulanje. A 2022 evaluation of eight such funds, six of them African, found them well run and short of capital. They covered only about 10 to 25 percent of what the protected areas needed for good management, and the authors put the minimum for a sound launch at about 15 million euros. Good governance alone did not fill the pot.',
          'Near Cape Town, a water fund grew out of the drought years. Those who depend on the water help to pay for clearing thirsty invasive trees in the mountains it comes from. It is a payment for an ecosystem service, and one of the clearest examples I know of a city and its catchment looking after each other. In April 2026 it was joined by an outcomes bond of 2.5 billion rand. About 150 million of that is meant for the clearing, over five years, with the results checked by an independent party.',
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
          ['Honest measuring', 'Monitoring, reporting and verification: a baseline, a few indicators people trust, and somebody independent to check whether the land and the people are better for it.']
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
      ['An evaluation of eight conservation trust funds by the French development agency AFD and the French environment facility FFEM, December 2022', 'https://afd.fr/sites/default/files/2022-12-10-25-13/EXPOST_92_VA_BD.pdf'],
      ['The Greater Cape Town Water Fund, published studies, 2018 to 2024.'],
      ['The Cape Water Performance-Based Bond: The Nature Conservancy, April 2026', 'https://www.nature.org/en-us/newsroom/cape-water-performance-based-bond-launched/'],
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
        id: 'working-back', title: 'How do you work back from it?',
        body: [
          'Otto Scharmer describes two sources of learning. One is past experience, which most of our methods are built on. The other is the future as it emerges. When a challenge is new, the first is not enough by itself, so the practice is to listen for what wants to come.',
          'Designing the way back has its own name, backcasting. John B. Robinson set it out in 1982. A forecast carries today’s trends forward. Backcasting describes a future you want, and works back step by step to see how it could be reached from here. In a vision workshop I use the two one after the other: first we listen, then we design.',
          'What keeps a group moving is what Peter Senge, building on Robert Fritz, calls creative tension. In problem solving, the energy comes from wanting to get away from something. In creative tension it comes from the vision, held next to an honest picture of how things are now.',
          'That honest picture matters. The psychologist Gabriele Oettingen found that only dreaming about a good future can lower the effort people make. Picturing it, then the obstacles in the way, and then a plan for them, helps. The method is called mental contrasting, and a 2021 review of 21 studies found a small to medium effect.'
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
