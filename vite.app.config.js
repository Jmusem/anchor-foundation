// Builds the screens bundled inside the Android app (works offline, no server needed).
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const path = (p) => fileURLToPath(new URL(p, import.meta.url))

export default defineConfig({
  root: path('./app'),
  base: './',
  publicDir: false,
  plugins: [react()],
  define: { __SITE_URL__: JSON.stringify('https://anchorfoundation.co.ke'), __API_BASE__: JSON.stringify('https://anchorfoundation.co.ke') },
  server: { fs: { allow: [path('.')] } },
  build: { outDir: path('./android/app/src/main/assets/www'), emptyOutDir: true, target: 'es2019', assetsInlineLimit: 0 },
})
