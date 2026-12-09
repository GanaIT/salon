import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Relative base so the build works on any GitHub Pages path
// (https://<user>.github.io/<repo>/) without extra config.
export default defineConfig({
  plugins: [react()],
  base: './',
})
