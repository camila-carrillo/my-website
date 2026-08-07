import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite' // this is a plugin
import path from 'path'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()], // if we don't add plugin, proj won't be config w/ vite
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    }
  }
})
