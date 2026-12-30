import { SITE } from '../config';
// Key words that link to pages on this site. One line here and every page follows.
// Each page links a destination once, at its first mention, and never links to itself.
// Add a topic page, then point its words at it. Longer phrases go first.
const words: [RegExp, string][] = [
  [/\bAI operating systems?\b/i, '/work-with-me/ai-operating-systems/'],
  [/\bLithos\b|\bwine farm\b/, '/projects/lithos/'],
  // The Kraaibosch Dam is in the Overberg, a different place.
  [/\bPachamama\b|\bKraaibosch\b(?! Dam)/, '/projects/kraaibosch/'],
  [/\bUilenkraal(?: [Vv]alley)?\b|\bPlatbos\b(?! Conservation)/, '/projects/uilenkraal/'],
  [/\b(?:Mount )?Mulanje\b(?! Mission| Mountain)/, '/projects/mulanje/'],
  [/\bForests for Life\b|\bHogsback\b/, '/projects/forests-for-life/'],
  [/\b(?:Heineken )?[Gg]reen [Zz]ones\b/, '/projects/green-zones/'],
  [/\bLimuru\b/, '/projects/syntropic-agroforestry/'],
  [/\bMatamp(?: City)?\b/, '/projects/matamp/'],
  [/\bsyntropic agroforestry\b|\bagroforestry system\b/i, '/threads/syntropic-agroforestry/'],
  [/\bfood forests?\b/i, '/topics/food-forests/'],
  [/\b(?:tree |community )?nurser(?:y|ies)\b(?! school)/i, '/topics/tree-nurseries-and-seed/'],
  [/\bhealing plants\b|\b(?:medicinal|medicine|healing) (?:plants?|gardens?)\b|\bherbalism\b/i, '/topics/healing-plants/'],
  [/\bagroecology\b|\bfood as medicine\b|\bphysical healing\b/i, '/topics/physical-healing/'],
  [/\bknowledge commons\b/i, '/topics/knowledge-commons/'],
  [/\b(?:bioregional )?financing facilit(?:y|ies)\b/i, '/topics/bioregional-financing/'],
  [/\bBioHubs?\b|\b(?:living |bioregional )?learning centres?\b/i, '/topics/learning-centres/'],
  [/\b(?:burnt|burned) forest\b|\bforest after fire\b/i, '/topics/forest-after-fire/'],
  [/\b(?:Holistic )?[Oo]rganic [Mm]atter (?:[Mm]anagement )?[Mm]odel\b/, '/topics/organic-matter/'],
  [/\bcompost(?: heaps?|ing)?\b|\b(?:living|healthy) soil\b/i, '/topics/soil-and-compost/'],
  [/\bbioregional (?:strategy|baselines?|assessments?)\b|\bbioregioning\b|\bbioregion\b/i, '/threads/bioregional-strategy/'],
  [/\becovillage(?: design)?\b/i, '/threads/ecovillage-design/'],
  [/\bpermaculture\b/i, '/threads/ecological-design/#permaculture'],
  [/\burban greening\b/i, '/threads/urban-greening/'],
  [/\b(?:landscape|forest) restoration\b(?! cent)/i, '/threads/landscape-restoration/'],
  [/\bTheory U\b/, '/topics/theory-u/'],
  [/\bKincentric Leadership\b/, '/projects/kincentric-leadership/'],
  [/\bnature tech\b|\bknowledge base\b/i, '/threads/nature-tech/'],
  [/\bregenerative culture\b/i, '/landscapes/regenerative-culture/'],
  [/\bdepth psychology\b/i, '/landscapes/inner/#depth-psychology']
];
// Names that lead to other people's websites. Each address was opened and checked on 29 December 2026.
// The words above win, so a visitor meets Chris's own page on a subject before anyone else's.
// Left out on purpose: companies, private clients, and names whose own site could not be found.
const GP = 'https://www.greenpop.org';
const elsewhere: [RegExp, string][] = [
  [/\bGreenpop\b(?! Academy| Eco Hub| Portfolio)/, SITE.greenpop],
  [/\bPhilippi Village\b/, `${GP}/blog/transforming-philippi-village-through-urban-greening`],
  [/\bRise Above Development\b/, `${GP}/blog/rise-above-development`],
  [/\bReforest Fest\b/, `${GP}/reforest-fest`],
  [/\bPlatbos(?: Conservation Trust)?\b/, 'https://platbos.co.za/'],
  [/\bBodhi Khaya\b/, 'https://www.bodhikhaya.com/'],
  [/\bCape Parrot Project\b/, 'https://www.wildbirdtrust.com/projects/cape-parrot-project'],
  [/\bMulanje Mission Hospital\b/, 'https://mmh.mw/'],
  [/\bUNESCO World Heritage\b/, 'https://whc.unesco.org/en/list/1201'],
  [/\bCape Bioregion Coalition\b/, 'https://capebioregioncoalition.earth/'],
  [/\bG20 Global Land Initiative\b/, 'https://g20land.org/'],
  [/\bOpen Future Coalition\b/, 'https://www.openfuturecoalition.org/'],
  [/\bOsa Conservation\b/, 'https://osaconservation.org/'],
  [/\bGreenpop Academy\b/, 'https://hgz-programme.learnworlds.com'],
  [/\bEcosystem Restoration Communities\b/, 'https://www.ecosystemrestorationcommunities.org/'],
  // The book's title, with capitals. The page is the publisher's, and leads to the free download.
  [/\bBioregional Financing Facilities\b/, 'https://www.bfi.org/programs/bfi-design-lab/the-biofi-project/'],
  [/\bBioFi Project\b/, 'https://www.biofi.earth/'],
  [/\bOtto Scharmer\b/, 'https://ottoscharmer.com/'],
  [/\bGaia Ashram\b/, 'https://gaiaschoolasia.com/'],
  [/\bGaia Education\b/, 'https://www.gaiaeducation.org/'],
  [/\bGlobal Ecovillage Network\b/, 'https://ecovillage.org/'],
  [/\bMatrimandir\b/, 'https://auroville.org/page/matrimandir'],
  [/\bAuroville\b/, 'https://auroville.org/'],
  [/\bKincentric Leadership\b/i, 'https://www.kincentricleadership.org'],
  [/\bUbuntu\.Lab\b/, 'https://u-school.org/news/report-on-the-launch-of-the--ubuntulab-journey'],
  [/\bSchool of Applied Jungian Studies\b/, 'https://appliedjung.com/clp'],
  [/\bWork That Reconnects\b/, 'https://workthatreconnects.org'],
  [/\bJoanna Macy\b/, 'https://www.joannamacy.net/work'],
  [/\bCharles Eisenstein\b/, 'https://charleseisenstein.org/author'],
  [/\bDaniel Schmachtenberger\b/, 'https://civilizationemerging.com/'],
  [/\bErnst Götsch\b/, 'https://agendagotsch.com/en/what-is-syntropic-farming/'],
  [/\bDavid Holmgren\b(?!’s)/, 'https://permacultureprinciples.com/permaculture-principles/'],
  [/\bSand Talk\b/, 'https://www.textpublishing.com.au/books/sand-talk']
];
/** Greenpop's own words on its consulting. Its menu points to /consulting, which did not exist on 29 December 2026,
 *  so this goes to the consulting part of the front page. Change it here once the page is back. */
export const greenpopConsulting = `${GP}/#:~:text=Consulting%20for%20impact`;
/** A project's own page on Greenpop's site, for the button on that project's page. */
export const onGreenpop: Record<string, string> = {
  'forests-for-life': `${GP}/our-work/landscape-restoration/forests-for-life`,
  uilenkraal: `${GP}/our-work/landscape-restoration/forests-for-life/uilenkraal-forest-restoration-project`,
  mulanje: `${GP}/our-work/landscape-restoration/forests-for-life/mulanje-landscape-restoration-project`
};
const PER_PARAGRAPH = 2;
const PER_PAGE = 8;
const escape = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** Make one of these per page, then pass every paragraph through it in reading order. */
export function linker(path: string, already: string[] = []) {
  const page = (href: string) => href.split('#')[0];
  const used = new Set([path, ...already].map(page));
  let left = PER_PAGE;
  /** Pass true for short text, such as a list of facts, where only names with a website of their own should become links. */
  return (text: string, namesOnly = false): string => {
    const found: { at: number; word: string; href: string }[] = [];
    for (const [word, href] of namesOnly ? elsewhere : [...words, ...elsewhere]) {
      if (used.has(page(href))) continue;
      const m = word.exec(text);
      if (m) found.push({ at: m.index, word: m[0], href });
    }
    let out = '', from = 0, n = 0;
    for (const f of found.sort((a, b) => a.at - b.at)) {
      const own = f.href.startsWith('/');
      if (own && (n === PER_PARAGRAPH || left === 0)) continue;
      if (f.at < from || used.has(page(f.href))) continue;
      out += `${escape(text.slice(from, f.at))}<a${own ? '' : ' class="out"'} href="${f.href}">${escape(f.word)}</a>`;
      from = f.at + f.word.length;
      used.add(page(f.href));
      if (own) { n++; left--; }
    }
    return out + escape(text.slice(from));
  };
}
