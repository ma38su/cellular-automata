import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

// GitHub Pages (legacy) serves the committed build output in docs/
// under https://ma38su.github.io/cellular-automata/
export default defineConfig({
  plugins: [react()],
  base: '/cellular-automata/',
  build: {
    outDir: 'docs',
    emptyOutDir: true,
  },
  test: {
    environment: 'jsdom',
    setupFiles: './src/setupTests.ts',
  },
});
