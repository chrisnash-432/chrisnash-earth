// Site-wide configuration. The pipeline and humans edit this file, not the templates.
export const SITE = {
  name: 'Chris Nash',
  title: 'Chris Nash · Inner & Outer Landscapes',
  tagline: 'Seeding a regenerative culture, through restoration of inner and outer landscapes.',
  description:
    'Chris Nash is a restoration leader and agroecologist in Cape Town, South Africa. A monthly letter on ecological restoration, inner development and regenerative culture across Africa.',
  url: 'https://chrisnash.earth',
  email: 'hi@chrisnash.earth',
  linkedin: 'https://www.linkedin.com/in/christopher-nash-bba628266',
  greenpop: 'https://greenpop.org',

  // Newsletter wiring: Kit form "Website letters". Kit emails a confirmation link and
  // nobody is on the list until they click it, then they land on /thanks/.
  // Leave empty to fall back to an email to Chris.
  kitFormAction: 'https://app.kit.com/forms/10396854/subscriptions',
  newsletterName: 'Inner & Outer Landscapes',
  newsletterPromise: 'One letter a month. Read in five minutes.',
  antiSpam: 'No noise, no selling, unsubscribe anytime.',

  // Role anchor shown near the hero for cold visitors.
  jobTitle: 'Head of Restoration',
  roleAnchor:
    'Head of Restoration at Greenpop · programmes across South Africa, Malawi, Kenya and Sierra Leone'
};

// Visit counting. Both empty means nothing is counted and no notice shows.
// The words on /privacy/ must match whatever is switched on here.
export const COUNTERS = {
  goatcounter: import.meta.env.PUBLIC_GOATCOUNTER ?? 'chrisnash', // the code before .goatcounter.com. No cookies, so no question.
  googleAnalytics: import.meta.env.PUBLIC_GA_ID ?? '' // starts with G-. Loads only after a visitor says yes.
};
