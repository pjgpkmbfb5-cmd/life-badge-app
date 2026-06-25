import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: '/life-badge-app/',
  plugins: [react()],
  server: {
    host: true,
    port: 5173
  }
})
