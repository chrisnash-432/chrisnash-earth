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
  [/\bknowledge commons\b/i, '/topics/knowledge-commons/'],
  [/\b(?:bioregional )?financing facilit(?:y|ies)\b/i, '/topics/bioregional-financing/'],
  [/\bBioHubs?\b|\b(?:living |bioregional )?learning centres?\b/i, '/topics/learning-centres/'],
  [/\b(?:burnt|burned) forest\b|\bforest after fire\b/i, '/topics/forest-after-fire/'],
  [/\bcompost(?: heaps?|ing)?\b|\b(?:living|healthy) soil\b/i, '/topics/soil-and-compost/'],
  [/\bbioregional (?:strategy|baselines?|assessments?)\b|\bbioregioning\b|\bbioregion\b/i, '/threads/bioregional-strategy/'],
  [/\becovillage(?: design)?\b/i, '/threads/ecovillage-design/'],
  [/\bpermaculture\b/i, '/threads/ecological-design/#permaculture'],
  [/\burban greening\b/i, '/threads/urban-greening/'],
  [/\b(?:landscape|forest) restoration\b(?! cent)/i, '/threads/landscape-restoration/'],
  [/\bTheory U\b/, '/topics/theory-u/'],
  [/\bKincentric Leadership\b/, '/threads/regenerative-leadership/'],
  [/\bnature tech\b|\bknowledge base\b/i, '/threads/nature-tech/'],
  [/\bregenerative culture\b/i, '/landscapes/regenerative-culture/'],
  [/\bdepth psychology\b/i, '/landscapes/inner/#depth-psychology']
];
// Greenpop goes to its own site, and does not use up either limit.
const greenpop: [RegExp, string] = [/\bGreenpop\b/, SITE.greenpop];
const PER_PARAGRAPH = 2;
const PER_PAGE = 8;
const escape = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** Make one of these per page, then pass every paragraph through it in reading order. */
export function linker(path: string, already: string[] = []) {
  const page = (href: string) => href.split('#')[0];
  const used = new Set([path, ...already].map(page));
  let left = PER_PAGE;
  /** Pass true for short text, such as a list of facts, where only Greenpop should become a link. */
  return (text: string, greenpopOnly = false): string => {
    const found: { at: number; word: string; href: string }[] = [];
    for (const [word, href] of greenpopOnly ? [greenpop] : [greenpop, ...words]) {
      if (used.has(page(href))) continue;
      const m = word.exec(text);
      if (m) found.push({ at: m.index, word: m[0], href });
    }
    let out = '', from = 0, n = 0;
    for (const f of found.sort((a, b) => a.at - b.at)) {
      const own = f.href !== SITE.greenpop;
      if (own && (n === PER_PARAGRAPH || left === 0)) continue;
      if (f.at < from || used.has(page(f.href))) continue;
      out += `${escape(text.slice(from, f.at))}<a href="${f.href}">${escape(f.word)}</a>`;
      from = f.at + f.word.length;
      used.add(page(f.href));
      if (own) { n++; left--; }
    }
    return out + escape(text.slice(from));
  };
}
