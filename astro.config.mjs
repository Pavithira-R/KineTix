import { defineConfig } from 'astro/config';

export default defineConfig({
  // Netlify sets URL to the address of the site. Shared links need it.
  site: process.env.URL,
});
