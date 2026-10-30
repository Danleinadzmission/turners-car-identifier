import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: { "/predict": "http://127.0.0.1:3000" }, // proxy for API calls it helps dev work locally
  },
});
