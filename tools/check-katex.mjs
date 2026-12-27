// 用 KaTeX 在 Node 中检查题库全部公式：node tools/check-katex.mjs [--new]
// --new 只检查教材习题（id 以 tb- 开头）
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { createRequire } from "node:module";

const root = path.resolve(import.meta.dirname, "..");
const require = createRequire(import.meta.url);
const katex = require(path.join(root, "vendor/katex/katex.min.js"));
const onlyNew = process.argv.includes("--new");

const ctx = { window: {} };
vm.createContext(ctx);
for (const name of ["questions.js", "essay-bank.js", "textbook-bank.js"]) {
  const file = path.join(root, name);
  if (!fs.existsSync(file)) continue;
  try {
    vm.runInContext(fs.readFileSync(file, "utf8"), ctx, { filename: name });
  } catch (e) {
    console.error(`加载 ${name} 失败: ${e.message}`);
    process.exit(1);
  }
}
const bank = (ctx.window.QUESTION_BANK || []).filter((q) => !onlyNew || String(q.id).startsWith("tb-"));

function extractMath(input) {
  const out = [];
  let s = String(input).replace(/\\\$/g, "\u0000");
  s = s.replace(/\$\$([\s\S]+?)\$\$/g, (m, tex) => {
    out.push([tex.replace(/\u0000/g, "\\$"), true]);
    return " ";
  });
  s.replace(/\$([^$\n]+?)\$/g, (m, tex) => {
    out.push([tex.replace(/\u0000/g, "\\$"), false]);
    return m;
  });
  return out;
}

const errors = [];
let total = 0;
let fields = 0;
for (const q of bank) {
  const parts = [["question", q.question]];
  (q.hints || []).forEach((h, i) => parts.push([`hints[${i}]`, h]));
  (q.steps || []).forEach((s, i) => parts.push([`steps[${i}]`, typeof s === "string" ? s : s.text]));
  parts.push(["answer", q.answer || ""], ["explanation", q.explanation || ""]);
  (q.options || []).forEach((o, i) => parts.push([`options[${i}]`, o]));
  for (const [field, raw] of parts) {
    if (!raw) continue;
    fields++;
    for (const [tex, display] of extractMath(raw)) {
      total++;
      try {
        katex.renderToString(tex, { displayMode: display, throwOnError: true, strict: "ignore", trust: false });
      } catch (e) {
        errors.push({ id: q.id, field, tex: tex.slice(0, 160), msg: String(e.message || e).slice(0, 200) });
      }
    }
  }
}
console.log(`题数 ${bank.length}，字段 ${fields}，公式 ${total} 处，错误 ${errors.length} 处`);
const uniq = new Map();
for (const e of errors) {
  const k = e.id + "|" + e.field;
  if (!uniq.has(k)) uniq.set(k, e);
}
for (const e of [...uniq.values()].slice(0, 40)) console.log(`  ✗ ${e.id} ${e.field}: ${e.msg}\n     ${e.tex}`);
if (errors.length) process.exit(1);
console.log("KATEX ALL OK ✓");
