// The longer parts of the thread pages: sections of words with pictures.
// The baselines and dashboards are Greenpop's.
import type { ImageMetadata } from 'astro';
import foodForest from '../assets/reels/kra-food-forest.jpg';
import { journey } from './journey';
import type { Reel } from './reels';

export interface Figure { img: ImageMetadata; alt: string; caption: string; credit?: string; zoom?: boolean; }
export interface Section { id?: string; step?: number; title: string; body: string[]; steps?: [string, string, string?][]; reel?: Reel; figures?: Figure[]; link?: [string, string]; loop?: boolean; diagrams?: ('growth' | 'money' | 'ladder' | 'sides')[]; }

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
    },
    {
      id: 'baseline-assessment', step: 2, title: 'The baseline assessment',
      body: [
        'The first bioregional baseline I led at Greenpop grew out of our work below Mount Mulanje in Malawi. Others have followed, in southern and eastern Africa.',
        'A baseline is a portrait of a living place before anyone plans for it. It follows water from the high ground to the sea. It looks at soil, plants and animals, and equally at history, language, livelihoods, land rights and who makes decisions. Seeing them side by side is what changes the plan.',
        'Most of these portraits are still desk studies. They stay drafts until the people who live there have read them and put them right.'
      ],
    },
    {
      id: 'convening', step: 3, title: 'Convening and facilitation',
      body: [
        'A good map is an invitation. People lean over it, point, and tell you what it has missed. So the next step is to bring it into a room, with landowners and farmers, traditional leaders and local government, the people who work the land and the people who are seldom asked.',
        'On 11 August 2025 about 45 people from around Mount Mulanje met for a bioregional strategy workshop. They put a future into words: healthy forests, clean rivers, fertile soil, strong local governance, and livelihoods that can hold through a changing climate. They could gather around a simple name, Beautiful Mulanje.',
        'Before we design anything new, we ask what people are already doing together that works. After the workshop, somebody has to keep tending those relationships. That is slower work, and most of what follows depends on it.'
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
        'We begin with the future they want and work back from there to the first steps. Then we look for the few moves that would shift the most.',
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
        'A strategy needs a kitchen table. In a bioregion that is a learning centre, and its physical home is what we call a BioHub: a farm, a food forest, a nursery or a small campus where people can come and see the work, get their hands into it, and carry it home.',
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
  'nature-tech': [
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
        { img: foodForest, alt: 'Bananas, vegetables and young trees growing together in a sunny clearing', caption: 'The food forest at Kraaibosch, July 2022.', credit: 'Chris Nash' }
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
