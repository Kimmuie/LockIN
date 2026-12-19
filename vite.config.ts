import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
import path from "node:path";

// Tauri expects a fixed dev port (see src-tauri/tauri.conf.json -> build.devUrl).
export default defineConfig({
  plugins: [react()],
  resolve: { alias: { "@": path.resolve(__dirname, "src") } },
  clearScreen: false,
  server: { port: 1420, strictPort: true, watch: { ignored: ["**/src-tauri/**"] } },
  build: {
    target: "es2021",
    chunkSizeWarningLimit: 900,
    // Two pages: the main app and the transparent per-monitor overlay.
    rollupOptions: {
      input: { main: path.resolve(__dirname, "index.html"), overlay: path.resolve(__dirname, "overlay.html") },
    },
  },
  test: { environment: "node", include: ["src/**/*.test.ts"] },
});
