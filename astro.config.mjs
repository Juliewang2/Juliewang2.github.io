// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://juliewang2.github.io',
  i18n: {
    locales: ['en', 'fr', 'zh'],
    defaultLocale: 'en',
    routing: { prefixDefaultLocale: true, redirectToDefaultLocale: false },
  },
});
