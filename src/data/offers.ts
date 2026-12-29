// The four ways to work with Chris: one entry makes a card on Home, a card on Work with me and a page of its own.
// No prices, client names or results:
// add those only when Chris gives them. Restoration work is contracted by Greenpop, not by Chris.
import type { Picture } from './work';
import speaking from '../assets/photos/saca-facilitating.jpg';
import circle from '../assets/photos/circle-under-trees.jpg';
import valley from '../assets/photos/uilenkraal-aerial.jpg';
import light from '../assets/photos/escarpment-light-rays.jpg';

export interface Service { title: string; text: string; leave: string; format: string }
export interface Offer {
  slug: string; icon: string; title: string; text: string; photo: Picture; lead: string;
  facts: [string, string][]; body: string[]; servicesTitle: string; services: Service[];
  stepsTitle: string; steps: { title: string; text: string }[];
  ground?: { title: string; body: string[]; links: [string, string][] };
  send: string[]; subject: string; button: string;
}

export const offers: Offer[] = [
  {
    slug: 'ai-operating-systems', icon: 'network', title: 'AI operating systems for impact organisations',
    text: 'Institutional knowledge management systems, live data dashboards and AI workflows, joined into one system that gives your team shared intelligence.',
    photo: { img: light, alt: 'Light breaking through cloud over open grassland below the Drakensberg' },
    lead: 'One place where your team’s knowledge, numbers and daily work meet, and that you own and can run without me.',
    facts: [
      ['For', 'Small and medium-sized teams doing work that matters, with knowledge in too many places'],
      ['Where', 'Online anywhere, and in person in Cape Town'],
      ['Tools', 'I start with what you already have'],
      ['Fees', 'A fixed scope and a fixed price, agreed in writing first']
    ],
    body: [
      'In many organisations the real knowledge sits in one person’s head, an old folder and a message thread. When that person leaves, the team starts again.',
      'An AI operating system is a plain idea with a grand name. Your key documents go into one well-kept knowledge base. Your important numbers go onto one live page. A few repeated tasks are done with the help of AI, with a person checking. Because the three are joined, each one makes the others better.',
      'I am a restoration practitioner who builds these systems because I needed one. I use mine every day, and I know where they break.'
    ],
    servicesTitle: 'Four ways in',
    services: [
      { title: 'Team workshop', text: 'Your team learns to use AI well on its own real work, and starts a shared knowledge base. We meet again twice, because one session is soon forgotten.', leave: 'A starter knowledge base, a one-page AI policy, and a task your team can now do better.', format: 'Half a day, and two one-hour follow-ups. Up to 12 people' },
      { title: 'Systems health check', text: 'I look at what you already run: tools, folders, automations and habits. We time a few real tasks, so that any later gain can be measured.', leave: 'What to keep, fix, replace or retire, a 90-day path, and quick fixes for this week.', format: 'Two weeks' },
      { title: 'Build it with your team', text: 'We set up the knowledge base, bring in your core documents, build three working AI workflows and one live dashboard, and train the people who will run it.', leave: 'A working system, a simple manual, and a second person who knows how to run it.', format: 'Four to six weeks' },
      { title: 'Ongoing care', text: 'A regular check, repairs, office hours for questions, and one new workflow each quarter.', leave: 'A system that stays true as your work changes.', format: 'One or two days a month, after a build' }
    ],
    stepsTitle: 'What I promise',
    steps: [
      { title: 'You own it', text: 'Your knowledge stays in plain files that you can open, move and keep.' },
      { title: 'Your material stays with you', text: 'I work from what you choose to show me, and we agree who may see what before anything is built.' },
      { title: 'Some things stay human', text: 'We write that list together at the start: the decisions, relationships and words that AI should not touch.' },
      { title: 'Measured, not guessed', text: 'We time the work before and after. If something does not help, we take it out.' },
      { title: 'It must work without me', text: 'Every routine has an owner in your team and a day in the week.' }
    ],
    ground: {
      title: 'The thinking behind it',
      body: [
        'I came to this through the land. Restoration takes decades, and people move on, so the work needs a memory that can be checked and handed over. The same is true of most organisations that serve something larger than themselves.'
      ],
      links: [['Nature tech', '/threads/nature-tech/']]
    },
    send: ['What your organisation does, and how many people', 'Where your knowledge lives today', 'One task that takes far too long', 'What worries you about AI'],
    subject: 'AI operating system', button: 'Tell me where it hurts'
  },
  {
    slug: 'consulting-with-greenpop', icon: 'handshake', title: 'Consulting with Greenpop',
    text: 'Tell me what you want to see change and what you have to work with. I design the strategy, the programme and the projects, from bioregional assessments and GIS baselines to landscape design, restoration, urban greening and agroforestry, and we deliver it with Greenpop’s team and partners.',
    photo: { img: valley, alt: 'The Uilenkraal valley from the air, with young forest and fynbos spreading across a slope', credit: 'Photo: Greenpop' },
    lead: 'From reading a whole landscape to planting and caring for it, with a team that has done the work.',
    facts: [
      ['For', 'Landowners, companies, funders, developers and public bodies'],
      ['Where', 'Southern and East Africa first. Elsewhere, ask'],
      ['Through', 'Greenpop, who contract and deliver the work'],
      ['Fees', 'In a written proposal from Greenpop, once the scope is clear']
    ],
    body: [
      'You may have a farm, a valley, a schoolyard or a city block, and a sense that it could be more alive than it is. Or a commitment to nature that needs to become real work in a real place.',
      'I help you to turn that into a plan which fits the land, the people and the budget. Then Greenpop’s team and partners can carry it out, and come back to see how it is doing.'
    ],
    servicesTitle: 'What we can do for you',
    services: [
      { title: 'Bioregional assessment and strategy', text: 'We read the place across seven dimensions: physical, biological, social, cultural, economic, political and infrastructural. Then we shape a strategy with the people who live there.', leave: 'A strategy, and priorities you can act on.', format: 'For a catchment, a district or a large estate' },
      { title: 'GIS baseline assessment', text: 'We map what is there now: soils, water, vegetation, land use and change over time, from satellite and open data, and check it on foot.', leave: 'Maps you can keep using, and a written baseline that says how sure it is.', format: 'For one site or a whole landscape' },
      { title: 'Landscape design', text: 'From an opening workshop to sketches, a concept masterplan and, where you need them, detailed drawings and a bill of quantities.', leave: 'A design you can build from, shaped by the people who will use it.', format: 'For farms, schools, parks and neighbourhoods' },
      { title: 'Programme and project development', text: 'We turn a strategy into a programme: which projects come first, who does what, what it costs, and how you will know that it is working.', leave: 'A programme plan with a budget and a first set of projects, ready to fund or to start.', format: 'For organisations, funders and partnerships' },
      { title: 'Restoration, greening and agroforestry', text: 'Forest and river restoration, community green zones, food gardens and layered food forests, delivered on the ground.', leave: 'Living work in the ground, with local people trained to look after it.', format: 'One site, or a programme of many' },
      { title: 'Care and monitoring', text: 'Return visits, maintenance and honest counting in the years after planting, when most of the outcome is decided.', leave: 'Clear records of what lived, what did not, and what to do next.', format: 'Season by season' }
    ],
    stepsTitle: 'How it works',
    steps: [
      { title: 'A first conversation', text: 'You tell me the outcomes, the resources and the limits. I say plainly if we are the right people.' },
      { title: 'A written proposal', text: 'Greenpop sets out the scope, the team, the timing and the cost.' },
      { title: 'Read the place', text: 'A site visit, a baseline, and an opening workshop with the people it touches.' },
      { title: 'Design, then do', text: 'Strategy or drawings first, agreed with you, and then the work on the ground.' },
      { title: 'Come back', text: 'We return, measure and adjust. That part belongs in the plan from the start.' }
    ],
    ground: {
      title: 'See the work',
      body: [
        'I am Head of Restoration at Greenpop, which has been planting and greening since 2010. These projects show the range, from one valley to ten city neighbourhoods. What they achieved belongs to Greenpop, its partners and the communities who look after the places.'
      ],
      links: [['Uilenkraal', '/projects/uilenkraal/'], ['Mulanje', '/projects/mulanje/'], ['The green zones', '/projects/green-zones/'], ['Syntropic agroforestry', '/projects/syntropic-agroforestry/']]
    },
    send: ['Where the land is, and roughly how big', 'What you want to be different in five or ten years', 'Who lives there, uses it or owns it', 'Your timing, and your budget if you have one'],
    subject: 'Consulting with Greenpop', button: 'Tell me about your place'
  },
  {
    slug: 'facilitation', icon: 'lightbulb', title: 'Facilitation',
    text: 'Workshops and design processes for teams, communities and ecovillages, helping groups listen deeply, find shared purpose and shape the path forward together.',
    photo: { img: circle, alt: 'People sitting in a circle under tall trees, listening to one another', focus: '50% 60%', credit: 'Photo: PaulSao' },
    lead: 'I hold the room while your group finds the future it wants, and then works back to the first steps.',
    facts: [
      ['For', 'Teams, partnerships, communities and ecovillages'],
      ['Where', 'In person across Africa, online anywhere'],
      ['Fees', 'Quoted in writing after a first conversation']
    ],
    body: [
      'Many groups meet around a problem, and leave with a longer list of problems. I like to begin somewhere else, with what people love about the place or the work, and what they would be proud to hand on.',
      'I am trained in Theory U facilitation. In plain words, it asks a group to slow down, look honestly at what is, listen for what wants to happen, and then try something small together. I plan the day with care, and I change it when the room needs something else.',
      'I trained with Ubuntu.Lab, and took part in the first international pilot of Kincentric Leadership.'
    ],
    servicesTitle: 'What I can hold for you',
    services: [
      { title: 'A vision workshop', text: 'For a team or a group of partners who need a shared direction. We listen, name the future people want, and work backwards from it.', leave: 'A vision in your own words, and the first few steps with a name beside each one.', format: 'One or two days' },
      { title: 'Project inception', text: 'For a new project with many partners. Everyone meets, hears what the others need, walks the site and agrees what the work is for.', leave: 'A shared picture of the project, the open questions, and who carries what.', format: 'One day, on site where we can' },
      { title: 'A longer change process', text: 'For stakeholders in one landscape, or one organisation at a turning point. A series of sessions that moves from listening to small experiments.', leave: 'A direction people helped to make, and early trials to learn from.', format: 'Several sessions over some months' },
      { title: 'Community and ecovillage design', text: 'For people who want to live or work together on land. We look at the social, economic, ecological and cultural sides as one design.', leave: 'Agreements on how you decide and repair things, and a first design to work from.', format: 'A weekend, or a series' },
      { title: 'Stakeholder engagement', text: 'For work that touches many people. We find out who is affected and who is missing, meet them where they are, and bring them together to shape the plan before it is fixed.', leave: 'A map of who is involved, what each group hopes for and worries about, and how they will stay part of the work.', format: 'One meeting, or a series through the project' }
    ],
    stepsTitle: 'How it works',
    steps: [
      { title: 'Listen first', text: 'I speak with you, and with a few of the people who will be there, before I plan anything.' },
      { title: 'Design the day', text: 'You see the plan and the questions beforehand, and we change what does not fit.' },
      { title: 'Hold the room', text: 'Everyone speaks. Quiet, walking and small groups do as much of the work as the big circle.' },
      { title: 'Write it down', text: 'You receive what the group said and decided, in its own words, while it is still warm.' }
    ],
    send: ['Who the group is, and how many people', 'What is alive or stuck at the moment', 'What a good outcome would look like', 'Where and when, and your budget if you have one'],
    subject: 'Facilitation', button: 'Tell me about your group'
  },
  {
    slug: 'speaking', icon: 'mic', title: 'Speaking',
    text: 'Keynotes, courses and hands-on workshops on restoring land and the cultures that tend it, drawn from over a decade in the field.',
    photo: { img: speaking, alt: 'Chris Nash speaking beside a flip chart in a bright wooden room in Limuru, Kenya', focus: '60% 40%' },
    lead: 'Stories and working knowledge from live restoration projects, for people who want to do something with what they hear.',
    facts: [
      ['For', 'Conferences, universities, networks, funders, companies and schools of practice'],
      ['Where', 'In person across Africa, online anywhere'],
      ['Fees', 'Quoted in writing after a first conversation']
    ],
    body: [
      'I speak about land I know. That means the forest that burned, the trees that died and why, the neighbours who made the difference, and what the numbers said a few years later.',
      'Each talk is made for the people in the room. I ask what they are working on first, and choose the projects and questions that will be useful to them.'
    ],
    servicesTitle: 'Three ways to have me in the room',
    services: [
      { title: 'A talk or a panel', text: 'A keynote, a panel seat or a conversation on stage, built around one clear idea and the projects it came from.', leave: 'One idea people can repeat, and a first step they can take.', format: 'One session, in person or online' },
      { title: 'Teaching', text: 'A guest class or a module in your course: landscape restoration, permaculture and ecovillage design, soil, syntropic agroforestry, or reading a bioregion.', leave: 'A method learners have practised on a real place, with the notes to use it again.', format: 'A single class, or a series' },
      { title: 'A hands-on workshop', text: 'A day on the land. We read the site, talk about water and soil, and then plant, prune or build something together.', leave: 'Dirty hands, a shared reading of the place, and work that stays in the ground.', format: 'Half a day to a few days, on site' }
    ],
    stepsTitle: 'How it works',
    steps: [
      { title: 'We talk', text: 'Who is coming, what they care about, and what you hope will be different afterwards.' },
      { title: 'I send an outline', text: 'The idea, the projects I will draw on, the format and the fee, on one page.' },
      { title: 'I make it for your people', text: 'Real pictures, real figures with their sources, and time for questions.' },
      { title: 'You keep the notes', text: 'A short summary with links, so the talk can keep working after the day.' }
    ],
    ground: {
      title: 'Where it comes from',
      body: [
        'I have co-facilitated three permaculture design courses, in 2017, 2020 and 2021, and a month-long ecovillage design course at Gaia Ashram in Thailand in 2019.',
        'The rest comes from the field: a wine farm below Sir Lowry’s Pass, a burnt forest on the Garden Route, ten green zones in four cities, and forests in South Africa and Malawi.'
      ],
      links: [['Lithos wine farm', '/projects/lithos/'], ['Kraaibosch', '/projects/kraaibosch/'], ['The green zones', '/projects/green-zones/']]
    },
    send: ['Your event, the date and the place', 'Who will be there, and roughly how many', 'What you would love them to leave with', 'Your budget, if you have one'],
    subject: 'Speaking', button: 'Invite me to speak'
  }
];
