import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: process.env.PUBLIC_SITE_URL || 'https://vaelntn.github.io',
  base: process.env.PUBLIC_BASE_PATH || '/',
  output: 'static',
  integrations: [sitemap()],
});
