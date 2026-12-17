// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  // Live demo on GitHub Pages (project site under /cayo-azul-pools-demo/).
  site: 'https://douglasbushea98-debug.github.io',
  base: '/cayo-azul-pools-demo',
  output: 'static',
  // External CSS files only, so the CSP needs no 'unsafe-inline' for styles.
  build: { inlineStylesheets: 'never' },
  vite: {
    plugins: [tailwindcss()],
    build: {
      sourcemap: false,
      // Never inline small scripts or fonts, so script-src and font-src can stay 'self'.
      assetsInlineLimit: 0,
    },
  },
});
