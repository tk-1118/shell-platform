import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import path from "path";

export default defineConfig({
  plugins: [vue()],
  resolve: {
    preserveSymlinks: false,
    dedupe: ["vue","vue-router","pinia"],
    alias: {
      "@org/auth": path.resolve(__dirname, "../../packages/auth/src/lib/index.ts"),
      "@org/ui": path.resolve(__dirname, "../../packages/ui/dist/index.es.js"),
      "@org/shared": path.resolve(__dirname, "../../packages/shared/src/index.ts"),
      "@org/theme": path.resolve(__dirname, "../../packages/theme/src/lib/index.ts")
    }
  },
  server: { port: 5173 }
});