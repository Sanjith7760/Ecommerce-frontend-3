// vite.config.js

import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173, // Your frontend will run here
    proxy: {
      // Proxy requests from /api to your Spring Boot Gateway
      '/api': {
        target: 'http://localhost:8080', // Your API Gateway
        changeOrigin: true,
      },
    },
  },
});