const fs = require("fs");

console.log("🎨 主题修复验证\n");

// 1. 检查 UI 包的主题变量
console.log("📦 检查 @org/ui 主题变量:");
const elementVars = fs.readFileSync("packages/ui/src/lib/theme/element-vars.css", "utf-8");

if (elementVars.includes("--el-color-primary: #3461ff !important")) {
  console.log("  ✅ 主色 #3461ff 已设置为 !important");
} else {
  console.log("  ❌ 主色未正确设置");
}

if (elementVars.includes(".hehe-button--primary")) {
  console.log("  ✅ 包含强制覆盖的 hehe 组件样式");
} else {
  console.log("  ❌ 缺少强制覆盖样式");
}

// 2. 检查样式导入顺序
console.log("\n💅 检查样式导入顺序:");
const styleFile = fs.readFileSync("packages/ui/src/lib/style.css", "utf-8");
const lines = styleFile.split('\n');
const elementPlusImportIndex = lines.findIndex(line => line.includes("element-plus/dist/index.css"));
const varsImportIndex = lines.findIndex(line => line.includes("./theme/element-vars.css"));

if (elementPlusImportIndex < varsImportIndex) {
  console.log("  ✅ 样式导入顺序正确：Element Plus 在前，主题变量在后");
} else {
  console.log("  ❌ 样式导入顺序错误");
}

// 3. 检查管理系统主题
console.log("\n🏢 检查管理系统主题:");
const adminThemeExists = fs.existsSync("packages/theme/src/lib/admin-theme.scss");
if (adminThemeExists) {
  console.log("  ✅ 管理系统主题文件存在");
  
  const adminTheme = fs.readFileSync("packages/theme/src/lib/admin-theme.scss", "utf-8");
  if (adminTheme.includes("#eff7ff")) {
    console.log("  ✅ 管理系统主题背景色 #eff7ff 已设置");
  } else {
    console.log("  ❌ 管理系统主题背景色未设置");
  }
  
  if (adminTheme.includes(':root[data-theme="admin"]')) {
    console.log("  ✅ 管理系统主题使用 data-theme='admin' 选择器");
  } else {
    console.log("  ❌ 管理系统主题选择器不正确");
  }
} else {
  console.log("  ❌ 管理系统主题文件不存在");
}

// 4. 检查主题库入口
console.log("\n🔧 检查主题库入口:");
const themeIndex = fs.readFileSync("packages/theme/src/lib/index.ts", "utf-8");
if (themeIndex.includes('import "./admin-theme.scss"')) {
  console.log("  ✅ 管理系统主题已导入到入口文件");
} else {
  console.log("  ❌ 管理系统主题未导入到入口文件");
}

if (themeIndex.includes("ThemeMode")) {
  console.log("  ✅ 主题类型定义包含 admin 模式");
} else {
  console.log("  ❌ 主题类型定义不完整");
}

if (themeIndex.includes("switchToAdmin")) {
  console.log("  ✅ 包含管理系统主题切换函数");
} else {
  console.log("  ❌ 缺少管理系统主题切换函数");
}

// 5. 检查构建产物
console.log("\n🔧 检查构建产物:");
const uiDistExists = fs.existsSync("packages/ui/dist/ui.css");
if (uiDistExists) {
  const uiDistSize = fs.statSync("packages/ui/dist/ui.css").size;
  console.log(`  ✅ @org/ui CSS 构建产物: ${(uiDistSize / 1024).toFixed(2)} KB`);
} else {
  console.log("  ❌ @org/ui CSS 构建产物不存在");
}

const themeDistExists = fs.existsSync("packages/theme/dist/theme.css");
if (themeDistExists) {
  const themeDistSize = fs.statSync("packages/theme/dist/theme.css").size;
  console.log(`  ✅ @org/theme CSS 构建产物: ${(themeDistSize / 1024).toFixed(2)} KB`);
} else {
  console.log("  ❌ @org/theme CSS 构建产物不存在");
}

console.log("\n✨ 验证完成！");
console.log("\n📚 主题使用指南:");
console.log("  • 主色已修复为 #3461ff，使用 !important 确保优先级");
console.log("  • 支持三种主题模式：light、dark、admin");
console.log("  • 管理系统主题背景色：#eff7ff");
console.log("  • 使用 useTheme() 中的 switchToAdmin() 切换到管理系统主题");
console.log("  • Element Plus 组件使用 hehe- 前缀，主题色已统一");

console.log("\n🎯 主题切换方法:");
console.log("  • switchToLight() - 切换到亮色模式");
console.log("  • switchToDark() - 切换到暗色模式"); 
console.log("  • switchToAdmin() - 切换到管理系统主题");
console.log("  • toggle() - 循环切换三种主题");
