import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Le site est publié sur GitHub Pages à l'adresse /devoir-economie-fiche/.
// La navigation utilise des URL à ancre (#/...), donc aucune règle de réécriture n'est nécessaire.
export default defineConfig({
  base: '/devoir-economie-fiche/',
  plugins: [react()],
  build: {
    target: 'es2020',
    sourcemap: false,
    chunkSizeWarningLimit: 900,
    rollupOptions: {
      output: {
        manualChunks: {
          react: ['react', 'react-dom'],
        },
      },
    },
  },
  test: {
    environment: 'node',
    include: ['tests/**/*.test.ts'],
  },
});
