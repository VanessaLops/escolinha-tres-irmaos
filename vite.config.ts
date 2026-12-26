import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  // Caminho relativo: funciona no GitHub Pages (subpasta) e no Firebase (raiz).
  base: './',
  plugins: [react()],
})
