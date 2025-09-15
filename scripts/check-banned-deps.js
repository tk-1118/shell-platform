const fs = require("fs");
const path = require("path");
const glob = require("glob");

console.log("🚨 检查禁用依赖\n");

// 读取 SSOT 配置
const versions = JSON.parse(fs.readFileSync("infra/versions.json", "utf-8"));
const banned = versions.banned || [];

console.log("📋 禁用依赖列表:");
banned.forEach(dep => console.log(`  • ${dep}`));

// 查找所有 package.json 文件（排除 node_modules）
const packageFiles = [
  "apps/*/package.json",
  "packages/*/package.json"
].flatMap(pattern => 
  glob.sync(pattern, { ignore: "**/node_modules/**" })
);

let violations = [];

packageFiles.forEach(pkgFile => {
  const pkg = JSON.parse(fs.readFileSync(pkgFile, "utf-8"));
  const pkgName = pkg.name;
  
  // 检查 dependencies 和 devDependencies
  const allDeps = {
    ...pkg.dependencies,
    ...pkg.devDependencies
  };
  
  banned.forEach(bannedDep => {
    if (allDeps[bannedDep]) {
      // 特殊例外：@org/ui 和 @org/theme 可以使用 element-plus
      if (bannedDep === "element-plus" && 
          (pkgName === "@org/ui" || pkgName === "@org/theme")) {
        console.log(`  ✅ ${pkgName} 允许使用 ${bannedDep}`);
        return;
      }
      
      violations.push({
        package: pkgName,
        dependency: bannedDep,
        version: allDeps[bannedDep],
        file: pkgFile
      });
    }
  });
});

if (violations.length === 0) {
  console.log("\n✅ 未发现违规依赖！");
} else {
  console.log("\n❌ 发现违规依赖:");
  violations.forEach(v => {
    console.log(`  • ${v.package} 使用了禁用依赖 ${v.dependency}@${v.version}`);
    console.log(`    文件: ${v.file}`);
  });
  
  console.log("\n🔧 解决方案:");
  violations.forEach(v => {
    if (v.dependency === "element-plus") {
      console.log(`  • 移除 ${v.package} 中的 element-plus 依赖`);
      console.log(`  • 改为使用 @org/ui（已内置 Element Plus）`);
    } else {
      console.log(`  • 移除 ${v.package} 中的 ${v.dependency} 依赖`);
    }
  });
  
  process.exit(1);
}

console.log("\n📚 Element Plus 使用指南:");
console.log("  • ❌ 禁止: pnpm add element-plus");
console.log("  • ✅ 正确: pnpm add @org/ui");
console.log("  • 使用: <hehe-button>, <hehe-input>, <hehe-card>");
console.log("  • 主题: #3461ff 蓝色系");
console.log("  • 命名空间: hehe");
