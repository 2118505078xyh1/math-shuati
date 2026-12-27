// 题库格式校验：node tools/check-bank.mjs
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";

const root = path.resolve(import.meta.dirname, "..");
const ctx = { window: {} };
vm.createContext(ctx);
for (const name of ["questions.js", "essay-bank.js", "textbook-bank.js"]) {
  const file = path.join(root, name);
  if (!fs.existsSync(file)) continue;
  vm.runInContext(fs.readFileSync(file, "utf8"), ctx, { filename: name });
}

const bank = ctx.window.QUESTION_BANK || [];
const subjects = ctx.window.SUBJECTS || [];
const types = ["single", "multiple", "judge", "fill", "essay"];
const letters = ["A", "B", "C", "D", "E", "F"];
const errors = [];
const ids = new Set();
const counts = {};

for (const [i, q] of bank.entries()) {
  const at = `#${i + 1} (${q && q.id})`;
  if (!q || typeof q !== "object") { errors.push(`${at}: 不是对象`); continue; }
  if (!q.id) errors.push(`${at}: 缺少 id`);
  else if (ids.has(q.id)) errors.push(`${at}: id 重复`);
  else ids.add(q.id);
  if (!subjects.includes(q.subject)) errors.push(`${at}: subject 无效 "${q.subject}"`);
  if (!types.includes(q.type)) errors.push(`${at}: type 无效 "${q.type}"`);
  if (!q.question || typeof q.question !== "string") errors.push(`${at}: 缺少 question`);
  counts[q.subject] = (counts[q.subject] || 0) + 1;

  if (["single", "multiple", "judge"].includes(q.type)) {
    if (!Array.isArray(q.options) || q.options.length < 2) errors.push(`${at}: options 至少 2 项`);
    const ans = String(q.answer || "").toUpperCase();
    if (!ans) errors.push(`${at}: 缺少 answer`);
    for (const ch of ans) {
      if (!letters.includes(ch)) errors.push(`${at}: answer 含非法字母 "${ch}"`);
      else if (letters.indexOf(ch) >= (q.options || []).length) errors.push(`${at}: answer "${ch}" 超出选项范围`);
    }
    if (q.type !== "multiple" && ans.length !== 1) errors.push(`${at}: 单选/判断 answer 应为 1 个字母`);
    if (q.type === "multiple" && ans.length < 2) errors.push(`${at}: 多选 answer 应至少 2 个字母`);
  } else if (q.type === "fill") {
    if (!Array.isArray(q.answer) || !q.answer.length) errors.push(`${at}: 填空 answer 应为非空数组`);
  } else if (q.type === "essay") {
    if (!q.answer || typeof q.answer !== "string" || !q.answer.trim()) errors.push(`${at}: 解答题缺少参考答案`);
    if (q.hints != null) {
      if (!Array.isArray(q.hints)) errors.push(`${at}: hints 应为字符串数组`);
      else q.hints.forEach((h, j) => {
        if (typeof h !== "string" || !h.trim()) errors.push(`${at}: hints[${j}] 应为非空字符串`);
      });
    }
    if (q.steps != null) {
      if (!Array.isArray(q.steps)) errors.push(`${at}: steps 应为数组`);
      else q.steps.forEach((s, j) => {
        if (typeof s === "string") {
          if (!s.trim()) errors.push(`${at}: steps[${j}] 为空`);
        } else if (s && typeof s === "object") {
          if (typeof s.text !== "string" || !s.text.trim()) errors.push(`${at}: steps[${j}].text 缺失`);
          if (s.points != null && (typeof s.points !== "number" || !(s.points > 0))) errors.push(`${at}: steps[${j}].points 应为正数`);
        } else {
          errors.push(`${at}: steps[${j}] 应为字符串或 {text, points}`);
        }
      });
    }
  }
}

const essayBySubject = {};
for (const q of bank) if (q && q.type === "essay") essayBySubject[q.subject] = (essayBySubject[q.subject] || 0) + 1;
const withHints = bank.filter((q) => q && q.type === "essay" && Array.isArray(q.hints) && q.hints.length).length;
const withSteps = bank.filter((q) => q && q.type === "essay" && Array.isArray(q.steps) && q.steps.length).length;
const essayTotal = bank.filter((q) => q && q.type === "essay").length;

console.log(`总题数: ${bank.length}（其中大题 ${essayTotal} 道）`);
for (const s of subjects) console.log(`  ${s}: ${counts[s] || 0}（大题 ${essayBySubject[s] || 0}）`);
console.log(`大题带提示: ${withHints}/${essayTotal}，带关键步骤/评分点: ${withSteps}/${essayTotal}`);
if (errors.length) {
  console.error(`\n发现 ${errors.length} 个问题:`);
  errors.forEach((e) => console.error("  - " + e));
  process.exit(1);
}
console.log("\n题库格式校验通过 ✓");
