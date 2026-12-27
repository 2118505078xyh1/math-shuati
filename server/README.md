# 激活授权后端（Go）

纯 Go 标准库实现，无第三方依赖，数据保存在 `data/`（已加入 `.gitignore`）。

- 一次性卡密：生成后只保存 SHA-256 哈希，明文只在生成时输出一次
- 一码一设备：首次激活时绑定 `device_id`，其他设备激活返回 `already_bound`
- 授权凭证：Ed25519 签名 token（`payload.sig`），客户端可离线验签
- 版本范围：卡密带 `edition`（默认 `v1`），只接受同大版本的 App（`1.x.x`）
- 解绑 / 停用：CLI 操作；停用后在线校验立即失效
- 限流：按 IP 每分钟最多 60 次激活/校验请求

## 目录

```
server/
├─ go.mod
├─ cmd/server/main.go          HTTP 服务（/api/activate、/api/verify、/api/public-key）
├─ cmd/license-admin/main.go   离线管理工具（生成卡密、查看、解绑、停用）
├─ internal/license/           存储、卡密、Ed25519 token
└─ data/                       运行后生成（private.key、cards.json、events.jsonl），不要提交
```

## 启动服务

```bash
cd server
go run ./cmd/server -addr :8787 -data ./data
```

首次启动会在 `data/private.key` 生成 Ed25519 私钥，并打印公钥。**私钥务必单独备份**；私钥丢失后所有已激活用户的在线校验会失效（离线 token 仍可用），重新生成私钥会使旧 token 全部失效。

环境变量也可配置：`ADDR`、`LICENSE_DATA_DIR`。

接口：

| 方法 | 路径 | 请求体 | 说明 |
|---|---|---|---|
| GET | `/healthz` | - | 健康检查 |
| GET | `/api/public-key` | - | 返回 Ed25519 公钥（base64） |
| POST | `/api/activate` | `{code, device_id, app_version}` | 首次激活；同设备重复调用幂等，其他设备返回 409 |
| POST | `/api/verify` | `{token, device_id, app_version}` | 在线复核；返回 `{valid:true}` 或 401/403 |

## 卡密管理（离线 CLI）

```bash
cd server

# 初始化签名密钥（已存在则只打印公钥）
go run ./cmd/license-admin -data ./data init

# 生成 20 张 v1 卡密，并写入 CSV（UTF-8 BOM，可直接 Excel 打开）
go run ./cmd/license-admin -data ./data generate -n 20 -edition v1 -note "第一批" -out cards.csv

# 查看全部卡密状态（只显示 ID/设备前缀，不显示完整卡密）
go run ./cmd/license-admin -data ./data list
go run ./cmd/license-admin -data ./data stats

# 用户换手机：解绑旧设备（卡密恢复为 unused，可在新设备激活）
go run ./cmd/license-admin -data ./data unbind -code XXXX-XXXX-XXXX-XXXX
# 或按 ID
go run ./cmd/license-admin -data ./data unbind -id a1b2c3d4

# 永久停用某张卡密（比如泄露/退款）
go run ./cmd/license-admin -data ./data revoke -code XXXX-XXXX-XXXX-XXXX
```

> CLI 和服务端可以同时使用：服务端每次请求都会重新读取 `cards.json`，CLI 以原子替换方式写文件。大批量操作时建议先暂停服务或低峰执行。

## 配置客户端

编辑项目根目录 `license-config.js`：

```js
window.LICENSE_CONFIG = {
  apiBase: "https://license.example.com", // 你的 HTTPS 后端地址；Android 模拟器本地调试可用 http://10.0.2.2:8787
  publicKey: "<go run ./cmd/license-admin -data ./data init 打印的公钥>",
  edition: "v1",
  appVersion: "1.0.0",
  enforceInBrowser: false, // 浏览器 PWA 保持免费；原生 APK 自动启用门禁
};
```

- 浏览器打开 PWA 默认不启用门禁（免费版/试用）。
- 打包成 Capacitor APK 后，`LICENSE.isNative()` 为 true，首次启动会显示激活页；激活成功后 token 存在本机，之后离线可用；启动时会尝试联网复核，服务器不可达时不阻断已激活用户。
- 想用浏览器测试激活门禁：访问 `index.html?license=1`，并在控制台执行 `localStorage.setItem('math_shuati_api_base','http://127.0.0.1:8787')` 后刷新。

## 打包 APK（Capacitor）

需要本机安装 Android Studio / Android SDK 与 JDK 17+。

```bash
cd math-shuati
npm install
npm run cap:sync          # 复制静态文件到 dist/ 并同步到 android/
npx cap open android      # 在 Android Studio 中运行/打包
# 或命令行（需要 Android SDK 环境变量）：
cd android && ./gradlew assembleDebug
```

- 本地调试接口是 `http://10.0.2.2:8787` 时，Android 需要允许明文流量（Capacitor 配置已设 `allowMixedContent: true`；如仍被拦截，在 `android/app/src/main/AndroidManifest.xml` 的 `<application>` 加 `android:usesCleartextTraffic="true"`）。正式售卖请把 `apiBase` 换成 HTTPS 地址。
- `android/`、`dist/`、`node_modules/` 已加入 `.gitignore`，每次 `npm run cap:sync` 重新生成即可。

## 防转售说明

- 卡密一码一设备，第二台设备激活直接 409；把已激活 APK 连同数据拷给别人，`device_id` 不同，本地验签失败。
- 授权 token 绑定 `device_id`、`edition`，并由 Ed25519 签名，改本地存储无法伪造。
- 在线校验能识别撤销/解绑；离线时已激活设备仍可用（符合“这版本一直免费用”）。
- 客户端无法做到 100% 防逆向；如需更强保护，后续可把题库加密并让密钥与 license 绑定，或由后端按 token 下发题库。
