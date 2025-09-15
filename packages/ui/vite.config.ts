import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import dts from "vite-plugin-dts";

export default defineConfig({
  plugins: [vue(), dts({ insertTypesEntry: true })],
  build: {
    lib: {
      entry: "src/lib/index.ts",
      name: "OrgUI",
      formats: ["es"],
      fileName: () => "index.es.js"
    },
    // 不把 element-plus 外挂，因为我们要"内置提供"
    rollupOptions: {
      external: ["vue"], // vue 仍然外部化
      output: { globals: { vue: "Vue" } }
    },
    outDir: "dist",
    sourcemap: true
  },
  resolve: {
    preserveSymlinks: false,
    dedupe: ["vue"] // 兜底确保只有一个 Vue 实例
  }
});