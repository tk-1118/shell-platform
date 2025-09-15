import fs from "fs";
import path from "path";

const root = process.cwd();
const pkg = JSON.parse(fs.readFileSync(path.join(root, "package.json"), "utf-8"));
const ov  = (pkg.pnpm && pkg.pnpm.overrides) || {};

const KEYS = [
  "vue","vue-router","pinia","element-plus","axios",
  "vite","@vitejs/plugin-vue","vite-plugin-dts","typescript","sass"
];

const devExact: Record<string,string> = {};
const infraPeers: Record<string,string> = {};
const overrides: Record<string,string> = {};

for (const k of KEYS) {
  const v = ov[k];
  if (!v) continue;
  devExact[k]  = v;         // 单仓开发的精确版本
  overrides[k] = v;         // 强制锁
  if (!["vite","@vitejs/plugin-vue","vite-plugin-dts","typescript","sass"].includes(k)) {
    infraPeers[k] = `^${v.replace(/^\^/,"")}`; // peer 范围（运行时库）
  }
}

const banned = ["normalize.css","reset.css","fs","path","crypto","vue-i18n","@sentry/vue","@sentry/browser"];

const out = { infraPeers, devExact, overrides, banned };
fs.writeFileSync(path.join(root, "versions.generated.json"), JSON.stringify(out, null, 2) + "\n");
console.log("[init-ssot-from-shell] -> versions.generated.json");
