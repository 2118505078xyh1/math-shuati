// 从 bank-src/ 的章节 JSON 生成 textbook-bank.js
// 用法：node tools/build-textbook-bank.mjs [--partial] [--report]
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const srcDir = path.join(root, "bank-src");
const manifest = JSON.parse(fs.readFileSync(path.join(srcDir, "manifest.json"), "utf8"));
const order = ["fbf", "wjhh", "jsds", "cwfc", "szjs", "gltj_1", "gltj_2"];
const partial = process.argv.includes("--partial");
const reportOnly = process.argv.includes("--report");
const errors = [];
const warnings = [];
const list = [];
const stats = { total: 0, bySubject: {}, missingChapters: [], skipped: [] };
// 与 essay-bank.js 精讲题完全重复的教材习题，跳过以免同一道题出现两次
const SKIP_SOURCES = new Set([
  "钟玉泉《复变函数论》第五版 第一章习题(一)第5题",
  "钟玉泉《复变函数论》第五版 第一章习题(二)第11题",
  "钟玉泉《复变函数论》第五版 第三章习题(一)第11题",
  "钟玉泉《复变函数论》第五版 第七章习题(一)第11题",
]);

function parseNum(label) {
  // "5（一）" / "5(一)" -> {n:"5", part:"一"}; "7.2" -> {n:"7.2"}
  const s = String(label).replace(/\s+/g, "");
  const m = /^(.+?)[（(]([一二])[）)]$/.exec(s);
  if (m) return { n: m[1], part: m[2] };
  return { n: s, part: "" };
}

function sourceOf(book, chapterTitle, item) {
  const bookname = manifest.books[book].bookname;
  const { n, part } = parseNum(item.num);
  let label;
  if (book === "fbf") {
    const chPrefix = chapterTitle.split(" ")[0];
    label = `${chPrefix}习题(${part || "一"})第${n}题`;
  } else if (book === "gltj_1" || book === "gltj_2") {
    label = `习题 第${n}题`;
  } else {
    const sec = item.sec || "习题";
    label = /习题|练习/.test(sec) ? `${sec} 第${n}题` : `${sec} 习题 第${n}题`;
  }
  return `${bookname} ${label}`;
}

function validateItem(it, at) {
  if (!it || typeof it !== "object") { errors.push(`${at}: 不是对象`); return false; }
  const okStr = (v) => typeof v === "string" && v.trim().length > 0;
  if (!okStr(it.num)) errors.push(`${at}: 缺少 num`);
  if (!okStr(it.sec)) it.sec = "";
  if (![1, 2, 3].includes(it.difficulty)) errors.push(`${at}: difficulty 必须为 1/2/3，实际 ${JSON.stringify(it.difficulty)}`);
  if (!okStr(it.question)) errors.push(`${at}: 缺少 question`);
  if (!Array.isArray(it.hints) || it.hints.length < 1 || it.hints.length > 4 || it.hints.some((h) => !okStr(h))) {
    errors.push(`${at}: hints 应为 1~4 条非空字符串`);
  }
  if (!Array.isArray(it.steps) || it.steps.length < 2 || it.steps.length > 6) {
    errors.push(`${at}: steps 应为 2~6 条`);
  } else {
    let sum = 0;
    it.steps.forEach((s, i) => {
      if (!s || !okStr(s.text)) errors.push(`${at}: steps[${i}].text 为空`);
      if (!Number.isInteger(s.points) || s.points <= 0) errors.push(`${at}: steps[${i}].points 应为正整数`);
      else sum += s.points;
    });
    if (sum !== 20) errors.push(`${at}: steps points 之和应为 20，实际 ${sum}`);
  }
  if (!okStr(it.answer)) errors.push(`${at}: 缺少 answer`);
  const extra = Object.keys(it).filter((k) => !["num", "sec", "difficulty", "question", "hints", "steps", "answer"].includes(k));
  if (extra.length) warnings.push(`${at}: 多余字段 ${extra.join(",")}（已忽略）`);
  return true;
}

for (const book of order) {
  const meta = manifest.books[book];
  if (!meta) continue;
  meta.chapters.sort((a, b) => a.key.localeCompare(b.key));
  for (const ch of meta.chapters) {
    if (!ch.count) continue;
    const parts = [];
    for (let p = 1; p <= (ch.parts || 1); p++) {
      const f = path.join(srcDir, book, `${ch.key}__p${p}.json`);
      if (!fs.existsSync(f)) {
        if (partial) { parts.push(null); continue; }
        errors.push(`缺少文件 ${path.relative(root, f)}`);
      } else {
        try {
          const arr = JSON.parse(fs.readFileSync(f, "utf8"));
          if (!Array.isArray(arr)) { errors.push(`${path.relative(root, f)}: 不是 JSON 数组`); parts.push(null); continue; }
          parts.push(arr);
        } catch (e) {
          errors.push(`${path.relative(root, f)}: JSON 解析失败 ${e.message}`);
          parts.push(null);
        }
      }
    }
    if (parts.some((x) => x === null)) {
      if (partial) { stats.missingChapters.push(`${book}/${ch.key}`); }
      continue;
    }
    const items = parts.flat();
    if (items.length !== ch.count) {
      errors.push(`${book}/${ch.key}: 题数 ${items.length} != 预期 ${ch.count}`);
      if (partial) { stats.missingChapters.push(`${book}/${ch.key}(题数不符)`); continue; }
    }
    const chNo = parseInt(ch.key.replace("ch", ""), 10);
    let skipped = 0;
    let kept = 0;
    items.forEach((it, idx) => {
      const at = `${book}/${ch.key}#${idx + 1}`;
      if (!validateItem(it, at)) return;
      const source = sourceOf(book, ch.title, it);
      if (SKIP_SOURCES.has(source)) {
        skipped += 1;
        stats.skipped.push(source);
        return;
      }
      kept += 1;
      const id = `tb-${meta.code}-${String(chNo).padStart(2, "0")}-${String(kept).padStart(2, "0")}`;
      list.push({
        id,
        subject: meta.subject,
        chapter: ch.title,
        source,
        type: "essay",
        difficulty: it.difficulty,
        question: it.question.trim(),
        hints: it.hints.map((h) => h.trim()),
        steps: it.steps.map((s) => ({ text: s.text.trim(), points: s.points })),
        answer: it.answer.trim(),
      });
      stats.bySubject[meta.subject] = (stats.bySubject[meta.subject] || 0) + 1;
    });
    if (kept + skipped !== items.length) errors.push(`${book}/${ch.key}: 计数异常 kept=${kept} skipped=${skipped} total=${items.length}`);
  }
}

stats.total = list.length;
if (reportOnly) {
  console.log(JSON.stringify({ stats, errorCount: errors.length, warningCount: warnings.length, errors: errors.slice(0, 80), warnings: warnings.slice(0, 20) }, null, 2));
  process.exit(errors.length ? 1 : 0);
}
if (errors.length) {
  console.error(`发现 ${errors.length} 个问题（前 80 条）:`);
  errors.slice(0, 80).forEach((e) => console.error("  - " + e));
  process.exit(1);
}

const out = path.join(root, "textbook-bank.js");
const lines = list.map((q) => JSON.stringify(q));
const js = `/* 教材习题题库（由 tools/build-textbook-bank.mjs 从 bank-src/ 生成，请勿手改） */\n(function () {\n  var list = [\n${lines.join(",\n")}\n  ];\n  window.QUESTION_BANK = (window.QUESTION_BANK || []).concat(list);\n})();\n`;
fs.writeFileSync(out, js, "utf8");
console.log(`已生成 textbook-bank.js: ${list.length} 题，${(js.length / 1024).toFixed(0)} KB`);
console.log("分科:", stats.bySubject);
if (stats.missingChapters.length) console.log("未完成章节:", stats.missingChapters.join(", "));
if (warnings.length) console.log(`警告 ${warnings.length} 条（前 5）:\n  ` + warnings.slice(0, 5).join("\n  "));
