import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      // Forward /api calls to Spring Boot backend during dev
      '/api': {
        target: 'http://localhost:8080',
        changeOrigin: true
      },
      // Forward /ai calls to FastAPI AI service during dev
      '/ai': {
        target: 'http://localhost:8000',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/ai/, '')
      }
    }
  }
})
