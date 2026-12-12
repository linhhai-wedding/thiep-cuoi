import { resolve } from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Multi-entry build for `/`, `/nha-trai/`, and `/nha-gai/` with `./` base
// so static assets work cleanly on GitHub Pages subpaths and custom domains.
export default defineConfig({
  plugins: [react()],
  base: './',
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        nhaTrai: resolve(__dirname, 'nha-trai/index.html'),
        nhaGai: resolve(__dirname, 'nha-gai/index.html'),
      },
    },
  },
});
