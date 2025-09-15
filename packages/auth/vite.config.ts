import { defineConfig, UserConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import dts from "vite-plugin-dts";

const isLib = process.env.LIB_BUILD === "1";

const lib: UserConfig = {
  plugins: [dts({ insertTypesEntry: true })],
  build: {
    lib: { entry: "src/lib/index.ts", name: "Auth", formats: ["es"], fileName: () => "index.es.js" },
    rollupOptions: { external: ["vue","vue-router","pinia"], output: { globals: { vue: "Vue" } } },
    outDir: "dist", sourcemap: true
  },
  resolve: { preserveSymlinks: false, dedupe: ["vue","vue-router","pinia","element-plus"] }
};

const app: UserConfig = {
  plugins: [vue()],
  root: "src/app",
  resolve: { preserveSymlinks: false, dedupe: ["vue","vue-router","pinia","element-plus"] },
  server: { port: 5181 }
};

export default defineConfig(isLib ? lib : app);