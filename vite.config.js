import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// host: true exposes the dev server on your LAN so a phone can open the QR link.
export default defineConfig({
  base: '/Cataract-Vision-Wish-Card/',
  plugins: [react()],
  server: { host: true, port: 5173 },
});
