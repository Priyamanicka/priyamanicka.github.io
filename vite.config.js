import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Source lives in ./site. `npm run build` writes the finished site to the
// repository root, so GitHub Pages "Deploy from a branch" (main, / root)
// serves the built site. Served from https://priyamanicka.github.io/
export default defineConfig({
  root: 'site',
  base: '/',
  plugins: [react()],
  build: { outDir: '..', emptyOutDir: false },
  server: { port: 5173 },
});
