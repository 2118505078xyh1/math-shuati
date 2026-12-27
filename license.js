/* 激活 / 授权客户端：原生 APK 首次使用需输入一次性卡密，激活后本设备永久使用当前大版本。
 * 依赖 vendor/tweetnacl/nacl-fast.min.js（Ed25519 验签）与 license-config.js。
 * 浏览器 PWA 默认不启用门禁（enforceInBrowser: false）。
 */
(function () {
  "use strict";

  var cfg = window.LICENSE_CONFIG || {};
  var TOKEN_KEY = "math_shuati_license_token";
  var DEVICE_KEY = "math_shuati_device_id";

  function isNative() {
    try {
      return !!(window.Capacitor && typeof window.Capacitor.isNativePlatform === "function" && window.Capacitor.isNativePlatform());
    } catch (e) {
      return false;
    }
  }

  function required() {
    if (cfg.enforceInBrowser) return true;
    if (isNative()) return true;
    try { return new URLSearchParams(location.search).has("license"); } catch (e) { return false; }
  }

  function apiBase() {
    var override = "";
    try { override = localStorage.getItem("math_shuati_api_base") || ""; } catch (e) {}
    return String(override || cfg.apiBase || "").replace(/\/+$/, "");
  }

  function uuid() {
    if (window.crypto && typeof window.crypto.randomUUID === "function") return window.crypto.randomUUID();
    var b = new Uint8Array(16);
    if (window.crypto && window.crypto.getRandomValues) window.crypto.getRandomValues(b);
    else for (var i = 0; i < 16; i++) b[i] = Math.floor(Math.random() * 256);
    b[6] = (b[6] & 15) | 64;
    b[8] = (b[8] & 63) | 128;
    var h = Array.from(b).map(function (x) { return x.toString(16).padStart(2, "0"); }).join("");
    return h.slice(0, 8) + "-" + h.slice(8, 12) + "-" + h.slice(12, 16) + "-" + h.slice(16, 20) + "-" + h.slice(20);
  }

  function deviceId() {
    var id = "";
    try { id = localStorage.getItem(DEVICE_KEY) || ""; } catch (e) {}
    if (!id) {
      id = uuid();
      try { localStorage.setItem(DEVICE_KEY, id); } catch (e) {}
    }
    return id;
  }

  function b64urlDecode(s) {
    s = String(s).replace(/-/g, "+").replace(/_/g, "/");
    while (s.length % 4) s += "=";
    var bin = atob(s);
    var out = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out;
  }

  function b64Decode(s) {
    var bin = atob(String(s).trim());
    var out = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out;
  }

  function utf8Decode(bytes) {
    try { return new TextDecoder("utf-8").decode(bytes); } catch (e) { return decodeURIComponent(escape(String.fromCharCode.apply(null, bytes))); }
  }

  function editionMajor(ed) {
    return String(ed || "").trim().toLowerCase().replace(/^v/, "");
  }

  function versionMajor(v) {
    v = String(v || "").trim().toLowerCase().replace(/^v/, "");
    return v.split(/[.\-+ ]/)[0];
  }

  function verifyLocal(token) {
    if (!token || typeof token !== "string") return { ok: false, reason: "no_token" };
    if (!window.nacl || !window.nacl.sign || !window.nacl.sign.detached) return { ok: false, reason: "no_crypto" };
    var parts = token.split(".");
    if (parts.length !== 2) return { ok: false, reason: "bad_format" };
    try {
      var pub = b64Decode(cfg.publicKey || "");
      var sig = b64urlDecode(parts[1]);
      var ok = window.nacl.sign.detached.verify(new TextEncoder().encode(parts[0]), sig, pub);
      if (!ok) return { ok: false, reason: "bad_signature" };
      var payload = JSON.parse(utf8Decode(b64urlDecode(parts[0])));
      if (!payload || payload.v !== 1 || !payload.card_id || !payload.device_id || !payload.edition) {
        return { ok: false, reason: "bad_payload" };
      }
      if (payload.device_id !== deviceId()) return { ok: false, reason: "device_mismatch" };
      if (payload.edition !== cfg.edition) return { ok: false, reason: "edition_mismatch" };
      if (versionMajor(cfg.appVersion) !== editionMajor(payload.edition)) return { ok: false, reason: "app_version_mismatch" };
      if (payload.exp && payload.exp > 0 && Math.floor(Date.now() / 1000) > payload.exp) return { ok: false, reason: "expired" };
      return { ok: true, payload: payload };
    } catch (e) {
      return { ok: false, reason: "exception" };
    }
  }

  function getToken() {
    try { return localStorage.getItem(TOKEN_KEY) || ""; } catch (e) { return ""; }
  }

  function setToken(t) {
    try { localStorage.setItem(TOKEN_KEY, t || ""); } catch (e) {}
  }

  function request(path, body, timeoutMs) {
    var base = apiBase();
    if (!base) return Promise.reject(new Error("尚未配置激活服务器地址（license-config.js 的 apiBase）"));
    var ctrl = typeof AbortController !== "undefined" ? new AbortController() : null;
    var timer = ctrl ? setTimeout(function () { ctrl.abort(); }, timeoutMs || 6000) : null;
    return fetch(base + path, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
      signal: ctrl ? ctrl.signal : undefined,
    }).then(function (res) {
      if (timer) clearTimeout(timer);
      return res.json().catch(function () { return {}; }).then(function (data) {
        return { status: res.status, ok: res.ok, data: data };
      });
    }, function (err) {
      if (timer) clearTimeout(timer);
      throw err;
    });
  }

  function showGate(initialMsg) {
    return new Promise(function (resolve) {
      var old = document.getElementById("licenseGate");
      if (old) old.remove();
      var gate = document.createElement("div");
      gate.id = "licenseGate";
      gate.className = "license-gate";
      gate.innerHTML =
        '<div class="license-card">' +
        '  <div class="license-logo">∑</div>' +
        '  <h1>0701考研复试刷题</h1>' +
        '  <p class="license-sub">首次使用请输入购买时获得的一次性激活码<br>激活后本设备可永久使用当前大版本（v1.x）</p>' +
        '  <input id="licenseCode" class="license-input" type="text" inputmode="latin" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="XXXX-XXXX-XXXX-XXXX">' +
        '  <button id="licenseBtn" class="btn btn-primary btn-block license-btn" type="button">激活并开始使用</button>' +
        '  <div id="licenseMsg" class="license-msg"></div>' +
        '  <p class="license-help">一张激活码仅限绑定一台设备；更换设备请联系卖家解绑。激活成功后无需联网即可使用。</p>' +
        '</div>';
      document.body.appendChild(gate);
      document.body.classList.add("license-locked");
      var input = gate.querySelector("#licenseCode");
      var btn = gate.querySelector("#licenseBtn");
      var msg = gate.querySelector("#licenseMsg");
      function setMsg(text, isErr) {
        msg.textContent = text || "";
        msg.className = "license-msg" + (isErr ? " err" : "");
      }
      if (initialMsg) setMsg(initialMsg, true);
      setTimeout(function () { try { input.focus(); } catch (e) {} }, 80);

      function formatInput() {
        var raw = input.value.toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 20);
        input.value = raw.replace(/(.{4})/g, "$1-").replace(/-$/, "");
      }
      input.addEventListener("input", formatInput);
      input.addEventListener("keydown", function (e) { if (e.key === "Enter") submit(); });

      function submit() {
        var code = input.value.trim();
        if (code.replace(/[^A-Z0-9]/gi, "").length < 16) { setMsg("请输入完整的激活码", true); return; }
        btn.disabled = true;
        btn.textContent = "正在激活…";
        setMsg("", false);
        request("/api/activate", { code: code, device_id: deviceId(), app_version: cfg.appVersion || "1.0.0" }, 8000)
          .then(function (res) {
            if (!res.ok || !res.data || !res.data.token) {
              var m = (res.data && res.data.message) || ("激活失败（HTTP " + res.status + "）");
              setMsg(m, true);
              btn.disabled = false;
              btn.textContent = "激活并开始使用";
              return;
            }
            setToken(res.data.token);
            var v = verifyLocal(res.data.token);
            if (!v.ok) {
              setToken("");
              setMsg("激活返回的授权凭证校验失败：" + v.reason, true);
              btn.disabled = false;
              btn.textContent = "激活并开始使用";
              return;
            }
            setMsg("激活成功，正在进入…", false);
            gate.remove();
            document.body.classList.remove("license-locked");
            resolve(true);
          }, function () {
            setMsg("无法连接激活服务器，请检查网络后重试", true);
            btn.disabled = false;
            btn.textContent = "激活并开始使用";
          });
      }
      btn.addEventListener("click", submit);
    });
  }

  var active = false;

  function guard() {
    if (!required()) { active = true; return Promise.resolve(true); }
    var token = getToken();
    var local = verifyLocal(token);
    if (!local.ok) {
      setToken("");
      return showGate();
    }
    // 本地验签通过后尝试联网复核（撤销/解绑）；离线或服务器暂时不可用时仍允许使用
    var base = apiBase();
    if (!base) { active = true; return Promise.resolve(true); }
    return request("/api/verify", { token: token, device_id: deviceId(), app_version: cfg.appVersion || "1.0.0" }, 4000)
      .then(function (res) {
        if (res.ok && res.data && res.data.valid) {
          active = true;
          return true;
        }
        if (res.status === 401 || res.status === 403 || (res.data && (res.data.code === "revoked" || res.data.code === "device_mismatch" || res.data.code === "invalid_token" || res.data.code === "edition_mismatch" || res.data.code === "expired"))) {
          setToken("");
          return showGate((res.data && res.data.message) || "授权已失效，请重新激活");
        }
        // 5xx 等服务器异常：不阻断已激活用户
        active = true;
        return true;
      }, function () {
        active = true;
        return true;
      });
  }

  window.LICENSE = {
    guard: guard,
    required: required,
    isNative: isNative,
    deviceId: deviceId,
    getToken: getToken,
    verifyLocal: verifyLocal,
    isActive: function () { return active; },
    config: cfg,
  };
})();
