import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// During development, the React app runs on :5173 and the API on :3001.
// This proxy forwards any request starting with /api to the server, so the
// frontend code can just call fetch("/api/analyze") with no CORS headaches.
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      "/api": "http://localhost:3001",
    },
  },
});
