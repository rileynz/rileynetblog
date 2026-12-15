import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://blog.rileynet.stream',
  integrations: [sitemap({ filter: (page) => !page.includes('/search/') })],
  build: { format: 'directory' },
  markdown: { shikiConfig: { theme: 'github-light' } },
});
