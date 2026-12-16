import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base './' funciona en cualquier ruta de GitHub Pages.
export default defineConfig({
  base: './',
  plugins: [react()],
})
