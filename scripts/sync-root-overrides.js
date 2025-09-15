const fs = require("fs");
const path = require("path");

const root = process.cwd();
const pkgPath = path.join(root, "package.json");
const verPath = path.join(root, "infra", "versions.json");

const pkg = JSON.parse(fs.readFileSync(pkgPath, "utf-8"));
const ver = JSON.parse(fs.readFileSync(verPath, "utf-8"));

pkg.pnpm = pkg.pnpm || {};
pkg.pnpm.overrides = Object.assign({}, ver.overrides || {});

fs.writeFileSync(pkgPath, JSON.stringify(pkg, null, 2) + "\n");
console.log("[sync-root-overrides] synced from infra/versions.json");
