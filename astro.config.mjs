// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://syedhassann.com',
  vite: {
    plugins: [tailwindcss()],
  },
});
