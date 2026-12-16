import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  // Relative addresses, so the site works at a domain root or in a subfolder such as GitHub Pages
  base: './',
  plugins: [react()],
});
