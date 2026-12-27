// 把 PWA 静态文件复制到 dist/，供 Capacitor 打包 APK 使用
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const dist = path.join(root, "dist");
fs.rmSync(dist, { recursive: true, force: true });
fs.mkdirSync(dist, { recursive: true });

const files = [
  "index.html",
  "style.css",
  "app.js",
  "questions.js",
  "essay-bank.js",
  "textbook-bank.js",
  "license-config.js",
  "license.js",
  "manifest.json",
  "sw.js",
  "icon.svg",
];
const dirs = ["icons", "vendor"];

for (const f of files) {
  const src = path.join(root, f);
  if (!fs.existsSync(src)) { console.warn("missing:", f); continue; }
  fs.copyFileSync(src, path.join(dist, f));
}
for (const d of dirs) {
  const src = path.join(root, d);
  if (fs.existsSync(src)) fs.cpSync(src, path.join(dist, d), { recursive: true });
}
console.log("dist/ 已生成:", fs.readdirSync(dist).join(", "));
