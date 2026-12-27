(function () {
  "use strict";

  /* ======================= 常量与工具 ======================= */
  const SUBJECTS = window.SUBJECTS || [
    "复变函数", "微分几何", "近世代数", "常微分方程", "计算方法", "概率论与数理统计",
  ];
  const TYPE_LABEL = { single: "单选", multiple: "多选", judge: "判断", fill: "填空", essay: "解答" };
  const LETTERS = ["A", "B", "C", "D", "E", "F"];
  const SRS_INTERVALS = [1, 3, 7, 15]; // 间隔复习：会了 → 1 / 3 / 7 / 15 天
  const SELF_LABEL = { good: "会了", half: "半会", bad: "不会" };
  const STORAGE_KEY = "math_shuati_v1";

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  function escapeHtml(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
    }[c]));
  }

  function renderMath(el) {
    if (!el || typeof window.renderMathInElement !== "function") return;
    try {
      window.renderMathInElement(el, {
        delimiters: [
          { left: "$$", right: "$$", display: true },
          { left: "\\[", right: "\\]", display: true },
          { left: "$", right: "$", display: false },
          { left: "\\(", right: "\\)", display: false },
        ],
        throwOnError: false,
      });
    } catch (err) {
      console.warn("KaTeX render error:", err);
    }
  }

  function todayKey(d) {
    const dt = d || new Date();
    const y = dt.getFullYear();
    const m = String(dt.getMonth() + 1).padStart(2, "0");
    const day = String(dt.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  }

  function addDaysKey(baseKey, days) {
    const parts = String(baseKey).split("-").map(Number);
    const dt = new Date(parts[0], parts[1] - 1, parts[2]);
    dt.setDate(dt.getDate() + days);
    return todayKey(dt);
  }

  function shortDate(key) {
    const s = String(key || "");
    return s.length >= 10 ? `${s.slice(5, 7)}/${s.slice(8, 10)}` : s;
  }

  function shuffle(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  function normalizeAnswer(s) {
    return String(s == null ? "" : s)
      .trim()
      .toLowerCase()
      .replace(/\s+/g, "")
      .replace(/π/g, "pi")
      .replace(/√/g, "sqrt")
      .replace(/\\left|\\right/g, "")
      .replace(/[\\{}]/g, "")
      .replace(/[−–—]/g, "-")
      .replace(/，/g, ",");
  }

  function subjIndex(subject) {
    const i = SUBJECTS.indexOf(subject);
    return i < 0 ? 0 : i;
  }

  function subjectTag(subject) {
    return `<span class="tag subj-${subjIndex(subject)}">${escapeHtml(subject)}</span>`;
  }

  function pct(a, b) {
    return b ? Math.round((a / b) * 100) : 0;
  }

  /* ======================= 状态 ======================= */
  function defaultState() {
    return { records: {}, daily: {}, customQuestions: [] };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      const s = JSON.parse(raw);
      const base = defaultState();
      return {
        records: s && typeof s.records === "object" && s.records ? s.records : base.records,
        daily: s && typeof s.daily === "object" && s.daily ? s.daily : base.daily,
        customQuestions: s && Array.isArray(s.customQuestions) ? s.customQuestions : base.customQuestions,
      };
    } catch (err) {
      return defaultState();
    }
  }

  let state = loadState();

  function save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (err) {
      toast("保存失败：浏览器存储空间不足");
    }
  }

  /* ======================= 题库 ======================= */
  let bankCache = null;

  function getBank() {
    if (bankCache) return bankCache;
    const map = new Map();
    (window.QUESTION_BANK || []).forEach((q) => map.set(q.id, q));
    state.customQuestions.forEach((q) => map.set(q.id, q));
    bankCache = Array.from(map.values());
    return bankCache;
  }

  function invalidateBank() {
    bankCache = null;
  }

  function subjectCounts() {
    const c = {};
    SUBJECTS.forEach((s) => { c[s] = 0; });
    getBank().forEach((q) => { c[q.subject] = (c[q.subject] || 0) + 1; });
    return c;
  }

  function getRec(id) {
    return state.records[id] || null;
  }

  function ensureRec(id) {
    let r = state.records[id];
    if (!r) {
      r = state.records[id] = {
        seen: 0, correct: 0, wrong: 0, lastCorrect: null, lastAt: 0,
        starred: false, inWrong: false, note: "",
      };
    }
    return r;
  }

  function countWrong() {
    const ids = new Set(getBank().map((q) => q.id));
    return Object.keys(state.records).filter((id) => ids.has(id) && state.records[id].inWrong).length;
  }

  function countStarred() {
    const ids = new Set(getBank().map((q) => q.id));
    return Object.keys(state.records).filter((id) => ids.has(id) && state.records[id].starred).length;
  }

  /* ---------- 间隔复习（解答/证明题自评后进入） ---------- */
  function isDue(q) {
    const r = state.records[q.id];
    return !!(r && r.sr && r.sr.due && r.sr.due <= todayKey());
  }

  function countDue() {
    return getBank().filter(isDue).length;
  }

  function reviewOverview() {
    const today = todayKey();
    const ids = new Set(getBank().map((q) => q.id));
    let scheduled = 0;
    let mastered = 0;
    Object.keys(state.records).forEach((id) => {
      if (!ids.has(id)) return;
      const r = state.records[id];
      if (r.sr && r.sr.due) {
        if (r.sr.due > today) scheduled += 1;
        if (r.sr.last === "good" && r.sr.level >= 1) mastered += 1;
      }
    });
    return { due: countDue(), scheduled, mastered };
  }

  function essayCount() {
    return getBank().filter((q) => q.type === "essay").length;
  }

  function overallStats() {
    let answered = 0;
    let correct = 0;
    Object.values(state.records).forEach((r) => {
      answered += r.seen || 0;
      correct += r.correct || 0;
    });
    return { answered, correct, accuracy: pct(correct, answered) };
  }

  function calcStreak() {
    let streak = 0;
    const d = new Date();
    const today = state.daily[todayKey(d)];
    if (!(today && today.answered > 0)) d.setDate(d.getDate() - 1);
    for (let i = 0; i < 3660; i++) {
      const k = todayKey(d);
      if (state.daily[k] && state.daily[k].answered > 0) {
        streak += 1;
        d.setDate(d.getDate() - 1);
      } else {
        break;
      }
    }
    return streak;
  }

  /* ======================= Toast ======================= */
  let toastTimer = null;
  function toast(msg) {
    const el = $("#toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 1900);
  }

  /* ======================= 视图切换 ======================= */
  let currentTab = "home";

  function showView(name) {
    $$(".view").forEach((v) => v.classList.add("hidden"));
    const el = $("#view-" + name);
    if (el) el.classList.remove("hidden");
    $$(".tab").forEach((t) => t.classList.toggle("active", t.dataset.tab === name));
    currentTab = name;
    window.scrollTo(0, 0);
  }

  function goTab(name) {
    if (name === "home") { renderHome(); showView("home"); }
    else if (name === "wrong") { renderWrong(); showView("wrong"); }
    else if (name === "star") { renderStar(); showView("star"); }
    else if (name === "stats") { renderStats(); showView("stats"); }
    else if (name === "bank") { renderBank(); showView("bank"); }
  }

  function updateHeader() {
    const today = state.daily[todayKey()] || { answered: 0, correct: 0 };
    const pill = $("#btnToday");
    if (pill) pill.textContent = `今日 ${today.answered} 题`;
  }

  /* ======================= 首页 ======================= */
  const homeSel = { subject: "全部", chapter: "全部", mode: "random", count: 10, kind: "all" };
  const KIND_LABEL = { all: "全部题型", essay: "大题（证明/计算）", objective: "选择填空" };

  function renderHome() {
    const bank = getBank();
    const today = state.daily[todayKey()] || { answered: 0, correct: 0 };
    const totals = overallStats();
    const counts = subjectCounts();
    const wrongCount = countWrong();
    const starCount = countStarred();
    const dueCount = countDue();
    const essays = essayCount();
    const view = $("#view-home");

    const subjectChips = ["全部"].concat(SUBJECTS).map((s) => {
      const n = s === "全部" ? bank.length : (counts[s] || 0);
      return `<button class="chip ${homeSel.subject === s ? "active" : ""}" data-subject="${escapeHtml(s)}" type="button">${escapeHtml(s)}<span class="chip-count">${n}</span></button>`;
    }).join("");

    // 选中具体科目后，按教材章节进一步筛选
    const chapterCounts = {};
    bank.forEach((q) => {
      if (homeSel.subject !== "全部" && q.subject !== homeSel.subject) return;
      if (homeSel.kind === "essay" && q.type !== "essay") return;
      if (homeSel.kind === "objective" && q.type === "essay") return;
      if (!q.chapter) return;
      chapterCounts[q.chapter] = (chapterCounts[q.chapter] || 0) + 1;
    });
    const chapterNames = Object.keys(chapterCounts);
    if (homeSel.chapter !== "全部" && !chapterCounts[homeSel.chapter]) homeSel.chapter = "全部";
    const chapterHtml = homeSel.subject !== "全部" && chapterNames.length
      ? `<div class="section-title">章节 <span class="sub">${escapeHtml(homeSel.subject)} · ${chapterNames.length} 章</span></div>
         <div class="chips chips-chapter" id="chapterChips">
           <button class="chip ${homeSel.chapter === "全部" ? "active" : ""}" data-chapter="全部" type="button">全部章节<span class="chip-count">${homeSel.kind === "all" ? (counts[homeSel.subject] || 0) : chapterNames.reduce((a, c) => a + chapterCounts[c], 0)}</span></button>
           ${chapterNames.map((c) => `<button class="chip ${homeSel.chapter === c ? "active" : ""}" data-chapter="${escapeHtml(c)}" type="button">${escapeHtml(c)}<span class="chip-count">${chapterCounts[c]}</span></button>`).join("")}
         </div>`
      : "";

    const kindChips = ["all", "essay", "objective"].map((k) => {
      const n = k === "all" ? bank.length : k === "essay" ? essays : bank.length - essays;
      return `<button class="chip ${homeSel.kind === k ? "active" : ""}" data-kind="${k}" type="button">${KIND_LABEL[k]}<span class="chip-count">${n}</span></button>`;
    }).join("");

    const modes = [
      ["random", "随机"], ["order", "顺序"], ["due", "复习"], ["wrong", "错题"], ["star", "收藏"],
    ].map(([m, label]) => `<button class="seg-btn ${homeSel.mode === m ? "active" : ""}" data-mode="${m}" type="button">${label}</button>`).join("");

    const countsRow = [10, 20, 30, "all"].map((n) => `<button class="count-btn ${homeSel.count === n ? "active" : ""}" data-count="${n}" type="button">${n === "all" ? "全部" : n + " 题"}</button>`).join("");

    const resumeHtml = session && !session.done && session.idx < session.list.length
      ? `<div style="margin-top:12px"><button class="btn btn-block" id="btnResume" type="button">继续上次练习（第 ${session.idx + 1} / ${session.list.length} 题）</button></div>`
      : "";
    const dueHtml = dueCount > 0
      ? `<div style="margin-top:12px"><button class="btn btn-primary btn-block" id="btnDue" type="button">开始今日复习（${dueCount} 题）</button></div>`
      : "";

    view.innerHTML = `
      <div class="hero">
        <h2 class="hero-title">今天也来刷几题吧</h2>
        <p class="hero-sub">${today.answered > 0 ? `今日已刷 ${today.answered} 题，正确率 ${pct(today.correct, today.answered)}%` : "今日还没有开始，先来一组热身"}${dueCount ? ` · 待复习 ${dueCount} 题` : ""}</p>
        <div class="hero-stats">
          <div class="hero-stat"><b>${totals.answered}</b><span>累计答题</span></div>
          <div class="hero-stat"><b>${totals.accuracy}%</b><span>总正确率</span></div>
          <div class="hero-stat"><b>${dueCount}</b><span>今日待复习</span></div>
        </div>
      </div>
      ${dueHtml}
      ${resumeHtml}
      <div class="section-title">选择科目 <span class="sub">共 ${bank.length} 题 · 大题 ${essays} 道</span></div>
      <div class="chips" id="subjectChips">${subjectChips}</div>
      ${chapterHtml}
      <div class="section-title">题型</div>
      <div class="chips" id="kindChips">${kindChips}</div>
      <div class="section-title">练习模式 <span class="sub">错题 ${wrongCount} · 收藏 ${starCount} · 待复习 ${dueCount}</span></div>
      <div class="seg seg-5" id="modeSeg">${modes}</div>
      <div class="section-title">题目数量</div>
      <div class="count-row" id="countRow">${countsRow}</div>
      <div style="margin-top:18px">
        <button class="btn btn-primary btn-block" id="btnStart" type="button">开始刷题</button>
      </div>
      ${wrongCount > 0 ? `<div style="margin-top:10px"><button class="btn btn-block" id="btnQuickWrong" type="button">复习错题（${wrongCount}）</button></div>` : ""}
    `;

    $("#subjectChips").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-subject]");
      if (!btn) return;
      homeSel.subject = btn.dataset.subject;
      homeSel.chapter = "全部";
      renderHome();
    });
    const chapterBox = $("#chapterChips");
    if (chapterBox) chapterBox.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-chapter]");
      if (!btn) return;
      homeSel.chapter = btn.dataset.chapter;
      renderHome();
    });
    $("#kindChips").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-kind]");
      if (!btn) return;
      homeSel.kind = btn.dataset.kind;
      renderHome();
    });
    $("#modeSeg").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-mode]");
      if (!btn) return;
      homeSel.mode = btn.dataset.mode;
      renderHome();
    });
    $("#countRow").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-count]");
      if (!btn) return;
      const raw = btn.dataset.count;
      homeSel.count = raw === "all" ? "all" : Number(raw);
      renderHome();
    });
    $("#btnStart").addEventListener("click", () => {
      startSession({ subject: homeSel.subject, chapter: homeSel.chapter, mode: homeSel.mode, count: homeSel.count, kind: homeSel.kind });
    });
    const dueBtn = $("#btnDue");
    if (dueBtn) dueBtn.addEventListener("click", () => startSession({ subject: "全部", mode: "due", count: "all", kind: "all" }));
    const quick = $("#btnQuickWrong");
    if (quick) quick.addEventListener("click", () => startSession({ subject: "全部", mode: "wrong", count: "all", kind: "all" }));
    const resume = $("#btnResume");
    if (resume) resume.addEventListener("click", () => { showView("practice"); renderPractice(); });
  }

  /* ======================= 练习会话 ======================= */
  let session = null;

  function newCur(q) {
    const rec = q ? getRec(q.id) : null;
    return {
      selected: [], submitted: false, correct: null,
      input: q && q.type === "essay" && rec && rec.note ? rec.note : "",
      self: null, overridden: false, wasInWrong: false, hintCount: 0,
    };
  }

  function startSession(opts) {
    const o = opts || {};
    const subject = o.subject || "全部";
    const chapter = o.chapter || "全部";
    const mode = o.mode || "random";
    const kind = o.kind || "all";
    let count = o.count == null ? 10 : o.count;
    if (mode === "due") count = "all";

    let list = getBank().filter((q) => (subject === "全部" || q.subject === subject) && (chapter === "全部" || q.chapter === chapter));
    if (kind === "essay") list = list.filter((q) => q.type === "essay");
    else if (kind === "objective") list = list.filter((q) => q.type !== "essay");
    if (mode === "wrong") list = list.filter((q) => { const r = getRec(q.id); return r && r.inWrong; });
    if (mode === "star") list = list.filter((q) => { const r = getRec(q.id); return r && r.starred; });
    if (mode === "due") list = list.filter(isDue);
    if (mode === "random") list = shuffle(list.slice());
    if (mode === "due") {
      // 到期的越早越先复习
      list = list.slice().sort((a, b) => String(getRec(a.id).sr.due).localeCompare(String(getRec(b.id).sr.due)));
    }
    if (count !== "all") list = list.slice(0, Number(count));

    if (!list.length) {
      if (mode === "wrong") toast("错题本是空的，先去刷题吧");
      else if (mode === "star") toast("还没有收藏题目");
      else if (mode === "due") toast("今天没有到期的复习题，去刷点新题吧");
      else if (kind === "essay") toast("该科目暂时没有大题");
      else toast("该科目暂无题目");
      return;
    }

    session = {
      list, idx: 0, mode, subject, kind,
      correctCount: 0, done: false, cur: newCur(list[0]), selfStats: { good: 0, half: 0, bad: 0 },
    };
    showView("practice");
    renderPractice();
  }

  function correctLetters(q) {
    return String(q.answer || "").toUpperCase().split("").filter((c) => LETTERS.includes(c));
  }

  function answerDisplay(q) {
    if (q.type === "single" || q.type === "judge" || q.type === "multiple") {
      const letters = correctLetters(q);
      const opts = q.options || [];
      return letters.map((L) => {
        const i = LETTERS.indexOf(L);
        return `<span style="white-space:nowrap"><b>${L}</b>. ${escapeHtml(opts[i] == null ? "" : opts[i])}</span>`;
      }).join("　");
    }
    if (q.type === "fill") {
      const arr = Array.isArray(q.answer) ? q.answer : [q.answer];
      return `<b>${escapeHtml(arr[0])}</b>`;
    }
    return escapeHtml(q.answer || "");
  }

  function applyResult(q, correct) {
    const r = ensureRec(q.id);
    r.seen += 1;
    r.lastAt = Date.now();
    r.lastCorrect = correct;
    const key = todayKey();
    const day = state.daily[key] || (state.daily[key] = { answered: 0, correct: 0 });
    day.answered += 1;
    if (correct) {
      r.correct += 1;
      if (r.inWrong) {
        r.inWrong = false;
        toast("已移出错题本");
      }
      day.correct += 1;
      if (session) session.correctCount += 1;
    } else {
      r.wrong += 1;
      r.inWrong = true;
    }
    save();
    updateHeader();
  }

  function submitAnswer(q, cur) {
    if (cur.submitted) return;
    let correct = false;
    if (q.type === "single" || q.type === "judge") {
      correct = cur.selected[0] === String(q.answer).toUpperCase();
    } else if (q.type === "multiple") {
      const mine = cur.selected.slice().sort().join("");
      const right = correctLetters(q).sort().join("");
      correct = mine !== "" && mine === right;
    } else if (q.type === "fill") {
      const norm = normalizeAnswer(cur.input);
      const accepted = Array.isArray(q.answer) ? q.answer : [q.answer];
      correct = norm !== "" && accepted.some((a) => normalizeAnswer(a) === norm);
    }
    cur.submitted = true;
    cur.correct = correct;
    const prev = getRec(q.id);
    cur.wasInWrong = !!(prev && prev.inWrong);
    applyResult(q, correct);
    renderPractice();
  }

  /* 三档自评 + 间隔复习排期：会了 → 间隔升级；半会 → 降一级；不会 → 重置并进错题本 */
  function selfAssess(q, level) {
    const cur = session.cur;
    if (!session || session.done || cur.self !== null || !SELF_LABEL[level]) return;
    const prev = getRec(q.id);
    cur.self = level;
    cur.correct = level === "good";
    cur.submitted = true;
    cur.wasInWrong = !!(prev && prev.inWrong);

    const r = ensureRec(q.id);
    r.seen += 1;
    r.lastAt = Date.now();
    r.lastCorrect = level === "good";

    const today = todayKey();
    const day = state.daily[today] || (state.daily[today] = { answered: 0, correct: 0 });
    day.answered += 1;

    const prevSr = r.sr || null;
    let lv = prevSr ? (prevSr.level || 0) : -1;
    if (level === "good") {
      lv = Math.min(lv + 1, SRS_INTERVALS.length - 1);
      r.correct += 1;
      day.correct += 1;
      if (r.inWrong) { r.inWrong = false; toast("已移出错题本"); }
      session.correctCount += 1;
    } else if (level === "half") {
      lv = Math.max(lv - 1, 0);
      // 半会：不新增错题，原本在错题本里的保留，继续按计划复习
    } else {
      lv = 0;
      r.wrong += 1;
      r.inWrong = true;
    }
    const days = SRS_INTERVALS[lv];
    r.sr = {
      level: lv,
      days,
      due: addDaysKey(today, days),
      reps: (prevSr && prevSr.reps ? prevSr.reps : 0) + 1,
      last: level,
      lastAt: Date.now(),
    };
    session.selfStats[level] += 1;
    save();
    updateHeader();
    renderPractice();
  }

  function overrideFill(q) {
    const cur = session.cur;
    if (!cur.submitted || cur.correct || cur.overridden) return;
    cur.overridden = true;
    cur.correct = true;
    const r = ensureRec(q.id);
    r.wrong = Math.max(0, (r.wrong || 0) - 1);
    r.correct += 1;
    r.lastCorrect = true;
    if (!cur.wasInWrong) r.inWrong = false;
    const day = state.daily[todayKey()];
    if (day) day.correct = Math.min(day.answered, day.correct + 1);
    if (session) session.correctCount += 1;
    save();
    updateHeader();
    renderPractice();
  }

  function selectOption(letter) {
    if (!session || session.done) return;
    const q = session.list[session.idx];
    const cur = session.cur;
    if (cur.submitted) return;
    if (q.type === "multiple") {
      const i = cur.selected.indexOf(letter);
      if (i >= 0) cur.selected.splice(i, 1);
      else cur.selected.push(letter);
    } else {
      cur.selected = [letter];
    }
    renderPractice();
  }

  function canSubmitNow() {
    if (!session || session.done) return false;
    const q = session.list[session.idx];
    const cur = session.cur;
    if (cur.submitted) return false;
    if (q.type === "fill") return cur.input.trim() !== "";
    if (q.type === "essay") return true;
    return cur.selected.length > 0;
  }

  function submitCurrent() {
    if (!session || session.done) return;
    const q = session.list[session.idx];
    const cur = session.cur;
    if (cur.submitted) return;
    if (q.type === "essay") {
      cur.submitted = true;
      saveNote(q.id, cur.input);
      renderPractice();
      return;
    }
    if (!canSubmitNow()) return;
    submitAnswer(q, cur);
  }

  function saveNote(qid, text) {
    const value = String(text == null ? "" : text);
    if (!value) {
      const old = getRec(qid);
      if (old && old.note) { old.note = ""; save(); }
      return;
    }
    const r = ensureRec(qid);
    if (r.note === value) return;
    r.note = value;
    save();
  }

  function nextQuestion() {
    if (!session) return;
    const q = session.list[session.idx];
    const cur = session.cur;
    if (!cur.submitted) return;
    if (q.type === "essay" && cur.self === null) return;
    session.idx += 1;
    if (session.idx >= session.list.length) {
      session.done = true;
      renderPractice();
      return;
    }
    session.cur = newCur(session.list[session.idx]);
    renderPractice();
  }

  /* ---------- 解答/证明题的提示、步骤与自评文案 ---------- */
  function essayHints(q) {
    if (Array.isArray(q.hints)) return q.hints.filter((h) => h != null && String(h).trim() !== "").map(String);
    if (typeof q.hint === "string" && q.hint.trim()) return [q.hint];
    return [];
  }

  function essaySteps(q) {
    return Array.isArray(q.steps) ? q.steps.filter((s) => s != null && (typeof s === "string" ? s.trim() : s.text)) : [];
  }

  function stepHtml(s) {
    if (typeof s === "object" && s.text != null) {
      const raw = s.points == null ? "" : String(s.points).trim();
      const pts = raw
        ? `<em class="step-pt">${escapeHtml(raw)}${/^\d+(\.\d+)?$/.test(raw) ? " 分" : ""}</em>`
        : "";
      return `<li>${pts}<span>${escapeHtml(s.text)}</span></li>`;
    }
    return `<li><span>${escapeHtml(String(s))}</span></li>`;
  }

  function selfMessage(q, level) {
    const r = getRec(q.id);
    const due = r && r.sr ? shortDate(r.sr.due) : "";
    const days = r && r.sr ? r.sr.days : 1;
    if (level === "good") return `✓ 会了 · ${days} 天后再复习（${due}）`;
    if (level === "half") return `~ 半会 · 已排入复习计划，${days} 天后（${due}）再练`;
    return `✗ 不会 · 已加入错题本，${days} 天后（${due}）再练`;
  }

  function renderPractice() {
    const view = $("#view-practice");
    if (!session) { view.innerHTML = ""; return; }
    if (session.done) { renderSummary(); return; }

    const q = session.list[session.idx];
    const cur = session.cur;
    const rec = getRec(q.id);
    const starred = !!(rec && rec.starred);
    const total = session.list.length;
    const pctW = Math.round((session.idx / total) * 100);
    const typeLabel = TYPE_LABEL[q.type] || q.type;
    const diff = q.difficulty ? `<span class="tag tag-diff">${"★".repeat(Math.max(1, Math.min(3, q.difficulty)))}</span>` : "";

    let answerHtml = "";
    if (q.type === "single" || q.type === "multiple" || q.type === "judge") {
      const opts = q.options || [];
      const right = correctLetters(q);
      answerHtml = `<div class="options" id="options">${opts.map((opt, i) => {
        const letter = LETTERS[i];
        let cls = "option";
        if (cur.submitted) {
          if (right.includes(letter)) cls += " correct";
          else if (cur.selected.includes(letter)) cls += " wrong";
          else cls += " dim";
          cls += " locked";
        } else if (cur.selected.includes(letter)) {
          cls += " selected";
        }
        return `<button class="${cls}" data-letter="${letter}" type="button" ${cur.submitted ? "disabled" : ""}>
          <span class="option-letter">${letter}</span><span class="option-body">${escapeHtml(opt)}</span>
        </button>`;
      }).join("")}</div>`;
    } else if (q.type === "fill") {
      answerHtml = `<div class="fill-row">
        <input class="fill-input" id="fillInput" type="text" placeholder="输入答案" value="${escapeHtml(cur.input)}" ${cur.submitted ? "disabled" : ""} autocomplete="off" autocapitalize="off" spellcheck="false">
        <div class="fill-hint">填写最简结果，支持 π、√ 等符号，例如 2πi、1/3、0.4</div>
      </div>`;
    } else if (q.type === "essay") {
      const hints = essayHints(q);
      let hintBox = "";
      if (!cur.submitted && hints.length) {
        const shown = Math.min(cur.hintCount || 0, hints.length);
        if (shown > 0) {
          hintBox = `<div class="hint-box" id="hintBox">
            <div class="hint-title">提示（${shown} / ${hints.length}）</div>
            <ol class="hint-list">${hints.slice(0, shown).map((h) => `<li>${escapeHtml(h)}</li>`).join("")}</ol>
          </div>`;
        }
      }
      answerHtml = `<div class="essay-area">
        <div class="essay-head">
          <span>草稿 / 思路（自动保存到本机）</span>
          ${cur.submitted ? "" : `<button class="btn btn-sm btn-ghost" id="btnClearDraft" type="button">清空</button>`}
        </div>
        <textarea id="essayInput" placeholder="先在草稿纸上动笔，也可以把关键思路记在这里（可选）" ${cur.submitted ? "disabled" : ""}>${escapeHtml(cur.input)}</textarea>
      </div>${hintBox}`;
    }

    let feedbackHtml = "";
    if (cur.submitted) {
      if (q.type === "essay") {
        const hints = essayHints(q);
        const steps = essaySteps(q);
        const ref = escapeHtml(q.answer || "");
        const stepsHtml = steps.length
          ? `<div class="explanation"><div class="explanation-label">关键步骤 / 评分点</div><ol class="steps-list">${steps.map(stepHtml).join("")}</ol></div>`
          : "";
        const hintsHtml = hints.length
          ? `<div class="explanation"><div class="explanation-label">思路提示</div><ol class="hint-list">${hints.map((h) => `<li>${escapeHtml(h)}</li>`).join("")}</ol></div>`
          : "";
        const extra = q.explanation
          ? `<div class="explanation"><div class="explanation-label">备注</div>${escapeHtml(q.explanation)}</div>`
          : "";
        const body = `${hintsHtml}${stepsHtml}<div class="explanation"><div class="explanation-label">参考答案</div>${ref}</div>${extra}`;
        if (cur.self === null) {
          feedbackHtml = `<div class="feedback">
            <div class="feedback-title">参考解答</div>
            ${body}
            <div class="self-assess-title">对照评分点自评掌握程度</div>
            <div class="self-assess self-assess-3">
              <button class="btn btn-ok" id="btnSelfGood" type="button">会了 ✓</button>
              <button class="btn btn-half" id="btnSelfHalf" type="button">半会 ~</button>
              <button class="btn btn-no" id="btnSelfBad" type="button">不会 ✗</button>
            </div>
          </div>`;
        } else {
          const cls = cur.self === "good" ? "ok" : cur.self === "half" ? "half" : "bad";
          feedbackHtml = `<div class="feedback ${cls}">
            <div class="feedback-title">${escapeHtml(selfMessage(q, cur.self))}</div>
            ${body}
          </div>`;
        }
      } else {
        const ok = cur.correct === true;
        const ansText = answerDisplay(q);
        const exp = q.explanation
          ? `<div class="explanation"><div class="explanation-label">解析</div>${escapeHtml(q.explanation)}</div>`
          : "";
        const override = (!ok && q.type === "fill" && !cur.overridden)
          ? `<div class="override-row"><button class="btn btn-sm" id="btnOverride" type="button">其实我答对了，按正确计</button></div>`
          : "";
        feedbackHtml = `<div class="feedback ${ok ? "ok" : "bad"}">
          <div class="feedback-title">${ok ? "✓ 回答正确" : "✗ 回答错误"}</div>
          <div class="answer-line"><b>正确答案：</b>${ansText}</div>
          ${exp}
          ${override}
        </div>`;
      }
    }

    const isLast = session.idx === total - 1;
    const canNext = cur.submitted && (q.type !== "essay" || cur.self !== null);
    const nextLabel = isLast ? "查看本次结果" : "下一题";

    let actionHtml = "";
    if (!cur.submitted) {
      if (q.type === "essay") {
        const hints = essayHints(q);
        const left = hints.length - (cur.hintCount || 0);
        const hintBtn = hints.length
          ? `<button class="btn" id="btnHint" type="button" ${left > 0 ? "" : "disabled"}>${left > 0 ? `看提示（${left}）` : "提示已看完"}</button>`
          : "";
        actionHtml = `<div class="practice-actions">${hintBtn}<button class="btn btn-primary" id="btnShowRef" type="button">查看参考解答</button></div>`;
      } else {
        actionHtml = `<div class="practice-actions"><button class="btn btn-primary" id="btnSubmit" type="button" ${canSubmitNow() ? "" : "disabled"}>提交答案</button></div>`;
      }
    } else if (canNext) {
      actionHtml = `<div class="practice-actions"><button class="btn btn-primary" id="btnNext" type="button">${nextLabel}</button></div>`;
    }

    view.innerHTML = `
      <div class="practice-top">
        <button class="icon-btn" id="btnBack" type="button" title="返回首页">←</button>
        <div class="practice-progress">
          <div class="pt"><span>${escapeHtml(q.subject)}${q.chapter ? " · " + escapeHtml(q.chapter) : ""}</span><span>${session.idx + 1} / ${total}</span></div>
          <div class="progress"><i style="width:${pctW}%"></i></div>
        </div>
        <button class="icon-btn ${starred ? "starred" : ""}" id="btnStar" type="button" title="收藏">${starred ? "★" : "☆"}</button>
      </div>
      <div class="card q-card">
        <div class="q-meta">
          ${subjectTag(q.subject)}
          <span class="tag tag-type">${typeLabel}</span>
          ${diff}
          ${q.chapter ? `<span class="tag tag-chapter">${escapeHtml(q.chapter)}</span>` : ""}
        </div>
        ${q.source ? `<div class="q-source">出处：${escapeHtml(q.source)}</div>` : ""}
        <div class="q-text" id="qText">${escapeHtml(q.question)}</div>
        ${answerHtml}
        ${feedbackHtml}
        ${actionHtml}
      </div>
    `;

    renderMath(view);
    bindPracticeEvents(q, cur);
  }

  function bindPracticeEvents(q, cur) {
    const view = $("#view-practice");

    const back = $("#btnBack", view);
    if (back) back.addEventListener("click", () => { goTab("home"); });

    const star = $("#btnStar", view);
    if (star) star.addEventListener("click", () => {
      const r = ensureRec(q.id);
      r.starred = !r.starred;
      save();
      star.classList.toggle("starred", r.starred);
      star.textContent = r.starred ? "★" : "☆";
      toast(r.starred ? "已收藏" : "已取消收藏");
    });

    const options = $("#options", view);
    if (options) options.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-letter]");
      if (!btn || cur.submitted) return;
      selectOption(btn.dataset.letter);
    });

    const fill = $("#fillInput", view);
    if (fill) {
      fill.addEventListener("input", () => {
        cur.input = fill.value;
        const btn = $("#btnSubmit", view);
        if (btn) btn.disabled = !canSubmitNow();
      });
      fill.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
          e.preventDefault();
          if (!cur.submitted && canSubmitNow()) submitAnswer(q, cur);
        }
      });
    }

    const essay = $("#essayInput", view);
    if (essay) {
      let noteTimer = null;
      essay.addEventListener("input", () => {
        cur.input = essay.value;
        clearTimeout(noteTimer);
        noteTimer = setTimeout(() => saveNote(q.id, cur.input), 500);
      });
    }

    const submit = $("#btnSubmit", view);
    if (submit) submit.addEventListener("click", () => submitAnswer(q, cur));

    const showRef = $("#btnShowRef", view);
    if (showRef) showRef.addEventListener("click", () => {
      cur.hintCount = essayHints(q).length;
      cur.submitted = true;
      saveNote(q.id, cur.input);
      renderPractice();
    });

    const hintBtn = $("#btnHint", view);
    if (hintBtn) hintBtn.addEventListener("click", () => {
      cur.hintCount = Math.min(essayHints(q).length, (cur.hintCount || 0) + 1);
      saveNote(q.id, cur.input);
      renderPractice();
      const box = $("#hintBox", view);
      if (box && box.scrollIntoView) box.scrollIntoView({ block: "nearest" });
    });

    const clearDraft = $("#btnClearDraft", view);
    if (clearDraft) clearDraft.addEventListener("click", () => {
      cur.input = "";
      saveNote(q.id, "");
      renderPractice();
      const ta = $("#essayInput", view);
      if (ta) ta.focus();
    });

    const selfGood = $("#btnSelfGood", view);
    if (selfGood) selfGood.addEventListener("click", () => selfAssess(q, "good"));
    const selfHalf = $("#btnSelfHalf", view);
    if (selfHalf) selfHalf.addEventListener("click", () => selfAssess(q, "half"));
    const selfBad = $("#btnSelfBad", view);
    if (selfBad) selfBad.addEventListener("click", () => selfAssess(q, "bad"));

    const override = $("#btnOverride", view);
    if (override) override.addEventListener("click", () => overrideFill(q));

    const next = $("#btnNext", view);
    if (next) next.addEventListener("click", nextQuestion);
  }

  function renderSummary() {
    const total = session.list.length;
    const correct = session.correctCount;
    const rate = pct(correct, total);
    const ss = session.selfStats || { good: 0, half: 0, bad: 0 };
    const essayDone = ss.good + ss.half + ss.bad;
    const objDone = total - essayDone;
    const objCorrect = Math.max(0, correct - ss.good);
    const emoji = rate >= 90 ? "🎉" : rate >= 70 ? "👍" : rate >= 50 ? "💪" : "📚";
    const title = rate >= 90 ? "太强了，继续保持！" : rate >= 70 ? "不错，再巩固一下！" : rate >= 50 ? "还有提升空间，加油！" : "别灰心，多刷几遍就会了！";
    const statsHtml = [
      essayDone ? `<div class="summary-stat good"><b>${ss.good}</b><span>会了</span></div><div class="summary-stat half"><b>${ss.half}</b><span>半会</span></div><div class="summary-stat bad"><b>${ss.bad}</b><span>不会</span></div>` : "",
      objDone ? `<div class="summary-stat"><b>${objCorrect}</b><span>答对</span></div><div class="summary-stat"><b>${objDone - objCorrect}</b><span>答错</span></div>` : "",
      `<div class="summary-stat"><b>${rate}%</b><span>${essayDone ? "掌握率" : "正确率"}</span></div>`,
    ].join("");

    $("#view-practice").innerHTML = `
      <div class="card summary">
        <div class="summary-emoji">${emoji}</div>
        <h2>${title}</h2>
        <p>本次共完成 ${total} 题${essayDone ? "，半会/不会的大题已排入间隔复习" : ""}</p>
        <div class="summary-stats">${statsHtml}</div>
        <div class="summary-actions">
          <button class="btn btn-primary" id="btnAgain" type="button">再来一组</button>
          <button class="btn" id="btnHome" type="button">返回首页</button>
        </div>
      </div>`;

    $("#btnAgain").addEventListener("click", () => {
      startSession({ subject: session.subject, mode: session.mode, count: session.list.length });
    });
    $("#btnHome").addEventListener("click", () => { session = null; goTab("home"); });
  }

  /* ======================= 错题本 / 收藏 ======================= */
  function listItemHtml(q, kind) {
    const r = getRec(q.id) || {};
    const srMeta = r.sr && r.sr.due ? ` · 下次复习 ${shortDate(r.sr.due)}` : "";
    const meta = kind === "wrong"
      ? `错 ${r.wrong || 0} 次 · 已做 ${r.seen || 0} 次${srMeta}`
      : `已做 ${r.seen || 0} 次${srMeta}`;
    const steps = q.type === "essay" ? essaySteps(q) : [];
    const stepsHtml = steps.length
      ? `<div style="margin-top:6px"><b>关键步骤：</b><ol class="steps-list">${steps.map(stepHtml).join("")}</ol></div>`
      : "";
    return `<div class="card list-item" data-id="${escapeHtml(q.id)}">
      <div class="li-head">
        ${subjectTag(q.subject)}
        <span class="tag tag-type">${TYPE_LABEL[q.type] || q.type}</span>
        <span class="spacer"></span>
        <span class="li-meta">${meta}</span>
      </div>
      <div class="li-q clamp" data-role="q">${escapeHtml(q.question)}</div>
      <div class="li-detail hidden" data-role="detail">
        ${stepsHtml}
        <div${steps.length ? ' style="margin-top:6px"' : ""}><b>${q.type === "essay" ? "参考解答" : "答案"}：</b>${answerDisplay(q)}</div>
        ${q.explanation && q.type !== "essay" ? `<div style="margin-top:6px"><b>解析：</b>${escapeHtml(q.explanation)}</div>` : ""}
      </div>
      <div class="li-actions">
        <button class="btn btn-sm" data-act="toggle" type="button">查看解析</button>
        ${kind === "wrong"
          ? `<button class="btn btn-sm" data-act="unwrong" type="button">移出错题本</button>`
          : `<button class="btn btn-sm" data-act="unstar" type="button">取消收藏</button>`}
      </div>
    </div>`;
  }

  function bindListEvents(view, kind) {
    view.onclick = (e) => {
      const btn = e.target.closest("[data-act]");
      if (!btn) return;
      const item = btn.closest(".list-item");
      if (!item) return;
      const id = item.dataset.id;
      const act = btn.dataset.act;

      if (act === "toggle") {
        const detail = $('[data-role="detail"]', item);
        const qEl = $('[data-role="q"]', item);
        const hidden = detail.classList.toggle("hidden");
        qEl.classList.toggle("clamp", hidden);
        btn.textContent = hidden ? "查看解析" : "收起解析";
        if (!hidden) renderMath(detail);
      } else if (act === "unwrong") {
        const r = getRec(id);
        if (r) { r.inWrong = false; save(); }
        toast("已移出错题本");
        renderWrong();
      } else if (act === "unstar") {
        const r = getRec(id);
        if (r) { r.starred = false; save(); }
        toast("已取消收藏");
        renderStar();
      }
    };
  }

  function renderWrong() {
    const items = getBank().filter((q) => { const r = getRec(q.id); return r && r.inWrong; });
    const view = $("#view-wrong");
    const head = `<div class="page-head">
      <h2>错题本<span class="sub">${items.length} 题</span></h2>
      ${items.length ? `<button class="btn btn-primary btn-sm" id="btnRetryWrong" type="button">重练错题</button>` : ""}
    </div>`;

    if (!items.length) {
      view.innerHTML = head + `<div class="card empty"><div class="empty-icon">📭</div><p>错题本还是空的</p><p>做错的题会自动收进来，答对后自动移出</p></div>`;
      return;
    }
    view.innerHTML = head + `<div class="list">${items.map((q) => listItemHtml(q, "wrong")).join("")}</div>`;
    renderMath(view);
    bindListEvents(view, "wrong");
    const retry = $("#btnRetryWrong", view);
    if (retry) retry.addEventListener("click", () => startSession({ subject: "全部", mode: "wrong", count: "all" }));
  }

  function renderStar() {
    const items = getBank().filter((q) => { const r = getRec(q.id); return r && r.starred; });
    const view = $("#view-star");
    const head = `<div class="page-head">
      <h2>收藏<span class="sub">${items.length} 题</span></h2>
      ${items.length ? `<button class="btn btn-primary btn-sm" id="btnRetryStar" type="button">重练收藏</button>` : ""}
    </div>`;

    if (!items.length) {
      view.innerHTML = head + `<div class="card empty"><div class="empty-icon">⭐</div><p>还没有收藏题目</p><p>刷题时点右上角的 ☆ 就能收藏</p></div>`;
      return;
    }
    view.innerHTML = head + `<div class="list">${items.map((q) => listItemHtml(q, "star")).join("")}</div>`;
    renderMath(view);
    bindListEvents(view, "star");
    const retry = $("#btnRetryStar", view);
    if (retry) retry.addEventListener("click", () => startSession({ subject: "全部", mode: "star", count: "all" }));
  }

  /* ======================= 统计 ======================= */
  function renderStats() {
    const totals = overallStats();
    const bank = getBank();
    const wrongCount = countWrong();
    const mastered = bank.filter((q) => {
      const r = getRec(q.id);
      return r && r.lastCorrect === true && !r.inWrong;
    }).length;
    const streak = calcStreak();
    const view = $("#view-stats");

    const subjHtml = SUBJECTS.map((s) => {
      const qs = bank.filter((q) => q.subject === s);
      let done = 0;
      let seen = 0;
      let corr = 0;
      qs.forEach((q) => {
        const r = getRec(q.id);
        if (r) {
          if (r.seen > 0) done += 1;
          seen += r.seen || 0;
          corr += r.correct || 0;
        }
      });
      const p = qs.length ? Math.round((done / qs.length) * 100) : 0;
      return `<div class="card subj-row">
        <div class="sr-top"><span>${subjectTag(s)}</span><span class="sr-num">已做 ${done}/${qs.length} 题 · 正确率 ${pct(corr, seen)}%</span></div>
        <div class="progress"><i style="width:${p}%"></i></div>
      </div>`;
    }).join("");

    const days = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const k = todayKey(d);
      const v = state.daily[k] || { answered: 0, correct: 0 };
      days.push({ k, label: i === 0 ? "今天" : `${d.getMonth() + 1}/${d.getDate()}`, v, isToday: i === 0 });
    }
    const max = Math.max(1, ...days.map((x) => x.v.answered));
    const barsHtml = days.map((x) => {
      const h = x.v.answered ? Math.max(8, Math.round((x.v.answered / max) * 100)) : 0;
      return `<div class="bar-item ${x.isToday ? "today" : ""}">
        <div class="bar-val">${x.v.answered || ""}</div>
        <div class="bar-track"><div class="bar-fill" style="height:${h}%"></div></div>
        <div class="bar-label">${x.label}</div>
      </div>`;
    }).join("");

    const rev = reviewOverview();
    view.innerHTML = `
      <div class="page-head"><h2>学习统计</h2></div>
      <div class="stats-grid">
        <div class="card stat-card accent"><div class="label">累计答题</div><div class="value">${totals.answered}<small>题</small></div></div>
        <div class="card stat-card"><div class="label">总正确率</div><div class="value">${totals.accuracy}<small>%</small></div></div>
        <div class="card stat-card"><div class="label">已掌握</div><div class="value">${mastered}<small>/ ${bank.length}</small></div></div>
        <div class="card stat-card"><div class="label">连续打卡</div><div class="value">${streak}<small>天</small></div></div>
      </div>
      <div class="section-title">间隔复习 <span class="sub">会了 → 1 / 3 / 7 / 15 天</span></div>
      <div class="card review-card">
        <div class="review-stats">
          <div><b>${rev.due}</b><span>今日待复习</span></div>
          <div><b>${rev.scheduled}</b><span>已排期</span></div>
          <div><b>${rev.mastered}</b><span>已稳固掌握</span></div>
        </div>
        <button class="btn btn-sm ${rev.due ? "btn-primary" : ""}" id="btnStatsReview" type="button" ${rev.due ? "" : "disabled"}>开始今日复习</button>
      </div>
      <div class="section-title">最近 7 天 <span class="sub">每日答题数</span></div>
      <div class="card"><div class="bars">${barsHtml}</div></div>
      <div class="section-title">各科进度 <span class="sub">错题 ${wrongCount} · 收藏 ${countStarred()}</span></div>
      ${subjHtml}
      <div class="section-title">数据管理</div>
      <div class="card">
        <p class="help" style="margin:0 0 10px">学习记录保存在本机浏览器中。换设备或清理浏览器前，建议先导出备份。</p>
        <div class="bank-actions">
          <button class="btn btn-sm" id="btnExportProgress" type="button">导出学习记录</button>
          <label class="btn btn-sm" for="importProgressFile">导入学习记录</label>
          <input type="file" id="importProgressFile" accept=".json,application/json" class="hidden">
          <button class="btn btn-sm btn-danger" id="btnReset" type="button">清空学习记录</button>
        </div>
      </div>
    `;

    const statsReview = $("#btnStatsReview", view);
    if (statsReview) statsReview.addEventListener("click", () => startSession({ subject: "全部", mode: "due", count: "all", kind: "all" }));

    $("#btnExportProgress", view).addEventListener("click", () => {
      const data = {
        app: "math-shuati",
        version: 1,
        exportedAt: new Date().toISOString(),
        records: state.records,
        daily: state.daily,
        customQuestions: state.customQuestions,
      };
      download(`刷题备份-${todayKey()}.json`, JSON.stringify(data, null, 2));
      toast("已导出学习记录");
    });

    $("#importProgressFile", view).addEventListener("change", (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      readFile(file, (text) => {
        try {
          const data = JSON.parse(text);
          if (!data || typeof data !== "object" || typeof data.records !== "object") {
            throw new Error("文件格式不正确");
          }
          if (!window.confirm("导入将覆盖当前学习记录，确定继续吗？")) return;
          state.records = data.records || {};
          state.daily = data.daily && typeof data.daily === "object" ? data.daily : {};
          if (Array.isArray(data.customQuestions)) state.customQuestions = data.customQuestions;
          invalidateBank();
          save();
          updateHeader();
          toast("学习记录已导入");
          renderStats();
        } catch (err) {
          toast("导入失败：" + (err.message || "文件格式不正确"));
        }
      });
      e.target.value = "";
    });

    $("#btnReset", view).addEventListener("click", () => {
      if (!window.confirm("确定清空所有答题记录、错题本和收藏吗？此操作不可恢复。")) return;
      state.records = {};
      state.daily = {};
      save();
      updateHeader();
      toast("已清空学习记录");
      renderStats();
    });
  }

  /* ======================= 题库管理 ======================= */
  function download(filename, text) {
    const blob = new Blob([text], { type: "application/json;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function readFile(file, cb) {
    const reader = new FileReader();
    reader.onload = () => cb(String(reader.result || ""));
    reader.onerror = () => toast("文件读取失败");
    reader.readAsText(file, "utf-8");
  }

  function normalizeImported(list) {
    if (!Array.isArray(list)) throw new Error("需要 JSON 数组");
    const out = [];
    list.forEach((raw, i) => {
      const n = i + 1;
      if (!raw || typeof raw !== "object") throw new Error(`第 ${n} 项不是对象`);
      if (!raw.question || typeof raw.question !== "string") throw new Error(`第 ${n} 项缺少 question`);
      if (!raw.subject || !SUBJECTS.includes(raw.subject)) throw new Error(`第 ${n} 项 subject 无效：${raw.subject}`);
      const type = raw.type || "single";
      if (!TYPE_LABEL[type]) throw new Error(`第 ${n} 项 type 无效：${type}`);
      const q = Object.assign({}, raw, { type });
      if (type === "judge" && !Array.isArray(q.options)) q.options = ["正确", "错误"];
      if (["single", "multiple", "judge"].includes(type)) {
        if (!Array.isArray(q.options) || q.options.length < 2) throw new Error(`第 ${n} 项缺少 options`);
        if (q.answer == null || q.answer === "") throw new Error(`第 ${n} 项缺少 answer`);
        q.answer = String(q.answer).toUpperCase();
      }
      if (type === "fill") {
        if (q.answer == null || q.answer === "") throw new Error(`第 ${n} 项缺少 answer`);
        if (!Array.isArray(q.answer)) q.answer = [String(q.answer)];
      }
      if (type === "essay") {
        if (!q.answer || typeof q.answer !== "string") throw new Error(`第 ${n} 项缺少参考答案 answer`);
        if (q.hints != null) {
          if (!Array.isArray(q.hints)) throw new Error(`第 ${n} 项 hints 应为字符串数组`);
          q.hints = q.hints.map((h) => String(h)).filter((h) => h.trim());
        }
        if (q.steps != null) {
          if (!Array.isArray(q.steps)) throw new Error(`第 ${n} 项 steps 应为数组`);
          q.steps = q.steps
            .map((s) => (s && typeof s === "object" ? Object.assign({}, s, { text: String(s.text == null ? "" : s.text) }) : String(s == null ? "" : s)))
            .filter((s) => (typeof s === "string" ? s.trim() : s.text.trim()));
        }
      }
      q.id = q.id ? String(q.id) : `custom-${Date.now()}-${i}`;
      out.push(q);
    });
    return out;
  }

  function importQuestions(list) {
    const map = new Map(state.customQuestions.map((q) => [q.id, q]));
    list.forEach((q) => map.set(q.id, q));
    state.customQuestions = Array.from(map.values());
    invalidateBank();
    save();
    toast(`成功导入 ${list.length} 题`);
    renderBank();
  }

  function renderBank() {
    const bank = getBank();
    const counts = subjectCounts();
    const customCount = state.customQuestions.length;
    const view = $("#view-bank");

    const example = [{
      id: "my-001",
      subject: "复变函数",
      chapter: "留数",
      type: "essay",
      difficulty: 2,
      question: "利用留数计算 $\\int_{-\\infty}^{+\\infty}\\frac{1}{1+x^2}\\,dx$。",
      hints: ["被积函数对应的复变函数 $f(z)=\\frac{1}{1+z^2}$ 在上半平面有一个一阶极点 $z=i$。", "取上半平面半圆围道，并说明大圆弧上的积分趋于 0。"],
      steps: [
        { text: "求出 $f(z)$ 在上半平面的极点及留数", points: 8 },
        { text: "写出留数定理等式并估计大圆弧积分趋于 0", points: 8 },
        { text: "取极限得到实积分值 $\\pi$", points: 4 },
      ],
      answer: "取 $f(z)=\\frac{1}{1+z^2}$ 与上半平面半圆围道，由留数定理得积分为 $2\\pi i\\operatorname{Res}(f,i)=\\pi$。",
    }];

    view.innerHTML = `
      <div class="page-head"><h2>题库<span class="sub">共 ${bank.length} 题（大题 ${essayCount()} 道）${customCount ? ` · 自导入 ${customCount} 题` : ""}</span></h2></div>
      <div class="card">
        <div class="bank-summary">
          ${SUBJECTS.map((s) => `<div class="bank-subj"><span>${subjectTag(s)}</span><b>${counts[s] || 0}</b></div>`).join("")}
        </div>
      </div>
      <div class="card bank-block">
        <h3>导入题目</h3>
        <p>粘贴 JSON 数组，或选择 JSON 文件。导入的题目保存在本机，与内置题库合并（相同 id 会覆盖）。</p>
        <textarea class="import-area" id="importText" placeholder="在此粘贴题目 JSON 数组…"></textarea>
        <div class="bank-actions" style="margin-top:10px">
          <button class="btn btn-primary btn-sm" id="btnImportText" type="button">导入粘贴内容</button>
          <label class="btn btn-sm" for="importBankFile">选择 JSON 文件</label>
          <input type="file" id="importBankFile" accept=".json,application/json" class="hidden">
          <button class="btn btn-sm" id="btnExportBank" type="button">导出全部题库</button>
        </div>
        <details class="help-box">
          <summary>题目格式说明</summary>
          <p class="help" style="margin-top:8px">字段：<code>id</code> <code>subject</code> <code>chapter</code> <code>type</code>（single / multiple / judge / fill / essay）<code>difficulty</code> <code>question</code> <code>options</code> <code>answer</code> <code>explanation</code>。公式用 <code>$...$</code>。多选 answer 写 <code>"ABC"</code>，填空 answer 写可接受答案数组。</p>
          <p class="help">解答/证明题（essay）另有：<code>hints</code> 思路提示字符串数组（逐条点开）；<code>steps</code> 关键步骤/评分点数组，元素为字符串或 <code>{"text":"…","points":8}</code>；<code>answer</code> 参考答案。可选 <code>source</code> 标注教材出处。</p>
          <pre>${escapeHtml(JSON.stringify(example, null, 2))}</pre>
        </details>
      </div>
      ${customCount ? `<div class="section-title">我导入的题目 <span class="sub">${customCount} 题</span></div>
        <div class="list">${state.customQuestions.map((q) => `<div class="card list-item" data-id="${escapeHtml(q.id)}">
          <div class="li-head">
            ${subjectTag(q.subject)}
            <span class="tag tag-type">${TYPE_LABEL[q.type] || q.type}</span>
            <span class="spacer"></span>
            <button class="btn btn-sm btn-danger" data-act="delcustom" type="button">删除</button>
          </div>
          <div class="li-q clamp">${escapeHtml(q.question)}</div>
        </div>`).join("")}</div>` : ""}
    `;
    renderMath(view);

    $("#btnImportText", view).addEventListener("click", () => {
      const text = $("#importText", view).value.trim();
      if (!text) { toast("请先粘贴题目 JSON"); return; }
      try {
        const data = JSON.parse(text);
        const list = normalizeImported(Array.isArray(data) ? data : data.questions);
        importQuestions(list);
      } catch (err) {
        toast("导入失败：" + (err.message || "JSON 格式错误"));
      }
    });

    $("#importBankFile", view).addEventListener("change", (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      readFile(file, (text) => {
        try {
          const data = JSON.parse(text);
          const list = normalizeImported(Array.isArray(data) ? data : data.questions);
          importQuestions(list);
        } catch (err) {
          toast("导入失败：" + (err.message || "JSON 格式错误"));
        }
      });
      e.target.value = "";
    });

    $("#btnExportBank", view).addEventListener("click", () => {
      download(`题库-${todayKey()}.json`, JSON.stringify(getBank(), null, 2));
      toast("已导出题库");
    });

    view.onclick = (e) => {
      const btn = e.target.closest('[data-act="delcustom"]');
      if (!btn) return;
      const item = btn.closest(".list-item");
      const id = item && item.dataset.id;
      if (!id) return;
      if (!window.confirm("确定删除这道自导入的题目吗？")) return;
      state.customQuestions = state.customQuestions.filter((q) => q.id !== id);
      invalidateBank();
      save();
      toast("已删除");
      renderBank();
    };
  }

  /* ======================= 键盘快捷键 ======================= */
  document.addEventListener("keydown", (e) => {
    if (currentTab !== "practice" || !session || session.done) return;
    const q = session.list[session.idx];
    const cur = session.cur;
    const tag = (e.target && e.target.tagName ? e.target.tagName : "").toLowerCase();

    if (tag === "input" || tag === "textarea") {
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        if (!cur.submitted) {
          if (q.type === "essay") submitCurrent();
          else if (canSubmitNow()) submitAnswer(q, cur);
        } else if (q.type !== "essay" || cur.self !== null) {
          nextQuestion();
        }
      }
      return;
    }

    if (!cur.submitted) {
      if (q.type === "single" || q.type === "multiple" || q.type === "judge") {
        const key = e.key.toLowerCase();
        let idx = "1234".indexOf(key);
        if (idx < 0) idx = "abcd".indexOf(key);
        if (idx >= 0 && idx < (q.options || []).length) {
          e.preventDefault();
          selectOption(LETTERS[idx]);
        }
        if (e.key === "Enter" && cur.selected.length) {
          e.preventDefault();
          submitAnswer(q, cur);
        }
      } else if (q.type === "essay" && e.key === "Enter") {
        e.preventDefault();
        submitCurrent();
      }
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (q.type === "essay" && cur.self === null) return;
      nextQuestion();
    }
  });

  /* ======================= 启动 ======================= */
  function init() {
    updateHeader();
    $$(".tab").forEach((t) => t.addEventListener("click", () => goTab(t.dataset.tab)));
    const pill = $("#btnToday");
    if (pill) pill.addEventListener("click", () => goTab("stats"));
    goTab("home");

    if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost" || location.hostname === "127.0.0.1")) {
      window.addEventListener("load", () => {
        navigator.serviceWorker.register("sw.js").catch(() => {});
      });
    }
  }

  init();
})();
