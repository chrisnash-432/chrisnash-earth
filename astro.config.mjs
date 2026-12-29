import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://chrisnash.earth',
  integrations: [sitemap({ filter: (page) => !/\/(thanks|check-your-email)\/$/.test(page) })],
  // The Now page came down on 29 December 2026. Old links go to Home.
  // Letter One was called Starting With Nothing until 29 December 2026. Its old address still works.
  redirects: { '/now': '/', '/letters/001-starting-with-nothing': '/letters/001-humble-beginnings/' },
  build: { format: 'directory' }
});
