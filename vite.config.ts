import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Relative base so Capacitor Android/iOS WebViews can load assets.
export default defineConfig({
  plugins: [react()],
  base: './',
  build: {
    outDir: 'dist',
    emptyOutDir: true,
  },
});
