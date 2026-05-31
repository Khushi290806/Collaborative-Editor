import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

const contentSecurityPolicy = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-eval'",
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "font-src 'self' https://fonts.gstatic.com data:",
  "connect-src 'self' http://localhost:3000 ws://localhost:3000 http://localhost:5173 ws://localhost:5173",
  "img-src 'self' data: blob:",
  "worker-src 'self' blob:",
].join("; ");

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    headers: {
      "Content-Security-Policy": contentSecurityPolicy,
    },
  },
  build: {
    outDir: "../Backend/public",
    emptyOutDir: true,
  },
});
