# 数学复试刷题

0701 考研复试数学综合自用刷题 PWA。纯前端、零构建、离线可用。

覆盖 6 门复试科目：复变函数、微分几何、近世代数、常微分方程、计算方法、概率论与数理统计。

## 功能

- 按科目刷题：随机 / 顺序 / 到期复习 / 错题重练 / 收藏重练；可按「全部题型 / 大题（证明·计算）/ 选择填空」筛选
- 题型：单选、多选、判断、填空（自动判分）、解答/证明
- 大题流程（重心）：看题 → 草稿纸动笔（App 内草稿自动保存）→ 逐条看思路提示 → 查看参考解答（关键步骤/评分点 + 完整推导）→ 三档自评「会了 / 半会 / 不会」
- 间隔复习：自评后自动排期。会了 → 按 1 / 3 / 7 / 15 天升级；半会 → 降一级、1 天后重练；不会 → 重置为 1 天后并收入错题本。首页显示「今日待复习」，一键开始
- 错题本：答错 / 自评「不会」自动收录，答对或自评「会了」自动移出；列表里显示下次复习日期
- 收藏、答题统计（含待复习 / 已排期 / 已稳固掌握）、各科进度、最近 7 天打卡
- 学习记录存本机 `localStorage`，支持导出 / 导入 JSON 备份
- 题库：共 153 道——`questions.js` 60 道基础题（选择/填空/判断 + 6 道早期大题），`essay-bank.js` 93 道按官方教材章节组织的证明/计算大题（6 科全覆盖）；可在页面导入 JSON 或直接编辑题库文件
- PWA：手机「添加到主屏幕」后全屏运行、离线可用
- 键盘快捷键：`1-4` / `A-D` 选项，`Enter` 提交 / 下一题

## 目录结构

```
math-shuati/
├─ index.html            入口
├─ style.css             样式（移动端优先）
├─ app.js                全部逻辑（练习、自评、间隔复习、统计、题库管理）
├─ questions.js          题库：60 道概念题 + 格式说明
├─ essay-bank.js         教材大题题库（按 6 本官方教材章节组织，含提示/评分点/参考解答）
├─ manifest.json         PWA 清单
├─ sw.js                 Service Worker（离线缓存）
├─ icon.svg / icons/     图标
├─ vendor/katex/         本地 KaTeX（公式渲染，离线可用）
├─ books/                官方教材 PDF（OCR 底稿，不参与网页发布）
└─ tools/
   ├─ check-bank.mjs     题库格式校验（同时校验 questions.js 与 essay-bank.js）
   └─ make-icons.ps1     重新生成 PNG 图标
```

## 本地预览

直接双击 `index.html` 即可刷题（`file://` 下 PWA 离线缓存不生效，其余功能正常）。

想完整体验 PWA / 手机同 Wi-Fi 访问，在目录里起一个静态服务：

```bash
cd D:\code\math-shuati
python -m http.server 8765
```

- 电脑：<http://127.0.0.1:8765>
- 手机（同一 Wi-Fi）：`http://电脑局域网IP:8765`（如 `http://192.168.1.10:8765`）

> 注意：Service Worker 只在 `https://` 或 `localhost` 下生效；局域网 `http://IP` 能正常刷题，但不能离线安装。

## 部署到手机（推荐）

把整个 `math-shuati` 目录上传到任意免费静态托管即可，例如：

- **Cloudflare Pages**：连接 Git 仓库或直接上传目录，构建命令留空，输出目录 `/`
- **Vercel**：导入目录，Framework 选 Other
- **GitHub Pages**：推到仓库后开启 Pages

部署后得到 HTTPS 网址，手机浏览器打开：

- Android Chrome：菜单 →「添加到主屏幕」/「安装应用」
- iPhone Safari：分享 →「添加到主屏幕」

之后从桌面图标进入，全屏、离线可用。

## 加题

### 方式一：页面导入（推荐日常加题）

「题库」页 → 粘贴 JSON 数组 → 导入。导入的题存在本机 `localStorage`，可在同一页删除。

### 方式二：直接编辑题库文件

- 选择/填空/概念题：往 `questions.js` 的 `window.QUESTION_BANK` 数组里追加对象。
- 证明/计算大题：往 `essay-bank.js` 的 `list` 数组里追加对象（按科目分块），保存后刷新页面生效。

大题（`type: "essay"`）格式：

```js
{
  id: "cv-e01",                  // 唯一编号
  subject: "复变函数",            // 必须是 6 个科目之一
  chapter: "第一章 复数与复变函数", // 对应官方教材章节
  source: "钟玉泉《复变函数论》第五版 第一章习题(一)5", // 可选，出处
  type: "essay",
  difficulty: 2,                 // 1~3
  question: String.raw`题干，公式用 $...$ 或 $$...$$`,
  hints: [                       // 思路提示：练习时逐条点开
    String.raw`第一条提示`,
    String.raw`第二条提示`,
  ],
  steps: [                       // 关键步骤 / 评分点（按 20 分制标注分值）
    { text: String.raw`第一步`, points: 6 },
    { text: String.raw`第二步`, points: 8 },
  ],
  answer: String.raw`参考答案（完整推导）`,
  explanation: String.raw`备注 / 易错点（可选）`,
}
```

- 选择填空格式同前：`options` + `answer`（多选写 `"ABC"`，判断 `A`=正确 `B`=错误）；填空 `answer` 写可接受答案数组，如 `["2πi", "2pii"]`
- 改完运行校验：

```bash
node tools/check-bank.mjs
```

> `questions.js` 的 60 题是按常见考点整理的基础题；`essay-bank.js` 的 93 道大题按官方教材章节整理，题干多取自教材习题或标准题型，提示、评分点与解答为重新编写。`source` 已按 6 本官方教材的 OCR 目录与正文核对到章/节（部分找不到精确对应者仍标为「标准题型」）。运行 `node tools/check-bank.mjs` 可查看当前各科题量并校验格式。

## 数据说明

- 学习记录、错题本、收藏、自导入题目都保存在当前浏览器的 `localStorage`（键名 `math_shuati_v1`）。
- 换手机 / 清理浏览器数据前，到「统计 → 数据管理」导出备份 JSON，在新设备导入即可。
- 清除站点数据会丢失记录，请定期备份。

## 后续路线（可选）

1. 当前：纯前端 + 本地数据（已完成）
2. 接 Go 后端：题库按需下发、服务端判分、账号授权、设备绑定
3. 需要时用 Capacitor 把同一套前端打包成 APK
