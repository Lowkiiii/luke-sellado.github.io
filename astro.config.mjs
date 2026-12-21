import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://lowkiiii.github.io',
  base: '/luke-sellado.github.io',
  integrations: [sitemap()],
  trailingSlash: 'always',
});
