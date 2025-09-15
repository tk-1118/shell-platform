const fs = require("fs");
const path = require("path");

console.log("🎨 Element Plus 集成验证\n");

// 1. 检查 hehe-ui 包配置
console.log("📦 检查 hehe-ui 包配置:");
const uiPkg = JSON.parse(fs.readFileSync("packages/ui/package.json", "utf-8"));
if (uiPkg.dependencies && uiPkg.dependencies["element-plus"]) {
  console.log(`  ✅ element-plus 在 dependencies: ${uiPkg.dependencies["element-plus"]}`);
} else {
  console.log("  ❌ element-plus 未在 dependencies 中");
}

if (uiPkg.peerDependencies && !uiPkg.peerDependencies["element-plus"]) {
  console.log("  ✅ element-plus 已从 peerDependencies 移除");
} else {
  console.log("  ❌ element-plus 仍在 peerDependencies 中");
}

// 2. 检查壳应用配置
console.log("\n🏠 检查壳应用配置:");
const webPkg = JSON.parse(fs.readFileSync("apps/web/package.json", "utf-8"));
if (!webPkg.dependencies || !webPkg.dependencies["element-plus"]) {
  console.log("  ✅ 壳应用不直接依赖 element-plus");
} else {
  console.log("  ❌ 壳应用仍直接依赖 element-plus");
}

// 3. 检查构建产物
console.log("\n🔧 检查构建产物:");
const uiDistExists = fs.existsSync("packages/ui/dist/index.es.js");
if (uiDistExists) {
  const uiDistSize = fs.statSync("packages/ui/dist/index.es.js").size;
  console.log(`  ✅ hehe-ui 构建产物存在: ${(uiDistSize / 1024 / 1024).toFixed(2)} MB`);
} else {
  console.log("  ❌ hehe-ui 构建产物不存在");
}

const webDistExists = fs.existsSync("apps/web/dist/index.html");
if (webDistExists) {
  console.log("  ✅ 壳应用构建成功");
} else {
  console.log("  ❌ 壳应用构建失败");
}

// 4. 检查主题配置
console.log("\n🎨 检查主题配置:");
const themeVars = fs.readFileSync("packages/ui/src/lib/theme/element-vars.css", "utf-8");
if (themeVars.includes("#3461ff")) {
  console.log("  ✅ 主题色设置为 #3461ff");
} else {
  console.log("  ❌ 主题色未正确设置");
}

const elementPlusWrapper = fs.readFileSync("packages/ui/src/lib/element-plus.ts", "utf-8");
if (elementPlusWrapper.includes('namespace ?? "hehe"')) {
  console.log("  ✅ Element Plus 命名空间设置为 hehe");
} else {
  console.log("  ❌ Element Plus 命名空间未正确设置");
}

// 5. 检查样式导入
console.log("\n💅 检查样式配置:");
const styleFile = fs.readFileSync("packages/ui/src/lib/style.css", "utf-8");
if (styleFile.includes("element-plus/dist/index.css")) {
  console.log("  ✅ Element Plus 样式已导入");
} else {
  console.log("  ❌ Element Plus 样式未导入");
}

if (styleFile.includes("./theme/element-vars.css")) {
  console.log("  ✅ 主题变量已导入");
} else {
  console.log("  ❌ 主题变量未导入");
}

console.log("\n✨ 验证完成！");
console.log("\n📚 使用方式:");
console.log("  • 产品子包只需: pnpm add hehe-ui");
console.log("  • 然后: app.use(OrgUI)");
console.log("  • 即可使用: <hehe-button>, <hehe-input>, <hehe-card> 等组件");
console.log("  • 主题色: #3461ff（蓝色系）");
console.log("  • 命名空间: hehe（避免与其他 Element Plus 实例冲突）");

console.log("\n🚨 重要提醒:");
console.log("  • 禁止产品子包直接安装 element-plus");
console.log("  • 所有 Element Plus 功能通过 hehe-ui 统一提供");
console.log("  • 版本管理通过 infra-versions SSOT 集中控制");
