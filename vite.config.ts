import { defineConfig } from 'vite';

// Relative base so the built hub works both at the domain root (komtufity.github.io)
// and when previewed from a nested folder during verification.
export default defineConfig({
  base: './',
  server: {
    port: 5190,
    strictPort: true,
  },
  preview: {
    port: 4290,
    strictPort: true,
  },
  build: {
    target: 'es2022',
    sourcemap: false,
    chunkSizeWarningLimit: 1200,
  },
});
