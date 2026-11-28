import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// dev rejimda /api so'rovlari Express serverga (5000) boradi
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: { '/api': 'http://localhost:5000' },
  },
})
