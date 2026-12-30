// Courses, workshops and gatherings Chris has led or helped to lead. Shown on the Facilitation page.
// Every line needs a source before it goes in. Newest first inside each group.
export interface Held { when: string; title: string; where: string; text?: string; href?: string; places?: string[]; }
export interface HeldGroup { icon: string; title: string; text: string; items: Held[]; }

export const held: HeldGroup[] = [
  {
    icon: 'thread-bioregional-strategy', title: 'Bioregions and landscapes',
    text: 'Bringing the people of one landscape into the same room.',
    items: [
      { when: 'Nov 2026', title: 'Stakeholder mapping, Third Circle of Belonging', where: 'Cape Bioregion Coalition, Cape Peninsula', text: 'About 28 people. I facilitated the mapping half of the day.' },
      { when: 'July 2026', title: 'Agroforestry inception workshop', where: 'Limuru, above Nairobi, Kenya', text: '28 people from 19 organisations opened a new programme together.', href: '/projects/syntropic-agroforestry/' },
      { when: 'March 2026', title: 'Fire resilience and restoration workshop', where: 'Uilenkraal valley, near Gansbaai', text: 'Co-facilitated.', href: '/projects/uilenkraal/' },
      { when: 'Aug 2025', title: 'Bioregional strategy workshop', where: 'Mulanje, Malawi', text: 'About 45 people from around the mountain. I convened it.', href: '/projects/mulanje/' }
    ]
  },
  {
    icon: 'thread-urban-greening', title: 'Neighbourhoods and cities',
    text: 'Listening and learning with the community groups who look after a place every day.',
    items: [
      { when: 'Nov 2026', title: 'Organic waste and soil health workshop', where: 'Greenpop Eco Hub, Woodstock, Cape Town, for the Go2Africa team', text: 'Composting, worm farming and bokashi. Co-facilitated.' },
      { when: '2026', title: 'Community-Led Strategies for Lasting Change', where: 'Online, then in person in Cape Town, Pretoria and Durban', text: 'A Greenpop Academy course for community leaders, Green Zones partners among them. Co-facilitated.', href: '/projects/green-zones/' },
      { when: 'Nov 2025', title: 'Introduction to agroecology and syntropic agroforestry', where: 'Alexandra, Johannesburg, with Indoni Beautiful Seeds', text: 'Under a tree at one of the Green Zones, with a flip chart. Hosted and facilitated.', href: '/threads/syntropic-agroforestry/' },
      { when: 'Sept 2025', title: 'Agroecology and syntropic agroforestry', where: 'Ga-Rankuwa, Pretoria, with Faith and Hope Foundation', text: 'A two-day workshop.', href: '/threads/syntropic-agroforestry/' },
      { when: '2025', title: 'Corporate planting days', where: 'Cape Town and Johannesburg', text: 'Living Landscapes days at Philippi Village and in Alexandra, and a day at the Greenpop Eco Hub. Co-facilitated with the Greenpop team.' },
      { when: '2024 to 2025', title: 'Ten launch events, one for each Green Zone', where: 'Cape Town, Johannesburg, Durban and Pretoria', href: '/projects/green-zones/' },
      { when: '2023 to 2025', title: 'Ten stakeholder meetings, one for each Green Zone', where: 'Cape Town, Johannesburg, Durban and Pretoria', places: ['Philippi', 'Lawley', 'Eldorado Park', 'Durban North Beach', 'Lavender Hill', 'Soshanguve', 'Ga-Rankuwa', 'Alexandra, Suthani', 'Alexandra, Ndoni', 'Inanda'] }
    ]
  },
  {
    icon: 'thread-ecovillage-design', title: 'Permaculture and ecovillage design',
    text: 'Courses where people learn by designing a real piece of land, and the agreements to share it.',
    items: [
      { when: 'Oct 2023', title: 'Introduction to ecovillage design', where: 'Noordhoek, Cape Town', text: '13 people.' },
      { when: '2020 to 2022', title: 'Pachamama council meetings', where: 'Pachamama, Kraaibosch, Garden Route', text: 'I facilitated the meetings, and the participatory process in which we co-developed the ecovillage designs.', href: '/projects/kraaibosch/' },
      { when: '2020, 2021', title: 'Permaculture design courses', where: 'Pachamama, Kraaibosch, Garden Route', text: 'Two courses, hosted and co-facilitated.', href: '/projects/kraaibosch/' },
      { when: '2019', title: 'Ecovillage Design Education', where: 'Gaia Ashram, Thailand', text: 'Four weeks on the facilitation team. I led the economics week.', href: '/threads/ecovillage-design/' },
      { when: 'Dec 2017', title: 'Permaculture design course', where: 'Lithos, Sir Lowry’s Pass, Cape Town', text: '15 people. Hosted and co-facilitated.', href: '/projects/lithos/' },
      { when: '2017', title: 'Grow Your Own Food', where: 'Lithos, with Bio-Harmonic Permaculture', text: 'Two workshops, in February and March.' }
    ]
  },
  {
    icon: 'regenerative-culture', title: 'Festivals of action',
    text: 'Days of planting, learning and celebrating together.',
    items: [
      { when: 'April 2025', title: 'Scaling Festivals of Action', where: 'The days leading into Reforest Fest, Uilenkraal valley', text: 'Restoration practitioners from around the world, with the G20 Global Land Initiative. Facilitated with Greenpop colleagues.', href: '/landscapes/regenerative-culture/' }
    ]
  }
];
