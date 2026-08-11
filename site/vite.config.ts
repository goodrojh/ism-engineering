import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// base подставляется под GitHub Pages (project pages живут в подпапке /<repo>/).
// Для собственного домена достаточно поставить base: '/'.
export default defineConfig({
  base: process.env.VITE_BASE ?? '/ism-engineering/',
  plugins: [react(), tailwindcss()],
  build: {
    assetsInlineLimit: 0,
  },
})
