// Films on YouTube. Each was opened and allows embedding, checked on 29 December 2026. The stills are our own pictures.
import type { ImageMetadata } from 'astro';
import philippi from '../assets/reels/hgz-philippi-above.jpg';
import beds from '../assets/photos/kraaibosch-beds.jpg';
import newForest from '../assets/reels/kra-dusk.jpg';
export interface Film { id: string; title: string; length: string; still: ImageMetadata; caption: string; credit: string; /** Seconds in, when the part that matters starts later */ start?: number; }
export const films = {
  pachamama: { id: 'fniUSIKY0nQ', title: 'Pachamama Forest Restoration Project', length: '5 min', still: newForest, caption: 'Pachamama Forest Restoration Project, March 2023.', credit: 'Film: Pachamama Projects' },
  philippi: { id: 'gUY81Us7bbE', title: 'Philippi Village, Heineken Green Zone, Cape Town', length: '2 min 30', still: philippi, caption: 'The Philippi Village green zone in Cape Town, May 2024.', credit: 'Film and photo: Greenpop' },
  fireside: { id: 'Uqp52T4AUvs', title: 'Fireside Chat with John D. Liu and Pachamama', length: 'from 47 min', still: beds, caption: 'Fireside Chat with John D. Liu and Pachamama, 15 February 2023. It opens at the part on this model. My talk begins at about 21 minutes.', credit: 'Film: Ecosystem Restoration Communities. Photo: new beds at Kraaibosch', start: 2832 }
} satisfies Record<string, Film>;
