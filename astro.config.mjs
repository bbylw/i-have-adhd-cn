// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// Tailwind v4 走 Vite 插件（不使用 postcss 插件）
export default defineConfig({
  site: 'https://adhd.ndjp.net',
  vite: {
    plugins: [tailwindcss()],
  },
  build: {
    inlineStylesheets: 'auto',
  },
});
