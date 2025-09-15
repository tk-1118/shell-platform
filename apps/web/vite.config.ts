import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import path from "path";

export default defineConfig({
  plugins: [vue()],
  resolve: {
    preserveSymlinks: false,
    dedupe: ["vue","vue-router","pinia"],
    alias: {
      "hehe-auth": path.resolve(__dirname, "../../packages/auth/src/lib/index.ts"),
      "hehe-ui": path.resolve(__dirname, "../../packages/ui/dist/index.es.js"),
      "hehe-shared": path.resolve(__dirname, "../../packages/shared/src/index.ts"),
      "hehe-theme": path.resolve(__dirname, "../../packages/theme/src/lib/index.ts")
    }
  },
  server: { port: 5173 }
});