// The four landscapes of the letter. Each one is a card on Home; the first three have a page here,
// and Nature tech uses its thread page.
// Quotes marked "Said by Chris" are from an interview on 2 October 2026, only shortened.
import lily from '../assets/reels/kra-lily.jpg';
import pool from '../assets/photos/mulanje-pool.jpg';
import range from '../assets/photos/mulanje-range.jpg';
import view from '../assets/reels/ffl-mistbelt-view.jpg';
import round from '../assets/reels/hgz-philippi-above.jpg';
import planting from '../assets/reels/kra-planting-day.jpg';
import table from '../assets/photos/saca-room.jpg';
import tallTree from '../assets/reels/ffl-tall-tree.jpg';
import compostBeds from '../assets/reels/kra-beds-ready.jpg';
import regrowth from '../assets/reels/uil-regrowth.jpg';
import type { Picture } from './work';
import harvest from '../assets/reels/lit-harvest.jpg';

// A longer strand on a landscape page. Each one stands alone, so any of them can be deleted.
export interface Strand {
  id: string; step: string; title: string; body: string[]; ask: string;
  photo: Picture & { caption: string }; links?: [string, string][];
}

export interface Landscape {
  slug: string; href: string; tone: string; no: string; icon: string; title: string; text: string;
  page?: {
    photo: Picture; lead: string; body: string[]; quote: string; quoteFrom?: string;
    partsTitle: string; parts: { title: string; text: string; link?: [string, string] }[];
    second: Picture & { caption: string }; tryTitle: string; tryText: string;
    threads: string[]; more: [string, string];
    feature?: { id: string; title: string; body: string[]; links: [string, string][]; photo: Picture & { caption: string } };
    path?: { title: string; text: string; strands: Strand[] };
  };
}

export const landscapes: Landscape[] = [
  {
    slug: 'inner', href: '/landscapes/inner/', tone: 'pale', no: 'I. Inner', icon: 'eye', title: 'Inner landscapes',
    text: 'The human dimension of restoration: nature connection, leadership, and the inner work the outer work asks of us.',
    page: {
      photo: { img: lily, alt: 'A deep pink water lily, fully open, with yellow tips at its centre' },
      lead: 'We bring ourselves to the land: our attention, our hopes, our fears, and the way we treat one another. That is a landscape too, and it needs tending.',
      body: [
        'I made my first compost heap twelve or thirteen years ago and I haven’t really stopped. I still wonder how much of that was me, and how much was the microorganisms. Something shifted, and I began to feel part of the life around me: the plants, the animals, the soil, the fungi.',
        'Since then my work on the land has run alongside my own unlearning and healing. In the burnt forest at Kraaibosch I saw the same thing happen to other people. They arrived to plant some trees, and many of them left quietly rejuvenated, reconnected to nature and to themselves.',
        'One question has helped me more than most: where am I working from? There is plenty of hard news, and it is easy to work from fear. It gets heavy. So I try to begin from a future I would love to live in, and ask what would bring it a little closer.'
      ],
      quote: 'I’ll think about the most beautiful future that I can imagine.',
      partsTitle: 'What I mean by inner work',
      parts: [
        { title: 'Nature connection', text: 'Time on the land with nothing to deliver. Learning the names of things, and noticing what changes when we slow down.' },
        { title: 'How we lead', text: 'Listening for longer than is comfortable, sharing the weight, and giving the rest of life a voice in what we decide.', link: ['Regenerative Leadership', '/threads/regenerative-leadership/'] },
        { title: 'Grief and hope', text: 'People who work with damaged land carry sorrow for it. Making room for that, together, is part of what lets us go on.' },
        { title: 'Rest', text: 'A field is left fallow so that it can give again. The people who tend it need the same.' }
      ],
      second: { img: pool, alt: 'A waterfall dropping into a clear, still rock pool below forest', caption: 'A pool on Mulanje Mountain, Malawi.' },
      tryTitle: 'One thing to try', tryText: 'Before your next planning meeting, sit for twenty minutes on the land you are planning for. Write down what you noticed before you write down what you want to do.',
      threads: ['regenerative-leadership', 'ecovillage-design'],
      more: ['Read the first letter: Humble Beginnings', '/letters/001-humble-beginnings/'],
      path: {
        title: 'One path, in four parts',
        text: 'Working with land keeps sending me back to the same things: remembering that it is alive, looking at what I bring to it, asking what happened here before I came, and caring for the body I do it all with. I am still a student of all four.',
        strands: [
          {
            id: 'ancient-wisdom', step: 'Remember', title: 'Learning from ancient wisdom',
            photo: { img: tallTree, alt: 'A very tall old tree with evening light on its trunk and crown', caption: 'Garden Route forest, April 2026.' },
            body: [
              'In an animistic worldview a person is one part of a living, intelligent whole. A river or a tree is someone you are in relationship with, and that changes how you behave around it. For me this has been less a formal study than a remembering of a way of perceiving.',
              'The roots of this knowledge are ancient, and the peoples who carry it are here now, still adding to it. In October 2026 I listened to Sandra Sweers and Gerald Mei, artists and storytellers from the Bushman Heritage Museum in Nieu Bethesda. The stories are theirs to tell, so I won’t retell them here. I would rather send you to them.',
              'The Kincentric Leadership programme, which I was part of from 2023 to 2025, brought a related question into my work: how would we decide things if the rest of life were family? I come to all of this as a guest. Some knowledge is not mine to pass on, and some places are not mine to point to.'
            ],
            ask: 'Who has known this place the longest, and have we asked them?',
            links: [['Bushman Heritage Museum, Nieu Bethesda', 'https://nieubethesdatourism.co.za/things-to-do/history/the-bushman-heritage-museum/']]
          },
          {
            id: 'depth-psychology', step: 'Look inward', title: 'Depth psychology, alchemy and transformation',
            photo: { img: compostBeds, alt: 'Long beds topped with dark compost, running toward the trees', caption: 'Compost on new beds, Kraaibosch, August 2022.' },
            body: [
              'Carl Jung described a part of us that we know, and a much larger part that we don’t. Individuation is Jung’s word for the lifelong work of bringing the two into conversation, and growing into more of who we are. I came to it in 2016, through the Conscious Living Program at the School of Applied Jungian Studies, and I am still at it.',
              'Jung found a picture of that work in the books of the old alchemists, who heated, dissolved, washed and joined their materials again and again. Historians say that much of it was practical chemistry, written in code. Jung read it as a map of how a person changes. I can hold both.',
              'It reminds me of a compost heap. Things fall apart, heat up, and slowly become ground that something else can grow in. I can turn it and keep it damp. I can’t do the changing for it.',
              'This is a path of study and practice for me. It is not therapy, and I don’t offer it as that.'
            ],
            ask: 'When a project stirs up a strong reaction in me, which part of it is mine?'
          },
          {
            id: 'healing', step: 'Tend what was hurt', title: 'Personal, collective and ancestral healing',
            photo: { img: regrowth, alt: 'Yellow flowers and thick new shrubs in full sun', caption: 'Regrowth after fire and clearing, Uilenkraal, October 2026.' },
            body: [
              'Thomas Hübl, a teacher and the author of Healing Collective Trauma, works with trauma on three levels: what happened to us, what happened to our families before us, and what happened to whole peoples. Much of it, Hübl suggests, needs to be met together, by people who are willing to stay present with one another.',
              'I find this a helpful way to look at restoration, because land has a history too. People were moved off it, or made to work it. A planting day does not repair that. It can be a place where the history is spoken about, if the people it belongs to want to speak.',
              'Some of this is well supported by research, and some is a way of seeing. Studies do find effects of trauma in the children of people who lived through it. Whether it passes from one generation to the next through our biology has not been shown conclusively in people. That a community or a landscape can carry a wound is something I use as a way of paying attention.',
              'I am not a clinician, and nothing here is treatment. If it touches something painful, please talk to someone you trust or to a qualified professional.'
            ],
            ask: 'What happened here, and who is still carrying it?',
            links: [['Healing plants, and the people who know them', '/topics/healing-plants/'], ['Thomas Hübl’s own site', 'https://thomashuebl.com/about/'], ['A review of the research, Yehuda and Lehrner, 2018', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC6127768/']]
          },
          {
            id: 'physical-healing', step: 'Feed the body', title: 'Physical healing, from the ground up',
            photo: { img: harvest, alt: 'Carrots, beetroot, strawberries, tomatoes, gooseberries, a cauliflower and an aubergine on a kitchen counter', caption: 'From the garden, 2016.' },
            body: [
              'Let food be your medicine, and medicine be your food. The body is the nearest piece of land any of us looks after, and it is fed by all the others.',
              'Food grown in living soil, without synthetic poisons, eaten fresh and shared, is a quiet kind of healing that happens every day. It reaches past the plate as well. When we buy from a farmer we know, we take part in the health of that farm, its workers and its river.',
              'Healing plants belong here too, along with the people who have kept the knowledge of them. I write about both as a grower. For illness, please see someone qualified.'
            ],
            ask: 'What did the land have to give for this meal, and what will I give back?',
            links: [['Physical healing: food as medicine, and organic food near you', '/topics/physical-healing/'], ['Healing plants, one by one', '/topics/healing-plants/']]
          }
        ]
      }
    }
  },
  {
    slug: 'outer', href: '/landscapes/outer/', tone: 'sage', no: 'II. Outer', icon: 'earth', title: 'Outer landscapes',
    text: 'Field intelligence from live projects: forests, urban green zones, agroforestry and bioregional strategy across Africa.',
    page: {
      photo: { img: range, alt: 'Mulanje Mountain in blue haze, with cloud on its shoulder and green bush in front', focus: '40% 50%' },
      lead: 'The ground itself: forests, farms, rivers, streets and the bare corner of a school yard. Each one is trying to become something, and restoration begins by finding out what.',
      body: [
        'I learned this work with my hands, first on a small wine farm outside Cape Town and then in a burnt forest on the Garden Route. Today most of it happens through the programmes I help run with Greenpop and partners.',
        'The places could hardly be more different, and the questions keep repeating. Where does the water go? What is the soil ready for? What keeps knocking this place back? Who will be here in ten years to look after it?',
        'What I write under this heading comes from live projects, including the parts that did not go to plan. Those are often the most useful.'
      ],
      quote: 'How can I be in symbiotic relationship with the world around me, as opposed to just taking? How can I give back?',
      partsTitle: 'Four kinds of ground',
      parts: [
        { title: 'Forests', text: 'Coastal, Mistbelt and mountain forest, in South Africa and Malawi. Mostly patient work: clearing what crowds the forest out, planting what belongs, and coming back.', link: ['Forests for Life', '/projects/forests-for-life/'] },
        { title: 'City ground', text: 'Food gardens, indigenous planting and places to gather, held by the community organisations that live beside them.', link: ['Green Zones', '/projects/green-zones/'] },
        { title: 'Farms', text: 'Food planted the way a forest grows, in layers, so that the harvest and the soil get better together.', link: ['Syntropic Agroforestry', '/projects/syntropic-agroforestry/'] },
        { title: 'Whole bioregions', text: 'A river valley or a mountain and everyone who lives around it, read as one place before anything is planned.', link: ['Mulanje', '/projects/mulanje/'] }
      ],
      second: { img: view, alt: 'Low sun over a forested valley, seen from a wooden walkway between trees', caption: 'Looking out over Mistbelt forest, Hogsback, Eastern Cape.' },
      tryTitle: 'One thing to try', tryText: 'Find out which river the rain on your roof ends up in. Then find out who looks after it, and go and say hello.',
      threads: ['landscape-restoration', 'bioregional-strategy', 'syntropic-agroforestry', 'urban-greening'], more: ['See where the work is rooted', '/#field-notes']
    }
  },
  {
    slug: 'regenerative-culture', href: '/landscapes/regenerative-culture/', tone: 'olive', no: 'III. Culture', icon: 'sprout', title: 'Regenerative culture',
    text: 'The provocation: what systems we want to grow, and what the shift asks of organisations, economies and us.',
    page: {
      photo: { img: round, alt: 'A round community garden seen from the air, planted in rings around a brightly painted centre, with people gathered at its edge', credit: 'Philippi Village, Cape Town. Greenpop' },
      lead: 'When people tend their land and one another for long enough, something larger begins to grow between them. I call that a regenerative culture.',
      body: [
        'For the last twelve years I have described my work in one sentence: to seed a regenerative culture, through the restoration of inner and outer landscapes. The first two are things we can go out and do. This third one is what we hope will grow from them, in the way we decide, share, work and celebrate.',
        'I see it in small places. Neighbours who share a firebreak and a nursery. A garden that belongs to the street it stands on. A project that carries on when the funding pauses, because the people in it like and trust each other.',
        'I don’t have a finished picture of it. This is where I ask the bigger questions out loud, and I would love to hear how you answer them.'
      ],
      quote: 'The landscapes and spaces that we design and transform, change us in return, shaping our behaviours, the way we think, and the way we live.', quoteFrom: '/letters/001-humble-beginnings/',
      partsTitle: 'Questions I keep coming back to',
      parts: [
        { title: 'What do we count as wealth?', text: 'Soil, clean water, skill, trust and time are all wealth. What would change if we looked after them the way we look after money?' },
        { title: 'Who decides, and who is missing?', text: 'The people who live with a decision longest should be there when it is made. So should some voice for the river.' },
        { title: 'Can money belong to a place?', text: 'Restoration takes decades, and most grants last two or three years. What would funding look like if it moved at the speed of a forest?', link: ['Bioregional Strategy', '/threads/bioregional-strategy/'] },
        { title: 'What do we celebrate?', text: 'Planting days, harvests, a tree that made it through its fifth summer. A culture is partly the things it stops work for.' }
      ],
      feature: {
        id: 'festivals-of-action', title: 'Festivals of action',
        body: [
          'Greenpop has a good name for one kind of celebration: a festival of action. People come together for a few days of music, food, talks and workshops, and in the middle of it everybody goes out to plant trees.',
          'In October 2022 the Eden Festival of Action came to us at Kraaibosch, and planted about 1,000 trees in a day.',
          'Reforest Fest is the longest running of them. It began in 2011 and is held at Bodhi Khaya, near Gansbaai. On the Saturday morning the music pauses, and everybody plants for the forest in the Uilenkraal valley. In April 2026 more than a thousand people planted 8,327 trees in one morning. That year it also won gold at the Eco-Logic Awards. The next one is in 2028.',
          'In 2025 restoration practitioners from around the world joined us for the days leading into Reforest Fest, with the G20 Global Land Initiative. I facilitated alongside my Greenpop colleagues, and we looked at how a festival of action could grow in other countries.',
          'For me this is what a regenerative culture can look like for a few days: work, food and music in the same field. What would your valley stop work to celebrate?'
        ],
        links: [['Reforest Fest', 'https://www.greenpop.org/reforest-fest'], ['Greenpop’s festivals and events', 'https://www.greenpop.org/our-work/events']],
        photo: { img: planting, alt: 'Many people planting young trees on a mulched slope below tall gum trees', caption: 'Festival planting day at Kraaibosch, October 2022.' }
      },
      second: { img: table, alt: 'About a dozen people around long wooden tables in a bright room with forest outside the windows', caption: 'Farmers, foresters, researchers and educators at one table. Limuru, Kenya, July 2026.' },
      tryTitle: 'One thing to try', tryText: 'Ask someone you work with: would we still be doing this together if the money stopped? See where the conversation goes.',
      threads: ['regenerative-leadership', 'ecovillage-design', 'bioregional-strategy'], more: ['See how we could work together', '/work-with-me/']
    }
  },
  {
    slug: 'nature-tech', href: '/threads/nature-tech/', tone: 'earth', no: 'IV. Tech', icon: 'brain-circuit', title: 'Nature tech',
    text: 'Knowledge systems, living maps and AI in service of life: what we build, who owns it, and whether it leaves people more capable.'
  }
];
