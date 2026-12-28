import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// host: true + allowedHosts: true deixam o preview funcionar em sandboxes
// remotos (ex.: FreeAI / Vercel Sandbox), onde o host público muda a cada sessão.
export default defineConfig({
  plugins: [react()],
  server: {
    host: true,
    allowedHosts: true,
  },
  preview: {
    host: true,
    allowedHosts: true,
  },
});
