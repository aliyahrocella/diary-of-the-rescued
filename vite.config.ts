import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: '/diary-of-the-rescued/',
  plugins: [react()],
})
