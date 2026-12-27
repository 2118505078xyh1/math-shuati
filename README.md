# 0701考研复试刷题

0701 考研复试数学综合自用刷题 PWA。纯前端、零构建、离线可用。

覆盖 6 门复试科目：复变函数、微分几何、近世代数、常微分方程、计算方法、概率论与数理统计。

## 功能

- 按科目 + 教材章节刷题：随机 / 顺序 / 到期复习 / 错题重练 / 收藏重练；可按「全部题型 / 大题（证明·计算）/ 选择填空」筛选，选中科目后按教材章序（第一章 → 第九章）下拉选择章节，选项上显示各章已刷进度
- 题型：单选、多选、判断、填空（自动判分）、解答/证明；题目带「教材习题 / 精讲大题 / 基础题」来源标签，练习页显示教材出处
- 大题流程（重心）：看题 → 草稿纸动笔（App 内草稿自动保存）→ 逐条看思路提示 → 查看参考解答（关键步骤/评分点 + 完整推导）→ 三档自评「会了 / 半会 / 不会」
- 间隔复习：自评后自动排期。会了 → 按 1 / 3 / 7 / 15 天升级；半会 → 降一级、1 天后重练；不会 → 重置为 1 天后并收入错题本。首页显示「今日待复习」，一键开始
- 错题本 / 收藏：答错 / 自评「不会」自动收录，答对或自评「会了」自动移出；列表可按科目筛选、按题目/出处/章节搜索，并显示下次复习日期
- 存疑 / 纠错：每题可展开「题目纠错 / 存疑」记录问题并标记存疑；在「题库 → 题目检索」中可按「⚑ 存疑题」筛出，随学习记录一起导出 / 导入
- 记住选择与续练：首页的科目、章节、题型、模式、题量自动保存；未完成的练习刷新 / 重开页面后可从首页「继续上次练习」接着做
- 题库检索：题库页可按关键词（题目 / 出处 / 章节 / 题号）搜索，按科目和类型（教材习题 / 精讲大题 / 基础题 / 存疑题）筛选，分页浏览并展开详情
- 统计：待复习 / 已排期 / 已稳固掌握、各科进度、按教材章节的已刷 / 掌握 / 错题 / 存疑分布、最近 7 天打卡
- 外观：题目字号「小 / 标准 / 大」，主题「跟随系统 / 浅色 / 深色」
- 学习记录存本机 `localStorage`，支持导出 / 导入 JSON 备份（含存疑备注与外观设置）
- 题库：共 1330 道——`questions.js` 60 道基础题（选择/填空/判断 + 6 道早期大题），`essay-bank.js` 93 道按官方教材章节组织的精讲大题，`textbook-bank.js` 1177 道按 6 本官方教材章节导入的课后习题（每章连续编号、标注教材出处，含思路提示、关键步骤/评分点与参考答案；已跳过 4 道与精讲题完全重复的题）；可在页面导入 JSON 或直接编辑题库文件
- PWA：手机「添加到主屏幕」后全屏运行、离线可用；Service Worker 采用 stale-while-revalidate（先用缓存、后台更新）
- 键盘快捷键：`1-4` / `A-D` 选项，`Enter` 提交 / 下一题

## 目录结构

```
math-shuati/
├─ index.html            入口
├─ style.css             样式（移动端优先）
├─ app.js                全部逻辑（练习、自评、间隔复习、统计、题库管理）
├─ questions.js          题库：60 道概念题 + 格式说明
├─ essay-bank.js         精讲大题题库（93 道，按 6 本官方教材章节组织，含提示/评分点/参考解答）
├─ textbook-bank.js      教材习题题库（1177 道，自动生成，按 6 本教材章节连续编号）
├─ bank-src/             教材习题源 JSON（按书/章/批次拆分）+ manifest.json
├─ manifest.json         PWA 清单
├─ sw.js                 Service Worker（离线缓存，stale-while-revalidate）
├─ icon.svg / icons/     图标
├─ license-config.js     激活服务地址、Ed25519 公钥、版本范围
├─ license.js            客户端激活门禁（原生 APK 启用，浏览器 PWA 默认免费）
├─ capacitor.config.json Capacitor 打包配置（appId / appName / webDir=dist）
├─ package.json          Capacitor 依赖与打包脚本
├─ scripts/build-www.mjs 复制静态文件到 dist/ 供 APK 打包
├─ server/               Go 激活授权后端（卡密生成/激活绑定/验签/解绑/停用）
├─ vendor/katex/         本地 KaTeX（公式渲染，离线可用）
├─ vendor/tweetnacl/     本地 tweetnacl（客户端 Ed25519 验签）
├─ books/                官方教材 PDF（OCR 底稿，不参与网页发布）
└─ tools/
   ├─ build-textbook-bank.mjs  由 bank-src/ 生成 textbook-bank.js
   ├─ check-bank.mjs     题库格式校验（questions.js / essay-bank.js / textbook-bank.js）
   ├─ check-katex.mjs    Node 下用 KaTeX 逐条校验题库公式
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
- 精讲大题：往 `essay-bank.js` 的 `list` 数组里追加对象（按科目分块），保存后刷新页面生效。
- 教材习题：修改 `bank-src/<书>/<章>__p<批次>.json`（题号 `num` 需保持原书序号），再运行 `node tools/build-textbook-bank.mjs` 重新生成 `textbook-bank.js`。不要手改 `textbook-bank.js`。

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
node tools/build-textbook-bank.mjs   # 改了 bank-src/ 后重建教材习题
node tools/check-bank.mjs            # 题库格式校验
node tools/check-katex.mjs           # 全量 KaTeX 公式校验（--new 只查教材习题）
```

> `questions.js` 的 60 题是按常见考点整理的基础题；`essay-bank.js` 的 93 道大题按官方教材章节整理，题干多取自教材习题或标准题型，提示、评分点与解答为重新编写；`textbook-bank.js` 的 1177 道按 6 本教材实际章节导入（复变函数 249、微分几何 147、近世代数 137、常微分方程 136、计算方法 174、概率论与数理统计 334；已跳过 4 道与 `essay-bank.js` 完全重复的复变习题）。教材习题的提示、步骤与参考答案为批量整理，供练习核对，个别题目（尤其依赖教材配图的题）可能需要对照原书补充。运行 `node tools/check-bank.mjs` 可查看当前各科题量并校验格式。

## 售卖与激活授权（可选）

浏览器 PWA 保持免费；付费版用 Capacitor 打包 APK，首次打开需输入一次性卡密，激活后绑定设备、永久使用当前大版本（v1.x）。

```bash
# 1. 启动授权后端（Go 标准库，无第三方依赖）
cd server
go run ./cmd/server -addr :8787 -data ./data

# 2. 生成卡密（明文只输出这一次，保存好 CSV）
go run ./cmd/license-admin -data ./data generate -n 20 -edition v1 -note "第一批" -out cards.csv

# 3. 查看 / 解绑换机 / 停用
go run ./cmd/license-admin -data ./data list
go run ./cmd/license-admin -data ./data unbind -code XXXX-XXXX-XXXX-XXXX
go run ./cmd/license-admin -data ./data revoke -code XXXX-XXXX-XXXX-XXXX

# 4. 打包 APK（需 Android SDK / Android Studio）
cd ..
npm install
npm run cap:sync
npx cap open android
```

- 部署前把 `license-config.js` 的 `apiBase` 改成你的 HTTPS 地址，`publicKey` 用 `license-admin init` 打印的公钥；`server/data/private.key` 务必单独备份，不要提交。
- 一码一设备：其他设备激活返回 409；复制已激活 APK 数据到别的设备会因 `device_id` 不一致而验签失败；换机用 `unbind` 解绑。
- 浏览器测试门禁：打开 `index.html?license=1`，并在控制台设置 `localStorage.setItem('math_shuati_api_base','http://127.0.0.1:8787')` 后刷新。
- 详细接口、卡密管理、Android 明文/HTTPS 注意事项见 [`server/README.md`](server/README.md)。

## 数据说明

- 学习记录、错题本、收藏、自导入题目都保存在当前浏览器的 `localStorage`（键名 `math_shuati_v1`）。
- 换手机 / 清理浏览器数据前，到「统计 → 数据管理」导出备份 JSON，在新设备导入即可。
- 清除站点数据会丢失记录，请定期备份。

## 后续路线（可选）

1. 当前：纯前端 PWA + 本地数据（已完成）
2. 售卖版：Go 激活授权后端 + Capacitor APK 壳（已完成骨架，需补 Android SDK 打包与 HTTPS 部署）
3. 可选增强：题库加密/后端按 token 下发、在线支付自动发卡、服务端判分与账号同步
