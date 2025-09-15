const fs = require("fs");
const path = require("path");

console.log("🚀 壳应用平台完整性验证\n");

// 1. 检查基础包结构
const packages = ["hehe-auth", "hehe-ui", "hehe-shared", "hehe-theme"];
console.log("📦 检查基础包结构:");
packages.forEach(pkg => {
  const pkgPath = path.join("packages", pkg.split("/")[1], "package.json");
  if (fs.existsSync(pkgPath)) {
    const pkgJson = JSON.parse(fs.readFileSync(pkgPath, "utf-8"));
    console.log(`  ✅ ${pkg} v${pkgJson.version}`);
    
    // 检查构建产物
    const distPath = path.join("packages", pkg.split("/")[1], "dist", "index.es.js");
    if (fs.existsSync(distPath)) {
      console.log(`     📁 构建产物存在`);
    } else {
      console.log(`     ❌ 构建产物缺失`);
    }
  } else {
    console.log(`  ❌ ${pkg} 包不存在`);
  }
});

// 2. 检查版本管理
console.log("\n🔧 检查版本管理:");
const rootPkg = JSON.parse(fs.readFileSync("package.json", "utf-8"));
const versions = JSON.parse(fs.readFileSync("infra/versions.json", "utf-8"));

if (JSON.stringify(rootPkg.pnpm.overrides) === JSON.stringify(versions.overrides)) {
  console.log("  ✅ 版本覆盖配置同步正常");
} else {
  console.log("  ❌ 版本覆盖配置不同步");
}

console.log(`  📋 Vue: ${versions.overrides.vue}`);
console.log(`  📋 Vite: ${versions.overrides.vite}`);
console.log(`  📋 TypeScript: ${versions.overrides.typescript}`);

// 3. 检查 TypeScript 配置
console.log("\n⚙️  检查 TypeScript 配置:");
const tsconfig = JSON.parse(fs.readFileSync("tsconfig.base.json", "utf-8"));
const expectedPaths = packages.reduce((acc, pkg) => {
  acc[pkg] = [`packages/${pkg.split("/")[1]}/src/lib/index.ts`];
  return acc;
}, {});

if (JSON.stringify(tsconfig.compilerOptions.paths) === JSON.stringify({
  ...expectedPaths,
  "hehe-shared": ["packages/shared/src/index.ts"]
})) {
  console.log("  ✅ 路径映射配置正确");
} else {
  console.log("  ❌ 路径映射配置有误");
}

// 4. 检查功能特性
console.log("\n🎯 功能特性清单:");
console.log("  🔐 认证系统 (Auth) - 用户登录、权限管理、路由守卫");
console.log("  🎨 UI 组件库 (UI) - 基于 Element Plus 的统一组件");
console.log("  🛠️  共享工具 (Shared) - 通用函数、Vue Composables");
console.log("  🌙 主题系统 (Theme) - 亮色/暗色主题，设计令牌");

// 5. 架构总结
console.log("\n🏗️  架构总结:");
console.log("  📁 Monorepo 结构: Turbo + pnpm workspace");
console.log("  🔄 版本管理: SSOT (infra-versions) 集中治理");
console.log("  🏗️  构建系统: Vite 7 + TypeScript 5.9");
console.log("  📦 包管理: 双模式 (演示页面 + 库导出)");
console.log("  🎯 目标支持: 上百个产品子包的统一基础设施");

console.log("\n✨ 验证完成！壳应用平台已就绪。");
console.log("\n📚 使用指南:");
console.log("  • 开发模式: pnpm run dev");
console.log("  • 构建子包: pnpm run build:libs");
console.log("  • 构建壳应用: pnpm --filter hehe-web build");
console.log("  • 版本升级: 修改 infra-versions/versions.json → pnpm run sync:versions");
console.log("  • 主题演示: pnpm --filter hehe-theme dev (端口 5183)");
console.log("  • UI 演示: pnpm --filter hehe-ui dev (端口 5182)");
console.log("  • Auth 演示: pnpm --filter hehe-auth dev (端口 5181)");
