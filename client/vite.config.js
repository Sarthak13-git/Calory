import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

/**
 * vite.config.js
 *
 * The proxy setting is the most important piece for development:
 * - Any request from the client starting with /api is forwarded to
 *   the Express server on port 5000.
 * - This avoids CORS issues during development and mirrors how a
 *   reverse proxy (nginx) would behave in production.
 * - changeOrigin: true ensures the Host header matches the target,
 *   which is required by Express's CORS checks.
 */
export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    proxy: {
      '/api': {
        target: 'http://localhost:5000',
        changeOrigin: true,
      },
    },
  },
});
