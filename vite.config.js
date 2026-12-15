import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// The 3D scene is loaded on demand, so Three.js lands in its own chunk.
export default defineConfig({
  plugins: [react()],
  build: { chunkSizeWarningLimit: 1000 },
})
