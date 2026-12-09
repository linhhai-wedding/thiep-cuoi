import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Use './' base so static assets resolve on GitHub Pages subpaths as well as root domains
export default defineConfig({
  plugins: [react()],
  base: './',
});
