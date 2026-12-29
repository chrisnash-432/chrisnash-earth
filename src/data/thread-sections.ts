// The longer parts of the thread pages: sections of words with pictures.
// The baselines and dashboards are Greenpop's.
import type { ImageMetadata } from 'astro';
import story from '../assets/figures/mulanje-story.jpg';
import waters from '../assets/figures/mulanje-waters.jpg';
import valley from '../assets/figures/uilenkraal-landscape.jpg';
import network from '../assets/figures/knowledge-network.jpg';
import baselineScreen from '../assets/figures/baseline-screen-uilenkraal.png';
import farmWater from '../assets/figures/cairnbrogie-water.jpg';
import farmStorm from '../assets/figures/cairnbrogie-storm.jpg';
import portfolio from '../assets/figures/portfolio-home.jpg';
import foodForest from '../assets/reels/kra-food-forest.jpg';
import facilitating from '../assets/photos/saca-facilitating.jpg';
import { journey } from './journey';
import { baselineReel, type Reel } from './reels';
import gaiaPlanting from '../assets/reels/gaia-planting.jpg';
import banyan from '../assets/reels/auro-banyan.jpg';
import kiambu from '../assets/photos/kiambu-agroforestry.jpg';
import { greenPairs, type Pair } from './pairs';
import plantingDay from '../assets/reels/kra-planting-day.jpg';

export interface Figure { img: ImageMetadata; alt: string; caption: string; credit?: string; zoom?: boolean; }
export interface Section { id?: string; step?: number; title: string; body: string[]; steps?: [string, string, string?][]; reel?: Reel; figures?: Figure[]; pairs?: Pair[]; link?: [string, string]; loop?: boolean; diagrams?: ('growth' | 'money' | 'ladder' | 'sides' | 'hub' | 'u' | 'succession')[]; }

export const sections: Record<string, Section[]> = {
  'bioregional-strategy': [
    {
      id: 'the-journey', title: 'Students of the land before authors',
      loop: true,
      body: [
        'Before anything is planned, we study the place. We walk it, read what has been written about it, listen to the people who have known it longest, and stay curious for as long as we can.',
        'This is how a landscape gets going, in short. There are eight steps, and it is more of a circle than a line. What is learned at the end changes how the place is read at the beginning. Each step has its own part of this page.'
      ],
      steps: journey.map((j) => [j.title, j.text, j.id])
    },
    {
      id: 'story-of-place', step: 1, title: 'The story of place',
      body: [
        'Numbers alone rarely move anyone. So each baseline also tells the story of its place, one step at a time, over a landscape you can turn in your hands. Where the rock came from. How the mountain makes its own rain. Who arrived, what was taken, who is putting it back.',
        'Every step names its sources and says what is measured and what is modelled. Some things are left off on purpose: burial grounds, sacred places, and where the rarest plants grow.'
      ],
      figures: [
        { img: story, alt: 'A page from the Mulanje story. A card titled The island in the sky sits over a three-dimensional view of the mountain, with its sources listed', caption: 'The opening page of the Mulanje story.', credit: 'Greenpop. Contains modified Copernicus Sentinel data, 2026.', zoom: true }
      ]
    },
    {
      id: 'baseline-assessment', step: 2, title: 'The baseline assessment',
      body: [
        'The first bioregional baseline I led at Greenpop grew out of our work below Mount Mulanje in Malawi. Others have followed, in southern and eastern Africa.',
        'A baseline is a portrait of a living place before anyone plans for it. It follows water from the high ground to the sea. It looks at soil, plants and animals, and equally at history, language, livelihoods, land rights and who makes decisions. Seeing them side by side is what changes the plan.',
        'In the Uilenkraal Valley in the Overberg, the maps show something no single farm can see from its own gate. More than half of the catchment drains into one dam. Fire, water and invasive trees cross every fence. A whole valley has to be cared for by all of its neighbours.',
        'Most of these portraits are still desk studies. They stay drafts until the people who live there have read them and put them right.'
      ],
      link: ['See the tools behind it', '/threads/nature-tech/#baseline'],
      reel: baselineReel
    },
    {
      id: 'convening', step: 3, title: 'Convening and facilitation',
      body: [
        'A good map is an invitation. People lean over it, point, and tell you what it has missed. So the next step is to bring it into a room, with landowners and farmers, traditional leaders and local government, the people who work the land and the people who are seldom asked.',
        'On 11 August 2025 about 45 people from around Mount Mulanje met for a bioregional strategy workshop. They put a future into words: healthy forests, clean rivers, fertile soil, strong local governance, and livelihoods that can hold through a changing climate. They could gather around a simple name, Beautiful Mulanje.',
        'Before we design anything new, we ask what people are already doing together that works. After the workshop, somebody has to keep tending those relationships. That is slower work, and most of what follows depends on it.'
      ],
      figures: [
        { img: facilitating, alt: 'Chris Nash standing beside a flipchart, speaking to a group in a wooden meeting room', caption: 'Facilitating in Limuru, Kenya, July 2026, where 28 people from 19 organisations met to open an agroforestry programme.' }
      ],
      link: ['How I facilitate', '/work-with-me/facilitation/']
    },
    {
      id: 'knowledge-commons', step: 4, title: 'The knowledge commons',
      body: [
        'Every landscape is full of knowledge: the farmer who remembers the last great flood, the healer who knows which plants have gone, the student with a thesis nobody read. A commons gathers what people choose to share, and gives it rules that they set.',
        'It opens early, with the baseline as its first deposit, and it stays open through every step that follows.'
      ],
      link: ['Inside a knowledge commons', '/topics/knowledge-commons/']
    },
    {
      id: 'co-created-strategy', step: 5, title: 'A strategy, created together',
      body: [
        'A baseline says what is so. A strategy says what the people of a place choose to do about it, so it has to be written with them.',
        'We begin with the future they want and work back from there to the first steps. Then we look for the few moves that would shift the most. In the Uilenkraal Valley our first suggestion is one shared fire plan. It is only a suggestion, for the valley to argue with.',
        'I like a strategy that a farmer, a teacher and a mayor can each find themselves in. If it only makes sense to the person who wrote it, we go back to the room.'
      ]
    },
    {
      id: 'portfolio', step: 6, title: 'A portfolio of projects',
      body: [
        'A strategy becomes real as a handful of projects that belong together: a nursery, a stretch of river, a farm changing how it grows food, a way of watching what changes. Each one is led by people who live there.',
        'Around the old forest at Platbos, neighbouring properties already share a firebreak, a nursery and a plan. Seed, water, skills and people can move between projects like that, and one helps the next along.',
        'It also lets us begin small. We try something, return, measure, and say plainly what worked before we do more of it.'
      ],
      link: ['See the Uilenkraal project', '/projects/uilenkraal/']
    },
    {
      id: 'biohub', step: 7, title: 'A BioHub: somewhere for it all to live',
      body: [
        'A strategy needs a kitchen table. A BioHub is a real place, such as a farm, a campus or a community centre, that works for the whole region around it. People come to see the work, get their hands into it and carry it home. Farmers, schools, councils and scientists meet there who might not have met otherwise.',
        'The BioHub is the ground. The community of people who learn and practise there is the bioregional learning centre.',
        'I had a first taste of this at Pachamama on the Garden Route, where the project was the classroom.'
      ],
      link: ['Inside a BioHub', '/topics/learning-centres/']
    },
    {
      id: 'financing', step: 8, title: 'A bioregional financing facility',
      diagrams: ['growth'],
      body: [
        'Most restoration is paid for one project at a time. The grant ends, the team moves on, and the valley goes back to waiting. A financing facility belongs to a place. It gathers money around the whole portfolio, and the people who live there have a real say in where it goes.',
        'It comes last because every step before it builds the trust it needs. Then it feeds the next turn of the circle, back to the land and its story.',
        'So here is where the whole journey stands today. The baselines are real and growing. The commons, the BioHubs and the financing are wanted and sketched, and still to be built with the first landscapes that choose them. If you are holding a place like this, I would love to compare notes.'
      ],
      link: ['How the financing could work', '/topics/bioregional-financing/']
    }
  ],
  'syntropic-agroforestry': [
    {
      id: 'taking-turns', title: 'How the plants take turns',
      body: [
        'Götsch’s word, syntropic, is a picture of life building up order and abundance, where entropy lets things fall apart. Nobody has measured it as a quantity, so I hold it as a way of seeing.',
        'What you can see with your own eyes is the sequence. Quick plants cover the ground and feed people in the first season. They shelter the slower ones coming up behind them, and then they make way.'
      ],
      diagrams: ['succession'],
      link: ['Inside a food forest', '/topics/food-forests/']
    },
    {
      id: 'where-i-learned-it', title: 'Where I have learned it',
      body: [
        'I keep meeting this way of planting in new places. Each one has changed how I do it.'
      ],
      steps: [
        ['Gaia Ashram, Thailand, 2019', 'During the ecovillage design course we planted a syntropic plot together, in open ground.'],
        ['Pachamama, Kraaibosch', 'Then I tried it at home, on ground where gum trees had just come down. About 400 trees of about 50 varieties went in, with vegetables between them for the first seasons.'],
        ['Auroville, India, 2023', 'I walked through a syntropic planting in a community that has been bringing forest back to bare red earth for more than fifty years.'],
        ['Kiambu and Limuru, Kenya, 2026', 'Farmers above Nairobi are growing kale under bananas, and bananas under tall trees. The project I am helping to develop there begins by learning from them.']
      ],
      figures: [
        { img: gaiaPlanting, alt: 'People in sun hats digging and planting young trees and tall leafy plants in open, freshly turned soil', caption: 'Planting at Gaia Ashram, August 2019.', credit: 'From the course' },
        { img: foodForest, alt: 'Bananas, vegetables and young trees growing together in a sunny clearing', caption: 'The food forest at Kraaibosch, July 2022.', credit: 'Chris Nash' },
        { img: banyan, alt: 'A wide old banyan tree with a curtain of hanging roots and climbing plants', caption: 'A banyan in Auroville, December 2023.', credit: 'Chris Nash' },
        { img: kiambu, alt: 'Rows of kale and leafy crops between bananas and tall young trees', caption: 'Every layer at work, Kiambu, 2026.', credit: 'Greenpop' }
      ]
    }
  ],
  'urban-greening': [
    {
      id: 'before-and-after', title: 'The same spot, before and after',
      body: ['A green zone starts with somewhere people have learned to walk past. Slide across to see one of them change.'],
      pairs: [greenPairs[0]],
      link: ['See more of the green zones', '/projects/green-zones/']
    }
  ],
  'nature-tech': [
    {
      id: 'tools', title: 'Six tools, from the sky to the notebook',
      body: [
        'These are the tools behind the work. The journey they serve, with a place and its people, is on the bioregional strategy page.',
        'Some are in daily use and some are half built. I have tried to say which is which.'
      ],
      steps: [
        ['Geo AI', 'Ask questions of a map, in plain words.', 'geo-ai'],
        ['Watching the land', 'Satellites, drones and photos from the same spot.', 'land'],
        ['The baseline', 'What is known about a place, in layers you can open.', 'baseline'],
        ['The simulator', 'Try an idea on a farm before anyone moves soil.', 'simulator'],
        ['The shared memory', 'Notes that name their source and answer questions.', 'memory'],
        ['The dashboard', 'One picture, from the whole to a single site.', 'dashboard']
      ]
    },
    {
      id: 'geo-ai', title: 'Geo AI: asking questions of a map',
      body: [
        'Most of my mapping begins in QGIS, a free and open mapping program. It holds the layers of a place: terrain, rivers, soils, plants, fires, roads and the edges of the sites we work on. AI now works beside it. I can ask in plain words where the water runs from this ridge, or which burnt ground lies on rare fynbos. AI helps to write the steps, and I check the answer against what we know of the place. The steps are kept, so somebody else can run them again.',
        'The quieter half is looking after the data. One register holds Greenpop’s sites, boundaries, plantings and monitoring points. We want every layer to carry its source, its date and how far it can be trusted.'
      ],
      steps: [
        ['Working now', 'The register of sites, opened in QGIS. A weekly reading of how green a planting is, from new satellite pictures. Terrain and water maps for the baselines.'],
        ['Half built', 'Drone maps flown on a regular plan, and radar alerts that can see through cloud.'],
        ['Next', 'A set of places checked on foot, beginning in the Uilenkraal valley, so that we can measure how often the satellite and the AI are right.']
      ],
      figures: [
        { img: waters, alt: 'The land around Mulanje coloured by the five directions in which its streams drain', caption: 'A question asked of a terrain model: which way does the water leave Mount Mulanje? Each colour is land that drains one way.', credit: 'Greenpop, from the Copernicus terrain model' }
      ]
    },
    {
      id: 'land',
      title: 'Seeing the land change',
      body: [
        'Around the maps sit the things that watch: satellite pictures read every week, drone maps sharp enough to show a single shrub, field photos returned to the same spot year after year, and open records of the species people have seen.',
        'When we looked back over 25 forest sites, satellite pictures from 2017 to 2026 showed every one of the six fires we knew of. Six is a small test. The same pictures cannot see a planted tree until it is about two metres tall, so somebody still has to walk the site.'
      ],
      figures: [
        { img: valley, alt: 'The Uilenkraal Valley in three dimensions, running from mountains down to a blue bay', caption: 'A whole catchment, turned and walked through in a web browser.', credit: 'Greenpop. Contains modified Copernicus Sentinel data, September 2025. Heights drawn at twice their true size.' }
      ]
    },
    {
      id: 'baseline',
      title: 'A baseline you can explore',
      body: [
        'A baseline gathers what is known about a place and puts it where people can use it. This one is for the Uilenkraal valley in the Overberg. The bar on the left opens seven dimensions, from rock and water to culture, economy and who decides.',
        'The maps stack, so you can lay the farmed ground over the wetlands and the rivers, and see where they meet.'
      ],
      link: ['Where the baseline fits in the journey', '/threads/bioregional-strategy/#baseline-assessment'],
      figures: [
        { img: baselineScreen, alt: 'The Uilenkraal bioregional baseline on screen. The side bar is open on the seven dimensions: geological and physical, biological, cultural, social, economic, infrastructure and tech, political and governance. The main page shows a relief map of the catchment with its rivers, wetlands and farmed ground.', caption: 'The Uilenkraal baseline, December 2026.', credit: 'Greenpop', zoom: true }
      ]
    },
    {
      id: 'simulator',
      title: 'Asking a farm “what if?”',
      body: [
        'Cairnbrogie is a working farm on the coast near Plettenberg Bay. For its baseline we built a small simulator, so the people planning there could try an idea on the screen before anyone moves soil.',
        'You turn the land in your hands and choose what to lay over it: water, sun, wind and shelter, what grows there now. Then you send a storm across it, or a dry year, and watch where the water goes. It is a model, and it says so on the page. The people who walk the farm still have the better eye.'
      ],
      figures: [
        { img: farmWater, alt: 'The Cairnbrogie simulator. A three-dimensional farm sits above the sea cliffs, its wet ground and streams in blue, with the path of the sun drawn over it. Controls for layers and scenarios are on the left.', caption: 'Where water gathers and runs, with the path of the sun in June.', credit: 'Greenpop', zoom: true },
        { img: farmStorm, alt: 'The same farm in the flood scenario, with thin blue sheets of water in its valleys and a chart of the rain on the left', caption: 'A storm of 160 mm in a day. Plettenberg Bay measured about that much over four days in May 2026.', credit: 'Greenpop. A rain on terrain model, not yet calibrated in the field.', zoom: true }
      ]
    },
    {
      id: 'memory',
      title: 'A memory a team can trust',
      body: [
        'At Greenpop I have been building a shared memory for the organisation. Reports, field notes and lessons become short linked notes, each with its source and a mark for how sure we are. Ask it a question and it answers from those notes, shows where it looked, and says so when the answer is not there.',
        'AI does the reading and the linking. A person approves a fact before it is trusted. Every week the system sits a small test of its own, so we notice when it slips.'
      ],
      link: ['AI operating systems for impact organisations', '/work-with-me/ai-operating-systems/'],
      figures: [
        { img: network, alt: 'Hundreds of dots joined by fine lines on a dark green ground, gathering into clusters', caption: 'The shared memory as a picture: each dot is a note, each line a link between two.', credit: 'Greenpop' }
      ]
    },
    {
      id: 'dashboard',
      title: 'One dashboard, from the whole to the single site',
      body: [
        'A number on a slide is easy to doubt and easy to repeat. In the dashboards I am building with Greenpop, a headline figure can be opened: you see what it is made of and where it came from.',
        'The same page then takes you inward, from the organisation to a programme, a landscape, and a single site. Everyone works from one picture.'
      ],
      figures: [
        { img: portfolio, alt: 'The opening view of the Greenpop Portfolio: a dark satellite landscape with the words Forests returning. Ten green zones in community hands, and five headline figures', caption: 'The opening view of the Greenpop Portfolio, in development. The figures are Greenpop’s, for all its work since 2010.', credit: 'Greenpop', zoom: true }
      ]
    },
    {
      id: 'good-for-the-planet', title: 'Is AI good for the planet?',
      body: [
        'Time will tell, and it will depend on what we use it for. The costs are real: electricity, water for cooling, minerals for the hardware, power gathered into few hands, and work displaced faster than people can adapt. I share many of these concerns.',
        'AI is being built whether or not people who care for land take part. If we stay out of it, the footprint barely shrinks, and somebody else decides what it is for.',
        'A kilowatt-hour costs the planet the same whether it makes another advert or helps a restoration team decide where to plant next season. So I look for the uses that clearly earn their footprint. Where have you seen one, and where have you not?'
      ],
      link: ['Read the whole post on LinkedIn', 'https://www.linkedin.com/feed/update/urn:li:activity:7513962040353251328']
    },
    {
      id: 'rules', title: 'The rules come before the tools',
      body: [
        'Technology can take from a place as easily as any other industry. So a few things are settled first.',
      ],
      steps: [
        ['Communities decide about their own knowledge', 'If consent is missing or unclear, the answer is no.'],
        ['Some places stay off the map', 'Graves, sacred places and rare species are left out on purpose.'],
        ['Every claim shows its source', 'And how sure we are of it.'],
        ['Capacity before tools', 'If people cannot run it without us, it is not finished.'],
        ['The field has the last word', 'A model is a good question. Someone goes to look.']
      ]
    }
  ],
  'ecovillage-design': [
    {
      title: 'Four sides of one design',
      body: [
        'Ecovillage design looks at a settlement from four sides at once, and at what holds them together. The Global Ecovillage Network draws it as a map, with integral design at the centre.',
        'It works best as a set of questions. Take one real decision, walk it round all four sides, and ask each side what the others have missed.'
      ],
      diagrams: ['sides'],
      figures: [
        { img: foodForest, alt: 'Bananas, vegetables and young trees growing together in a sunny clearing', caption: 'The food forest at Kraaibosch, July 2022.', credit: 'Chris Nash' },
        { img: plantingDay, alt: 'Many people planting young trees on a mulched slope below tall gum trees', caption: 'A planting day at Kraaibosch, October 2022.', credit: 'Chris Nash' }
      ]
    },
    {
      title: 'Learning it, then living it',
      body: [
        'In 2019 I spent four weeks at Gaia Ashram in north-east Thailand on an Ecovillage Design Education, the course created by Gaia Education with the Global Ecovillage Network. I was there as a participant and as part of the facilitation team, and helped to hold the module on economics.',
        'Then I tried it at home. At Pachamama in Kraaibosch I led a design process with the community through 2021 and 2022: the social and economic sides first, the ecological next. One small decision shows how it works. Clearing invasive trees was a question of ecology, of timber and firewood, of paid work, and of what the clearing was asking of us. Looked at from all four sides, it became one plan.'
      ]
    },
    {
      title: 'What it taught me',
      body: [
        'The land side was well designed. The social side came late, and that is the side that decides whether people stay. Circles and councils ask a great deal of a small group. Income leaned on too few sources, and too much rested on one person.',
        'I still carry the habit into everything I do. A township block, a working farm or a whole valley can be looked at from four sides. The seven dimensions of a bioregional baseline are the same question, asked at a larger scale.'
      ]
    }
  ]
};
