import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // Served from https://priyamanicka.github.io/priyadharshini-m/
  base: '/priyadharshini-m/',
  server: { port: 5173 },
});
