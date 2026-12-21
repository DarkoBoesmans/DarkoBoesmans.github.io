import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// User site repo (DarkoBoesmans.github.io) → served from the root, no `base` needed.
export default defineConfig({
  site: 'https://darkoboesmans.github.io',
  trailingSlash: 'always',
  // Hashed CSS/JS/fonts go to dist/assets/ instead of dist/_astro/ (folders starting with "_" are reserved on some hosts).
  build: { assets: 'assets' },
  integrations: [
    // sitemap-index.xml met hreflang per pagina; de taalpoort (/) en de 404 horen er niet in.
    sitemap({
      filter: (page) => !/\/404\/?$/.test(page) && page !== 'https://darkoboesmans.github.io/',
      i18n: { defaultLocale: 'en', locales: { en: 'en', nl: 'nl-BE' } },
    }),
  ],
});
