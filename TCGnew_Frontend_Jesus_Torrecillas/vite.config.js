import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react()],
  server: {
    // Todas las peticiones que empiecen por /api se reenvían al backend.
    // Así el navegador cree que frontend y backend son el mismo sitio
    // y no hace falta configurar CORS en Express.
    proxy: {
      '/api': 'http://localhost:3000',
    },
  },
})