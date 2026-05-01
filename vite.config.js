import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@":        path.resolve(__dirname, "./src"),
      "@config":  path.resolve(__dirname, "./config"),
      "@services":path.resolve(__dirname, "./services"),
      "@store":   path.resolve(__dirname, "./store"),
      "@utils":   path.resolve(__dirname, "./src/utils"),
      "@components": path.resolve(__dirname, "./src/components"),
    },
  },
  server: {
    port: 5173,
    proxy: {
      "/api": {
        target: "http://localhost:5000",
        changeOrigin: true,
      },
    },
  },
});
