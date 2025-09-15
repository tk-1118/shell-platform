const fs = require("fs");
const path = require("path");

console.log("=== 模拟版本升级流程 ===\n");

// 1. 修改 infra-versions 中的版本
const versionsPath = path.join(process.cwd(), "infra-versions", "versions.json");
const versions = JSON.parse(fs.readFileSync(versionsPath, "utf-8"));

console.log("1. 当前版本:");
console.log(`   Vue: ${versions.overrides.vue}`);
console.log(`   Vite: ${versions.overrides.vite}`);

// 模拟升级（这里只是示例，实际中会是真实版本）
versions.overrides.vue = "^3.5.22";
versions.devExact.vue = "^3.5.22";
versions.infraPeers.vue = "^3.5.22";

console.log("\n2. 升级到新版本:");
console.log(`   Vue: ${versions.overrides.vue}`);

// 写回文件
fs.writeFileSync(versionsPath, JSON.stringify(versions, null, 2) + "\n");

console.log("\n3. 同步到根项目...");
// 运行同步脚本
require("./sync-root-overrides.js");

console.log("\n4. 验证升级结果:");
const pkg = JSON.parse(fs.readFileSync(path.join(process.cwd(), "package.json"), "utf-8"));
console.log(`   根项目 Vue 覆盖版本: ${pkg.pnpm.overrides.vue}`);

console.log("\n=== 升级完成 ===");
console.log("接下来运行: pnpm install && pnpm run build:libs");
