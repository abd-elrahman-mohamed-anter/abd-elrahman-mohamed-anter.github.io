import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Single page, no backend. `base: './'` keeps asset paths relative, so the same
// dist works on a project page (user.github.io/repo) and on a user page.
export default defineConfig({
  base: './',
  plugins: [react()],
  build: { chunkSizeWarningLimit: 1500 }
});
