import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://chrisnash.earth',
  integrations: [sitemap({ filter: (page) => !page.endsWith('/thanks/') })],
  build: { format: 'directory' }
});
