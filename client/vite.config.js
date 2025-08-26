import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    host: true, // allows external IPs
    hmr: {
      protocol: 'ws',
      host: 'localhost', // or your IP if accessing externally
      port: 5173,
    },
  },

})



