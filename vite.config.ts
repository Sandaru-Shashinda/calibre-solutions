import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    // Proxying /api to the Express server keeps the frontend on a single origin
    // in development, exactly as nginx does in production. That matters for the
    // admin session: the auth cookie is httpOnly + sameSite=lax, so it only
    // travels reliably when the page and the API share an origin.
    proxy: {
      '/api': {
        target: 'http://127.0.0.1:4000',
        changeOrigin: true,
      },
    },
  },
})
