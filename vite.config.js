import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  // Relative asset URLs keep the production build working on GitHub Pages
  // project sites, which are served from /repository-name/.
  base: './',
  plugins: [react()],
})
