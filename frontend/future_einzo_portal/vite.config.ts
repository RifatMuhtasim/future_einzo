import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Plain always-online web app: no PWA plugin, no service worker, no Dexie.
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: { port: 5174 },
})
