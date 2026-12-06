import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://fiqoo.my.id',
  devToolbar: {
    enabled: false,
  },
  integrations: [mdx()],
  vite: {
    plugins: [tailwindcss()],
  },
});
