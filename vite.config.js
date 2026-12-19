import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // Served from https://priyamanicka.github.io/
  base: '/',
  server: { port: 5173 },
});
