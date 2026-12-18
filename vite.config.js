import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: './', // Ensures assets load correctly on any cloud host or subpath
  plugins: [react()],
  server: {
    host: true, // Allows testing on local WiFi network / smartphones
    port: 5173,
    allowedHosts: true // Allows tunnels like trycloudflare.com / ngrok / localtunnel
  }
});
