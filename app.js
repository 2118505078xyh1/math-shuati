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

  /* ---------- 章节排序（按教材章序：上册/下册 + 第 N 章） ---------- */
  const CN_NUM = { 一: 1, 二: 2, 三: 3, 四: 4, 五: 5, 六: 6, 七: 7, 八: 8, 九: 9, 十: 10 };
  function chapterOrder(chapter) {
    const s = String(chapter || "");
    const vol = s.startsWith("下册") ? 1 : 0;
    const m = /第\s*([一二三四五六七八九十]+|\d+)\s*章/.exec(s);
    let n = 999;
    if (m) {
      if (/^\d+$/.test(m[1])) n = Number(m[1]);
      else if (m[1] === "十") n = 10;
      else if (m[1].length === 2 && m[1][0] === "十") n = 10 + (CN_NUM[m[1][1]] || 0);
      else n = CN_NUM[m[1]] || 999;
    }
    return [vol, n, s];
  }
  function chapterCmp(a, b) {
    const ka = chapterOrder(a);
    const kb = chapterOrder(b);
    return ka[0] - kb[0] || ka[1] - kb[1] || ka[2].localeCompare(kb[2]);
  }
  function chapterStatsFor(qs) {
    const out = {};
    qs.forEach((q) => {
      if (!q.chapter) return;
      const st = out[q.chapter] || (out[q.chapter] = { total: 0, done: 0, mastered: 0, wrong: 0, flagged: 0 });
      st.total += 1;
      const r = getRec(q.id);
      if (r) {
        if (r.seen > 0) st.done += 1;
        if (r.lastCorrect === true && !r.inWrong) st.mastered += 1;
        if (r.inWrong) st.wrong += 1;
        if (r.flagged) st.flagged += 1;
      }
    });
    return out;
  }

  /* ---------- 题目来源类型：教材习题 / 精讲大题 / 基础题 ---------- */
  function bankKind(q) {
    if (String(q.id || "").startsWith("tb-")) return "textbook";
    return q.type === "essay" ? "essay" : "basic";
  }
  const BANK_KIND_LABEL = { textbook: "教材习题", essay: "精讲大题", basic: "基础题" };
  function bankTag(q) {
    const k = bankKind(q);
    return `<span class="tag tag-bank tag-bank-${k}">${BANK_KIND_LABEL[k]}</span>`;
  }

  /* ---------- 外观偏好：字号 / 主题 ---------- */
  const UI_DEFAULTS = { fontSize: "md", theme: "auto" };
  function uiPref(key) {
    return (state.ui && state.ui[key]) || UI_DEFAULTS[key];
  }
  function applyUiPrefs() {
    const root = document.documentElement;
    root.dataset.font = uiPref("fontSize");
    const theme = uiPref("theme");
    const prefersDark = !!(window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches);
    root.dataset.theme = theme === "dark" || (theme === "auto" && prefersDark) ? "dark" : "light";
  }

  /* ======================= 状态 ======================= */
  function defaultState() {
    return { records: {}, daily: {}, customQuestions: [], ui: {}, session: null };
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
        ui: s && typeof s.ui === "object" && s.ui ? s.ui : {},
        session: s && typeof s.session === "object" && s.session && Array.isArray(s.session.ids) ? s.session : null,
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
        starred: false, inWrong: false, note: "", flagged: false, issue: "",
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
  const homeSel = Object.assign(
    { subject: "全部", chapter: "全部", mode: "random", count: 10, kind: "all" },
    (state.ui && state.ui.homeSel) || {}
  );
  const KIND_LABEL = { all: "全部题型", essay: "大题（证明/计算）", objective: "选择填空" };

  function saveHomeSel() {
    state.ui = state.ui || {};
    state.ui.homeSel = {
      subject: homeSel.subject, chapter: homeSel.chapter, mode: homeSel.mode,
      count: homeSel.count, kind: homeSel.kind,
    };
    save();
  }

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
      const label = s === "全部" ? "全部科目" : s;
      const n = s === "全部" ? "" : `<span class="chip-count">${counts[s] || 0}</span>`;
      return `<button class="chip ${homeSel.subject === s ? "active" : ""}" data-subject="${escapeHtml(s)}" type="button">${escapeHtml(label)}${n}</button>`;
    }).join("");

    // 选中具体科目后，按教材章节进一步筛选（章节按教材顺序排列，并显示进度）
    const kindFiltered = bank.filter((q) => {
      if (homeSel.subject !== "全部" && q.subject !== homeSel.subject) return false;
      if (homeSel.kind === "essay" && q.type !== "essay") return false;
      if (homeSel.kind === "objective" && q.type === "essay") return false;
      return true;
    });
    const chapterStats = chapterStatsFor(kindFiltered);
    const chapterNames = Object.keys(chapterStats).sort(chapterCmp);
    if (homeSel.chapter !== "全部" && !chapterStats[homeSel.chapter]) homeSel.chapter = "全部";
    const totalDone = kindFiltered.filter((q) => { const r = getRec(q.id); return r && r.seen > 0; }).length;
    const totalMastered = kindFiltered.filter((q) => { const r = getRec(q.id); return r && r.lastCorrect === true && !r.inWrong; }).length;
    const selStat = homeSel.chapter !== "全部" ? chapterStats[homeSel.chapter] : null;
    const chapterHtml = homeSel.subject !== "全部" && chapterNames.length
      ? `<div class="section-title">章节 <span class="sub">${escapeHtml(homeSel.subject)} · ${chapterNames.length} 章</span></div>
         <div class="chapter-picker">
           <select id="chapterSelect" class="chapter-select" aria-label="选择章节">
             <option value="全部" ${homeSel.chapter === "全部" ? "selected" : ""}>全部章节（${kindFiltered.length} 题）</option>
             ${chapterNames.map((c) => {
               const st = chapterStats[c];
               return `<option value="${escapeHtml(c)}" ${homeSel.chapter === c ? "selected" : ""}>${escapeHtml(c)}（已刷 ${st.done}/${st.total}）</option>`;
             }).join("")}
           </select>
           <div class="chapter-progress">${selStat
             ? `已刷 ${selStat.done}/${selStat.total} · 掌握 ${selStat.mastered}${selStat.wrong ? ` · 错题 ${selStat.wrong}` : ""}`
             : `共 ${kindFiltered.length} 题 · 已刷 ${totalDone} · 掌握 ${totalMastered}`}</div>
         </div>`
      : "";

    // 题型数量随当前科目 + 章节范围变化，避免和科目总数看起来重复
    const scope = bank.filter((q) => (homeSel.subject === "全部" || q.subject === homeSel.subject) && (homeSel.chapter === "全部" || q.chapter === homeSel.chapter));
    const scopeEssays = scope.filter((q) => q.type === "essay").length;
    const kindChips = ["all", "essay", "objective"].map((k) => {
      const n = k === "all" ? scope.length : k === "essay" ? scopeEssays : scope.length - scopeEssays;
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
      <div class="section-title">选择科目 <span class="sub">共 6 科</span></div>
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
      saveHomeSel();
      renderHome();
    });
    const chapterSel = $("#chapterSelect");
    if (chapterSel) chapterSel.addEventListener("change", () => {
      homeSel.chapter = chapterSel.value;
      saveHomeSel();
      renderHome();
    });
    $("#kindChips").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-kind]");
      if (!btn) return;
      homeSel.kind = btn.dataset.kind;
      saveHomeSel();
      renderHome();
    });
    $("#modeSeg").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-mode]");
      if (!btn) return;
      homeSel.mode = btn.dataset.mode;
      saveHomeSel();
      renderHome();
    });
    $("#countRow").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-count]");
      if (!btn) return;
      const raw = btn.dataset.count;
      homeSel.count = raw === "all" ? "all" : Number(raw);
      saveHomeSel();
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

  function persistSession() {
    if (!session || session.done) {
      if (state.session) { state.session = null; save(); }
      return;
    }
    state.session = {
      ids: session.list.map((q) => q.id),
      idx: session.idx,
      mode: session.mode,
      subject: session.subject,
      chapter: session.chapter,
      kind: session.kind,
      correctCount: session.correctCount,
      selfStats: session.selfStats,
      cur: session.cur,
    };
    save();
  }

  function restoreSession() {
    const s = state.session;
    if (!s || !Array.isArray(s.ids) || !s.ids.length) return;
    const map = new Map(getBank().map((q) => [q.id, q]));
    const list = s.ids.map((id) => map.get(id)).filter(Boolean);
    if (!list.length) { state.session = null; return; }
    const idx = Math.max(0, Math.min(Number(s.idx) || 0, list.length - 1));
    const q = list[idx];
    const cur = Object.assign(newCur(q), s.cur || {});
    if (q.type === "essay" && !cur.input) {
      const rec = getRec(q.id);
      cur.input = rec && rec.note ? rec.note : "";
    }
    session = {
      list, idx,
      mode: s.mode || "random",
      subject: s.subject || "全部",
      chapter: s.chapter || "全部",
      kind: s.kind || "all",
      correctCount: s.correctCount || 0,
      done: false,
      cur,
      selfStats: Object.assign({ good: 0, half: 0, bad: 0 }, s.selfStats || {}),
    };
  }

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
      list, idx: 0, mode, subject, chapter, kind,
      correctCount: 0, done: false, cur: newCur(list[0]), selfStats: { good: 0, half: 0, bad: 0 },
    };
    persistSession();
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
    persistSession();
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
    persistSession();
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
    persistSession();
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
    persistSession();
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
      persistSession();
      renderPractice();
      return;
    }
    if (!canSubmitNow()) return;
    submitAnswer(q, cur);
  }

  function saveIssue(qid, text) {
    const value = String(text == null ? "" : text);
    const old = getRec(qid);
    if (old && old.issue === value) return;
    const r = ensureRec(qid);
    r.issue = value;
    save();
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
      state.session = null;
      save();
      renderPractice();
      return;
    }
    session.cur = newCur(session.list[session.idx]);
    persistSession();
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

    const issueText = rec && rec.issue ? rec.issue : "";
    const flagged = !!(rec && rec.flagged);
    const issueHtml = `<details class="issue-box" ${flagged || issueText ? "open" : ""}>
      <summary>${flagged ? "⚑ 已标记存疑" : "⚑ 题目纠错 / 存疑"}</summary>
      <textarea id="issueInput" class="issue-input" rows="2" placeholder="记录题目或答案的问题（仅保存在本机，随学习记录一起导出）">${escapeHtml(issueText)}</textarea>
      <div class="issue-actions">
        <button class="btn btn-sm ${flagged ? "btn-danger" : ""}" id="btnFlag" type="button">${flagged ? "取消存疑" : "标记存疑"}</button>
        <span class="help">存疑题可在「题库 → 题目检索」中筛出</span>
      </div>
    </details>`;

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
          ${bankTag(q)}
          ${diff}
          ${q.chapter ? `<span class="tag tag-chapter">${escapeHtml(q.chapter)}</span>` : ""}
        </div>
        ${q.source ? `<div class="q-source">出处：${escapeHtml(q.source)}</div>` : ""}
        <div class="q-text" id="qText">${escapeHtml(q.question)}</div>
        ${issueHtml}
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
        noteTimer = setTimeout(() => { saveNote(q.id, cur.input); persistSession(); }, 500);
      });
    }

    const issueInput = $("#issueInput", view);
    if (issueInput) {
      let issueTimer = null;
      issueInput.addEventListener("input", () => {
        clearTimeout(issueTimer);
        issueTimer = setTimeout(() => saveIssue(q.id, issueInput.value), 500);
      });
      issueInput.addEventListener("change", () => saveIssue(q.id, issueInput.value));
    }
    const flagBtn = $("#btnFlag", view);
    if (flagBtn) flagBtn.addEventListener("click", () => {
      if (issueInput) saveIssue(q.id, issueInput.value);
      const r = ensureRec(q.id);
      r.flagged = !r.flagged;
      save();
      toast(r.flagged ? "已标记为存疑" : "已取消存疑标记");
      renderPractice();
    });

    const submit = $("#btnSubmit", view);
    if (submit) submit.addEventListener("click", () => submitAnswer(q, cur));

    const showRef = $("#btnShowRef", view);
    if (showRef) showRef.addEventListener("click", () => {
      cur.hintCount = essayHints(q).length;
      cur.submitted = true;
      saveNote(q.id, cur.input);
      persistSession();
      renderPractice();
    });

    const hintBtn = $("#btnHint", view);
    if (hintBtn) hintBtn.addEventListener("click", () => {
      cur.hintCount = Math.min(essayHints(q).length, (cur.hintCount || 0) + 1);
      saveNote(q.id, cur.input);
      persistSession();
      renderPractice();
      const box = $("#hintBox", view);
      if (box && box.scrollIntoView) box.scrollIntoView({ block: "nearest" });
    });

    const clearDraft = $("#btnClearDraft", view);
    if (clearDraft) clearDraft.addEventListener("click", () => {
      cur.input = "";
      saveNote(q.id, "");
      persistSession();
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
      const o = { subject: session.subject, chapter: session.chapter, mode: session.mode, kind: session.kind, count: session.list.length };
      session = null;
      startSession(o);
    });
    $("#btnHome").addEventListener("click", () => {
      session = null;
      state.session = null;
      save();
      goTab("home");
    });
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
        ${bankTag(q)}
        <span class="tag tag-type">${TYPE_LABEL[q.type] || q.type}</span>
        ${r.flagged ? `<span class="tag tag-flag">⚑ 存疑</span>` : ""}
        <span class="spacer"></span>
        <span class="li-meta">${meta}</span>
      </div>
      ${q.source ? `<div class="li-source">${escapeHtml(q.source)}</div>` : ""}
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

  function bindListEvents(container, kind) {
    container.onclick = (e) => {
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

  const listFilters = {
    wrong: { subject: "全部", q: "" },
    star: { subject: "全部", q: "" },
  };

  function matchesQuery(q, query) {
    const needle = String(query || "").trim().toLowerCase();
    if (!needle) return true;
    const hay = `${q.question || ""}\n${q.source || ""}\n${q.chapter || ""}\n${q.id || ""}\n${q.subject || ""}`.toLowerCase();
    return needle.split(/\s+/).every((part) => hay.includes(part));
  }

  function renderFilterableList(kind) {
    const isWrong = kind === "wrong";
    const view = $("#view-" + (isWrong ? "wrong" : "star"));
    const all = getBank().filter((q) => {
      const r = getRec(q.id);
      return r && (isWrong ? r.inWrong : r.starred);
    });
    const f = listFilters[kind];
    const title = isWrong ? "错题本" : "收藏";
    const emptyHtml = isWrong
      ? `<div class="card empty"><div class="empty-icon">📭</div><p>错题本还是空的</p><p>做错的题会自动收进来，答对后自动移出</p></div>`
      : `<div class="card empty"><div class="empty-icon">⭐</div><p>还没有收藏题目</p><p>刷题时点右上角的 ☆ 就能收藏</p></div>`;
    const head = `<div class="page-head">
      <h2>${title}<span class="sub" id="${kind}ListSub">${all.length} 题</span></h2>
      ${all.length ? `<button class="btn btn-primary btn-sm" id="${kind}RetryList" type="button">重练${isWrong ? "错题" : "收藏"}</button>` : ""}
    </div>`;

    if (!all.length) {
      view.innerHTML = head + emptyHtml;
      return;
    }
    const subjOpts = ["全部"].concat(SUBJECTS.filter((s) => all.some((q) => q.subject === s))).map((s) =>
      `<option value="${escapeHtml(s)}" ${f.subject === s ? "selected" : ""}>${escapeHtml(s)}</option>`
    ).join("");
    view.innerHTML = `${head}
      <div class="card filter-card">
        <div class="filter-row">
          <select id="${kind}ListSubject" class="mini-select" aria-label="按科目筛选">${subjOpts}</select>
          <input id="${kind}ListSearch" class="search-input" type="search" placeholder="搜索题目 / 出处 / 章节…" value="${escapeHtml(f.q)}">
        </div>
      </div>
      <div id="${kind}ListBody"></div>`;
    const body = $("#" + kind + "ListBody", view);
    bindListEvents(body, kind);

    function paint() {
      const items = all.filter((q) => (f.subject === "全部" || q.subject === f.subject) && matchesQuery(q, f.q));
      $("#" + kind + "ListSub", view).textContent = items.length === all.length ? `${all.length} 题` : `${items.length} / ${all.length} 题`;
      body.innerHTML = items.length
        ? `<div class="list">${items.map((q) => listItemHtml(q, kind)).join("")}</div>`
        : `<div class="card empty"><div class="empty-icon">🔍</div><p>没有匹配的题目</p></div>`;
      renderMath(body);
    }

    $("#" + kind + "ListSubject", view).addEventListener("change", (e) => {
      f.subject = e.target.value;
      paint();
    });
    $("#" + kind + "ListSearch", view).addEventListener("input", (e) => {
      f.q = e.target.value;
      paint();
    });
    const retry = $("#" + kind + "RetryList", view);
    if (retry) retry.addEventListener("click", () => startSession({
      subject: f.subject, mode: isWrong ? "wrong" : "star", count: "all", kind: "all",
    }));
    paint();
  }

  function renderWrong() { renderFilterableList("wrong"); }
  function renderStar() { renderFilterableList("star"); }

  /* ======================= 统计 ======================= */
  function renderStats() {
    const totals = overallStats();
    const bank = getBank();
    const wrongCount = countWrong();
    const flaggedCount = bank.filter((q) => { const r = getRec(q.id); return r && r.flagged; }).length;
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

    const chapterDetailsHtml = SUBJECTS.map((s) => {
      const qs = bank.filter((q) => q.subject === s);
      if (!qs.length) return "";
      const st = chapterStatsFor(qs);
      const names = Object.keys(st).sort(chapterCmp);
      const done = qs.filter((q) => { const r = getRec(q.id); return r && r.seen > 0; }).length;
      const mst = qs.filter((q) => { const r = getRec(q.id); return r && r.lastCorrect === true && !r.inWrong; }).length;
      const rows = names.map((c) => {
        const x = st[c];
        const p = x.total ? Math.round((x.done / x.total) * 100) : 0;
        return `<div class="chapter-row">
          <div class="cr-top"><span class="cr-name">${escapeHtml(c)}</span><span class="cr-num">已刷 ${x.done}/${x.total} · 掌握 ${x.mastered}${x.wrong ? ` · 错题 ${x.wrong}` : ""}${x.flagged ? ` · 存疑 ${x.flagged}` : ""}</span></div>
          <div class="progress"><i style="width:${p}%"></i></div>
        </div>`;
      }).join("");
      return `<details class="chapter-stat">
        <summary><span>${subjectTag(s)}</span><span class="sub">已刷 ${done}/${qs.length} · 掌握 ${mst}</span></summary>
        <div class="chapter-rows">${rows}</div>
      </details>`;
    }).join("");

    const fontOpts = [["sm", "小"], ["md", "标准"], ["lg", "大"]];
    const themeOpts = [["auto", "跟随系统"], ["light", "浅色"], ["dark", "深色"]];
    const curFont = uiPref("fontSize");
    const curTheme = uiPref("theme");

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
      <div class="section-title">各科进度 <span class="sub">错题 ${wrongCount} · 收藏 ${countStarred()} · 存疑 ${flaggedCount}</span></div>
      ${subjHtml}
      <div class="section-title">章节进度 <span class="sub">按教材章节 · 点击科目展开</span></div>
      <div class="chapter-stats">${chapterDetailsHtml}</div>
      <div class="section-title">外观设置</div>
      <div class="card pref-card">
        <div class="pref-row">
          <span>题目字号</span>
          <div class="seg seg-3" id="fontSeg">${fontOpts.map(([v, label]) => `<button class="seg-btn ${curFont === v ? "active" : ""}" data-font="${v}" type="button">${label}</button>`).join("")}</div>
        </div>
        <div class="pref-row">
          <span>主题</span>
          <div class="seg seg-3" id="themeSeg">${themeOpts.map(([v, label]) => `<button class="seg-btn ${curTheme === v ? "active" : ""}" data-theme="${v}" type="button">${label}</button>`).join("")}</div>
        </div>
      </div>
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

    $("#fontSeg", view).addEventListener("click", (e) => {
      const btn = e.target.closest("[data-font]");
      if (!btn) return;
      state.ui = state.ui || {};
      state.ui.fontSize = btn.dataset.font;
      applyUiPrefs();
      save();
      renderStats();
    });
    $("#themeSeg", view).addEventListener("click", (e) => {
      const btn = e.target.closest("[data-theme]");
      if (!btn) return;
      state.ui = state.ui || {};
      state.ui.theme = btn.dataset.theme;
      applyUiPrefs();
      save();
      renderStats();
    });

    $("#btnExportProgress", view).addEventListener("click", () => {
      const data = {
        app: "math-shuati",
        version: 2,
        exportedAt: new Date().toISOString(),
        records: state.records,
        daily: state.daily,
        customQuestions: state.customQuestions,
        ui: state.ui || {},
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
          if (data.ui && typeof data.ui === "object") {
            state.ui = Object.assign({}, state.ui || {}, data.ui);
            applyUiPrefs();
          }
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

  const bankSearch = { q: "", subject: "全部", kind: "all", page: 1, pageSize: 20 };

  function bankResultItemHtml(q) {
    const r = getRec(q.id) || {};
    const steps = q.type === "essay" ? essaySteps(q) : [];
    const stepsHtml = steps.length
      ? `<div style="margin-top:6px"><b>关键步骤：</b><ol class="steps-list">${steps.map(stepHtml).join("")}</ol></div>`
      : "";
    return `<div class="card list-item" data-id="${escapeHtml(q.id)}">
      <div class="li-head">
        ${subjectTag(q.subject)}
        ${bankTag(q)}
        <span class="tag tag-type">${TYPE_LABEL[q.type] || q.type}</span>
        ${r.flagged ? `<span class="tag tag-flag">⚑ 存疑</span>` : ""}
        <span class="spacer"></span>
        <span class="li-meta">${escapeHtml(q.id)}</span>
      </div>
      ${q.source ? `<div class="li-source">${escapeHtml(q.source)}</div>` : ""}
      <div class="li-q clamp" data-role="q">${escapeHtml(q.question)}</div>
      <div class="li-detail hidden" data-role="detail">
        ${stepsHtml}
        <div${steps.length ? ' style="margin-top:6px"' : ""}><b>${q.type === "essay" ? "参考解答" : "答案"}：</b>${answerDisplay(q)}</div>
        ${q.explanation && q.type !== "essay" ? `<div style="margin-top:6px"><b>解析：</b>${escapeHtml(q.explanation)}</div>` : ""}
      </div>
      <div class="li-actions"><button class="btn btn-sm" data-act="btoggle" type="button">查看详情</button></div>
    </div>`;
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
        <h3>题目检索 <span class="sub" id="bankSearchMeta"></span></h3>
        <div class="search-row">
          <input id="bankSearchInput" class="search-input" type="search" placeholder="搜索题目 / 出处 / 章节 / 题号…" value="${escapeHtml(bankSearch.q)}">
          <select id="bankSearchSubject" class="mini-select" aria-label="按科目筛选">
            ${["全部"].concat(SUBJECTS).map((s) => `<option value="${escapeHtml(s)}" ${bankSearch.subject === s ? "selected" : ""}>${escapeHtml(s)}</option>`).join("")}
          </select>
          <select id="bankSearchKind" class="mini-select" aria-label="按类型筛选">
            <option value="all" ${bankSearch.kind === "all" ? "selected" : ""}>全部类型</option>
            <option value="textbook" ${bankSearch.kind === "textbook" ? "selected" : ""}>教材习题</option>
            <option value="essay" ${bankSearch.kind === "essay" ? "selected" : ""}>精讲大题</option>
            <option value="basic" ${bankSearch.kind === "basic" ? "selected" : ""}>基础题</option>
            <option value="flagged" ${bankSearch.kind === "flagged" ? "selected" : ""}>⚑ 存疑题</option>
          </select>
        </div>
        <div id="bankResults" class="bank-results"></div>
        <div id="bankPager" class="pager"></div>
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

    /* ---------- 题目检索 ---------- */
    const resultsEl = $("#bankResults", view);
    const pagerEl = $("#bankPager", view);
    const searchMeta = $("#bankSearchMeta", view);
    function paintBankResults() {
      const all = getBank().filter((q) => {
        if (bankSearch.subject !== "全部" && q.subject !== bankSearch.subject) return false;
        if (bankSearch.kind === "flagged") { const r = getRec(q.id); return !!(r && r.flagged); }
        if (bankSearch.kind !== "all" && bankKind(q) !== bankSearch.kind) return false;
        return matchesQuery(q, bankSearch.q);
      });
      const total = all.length;
      const pages = Math.max(1, Math.ceil(total / bankSearch.pageSize));
      bankSearch.page = Math.max(1, Math.min(bankSearch.page, pages));
      const slice = all.slice((bankSearch.page - 1) * bankSearch.pageSize, bankSearch.page * bankSearch.pageSize);
      searchMeta.textContent = `共 ${total} 题${bankSearch.q.trim() ? ` · 匹配「${bankSearch.q.trim()}」` : ""}`;
      resultsEl.innerHTML = slice.length
        ? slice.map(bankResultItemHtml).join("")
        : `<div class="card empty"><div class="empty-icon">🔍</div><p>没有匹配的题目</p></div>`;
      pagerEl.innerHTML = pages > 1
        ? `<button class="btn btn-sm" id="bankPrev" type="button" ${bankSearch.page <= 1 ? "disabled" : ""}>上一页</button><span class="pager-info">第 ${bankSearch.page} / ${pages} 页</span><button class="btn btn-sm" id="bankNext" type="button" ${bankSearch.page >= pages ? "disabled" : ""}>下一页</button>`
        : "";
      renderMath(resultsEl);
    }
    $("#bankSearchInput", view).addEventListener("input", (e) => {
      bankSearch.q = e.target.value;
      bankSearch.page = 1;
      paintBankResults();
    });
    $("#bankSearchSubject", view).addEventListener("change", (e) => {
      bankSearch.subject = e.target.value;
      bankSearch.page = 1;
      paintBankResults();
    });
    $("#bankSearchKind", view).addEventListener("change", (e) => {
      bankSearch.kind = e.target.value;
      bankSearch.page = 1;
      paintBankResults();
    });
    resultsEl.addEventListener("click", (e) => {
      const btn = e.target.closest('[data-act="btoggle"]');
      if (!btn) return;
      const item = btn.closest(".list-item");
      if (!item) return;
      const detail = $('[data-role="detail"]', item);
      const qEl = $('[data-role="q"]', item);
      const hidden = detail.classList.toggle("hidden");
      qEl.classList.toggle("clamp", hidden);
      btn.textContent = hidden ? "查看详情" : "收起详情";
      if (!hidden) renderMath(detail);
    });
    pagerEl.addEventListener("click", (e) => {
      const btn = e.target.closest("button");
      if (!btn) return;
      if (btn.id === "bankPrev") bankSearch.page = Math.max(1, bankSearch.page - 1);
      if (btn.id === "bankNext") bankSearch.page += 1;
      paintBankResults();
      resultsEl.scrollIntoView({ block: "nearest" });
    });
    paintBankResults();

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
    applyUiPrefs();
    restoreSession();
    updateHeader();
    $$(".tab").forEach((t) => t.addEventListener("click", () => goTab(t.dataset.tab)));
    const pill = $("#btnToday");
    if (pill) pill.addEventListener("click", () => goTab("stats"));
    goTab("home");

    if (window.matchMedia) {
      const mq = window.matchMedia("(prefers-color-scheme: dark)");
      const onChange = () => { if (uiPref("theme") === "auto") applyUiPrefs(); };
      if (mq.addEventListener) mq.addEventListener("change", onChange);
      else if (mq.addListener) mq.addListener(onChange);
    }

    if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost" || location.hostname === "127.0.0.1")) {
      window.addEventListener("load", () => {
        navigator.serviceWorker.register("sw.js").catch(() => {});
      });
    }
  }

  function boot() {
    if (window.LICENSE && typeof window.LICENSE.guard === "function") {
      window.LICENSE.guard().then(init, init);
    } else {
      init();
    }
  }

  boot();
})();
