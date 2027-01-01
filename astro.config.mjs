import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://astrovasystems.com',
  trailingSlash: 'always',
  // HTML-aware whitespace handling, so spacing matches the reference design.
  compressHTML: true,
  integrations: [sitemap()],
  vite: { build: { assetsInlineLimit: 0 } },
});
