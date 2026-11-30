// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://daniel0052.github.io',
  integrations: [sitemap()],
  // CSP em <meta> exige style-src 'self': nada de CSS inline (NFR-SEC-02).
  build: { inlineStylesheets: 'never' },
  // ...e nada de JS inline (script-src 'self').
  vite: { build: { assetsInlineLimit: 0 } },
});
