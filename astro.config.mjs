import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

const siteUrl =
  process.env.SITE_URL ||
  process.env.CF_PAGES_URL ||
  'https://marianna-tabala-portfolio.pages.dev';

// https://astro.build/config
export default defineConfig({
  site: siteUrl,
  vite: {
    plugins: [tailwindcss()],
  },
});
