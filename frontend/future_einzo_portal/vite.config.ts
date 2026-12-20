import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'

// Plain always-online web app: no PWA plugin, no service worker, no Dexie.
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: { port: 5174 },
  test: {
    environment: 'jsdom',
    setupFiles: ['./src/test/setup.ts'],
    // api/client.ts refuses to load without a base URL; tests never touch the network.
    env: { VITE_API_BASE_URL: 'http://api.test' },
    restoreMocks: true,
  },
})
