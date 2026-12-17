import { defineConfig } from 'vite';

export default defineConfig({
  // Relative asset paths so the built dist/ folder works at domain root,
  // any subpath (e.g. /sunny-resort/), or GitHub Pages without extra config.
  base: './',
  build: {
    chunkSizeWarningLimit: 800,
  },
});
