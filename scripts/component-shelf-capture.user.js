// ==UserScript==
// @name         Component Shelf — Website Capture
// @namespace    https://component-shelf.local/
// @version      1.0.0
// @description  Component shelf Website Capture mascot. High-fidelity universal DOM/JS/SPA/ShadowDOM/SVG/WebGL capture with Component shelf unified Light/Dark UI, zero cross-origin redirect popups, sticky-nav deduplication, inline line splitting, SVG <use> expansion, radial/conic/OKLCH gradients, and WebP->PNG conversion.
// @homepageURL  https://aaryanbanskota.github.io/Component-shelf-/
// @supportURL   https://github.com/Aaryanbanskota/Component-shelf-/issues
// @updateURL    https://raw.githubusercontent.com/Aaryanbanskota/Component-shelf-/main/scripts/component-shelf-capture.user.js
// @downloadURL  https://raw.githubusercontent.com/Aaryanbanskota/Component-shelf-/main/scripts/component-shelf-capture.user.js
// @match        http://*/*
// @match        https://*/*
// @noframes
// @grant        GM_setClipboard
// @grant        GM_xmlhttpRequest
// @grant        unsafeWindow
// @connect      *
// @run-at       document-start
// ==/UserScript==

(() => {
  "use strict";
  if (window.top !== window.self || document.getElementById("cs-host")) return;

  // Enable preserveDrawingBuffer on WebGL/WebGL2/Three.js/Spline canvases BEFORE page JS runs!
  try {
    const pageWin = typeof unsafeWindow !== "undefined" ? unsafeWindow : window;
    const proto = pageWin && pageWin.HTMLCanvasElement && pageWin.HTMLCanvasElement.prototype;
    if (proto && !proto.__csPatched) {
      const origGetCtx = proto.getContext;
      proto.getContext = function (type, attrs) {
        if (type === "webgl" || type === "webgl2" || type === "experimental-webgl") {
          attrs = Object.assign({}, attrs || {}, { preserveDrawingBuffer: true });
        }
        return origGetCtx.call(this, type, attrs);
      };
      proto.__csPatched = true;
    }
  } catch (_) {}

  function boot() {
    if (document.getElementById("cs-host")) return;

  /* ───────────────────────── constants ───────────────────────── */
  const FORMAT = "component-shelf-site-capture";
  const VERSION = 2;
  const SCANNER = "1.0.0";
  const MAX_NODES = 60000, MAX_DEPTH = 150;
  const HARVEST_NODES = 20000, HARVEST_ITEMS = 4000;
  const SETTLE_MIN = 160, SETTLE_MAX = 1400, MAX_STEPS = 200;
  const IMG_MAX = 10 * 1024 * 1024, IMG_TIMEOUT = 20000, POOL = 8;
  const SVG_NS = "http://www.w3.org/2000/svg";
  const SKIP = new Set(["SCRIPT","STYLE","NOSCRIPT","TEMPLATE","META","LINK","HEAD","TITLE","BASE","SOURCE","TRACK","PARAM","BR","WBR","DATALIST","AREA","MAP"]);
  const REPLACED = new Set(["img","video","canvas","iframe","input","textarea","select","object","embed"]);

  /* ───────────────────────── helpers ───────────────────────── */
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  const num = v => { const n = parseFloat(v); return Number.isFinite(n) ? n : 0; };
  const tidy = s => (s || "").replace(/\s+/g, " ").trim();
  const r2 = v => Math.round(v * 100) / 100;
  let S = 1;                                   // output scale (devicePixelRatio, same convention as v1)
  const P = v => r2(v * S);
  class Cancel extends Error {}
  let cancelled = false;
  const checkCancel = () => { if (cancelled) throw new Cancel("cancelled"); };

  const cvs = document.createElement("canvas"); cvs.width = cvs.height = 1;
  const g2 = cvs.getContext("2d", { willReadFrequently: true });
  const colorCache = new Map();
  function normColor(c) {
    if (!c || c === "transparent") return null;
    if (/^rgba?\([^/]*,/.test(c)) return (/^rgba/.test(c) && /,\s*0\)$/.test(c)) ? null : c;
    if (colorCache.has(c)) return colorCache.get(c);
    let v;
    try {
      g2.clearRect(0, 0, 1, 1); g2.fillStyle = "#000"; g2.fillStyle = c; g2.fillRect(0, 0, 1, 1);
      const d = g2.getImageData(0, 0, 1, 1).data;
      v = d[3] === 0 ? null : `rgba(${d[0]}, ${d[1]}, ${d[2]}, ${+(d[3] / 255).toFixed(3)})`;
    } catch (_) { v = c; }
    colorCache.set(c, v); return v;
  }
  function normColorsInCss(str, currentCol) {
    if (!str || str === "none") return str;
    if (currentCol && /currentcolor/i.test(str)) {
      str = str.replace(/currentcolor/gi, normColor(currentCol) || currentCol);
    }
    const fns = /(?:oklch|oklab|lch|lab|hsla?|color-mix|color)\(/gi;
    let out = "", idx = 0, m;
    while ((m = fns.exec(str))) {
      if (m.index < idx) continue;
      out += str.slice(idx, m.index);
      let start = m.index, i = m.index + m[0].length - 1, depth = 0;
      for (; i < str.length; i++) {
        if (str[i] === "(") depth++;
        else if (str[i] === ")") { depth--; if (depth === 0) { i++; break; } }
      }
      const token = str.slice(start, i);
      out += normColor(token) || token;
      idx = i;
      fns.lastIndex = i;
    }
    return out + str.slice(idx);
  }
  const hasPuaGlyph = s => /[\uE000-\uF8FF\u{F0000}-\u{FFFFD}]/u.test(s || "");
  function rasterizeIconText(txt, cs, bw, bh) {
    if (!txt || bw <= 0 || bh <= 0 || bw > 256 || bh > 256) return null;
    try {
      const dpi = Math.max(2, Math.min(3, S || 1));
      const pad = 4;
      const cw = Math.max(8, Math.ceil((bw + pad * 2) * dpi));
      const ch = Math.max(8, Math.ceil((bh + pad * 2) * dpi));
      const c = document.createElement("canvas");
      c.width = cw; c.height = ch;
      const cx = c.getContext("2d");
      if (!cx) return null;
      cx.scale(dpi, dpi);
      cx.font = `${cs.fontStyle || "normal"} ${cs.fontWeight || "400"} ${cs.fontSize || "16px"} ${cs.fontFamily || "sans-serif"}`;
      cx.textAlign = "center";
      cx.textBaseline = "middle";
      cx.fillStyle = normColor(cs.webkitTextFillColor) || normColor(cs.color) || "rgb(17, 24, 39)";
      cx.fillText(txt, (bw + pad * 2) / 2, (bh + pad * 2) / 2);
      const data = cx.getImageData(0, 0, cw, ch).data;
      let ink = false;
      for (let i = 3; i < data.length; i += 4) { if (data[i] > 8) { ink = true; break; } }
      if (!ink) return null;
      return c.toDataURL("image/png");
    } catch (_) { return null; }
  }
  function splitTop(str) {
    const out = []; let depth = 0, cur = "", q = null;
    for (const ch of String(str || "")) {
      if (q) { cur += ch; if (ch === q) q = null; continue; }
      if (ch === '"' || ch === "'") { q = ch; cur += ch; continue; }
      if (ch === "(") depth++;
      if (ch === ")") depth--;
      if (ch === "," && depth === 0) { out.push(cur.trim()); cur = ""; } else cur += ch;
    }
    if (cur.trim()) out.push(cur.trim());
    return out;
  }
  function parseMatrix(t) {
    if (!t || t === "none") return null;
    const m = t.match(/^matrix\(([^)]+)\)$/);
    if (m) { const a = m[1].split(",").map(Number); return { a: a[0], b: a[1], c: a[2], d: a[3], e: a[4], f: a[5] }; }
    const m3 = t.match(/^matrix3d\(([^)]+)\)$/);
    if (m3) { const a = m3[1].split(",").map(Number); return { a: a[0], b: a[1], c: a[4], d: a[5], e: a[12], f: a[13] }; }
    return null;
  }
  const applyTT = (s, tt) => tt === "uppercase" ? s.toUpperCase() : tt === "lowercase" ? s.toLowerCase()
    : tt === "capitalize" ? s.replace(/(^|[\s\-_(])(\p{L})/gu, (_, p, c) => p + c.toUpperCase()) : s;
  const textKey = el => `${el.tagName}|${(el.getAttribute("class") || "").slice(0, 60)}|${tidy(el.textContent).slice(0, 80)}`;
  const hasContent = el => !!tidy(el.textContent) || !!el.querySelector("img,svg,canvas,video,picture,input,textarea,select");
  function measure(text, cs) {
    try {
      g2.font = `${cs.fontStyle} ${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
      return g2.measureText(text).width + num(cs.letterSpacing) * text.length;
    } catch (_) { return num(cs.fontSize) * 0.55 * text.length; }
  }

  /* ───────────────────────── UI (closed shadow DOM, never captured) ───────────────────────── */
  const UI_CSS = `
  :host{all:initial}
  *{box-sizing:border-box}
  .hidden{display:none!important}
  .launcher{
    position:fixed;right:20px;bottom:20px;width:48px;height:48px;display:grid;place-items:center;
    border:1px solid rgba(15,23,42,.12);border-radius:14px;cursor:pointer;padding:0;
    background:#ffffff;color:#0f172a;
    box-shadow:0 12px 30px rgba(15,23,42,.16),0 2px 6px rgba(15,23,42,.08);
    transition:transform .16s cubic-bezier(.2,.8,.2,1),box-shadow .16s ease,border-color .16s ease;
  }
  .launcher svg{width:32px;height:32px;display:block}
  .launcher:hover{transform:translateY(-2px) scale(1.03);border-color:#0f172a;box-shadow:0 16px 36px rgba(15,23,42,.2)}
  .box{
    position:fixed;right:20px;bottom:20px;width:360px;background:#ffffff;color:#0f172a;
    border:1px solid #e2e8f0;border-radius:16px;
    box-shadow:0 24px 60px rgba(15,23,42,.16),0 4px 16px rgba(15,23,42,.06);
    font:12.5px/1.45 'Inter',-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;
    overflow:hidden;-webkit-font-smoothing:antialiased;
  }
  .head{
    display:flex;align-items:center;gap:10px;padding:13px 15px;
    background:#ffffff;border-bottom:1px solid #f1f5f9;
  }
  .mark{
    width:28px;height:28px;border-radius:8px;background:#ffffff;border:1px solid #e2e8f0;
    display:grid;place-items:center;flex-shrink:0;overflow:hidden;
    box-shadow:0 1px 2px rgba(15,23,42,.05);
  }
  .mark svg{width:22px;height:22px;display:block}
  .title-col{min-width:0;flex:1}
  .title-top{display:flex;align-items:center;gap:6px}
  .name{font-weight:700;font-size:13px;letter-spacing:-.01em;color:#0f172a;white-space:nowrap}
  .pill{
    display:inline-flex;align-items:center;padding:1px 7px;border-radius:99px;font-size:10px;font-weight:600;
    background:#eff6ff;border:1px solid #bfdbfe;color:#0284c7;white-space:nowrap;
  }
  .host{font-size:10.5px;color:#64748b;max-width:210px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .close-btn{
    width:28px;height:28px;display:grid;place-items:center;border-radius:8px;
    border:1px solid #e2e8f0;background:#f8fafc;color:#475569;font-size:15px;line-height:1;
    cursor:pointer;transition:all .12s ease;flex-shrink:0;font-family:inherit;
  }
  .close-btn:hover{background:#f1f5f9;color:#0f172a;border-color:#cbd5e1}
  .body{padding:13px 15px;display:flex;flex-direction:column;gap:11px;background:#ffffff}
  .seg{
    display:grid;grid-template-columns:1fr 1fr;gap:4px;padding:3px;border-radius:10px;
    background:#f1f5f9;border:1px solid #e2e8f0;
  }
  .seg button{
    border:0;border-radius:7px;padding:6px 10px;background:transparent;color:#64748b;
    font:500 11.5px/1.2 inherit;cursor:pointer;transition:all .14s ease;
  }
  .seg button.active{
    background:#ffffff;color:#0f172a;font-weight:600;
    box-shadow:0 1px 3px rgba(15,23,42,.1),0 1px 1px rgba(15,23,42,.05);
  }
  .panel{
    padding:11px 12px;border:1px solid #e2e8f0;background:#f8fafc;border-radius:11px;
  }
  .state{display:flex;justify-content:space-between;align-items:center;font-weight:600;font-size:12px;color:#0f172a}
  .pct{
    padding:1px 7px;border-radius:99px;background:#ffffff;border:1px solid #e2e8f0;
    color:#0284c7;font-variant-numeric:tabular-nums;font-size:10.5px;font-weight:600;
  }
  .track{height:6px;border-radius:99px;background:#e2e8f0;margin:8px 0 7px;overflow:hidden}
  .bar{height:100%;width:0;background:linear-gradient(90deg,#0d99ff,#38bdf8);border-radius:99px;transition:width .18s ease}
  .detail{font-size:11px;color:#64748b;min-height:28px;line-height:1.4}
  .stats{display:grid;grid-template-columns:repeat(4,1fr);gap:6px}
  .stat{
    background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;padding:7px 8px;
  }
  .stat b{display:block;font-size:13.5px;font-weight:700;color:#0f172a;font-variant-numeric:tabular-nums;line-height:1.2}
  .stat span{font-size:9.5px;font-weight:500;color:#64748b}
  .opts{
    display:flex;flex-direction:column;gap:8px;padding:10px 12px;
    border-radius:11px;background:#f8fafc;border:1px solid #e2e8f0;
  }
  .opt-row{
    display:flex;align-items:center;justify-content:space-between;gap:10px;
    font-size:11.5px;font-weight:500;color:#1e293b;cursor:pointer;user-select:none;
  }
  .opt-row input{position:absolute;opacity:0;width:0;height:0;pointer-events:none}
  .sw{
    position:relative;width:32px;height:18px;border-radius:99px;background:#cbd5e1;
    flex-shrink:0;transition:background .15s ease;
  }
  .sw::after{
    content:"";position:absolute;top:2px;left:2px;width:14px;height:14px;border-radius:50%;
    background:#ffffff;box-shadow:0 1px 2px rgba(15,23,42,.2);transition:transform .15s ease;
  }
  .opt-row input:checked + .sw{background:#0d99ff}
  .opt-row input:checked + .sw::after{transform:translateX(14px)}
  details.adv{font-size:11px;color:#64748b;border-top:1px solid #e2e8f0;padding-top:7px}
  details.adv summary{cursor:pointer;font-weight:500;color:#475569;list-style:none;display:flex;align-items:center;justify-content:space-between}
  details.adv summary::-webkit-details-marker{display:none}
  details.adv[open] .adv-body{margin-top:8px;display:flex;flex-direction:column;gap:6px}
  .adv-note{font-size:10px;color:#64748b;line-height:1.35}
  .footer{
    padding:12px 15px 14px;border-top:1px solid #f1f5f9;background:#f8fafc;
    display:flex;flex-direction:column;gap:7px;
  }
  button.primary-cta{
    width:100%;height:37px;border:0;border-radius:9px;background:#0f172a;color:#ffffff;
    font:600 12.5px/1 inherit;cursor:pointer;transition:background .12s ease,transform .1s ease;
    box-shadow:0 1px 2px rgba(15,23,42,.15);
  }
  button.primary-cta:hover:not(:disabled){background:#1e293b}
  button.primary-cta:active:not(:disabled){transform:scale(.99)}
  button.primary-cta.stop{background:#dc2626;color:#ffffff}
  button.primary-cta:disabled,button.chip:disabled{opacity:.45;cursor:not-allowed}
  .pair{display:grid;grid-template-columns:1fr 1fr;gap:7px}
  button.chip{
    height:31px;border-radius:8px;border:1px solid #cbd5e1;background:#ffffff;color:#0f172a;
    font:500 11.5px/1 inherit;cursor:pointer;transition:all .12s ease;
  }
  button.chip:hover:not(:disabled){border-color:#0f172a;background:#f8fafc}
  button.ai-btn{
    width:100%;height:31px;display:flex;align-items:center;justify-content:center;gap:5px;
    border:1px solid #bae6fd;background:#f0f9ff;color:#0369a1;font-weight:600;border-radius:8px;
  }
  button.ai-btn:hover:not(:disabled){border-color:#0d99ff;background:#e0f2fe}
  .dot{display:inline-block;width:7px;height:7px;border-radius:50%;background:#10b981;margin-right:7px;vertical-align:middle}
  .dot.on{background:#0d99ff;box-shadow:0 0 0 3px rgba(13,153,255,.2)}
  `;
  const host = document.createElement("div");
  host.id = "cs-host";
  host.style.cssText = "all:initial;position:fixed;right:0;bottom:0;width:0;height:0;z-index:2147483647;";
  const sh = host.attachShadow({ mode: "closed" });
  sh.innerHTML = `<style>${UI_CSS}</style>
    <button class="launcher" id="launcher" title="Open Component shelf Capture" aria-label="Component shelf Capture"><svg viewBox="0 0 128 128" fill="none" aria-hidden="true"><path d="M36 89 C13 80, 12 43, 35 28 C56 15, 104 20, 112 52 C117 77, 94 94, 68 87 C57 84, 57 67, 69 66 C82 65, 85 83, 69 102" stroke="#09090b" stroke-width="8.5" stroke-linecap="round" stroke-linejoin="round"/><rect x="42" y="42" width="8.5" height="14.5" rx="4.25" transform="rotate(6 46 49)" fill="#09090b"/><rect x="65" y="42.5" width="8.5" height="14.5" rx="4.25" transform="rotate(-1 69 50)" fill="#09090b"/></svg></button>
    <div class="box hidden" id="box">
      <div class="head">
        <div class="mark" aria-hidden="true"><svg viewBox="0 0 128 128" fill="none" aria-hidden="true"><path d="M36 89 C13 80, 12 43, 35 28 C56 15, 104 20, 112 52 C117 77, 94 94, 68 87 C57 84, 57 67, 69 66 C82 65, 85 83, 69 102" stroke="#09090b" stroke-width="8.5" stroke-linecap="round" stroke-linejoin="round"/><rect x="42" y="42" width="8.5" height="14.5" rx="4.25" transform="rotate(6 46 49)" fill="#09090b"/><rect x="65" y="42.5" width="8.5" height="14.5" rx="4.25" transform="rotate(-1 69 50)" fill="#09090b"/></svg></div>
        <div class="title-col">
          <div class="title-top"><span class="name">Component shelf</span><span class="pill">v1.0</span></div>
          <div class="host" id="hostname"></div>
        </div>
        <button class="close-btn" id="close" type="button" title="Minimize">×</button>
      </div>
      <div class="body">
        <div class="seg" role="tablist" aria-label="Capture scope">
          <button type="button" id="mode-full" class="active">Full Page</button>
          <button type="button" id="mode-view">Visible Viewport</button>
        </div>
        <div class="panel">
          <div class="state"><span><i class="dot" id="dot"></i><span id="state">Ready to capture</span></span><span class="pct" id="pct">0%</span></div>
          <div class="track"><div class="bar" id="bar"></div></div>
          <div class="detail" id="detail">Scrolls the full site cleanly, preserves layout &amp; exports editable Figma layers.</div>
        </div>
        <div class="stats">
          <div class="stat"><b id="s-el">0</b><span>Elements</span></div>
          <div class="stat"><b id="s-tx">0</b><span>Text</span></div>
          <div class="stat"><b id="s-im">0</b><span>Media</span></div>
          <div class="stat"><b id="s-sv">0</b><span>Vectors</span></div>
        </div>
        <div class="opts">
          <label class="opt-row"><span>Auto-scroll whole website &amp; snap</span><input type="checkbox" id="autoscroll" checked><span class="sw"></span></label>
          <label class="opt-row"><span>Embed CORS-safe images (no popup)</span><input type="checkbox" id="embed" checked><span class="sw"></span></label>
          <details class="adv">
            <summary><span>Advanced CDN options</span><span>▾</span></summary>
            <div class="adv-body">
              <label class="opt-row"><span>Tampermonkey proxy (blocked CDNs)</span><input type="checkbox" id="gmproxy"><span class="sw"></span></label>
              <div class="adv-note">Off by default so Tampermonkey won’t prompt for cross-origin permissions; Figma loads remaining HTTPS images directly.</div>
            </div>
          </details>
        </div>
      </div>
      <div class="footer">
        <button class="primary-cta" id="scan" type="button">Scroll &amp; Snap Whole Site</button>
        <div class="pair">
          <button class="chip" id="download" type="button" disabled>Download .json</button>
          <button class="chip" id="copy" type="button" disabled>Copy JSON</button>
        </div>
        <button class="chip ai-btn" id="aispec" type="button" disabled title="Copy compact Markdown Design Spec for Antigravity, Cursor, Claude, or v0 to replicate this website">✦ Copy AI Agent Spec (.md)</button>
      </div>
    </div>`;
  (document.documentElement || document.body).appendChild(host);
  const $ = id => sh.getElementById(id);
  $("hostname").textContent = location.hostname;
  const hideHost = on => on ? host.style.setProperty("display", "none", "important") : host.style.removeProperty("display");

  let result = null, busy = false, captureMode = "full";
  const syncModeUI = () => {
    const full = captureMode === "full";
    $("mode-full").classList.toggle("active", full);
    $("mode-view").classList.toggle("active", !full);
    $("autoscroll").checked = full;
    $("scan").textContent = full ? "Scroll & Snap Whole Site" : "Capture Visible Viewport";
  };
  $("launcher").addEventListener("click", () => { $("box").classList.remove("hidden"); $("launcher").classList.add("hidden"); });
  $("close").addEventListener("click", () => { $("box").classList.add("hidden"); $("launcher").classList.remove("hidden"); });
  $("mode-full").addEventListener("click", () => { if (!busy) { captureMode = "full"; syncModeUI(); } });
  $("mode-view").addEventListener("click", () => { if (!busy) { captureMode = "viewport"; syncModeUI(); } });
  $("autoscroll").addEventListener("change", () => {
    if (busy) return;
    captureMode = $("autoscroll").checked ? "full" : "viewport";
    syncModeUI();
  });
  syncModeUI();

  function progress(p, state, detail) {
    $("pct").textContent = `${Math.round(p)}%`;
    $("bar").style.width = `${p}%`;
    $("state").textContent = state;
    $("detail").textContent = detail || "";
    $("dot").classList.toggle("on", busy);
  }

  /* ───────────────────────── scroll engine ───────────────────────── */
  const scrollEl = () => document.scrollingElement || document.documentElement;
  const getY = en => en.isWin ? window.scrollY : en.el.scrollTop;
  const getX = en => en.isWin ? window.scrollX : en.el.scrollLeft;
  const viewH = en => en.isWin ? window.innerHeight : en.el.clientHeight;
  const viewW = en => en.isWin ? window.innerWidth : en.el.clientWidth;
  const maxY = en => Math.max(0, en.isWin ? scrollEl().scrollHeight - window.innerHeight : en.el.scrollHeight - en.el.clientHeight);
  const maxX = en => Math.max(0, en.isWin ? scrollEl().scrollWidth - window.innerWidth : en.el.scrollWidth - en.el.clientWidth);
  function goto(en, x, y) {
    if (en.isWin) {
      try { window.scrollTo({ left: x, top: y, behavior: "instant" }); } catch (_) { window.scrollTo(x, y); }
      const se = scrollEl();
      if (se && Math.abs((se.scrollTop || 0) - y) > 2) se.scrollTop = y;
      if (document.documentElement && Math.abs((document.documentElement.scrollTop || 0) - y) > 2) document.documentElement.scrollTop = y;
      if (document.body && Math.abs((document.body.scrollTop || 0) - y) > 2) document.body.scrollTop = y;
    } else {
      try { en.el.scrollTo({ left: x, top: y, behavior: "instant" }); }
      catch (_) { en.el.scrollLeft = x; en.el.scrollTop = y; }
      if (Math.abs((en.el.scrollTop || 0) - y) > 2) en.el.scrollTop = y;
    }
  }
  function settle(min = SETTLE_MIN, max = SETTLE_MAX) {
    return new Promise(res => {
      const start = performance.now(); let last = start;
      const mo = new MutationObserver(() => { last = performance.now(); });
      mo.observe(document.documentElement, { subtree: true, childList: true, attributes: true, characterData: true });
      const tick = () => {
        const now = performance.now();
        if (now - start >= max || (now - start >= min && now - last >= min)) { mo.disconnect(); res(); }
        else setTimeout(tick, 40);
      };
      setTimeout(tick, min);
    });
  }
  function findScrollers(done) {
    const out = [], se = scrollEl();
    for (const el of document.querySelectorAll("*")) {
      if (done.has(el) || el === se || el.id === "cs-host") continue;
      if (/^(TEXTAREA|SELECT|INPUT)$/.test(el.tagName)) continue;
      const cs = getComputedStyle(el);
      const oy = /(auto|scroll|overlay)/.test(cs.overflowY), ox = /(auto|scroll|overlay)/.test(cs.overflowX);
      if (!oy && !ox) continue;
      if (cs.display === "none" || cs.visibility === "hidden") continue;
      const v = oy && el.scrollHeight - el.clientHeight > 8 && el.clientHeight > 30;
      const h = ox && el.scrollWidth - el.clientWidth > 8 && el.clientWidth > 30;
      if (v || h) out.push({ el, isWin: false, v, h, harvest: null });
    }
    return out;
  }

  /* contentPoint: position of a rect inside a scroller's scrollable content (scroll-invariant) */
  function contentPoint(en, r) {
    if (en.isWin) return { x: r.left + window.scrollX, y: r.top + window.scrollY };
    const s = en.el.getBoundingClientRect();
    return { x: r.left - (s.left + en.el.clientLeft) + en.el.scrollLeft, y: r.top - (s.top + en.el.clientTop) + en.el.scrollTop };
  }
  /* Virtualized lists drop off-screen rows from the DOM. We harvest rows at every scroll step and merge them back. */
  const LANDMARK_SKIP = new Set(["HEADER", "NAV", "FOOTER", "ASIDE"]);
  const isPinned = el => {
    const t = el.tagName && el.tagName.toUpperCase();
    if (LANDMARK_SKIP.has(t)) return true;
    const p = getComputedStyle(el).position;
    return p === "fixed" || p === "sticky";
  };
  function findItemParent(rootEl, en) {
    let p = rootEl;
    const total = en.isWin ? Math.max(scrollEl().scrollHeight, 1) : Math.max(rootEl.scrollHeight, 1);
    for (let i = 0; i < 10; i++) {
      const kids = [...p.children].filter(c => !SKIP.has(c.tagName.toUpperCase()) && c.id !== "cs-host" && !isPinned(c) && c.getBoundingClientRect().height > 0);
      if (kids.length === 1 && kids[0].getBoundingClientRect().height >= total * 0.85) { p = kids[0]; continue; }
      return kids.length >= 3 && p !== document.body ? p : null;
    }
    return p !== document.body ? p : null;
  }
  let harvestCtx = null;
  function makeHarvest(en) {
    const ip = findItemParent(en.isWin ? document.body : en.el, en);
    return ip ? { en, ip, items: [], byKey: new Map() } : null;
  }
  function collect(h) {
    if (!h.ip.isConnected) { const n = findItemParent(h.en.isWin ? document.body : h.en.el, h.en); if (!n) return; h.ip = n; }
    for (const c of h.ip.children) {
      if (h.items.length >= HARVEST_ITEMS || harvestCtx.seen >= harvestCtx.max) return;
      if (SKIP.has(c.tagName.toUpperCase()) || c.id === "cs-host" || isPinned(c)) continue;
      const r = c.getBoundingClientRect();
      if (r.width < 1 || r.height < 1 || !hasContent(c)) continue;
      // If a sticky wrapper holds a fixed/sticky bar, never harvest it as a scrolling list item
      if (c.querySelector && c.querySelector("header,nav,[style*='fixed'],[style*='sticky']")) {
        const csFirst = c.firstElementChild ? getComputedStyle(c.firstElementChild).position : "";
        if (csFirst === "fixed" || csFirst === "sticky") continue;
      }
      const key = textKey(c), pt = contentPoint(h.en, r);
      const list = h.byKey.get(key) || [];
      if (list.some(it => it.el === c || (Math.abs(it.cy - pt.y) < Math.max(8, r.height * 0.4) && Math.abs(it.cx - pt.x) < Math.max(8, r.width * 0.4)))) continue;
      const view = c.ownerDocument.defaultView || window;
      const nodes = build(c, { x: r.left + view.scrollX, y: r.top + view.scrollY }, 2, harvestCtx);
      if (nodes.length !== 1) continue;
      const it = { el: c, key, cx: pt.x, cy: pt.y, node: nodes[0] };
      list.push(it); h.byKey.set(key, list); h.items.push(it);
    }
  }

  const revealedEls = new WeakSet();
  const unblurredEls = new WeakSet();
  function markVisible() {
    for (const el of document.querySelectorAll("section,article,main,footer,a,button,[data-aos],[style*='opacity'],[style*='blur']")) {
      const r = el.getBoundingClientRect();
      if (r.height > 4 && r.bottom > 0 && r.top < innerHeight) {
        const cs = getComputedStyle(el);
        if (parseFloat(cs.opacity) >= 0.85) revealedEls.add(el);
        if (!cs.filter || cs.filter === "none") unblurredEls.add(el);
      }
    }
  }
  async function scrollEntry(en, label, p0, p1, origScroll) {
    if (!origScroll.has(en.el)) origScroll.set(en.el, { x: getX(en), y: getY(en) });
    const span = p1 - p0;
    if (en.v) {
      goto(en, getX(en), 0); await settle();
      let y = 0;
      for (let steps = 0; steps < MAX_STEPS; steps++) {
        checkCancel();
        if (!en.harvest && maxY(en) > viewH(en) * 1.2) en.harvest = makeHarvest(en);
        if (en.harvest) collect(en.harvest);
        const mY = maxY(en);
        if (steps > 0 && y >= mY - 1) break;
        y = Math.min(y + Math.max(120, Math.floor(viewH(en) * 0.75)), mY);
        goto(en, getX(en), y);
        progress(p0 + span * Math.min(1, y / Math.max(1, mY)) * 0.9, "Scrolling", `${label}: ${Math.round(y)} / ${Math.round(mY)} px`);
        try { window.dispatchEvent(new Event("scroll")); } catch (_) {}
        markVisible();
        await settle();
        if (en.harvest) collect(en.harvest);
        if (y >= mY - 1 && maxY(en) <= mY + 1) break;          // bottom reached, nothing new loaded
      }
    }
    if (en.h) {
      let x = 0; goto(en, 0, getY(en));
      for (let steps = 0; steps < MAX_STEPS; steps++) {
        checkCancel();
        const mX = maxX(en);
        if (steps > 0 && x >= mX - 1) break;
        x = Math.min(x + Math.max(120, Math.floor(viewW(en) * 0.75)), mX);
        goto(en, x, getY(en)); await settle(120, 700);
        if (x >= mX - 1 && maxX(en) <= mX + 1) break;
      }
    }
    goto(en, 0, 0);
  }

  async function waitAssets() {
    await Promise.all([...document.images].map(async img => {
      if (!img.complete) {
        await Promise.race([new Promise(res => { img.addEventListener("load", res, { once: true }); img.addEventListener("error", res, { once: true }); }), sleep(2800)]);
      }
      if (img.complete && img.naturalWidth > 0 && img.decode) {
        try { await Promise.race([img.decode(), sleep(600)]); } catch (_) {}
      }
    }));
    await Promise.all([...document.querySelectorAll("video")].map(async v => {
      if (v.readyState >= 2 || (!v.currentSrc && !v.src && !v.querySelector("source"))) return;
      try { v.preload = "auto"; v.muted = true; v.play().catch(() => {}); } catch (_) {}
      await Promise.race([new Promise(res => { v.addEventListener("loadeddata", res, { once: true }); v.addEventListener("error", res, { once: true }); }), sleep(1800)]);
    }));
    try { await Promise.race([document.fonts.ready, sleep(2500)]); } catch (_) {}
  }

  /* temporarily lay out every scroll area at its full content size so nothing is clipped */
  function expandScrollers(entries, ancSet, origClip) {
    const saved = new Map();
    const recordClip = el => {
      const cs = getComputedStyle(el);
      if (/hidden|clip|auto|scroll|overlay/.test(cs.overflowX) || /hidden|clip|auto|scroll|overlay/.test(cs.overflowY)) {
        origClip.add(el);
      }
    };
    const touch = (el, props) => {
      if (!saved.has(el)) { recordClip(el); saved.set(el, el.getAttribute("style")); }
      for (const [k, v] of props) el.style.setProperty(k, v, "important");
    };
    const de = document.documentElement, bd = document.body;
    const baseW = de ? de.clientWidth : innerWidth;
    if (de) touch(de, [["width", baseW + "px"], ["min-width", baseW + "px"], ["max-width", baseW + "px"]]);
    if (bd) touch(bd, [["width", bd.clientWidth + "px"], ["max-width", bd.clientWidth + "px"]]);
    // Only expand vertical inner scroll panels; keep horizontal widths intact so sliders never spill into page width!
    const list = entries.filter(e => !e.isWin && e.v);
    const dims = list.map(e => ({ e, sh: e.el.scrollHeight, ow: e.el.offsetWidth, oh: e.el.offsetHeight, ch: e.el.clientHeight }));
    for (const d of dims) {
      const el = d.e.el;
      const props = [["overflow-y", "visible"], ["max-height", "none"], ["box-sizing", "border-box"], ["height", (d.sh + (d.oh - d.ch)) + "px"], ["width", d.ow + "px"]];
      touch(el, props);
      const up = n => n.parentElement || (n.getRootNode && n.getRootNode() && n.getRootNode().host) || null;
      for (let a = up(el); a && a.nodeType === 1; a = up(a)) {
        ancSet.add(a);
        const cs = getComputedStyle(a);
        if (/hidden|clip|auto|scroll|overlay/.test(cs.overflowY)) touch(a, [["overflow-y", "visible"]]);
      }
    }
    return () => { for (const [el, attr] of saved) { if (attr === null) el.removeAttribute("style"); else el.setAttribute("style", attr); } };
  }

  /* ───────────────────────── build context ───────────────────────── */
  const assetUrls = new Set();
  const newCtx = max => ({ seen: 0, max, urls: assetUrls, fonts: new Set(), watch: new Map(), nodeOf: new Map(), ipC: new Map(), meta: new Map(), ancSet: new Set(), ancNodes: new Set(), origClip: new WeakSet(), liveEls: new WeakSet(), maskJobs: [], canvasShots: new WeakMap(), _rotParent: null });

  /* ───────────────────────── node builders ───────────────────────── */
  function bgLayers(cs, ctx) {
    const img = cs.backgroundImage; if (!img || img === "none") return [];
    const imgs = splitTop(img), sizes = splitTop(cs.backgroundSize), pos = splitTop(cs.backgroundPosition), rep = splitTop(cs.backgroundRepeat);
    return imgs.map((v, i) => {
      const L = { size: sizes[i % sizes.length] || "auto", position: pos[i % pos.length] || "0% 0%", repeat: rep[i % rep.length] || "repeat" };
      const urls = [...v.matchAll(/url\(\s*(['"]?)(.*?)\1\s*\)/g)];
      if (urls.length && !/gradient/.test(v)) {
        const picked = urls[urls.length - 1][2];
        L.kind = "image"; L.url = picked; if (!/^data:/.test(picked)) ctx.urls.add(picked);
      } else { L.kind = "gradient"; L.value = normColorsInCss(v, cs.color); }
      return L;
    });
  }
  const bside = (cs, s) => {
    const w = num(cs["border" + s + "Width"]), st = cs["border" + s + "Style"];
    return (w > 0 && st !== "none" && st !== "hidden") ? { width: P(w), style: st, color: normColor(cs["border" + s + "Color"]) } : null;
  };
  function resolveRadiusPx(raw, bw, bh) {
    const s = String(raw || "").trim().split(/\s+/)[0] || "0";
    if (s.endsWith("%")) {
      const pct = parseFloat(s);
      const ref = Math.min(bw || 0, bh || 0);
      return Number.isFinite(pct) && ref > 0 ? Math.max(0, (pct / 100) * ref) : 0;
    }
    return Math.max(0, num(s));
  }
  function styleOf(cs, ctx, bw = 0, bh = 0, vScale = 1) {
    const VS = v => P(num(v) * vScale);
    const fam = cs.fontFamily || "Inter";
    const z = cs.zIndex === "auto" ? null : parseInt(cs.zIndex, 10);
    const borders = { top: bside(cs, "Top"), right: bside(cs, "Right"), bottom: bside(cs, "Bottom"), left: bside(cs, "Left") };
    const bmax = Math.max(0, ...Object.values(borders).map(b => b ? b.width : 0));
    const ow = num(cs.outlineWidth);
    const bgClip = cs.backgroundClip === "text" || cs.webkitBackgroundClip === "text" ? "text" : cs.backgroundClip;
    let radii = ["TopLeft", "TopRight", "BottomRight", "BottomLeft"].map(c => P(resolveRadiusPx(cs["border" + c + "Radius"], bw, bh)));
    let clipFromPath = false;
    const cp = cs.clipPath;
    if (cp && cp !== "none") {
      if (/^circle\(/i.test(cp) && bw > 0 && bh > 0) {
        const cr = P(Math.min(bw, bh) / 2); radii = [cr, cr, cr, cr]; clipFromPath = true;
      } else {
        const rm = cp.match(/^inset\([^)]*\bround\s+([^)]+)\)/i);
        if (rm) {
          const rVal = P(resolveRadiusPx(rm[1], bw, bh));
          if (rVal > 0 && radii.every(x => x === 0)) { radii = [rVal, rVal, rVal, rVal]; clipFromPath = true; }
        }
      }
    }
    return {
      display: cs.display, position: cs.position, zIndex: Number.isFinite(z) ? z : null,
      flexDirection: cs.flexDirection, flexWrap: cs.flexWrap, justifyContent: cs.justifyContent, alignItems: cs.alignItems, alignContent: cs.alignContent,
      gap: VS(cs.gap), rowGap: VS(cs.rowGap), columnGap: VS(cs.columnGap),
      padding: [cs.paddingTop, cs.paddingRight, cs.paddingBottom, cs.paddingLeft].map(VS),
      backgroundColor: normColor(cs.backgroundColor), backgroundLayers: bgClip === "text" ? [] : bgLayers(cs, ctx), backgroundClip: bgClip,
      color: normColor(cs.color),
      fontFamily: fam.split(",")[0].replace(/["']/g, "").trim(), fontFamilyStack: fam, fontSize: VS(cs.fontSize),
      fontWeight: cs.fontWeight, fontStyle: cs.fontStyle,
      lineHeight: cs.lineHeight === "normal" ? null : VS(cs.lineHeight), textAlign: cs.textAlign,
      letterSpacing: cs.letterSpacing === "normal" ? 0 : P(num(cs.letterSpacing)),
      borders, borderColor: normColor(cs.borderTopColor), borderWidth: bmax,
      radii,
      borderRadius: radii[0],
      boxShadow: cs.boxShadow === "none" ? null : normColorsInCss(cs.boxShadow),
      filter: cs.filter === "none" ? null : cs.filter,
      backdropFilter: (cs.backdropFilter || cs.webkitBackdropFilter || "none") === "none" ? null : (cs.backdropFilter || cs.webkitBackdropFilter),
      mixBlendMode: cs.mixBlendMode === "normal" ? null : cs.mixBlendMode,
      clipPath: cs.clipPath === "none" ? null : cs.clipPath,
      maskImage: (cs.maskImage || cs.webkitMaskImage || "none") === "none" ? null : (cs.maskImage || cs.webkitMaskImage),
      overflowX: cs.overflowX, overflowY: cs.overflowY,
      clip: clipFromPath || (ctx && ctx._curEl && ctx.origClip && ctx.origClip.has(ctx._curEl)) || /hidden|clip|auto|scroll|overlay/.test(cs.overflowX) || /hidden|clip|auto|scroll|overlay/.test(cs.overflowY),
      objectFit: cs.objectFit, objectPosition: cs.objectPosition,
      outline: ow > 0 && cs.outlineStyle !== "none" ? { width: P(ow), style: cs.outlineStyle, color: normColor(cs.outlineColor), offset: P(num(cs.outlineOffset)) } : null,
      opacity: Number(cs.opacity)
    };
  }
  function textStyleOf(cs, ctx, vScale = 1) {
    const VS = v => P(num(v) * vScale);
    const fam = cs.fontFamily || "Inter", tdl = cs.textDecorationLine;
    const isClipText = cs.backgroundClip === "text" || cs.webkitBackgroundClip === "text";
    return {
      fontFamily: fam.split(",")[0].replace(/["']/g, "").trim(), fontFamilyStack: fam, fontSize: P(num(cs.fontSize)),
      fontWeight: cs.fontWeight, fontStyle: cs.fontStyle,
      lineHeight: cs.lineHeight === "normal" ? null : P(num(cs.lineHeight)),
      letterSpacing: cs.letterSpacing === "normal" ? 0 : P(num(cs.letterSpacing)),
      wordSpacing: cs.wordSpacing === "normal" ? 0 : P(num(cs.wordSpacing)),
      textAlign: cs.textAlign, textTransform: cs.textTransform, color: normColor(cs.color),
      fill: normColor(cs.webkitTextFillColor),
      backgroundClip: isClipText ? "text" : cs.backgroundClip,
      backgroundLayers: isClipText && ctx ? bgLayers(cs, ctx) : [],
      textDecoration: tdl && tdl !== "none" ? { line: tdl, style: cs.textDecorationStyle, color: normColor(cs.textDecorationColor) || normColor(cs.color) } : null,
      textShadow: cs.textShadow === "none" ? null : normColorsInCss(cs.textShadow),
      whiteSpace: cs.whiteSpace, textOverflow: cs.textOverflow,
      iconFont: /icon|awesome|material|glyph|symbols|fontello|ionicons|feather|icomoon|remix|tabler|lucide/i.test(cs.fontFamily || "")
    };
  }
  const unescapeCss = s => s.replace(/\\([0-9a-fA-F]{1,6})\s?/g, (_, h) => { try { return String.fromCodePoint(parseInt(h, 16)); } catch (_) { return ""; } }).replace(/\\(.)/g, "$1");
  function parseContent(c, el) {
    let out = "", m;
    const re = /"((?:[^"\\]|\\.)*)"|'((?:[^'\\]|\\.)*)'|attr\(([^)]+)\)|open-quote|close-quote/g;
    while ((m = re.exec(c))) {
      if (m[1] !== undefined) out += unescapeCss(m[1]);
      else if (m[2] !== undefined) out += unescapeCss(m[2]);
      else if (m[3]) out += el.getAttribute(m[3].trim()) || "";
      else out += m[0] === "open-quote" ? "“" : "”";
    }
    return out;
  }

  /* real text nodes → one entry per text node with per-line geometry */
  function textNode(tn, el, ecs, org, ctx, view) {
    const raw = tn.data;
    const preserve = /pre/.test(ecs.whiteSpace);
    if (!(preserve ? raw.replace(/\s/g, "") : raw.trim())) return null;
    const rg = el.ownerDocument.createRange(); rg.selectNodeContents(tn);
    if (!rg.getClientRects().length) return null;
    const bb = rg.getBoundingClientRect(); if (bb.width < 0.1 && bb.height < 0.1) return null;
    const lines = [];
    if (raw.length > 6000) lines.push({ text: raw, left: bb.left, right: bb.right, top: bb.top, bottom: bb.bottom, h: bb.height });
    else {
      const re = /\S+\s*/g; let m, cur = null;
      while ((m = re.exec(raw))) {
        const core = m[0].replace(/\s+$/, "");
        rg.setStart(tn, m.index); rg.setEnd(tn, m.index + core.length);
        const b = rg.getBoundingClientRect(); if (b.width < 0.01 && b.height < 0.01) continue;
        if (cur && Math.abs(b.top - cur.top) < Math.max(2, cur.h * 0.5)) {
          cur.text += m[0]; cur.right = Math.max(cur.right, b.right); cur.left = Math.min(cur.left, b.left);
          cur.top = Math.min(cur.top, b.top); cur.bottom = Math.max(cur.bottom, b.bottom);
        } else { cur = { text: m[0], left: b.left, right: b.right, top: b.top, bottom: b.bottom, h: b.height }; lines.push(cur); }
      }
    }
    if (!lines.length) return null;
    const sx = view.scrollX, sy = view.scrollY, tt = ecs.textTransform;
    const outLines = lines.map(l => ({
      text: applyTT(preserve ? l.text.replace(/\s+$/, "") : l.text.replace(/\s+/g, " ").trim(), tt),
      bounds: { x: P(l.left + sx - org.x), y: P(l.top + sy - org.y), width: P(l.right - l.left), height: P(l.bottom - l.top) }
    })).filter(l => l.text);
    if (!outLines.length) return null;
    const L = Math.min(...lines.map(l => l.left)), T = Math.min(...lines.map(l => l.top));
    const R = Math.max(...lines.map(l => l.right)), B = Math.max(...lines.map(l => l.bottom));
    const vs = ctx._curScale || 1;
    const st = textStyleOf(ecs, ctx, vs);
    const full = outLines.map(l => l.text).join(preserve ? "\n" : " ");
    const gw = R - L, gh = B - T;
    if ((st.iconFont || hasPuaGlyph(full)) && outLines.length <= 1) {
      const iconUri = rasterizeIconText(full, ecs, gw, gh);
      if (iconUri) {
        ctx.seen++;
        return [{
          id: "", type: "image", tag: "#icon-glyph", idAttribute: "", className: "", name: `icon (${st.fontFamily})`,
          bounds: { x: P(L + sx - org.x), y: P(T + sy - org.y), width: P(gw), height: P(gh) },
          text: "", asset: { kind: "image", url: iconUri, alt: full, naturalWidth: Math.round(gw * 2), naturalHeight: Math.round(gh * 2) },
          style: { opacity: 1, objectFit: "contain" }, children: []
        }];
      }
    }
    // If multi-line inline span has staggered left X (e.g. inline link starting mid-line and wrapping), split per-line so line 1 never shifts left!
    const staggered = outLines.length > 1 && (ecs.display === "inline" || outLines.some(l => Math.abs(l.bounds.x - outLines[0].bounds.x) > 4));
    ctx.fonts.add(`${st.fontFamily}|${st.fontWeight}|${st.fontStyle}`);
    if (staggered) {
      return outLines.map(l => {
        ctx.seen++;
        return {
          id: "", type: "text", tag: "#text", idAttribute: "", className: "", name: l.text.slice(0, 40),
          bounds: l.bounds, text: l.text, lines: [l], asset: null, style: st, children: []
        };
      });
    }
    ctx.seen++;
    return [{
      id: "", type: "text", tag: "#text", idAttribute: "", className: "", name: full.slice(0, 40),
      bounds: { x: P(L + sx - org.x), y: P(T + sy - org.y), width: P(gw), height: P(gh) },
      text: full, lines: outLines, asset: null, style: st, children: []
    }];
  }
  /* single-line text node from known viewport-space geometry (pseudo-elements, markers, form values) */
  function simpleText(text, box, org, view, cs, extra, ctx) {
    const st = textStyleOf(cs, ctx);
    const b = { x: P(box.x + view.scrollX - org.x), y: P(box.y + view.scrollY - org.y), width: P(box.w), height: P(box.h) };
    if (st.iconFont || hasPuaGlyph(text)) {
      const iconUri = rasterizeIconText(text, cs, box.w, box.h);
      if (iconUri) {
        return Object.assign({
          id: "", type: "image", tag: "#icon-glyph", idAttribute: "", className: "", name: `icon (${st.fontFamily})`,
          bounds: b, text: "", asset: { kind: "image", url: iconUri, alt: text, naturalWidth: Math.round(box.w * 2), naturalHeight: Math.round(box.h * 2) },
          style: { opacity: 1, objectFit: "contain" }, children: []
        }, extra || {});
      }
    }
    return Object.assign({
      id: "", type: "text", tag: "#text", idAttribute: "", className: "", name: text.slice(0, 40),
      bounds: b, text, lines: [{ text, bounds: Object.assign({}, b) }], asset: null, style: st, children: []
    }, extra || {});
  }

  /* tail / first line helpers for placing pseudo-elements and list markers */
  function lastTail(el, view) {
    const nodes = [...el.childNodes];
    for (let i = nodes.length - 1; i >= 0; i--) {
      const n = nodes[i];
      if (n.nodeType === 3 && n.data.trim()) {
        const rg = el.ownerDocument.createRange(); rg.selectNodeContents(n); const rs = rg.getClientRects();
        if (rs.length) { const b = rs[rs.length - 1]; return { left: b.left, right: b.right, top: b.top, bottom: b.bottom }; }
      } else if (n.nodeType === 1 && !SKIP.has(n.tagName.toUpperCase())) {
        const c = view.getComputedStyle(n);
        if (c.display === "none" || c.position === "absolute" || c.position === "fixed") continue;
        const b = n.getBoundingClientRect(); if (b.width > 0 || b.height > 0) return { left: b.left, right: b.right, top: b.top, bottom: b.bottom };
      }
    }
    return null;
  }
  function firstLine(el, view) {
    for (const n of el.childNodes) {
      if (n.nodeType === 3 && n.data.trim()) {
        const rg = el.ownerDocument.createRange(); rg.selectNodeContents(n); const rs = rg.getClientRects();
        if (rs.length) return { left: rs[0].left, top: rs[0].top, height: rs[0].height };
      } else if (n.nodeType === 1 && !SKIP.has(n.tagName.toUpperCase())) {
        const c = view.getComputedStyle(n);
        if (c.display === "none" || c.position === "absolute" || c.position === "fixed") continue;
        const b = n.getBoundingClientRect();
        if (b.width > 0 || b.height > 0) return { left: b.left, top: b.top, height: Math.min(b.height, num(c.lineHeight) || num(c.fontSize) * 1.2) };
      }
    }
    return null;
  }

  /* ::before / ::after */
  function pseudoNode(el, which, ecs, r, org, ctx, view) {
    if (!r) return null;
    let pcs; try { pcs = view.getComputedStyle(el, which); } catch (_) { return null; }
    const content = pcs.content;
    if (!content || content === "none" || content === "normal") return null;
    if (pcs.display === "none" || pcs.visibility === "hidden" || parseFloat(pcs.opacity) === 0) return null;
    let url = null, text = "";
    const um = content.match(/url\(\s*(['"]?)(.*?)\1\s*\)/);
    if (um && !/gradient/.test(content)) url = um[2]; else text = applyTT(parseContent(content, el), pcs.textTransform);
    const bl = num(pcs.borderLeftWidth), br = num(pcs.borderRightWidth), bt = num(pcs.borderTopWidth), bb = num(pcs.borderBottomWidth);
    const pl = num(pcs.paddingLeft), pr = num(pcs.paddingRight), pt = num(pcs.paddingTop), pb = num(pcs.paddingBottom);
    const hasBorder = (bl + br + bt + bb) > 0 && pcs.borderTopStyle !== "none";
    const hasBox = !!normColor(pcs.backgroundColor) || pcs.backgroundImage !== "none" || hasBorder || pcs.boxShadow !== "none";
    if (!url && !text && !hasBox) return null;
    const fs = num(pcs.fontSize), lh = pcs.lineHeight === "normal" ? fs * 1.2 : num(pcs.lineHeight);
    const cb = pcs.boxSizing === "border-box", padW = pl + pr + bl + br, padH = pt + pb + bt + bb;
    const w = num(pcs.width), h = num(pcs.height), tw = text ? measure(text, pcs) : 0;
    const W = w > 0 ? (cb ? w : w + padW) : tw + padW;
    let H = h > 0 ? (cb ? h : h + padH) : ((text ? lh : 0) + padH);
    if (url && W <= padW) return null;
    if (url && H <= padH) H = W;
    if (W <= 0 || H <= 0) return null;
    /* containing block / flow position */
    const ebl = num(ecs.borderLeftWidth), ebr = num(ecs.borderRightWidth), ebt = num(ecs.borderTopWidth), ebb = num(ecs.borderBottomWidth);
    const epl = num(ecs.paddingLeft), epr = num(ecs.paddingRight), ept = num(ecs.paddingTop), epb = num(ecs.paddingBottom);
    const cbx = r.left + ebl, cby = r.top + ebt, cbw = r.width - ebl - ebr, cbh = r.height - ebt - ebb;
    const cl = cbx + epl, ct = cby + ept, cr = cbx + cbw - epr, cbm = cby + cbh - epb;
    const ml = num(pcs.marginLeft), mt = num(pcs.marginTop), mr = num(pcs.marginRight), mb = num(pcs.marginBottom);
    const pos = pcs.position; let x, y;
    if (pos === "absolute" || pos === "fixed") {
      let bx = cbx, by = cby, bw = cbw, bh = cbh;
      if (pos === "fixed") { bx = 0; by = 0; bw = view.innerWidth; bh = view.innerHeight; }
      else if (ecs.position === "static") {
        const a = el.offsetParent;
        if (a && a !== el.ownerDocument.body) {
          const ar = a.getBoundingClientRect(), acs = view.getComputedStyle(a);
          bx = ar.left + num(acs.borderLeftWidth); by = ar.top + num(acs.borderTopWidth);
          bw = ar.width - num(acs.borderLeftWidth) - num(acs.borderRightWidth); bh = ar.height - num(acs.borderTopWidth) - num(acs.borderBottomWidth);
        } else { bx = -view.scrollX; by = -view.scrollY; bw = view.innerWidth; bh = view.innerHeight; }
      }
      x = pcs.left !== "auto" ? bx + num(pcs.left) + ml : (pcs.right !== "auto" ? bx + bw - num(pcs.right) - W - mr : cl + ml);
      y = pcs.top !== "auto" ? by + num(pcs.top) + mt : (pcs.bottom !== "auto" ? by + bh - num(pcs.bottom) - H - mb : ct + mt);
    } else {
      const after = which === "::after", blockish = /^(block|flex|grid|list-item|table|flow-root)/.test(pcs.display);
      const pflex = /flex|grid/.test(ecs.display);
      const tail = after ? lastTail(el, view) : null;
      if (!after) {
        x = pcs.cssFloat === "right" ? cr - W - mr : cl + ml;
        const pLH = ecs.lineHeight === "normal" ? num(ecs.fontSize) * 1.2 : num(ecs.lineHeight);
        y = ct + mt + ((!blockish && !pflex) ? Math.max(0, (pLH - H) / 2) : 0);
      } else if (pflex && /space-between|flex-end|end/.test(ecs.justifyContent) && !/column/.test(ecs.flexDirection)) {
        x = cr - W - mr; y = ct + mt;
      } else if (blockish && !pflex) { x = cl + ml; y = tail ? tail.bottom + mt : cbm - H - mb; }
      else if (tail) { x = tail.right + ml + (pflex ? num(ecs.columnGap) : 0); y = tail.top + Math.max(0, (tail.bottom - tail.top - H) / 2); }
      else { x = cl + ml; y = ct + mt; }
    }
    if (pcs.clipPath && /^inset\(\s*(?:50|100)%/i.test(pcs.clipPath)) return null;
    if (pcs.maxHeight === "0px" || pcs.maxWidth === "0px") return null;
    /* transform on the pseudo (translate(-50%,-50%), rotate, scale) */
    const m = parseMatrix(pcs.transform); let W2 = W, H2 = H, tr = null;
    if (m) {
      const sxs = Math.hypot(m.a, m.b), sys = Math.hypot(m.c, m.d), rot = Math.atan2(m.b, m.a) * 180 / Math.PI;
      const cx0 = x + W / 2 + m.e, cy0 = y + H / 2 + m.f;
      if (Math.abs(rot) < 0.5) { W2 = W * sxs; H2 = H * sys; } else tr = { matrix: pcs.transform, rotation: r2(rot), scaleX: r2(sxs), scaleY: r2(sys) };
      x = cx0 - W2 / 2; y = cy0 - H2 / 2;
    }
    if (W2 < 0.5 || H2 < 0.5) return null;
    const bounds = { x: P(x + view.scrollX - org.x), y: P(y + view.scrollY - org.y), width: P(W2), height: P(H2) };
    ctx.seen++;
    if (url) {
      if (!/^data:/.test(url)) ctx.urls.add(url);
      return { id: "", type: "image", tag: which, idAttribute: "", className: "", name: which, pseudo: which, bounds, text: "",
        asset: { kind: "image", url, alt: "", naturalWidth: 0, naturalHeight: 0 }, style: styleOf(pcs, ctx, W2, H2), transform: tr, children: [] };
    }
    if (!hasBox && text) return simpleText(text, { x, y, w: W2, h: H2 }, org, view, pcs, { pseudo: which, transform: tr }, ctx);
    const node = { id: "", type: "container", tag: which, idAttribute: "", className: "", name: which, pseudo: which, bounds, text: "",
      asset: null, style: styleOf(pcs, ctx, W2, H2), transform: tr, children: [] };
    if (text) {
      const lineH = Math.min(lh, Math.max(0, H - padH)) || lh;
      const ty = y + pt + bt + Math.max(0, (H - padH - lineH) / 2);
      node.children.push(simpleText(text, { x: x + pl + bl, y: ty, w: Math.max(0, W - padW), h: lineH },
        { x: x + view.scrollX, y: y + view.scrollY }, view, pcs, { pseudo: which }, ctx));
      ctx.seen++;
    }
    return node;
  }

  /* list markers (bullets / numbers) */
  const roman = n => { const m = [[1000,"m"],[900,"cm"],[500,"d"],[400,"cd"],[100,"c"],[90,"xc"],[50,"l"],[40,"xl"],[10,"x"],[9,"ix"],[5,"v"],[4,"iv"],[1,"i"]]; let s = ""; for (const [v, c] of m) while (n >= v) { s += c; n -= v; } return s; };
  const alpha = n => { let s = ""; while (n > 0) { n--; s = String.fromCharCode(97 + n % 26) + s; n = Math.floor(n / 26); } return s; };
  function markerNode(el, cs, r, org, ctx, view) {
    if (!r || cs.display !== "list-item" || cs.listStylePosition === "inside") return null;
    const t = cs.listStyleType; if (!t || t === "none") return null;
    let n = 1;
    const par = el.parentElement;
    if (par) {
      const start = par.tagName === "OL" ? parseInt(par.getAttribute("start") || "1", 10) : 1;
      n = Number.isFinite(start) ? start : 1;
      for (const s of par.children) { if (s === el) break; if (view.getComputedStyle(s).display === "list-item") n++; }
    }
    let txt;
    if (t === "disc") txt = "•"; else if (t === "circle") txt = "◦"; else if (t === "square") txt = "▪";
    else if (t === "decimal" || t === "decimal-leading-zero") txt = (t === "decimal" ? n : String(n).padStart(2, "0")) + ".";
    else if (t === "lower-alpha" || t === "lower-latin") txt = alpha(n) + ".";
    else if (t === "upper-alpha" || t === "upper-latin") txt = alpha(n).toUpperCase() + ".";
    else if (t === "lower-roman") txt = roman(n) + "."; else if (t === "upper-roman") txt = roman(n).toUpperCase() + ".";
    else return null;
    const fl = firstLine(el, view) || { left: r.left, top: r.top, height: num(cs.fontSize) * 1.2 };
    const fs = num(cs.fontSize), w = measure(txt, cs), lh = cs.lineHeight === "normal" ? fs * 1.2 : num(cs.lineHeight);
    ctx.seen++;
    return simpleText(txt, { x: fl.left - w - fs * 0.4, y: fl.top + Math.max(0, (fl.height - lh) / 2), w, h: lh }, org, view, cs, { marker: true });
  }

  /* form controls render their value via the UA shadow tree — emit it as text */
  function controlChildren(el, tag, cs, r, org, ctx, view) {
    const out = [];
    const bl = num(cs.borderLeftWidth), bt = num(cs.borderTopWidth), br = num(cs.borderRightWidth), bb = num(cs.borderBottomWidth);
    const pl = num(cs.paddingLeft), pt = num(cs.paddingTop), pr = num(cs.paddingRight), pb = num(cs.paddingBottom);
    const box = { x: r.left + bl + pl, y: r.top + bt + pt, w: Math.max(0, r.width - bl - br - pl - pr), h: Math.max(0, r.height - bt - bb - pt - pb) };
    let value = "", ph = false;
    if (tag === "select") { const o = el.selectedOptions && el.selectedOptions[0]; value = o ? tidy(o.textContent) : ""; }
    else if (tag === "textarea") { value = el.value; if (!value) { value = el.placeholder || ""; ph = true; } }
    else {
      const type = (el.type || "text").toLowerCase();
      if (/^(button|submit|reset)$/.test(type)) value = el.value || "";
      else if (/^(checkbox|radio|range|color|file|image|hidden)$/.test(type)) value = "";
      else { value = el.value; if (type === "password" && value) value = "•".repeat(value.length); if (!value) { value = el.placeholder || ""; ph = true; } }
    }
    if (!value) return out;
    let scs = cs;
    if (ph) { try { scs = view.getComputedStyle(el, "::placeholder"); } catch (_) { scs = cs; } }
    const t = simpleText(value, box, { x: r.left + view.scrollX, y: r.top + view.scrollY }, view, cs, { control: true, placeholder: ph });
    t.style.color = normColor(scs.color) || normColor(cs.color);
    t.style.verticalAlign = tag === "textarea" ? "top" : "middle";
    t.style.whiteSpace = tag === "textarea" ? "pre-wrap" : "nowrap";
    if (tag === "select") t.style.textAlign = "left";
    ctx.seen++; out.push(t); return out;
  }

  /* inline SVG with computed paint inlined, <use> / gradients / clip-paths resolved */
  const SVG_SHAPES = new Set(["path","circle","ellipse","rect","line","polyline","polygon","text","tspan","textPath","use"]);
  const kebab = s => s.replace(/[A-Z]/g, m => "-" + m.toLowerCase());
  function svgOverflowUnion(svg, cs, r) {
    const ovVisible = /visible/i.test(cs.overflowX) || /visible/i.test(cs.overflowY) || /visible/i.test(svg.getAttribute("overflow") || "");
    if (!ovVisible || r.width < 1 || r.height < 1) return null;
    let L = r.left, T = r.top, R = r.right, B = r.bottom;
    for (const kid of svg.querySelectorAll("path,rect,circle,ellipse,line,polyline,polygon,text,tspan,use,g")) {
      const kr = kid.getBoundingClientRect();
      if (kr.width <= 0 && kr.height <= 0) continue;
      L = Math.min(L, kr.left); T = Math.min(T, kr.top);
      R = Math.max(R, kr.right); B = Math.max(B, kr.bottom);
    }
    if (L >= r.left - 1 && T >= r.top - 1 && R <= r.right + 1 && B <= r.bottom + 1) return null;
    L = Math.max(L - 2, r.left - 600); T = Math.max(T - 2, r.top - 600);
    R = Math.min(R + 2, r.right + 600); B = Math.min(B + 2, r.bottom + 600);
    return { left: L, top: T, right: R, bottom: B, width: R - L, height: B - T };
  }
  function svgMarkup(svg, view, unionRect) {
    const clone = svg.cloneNode(true);
    clone.setAttribute("xmlns", SVG_NS); clone.setAttribute("xmlns:xlink", "http://www.w3.org/1999/xlink");
    const r = svg.getBoundingClientRect();
    let vb = [0, 0, Math.max(1, r.width), Math.max(1, r.height)];
    const rawVb = clone.getAttribute("viewBox");
    if (rawVb) {
      const parts = rawVb.trim().split(/[\s,]+/).map(Number);
      if (parts.length === 4 && parts.every(Number.isFinite) && parts[2] > 0 && parts[3] > 0) vb = parts;
    } else {
      try { const b = svg.getBBox(); if (b.width > 0 && b.height > 0) vb = [b.x, b.y, b.width, b.height]; } catch (_) {}
      clone.setAttribute("viewBox", `${vb[0]} ${vb[1]} ${vb[2]} ${vb[3]}`);
    }
    if (unionRect && r.width > 0 && r.height > 0) {
      const sx = vb[2] / r.width, sy = vb[3] / r.height;
      const nVbX = r2(vb[0] + (unionRect.left - r.left) * sx);
      const nVbY = r2(vb[1] + (unionRect.top - r.top) * sy);
      const nVbW = r2(unionRect.width * sx);
      const nVbH = r2(unionRect.height * sy);
      clone.setAttribute("viewBox", `${nVbX} ${nVbY} ${nVbW} ${nVbH}`);
      clone.setAttribute("width", r2(unionRect.width));
      clone.setAttribute("height", r2(unionRect.height));
    } else {
      if (!clone.getAttribute("width") || /%/.test(clone.getAttribute("width"))) clone.setAttribute("width", r2(r.width));
      if (!clone.getAttribute("height") || /%/.test(clone.getAttribute("height"))) clone.setAttribute("height", r2(r.height));
    }
    const src = [svg, ...svg.querySelectorAll("*")], dst = [clone, ...clone.querySelectorAll("*")];
    const paint = ["fill","stroke","strokeWidth","strokeLinecap","strokeLinejoin","strokeDasharray","strokeDashoffset","strokeMiterlimit","fillOpacity","strokeOpacity","fillRule","clipRule","opacity","fontFamily","fontSize","fontWeight","fontStyle","letterSpacing","textAnchor","dominantBaseline"];
    const rootCs = view.getComputedStyle(svg);
    const rootColor = normColor(rootCs.color) || rootCs.color || "#000000";
    for (let i = 0; i < src.length; i++) {
      const s = src[i], d = dst[i]; if (!d) continue;
      const cs = view.getComputedStyle(s), name = s.tagName;
      if (name === "stop") { d.setAttribute("stop-color", normColor(cs.stopColor) || cs.stopColor); d.setAttribute("stop-opacity", cs.stopOpacity); continue; }
      if (i === 0) { d.style.setProperty("color", rootColor); d.setAttribute("color", rootColor); continue; }
      if (SVG_SHAPES.has(name)) {
        for (const p of paint) {
          let v = cs[p];
          if (v === "currentcolor" || v === "currentColor") v = normColor(cs.color) || rootColor;
          else if ((p === "fill" || p === "stroke") && v && v !== "none" && !/^url\(/.test(v)) v = normColor(v) || v;
          if (v && v !== "normal") d.style.setProperty(kebab(p), v);
        }
      } else if (cs.opacity !== "1") d.style.setProperty("opacity", cs.opacity);
      if (cs.display === "none") d.style.setProperty("display", "none");
      for (const a of [...d.attributes]) if (/^on/i.test(a.name)) d.removeAttribute(a.name);
    }
    clone.querySelectorAll("script").forEach(n => n.remove());
    /* pull in referenced defs/symbols that live outside this <svg> & resolve currentColor */
    let defs = null;
    for (let round = 0; round < 3; round++) {
      const html = new XMLSerializer().serializeToString(clone);
      const ids = new Set(); let m; const re = /url\(\s*['"]?#([^)'"\s]+)|(?:xlink:)?href="#([^"]+)"/g;
      while ((m = re.exec(html))) ids.add(m[1] || m[2]);
      let added = false;
      for (const id of ids) {
        let have = false; try { have = !!clone.querySelector(`[id="${CSS.escape(id)}"]`); } catch (_) {}
        if (have) continue;
        const ref = svg.ownerDocument.getElementById(id); if (!ref) continue;
        if (!defs) { defs = document.createElementNS(SVG_NS, "defs"); clone.insertBefore(defs, clone.firstChild); }
        const rc = ref.cloneNode(true);
        rc.querySelectorAll("*").forEach(k => {
          const fl = k.getAttribute("fill"), st = k.getAttribute("stroke");
          if (fl === "currentColor") k.setAttribute("fill", rootColor);
          if (st === "currentColor") k.setAttribute("stroke", rootColor);
        });
        defs.appendChild(rc); added = true;
      }
      if (!added) break;
    }
    /* inline <use href="#..."> referencing <symbol> or <g> directly so Figma SVG importer never drops icons */
    for (let pass = 0; pass < 2; pass++) {
      const uses = [...clone.querySelectorAll("use")];
      if (!uses.length) break;
      let expanded = false;
      for (const u of uses) {
        const href = u.getAttribute("href") || u.getAttribute("xlink:href") || "";
        if (!href.startsWith("#")) continue;
        const tid = href.slice(1);
        let sym = null;
        try { sym = clone.querySelector(`[id="${CSS.escape(tid)}"]`); } catch (_) {}
        if (!sym) sym = svg.ownerDocument.getElementById(tid);
        if (!sym) continue;
        const g = document.createElementNS(SVG_NS, "g");
        for (const a of [...u.attributes]) {
          if (a.name !== "href" && a.name !== "xlink:href" && a.name !== "width" && a.name !== "height" && a.name !== "x" && a.name !== "y") {
            g.setAttribute(a.name, a.value);
          }
        }
        const ux = num(u.getAttribute("x")), uy = num(u.getAttribute("y"));
        const uw = num(u.getAttribute("width")), uh = num(u.getAttribute("height"));
        const vb = (sym.getAttribute && sym.getAttribute("viewBox") || "").trim().split(/[\s,]+/).map(Number);
        const trParts = [];
        if (ux || uy) trParts.push(`translate(${ux}, ${uy})`);
        if (vb.length === 4 && vb[2] > 0 && vb[3] > 0 && uw > 0 && uh > 0) {
          trParts.push(`scale(${r2(uw / vb[2])}, ${r2(uh / vb[3])})`);
          if (vb[0] || vb[1]) trParts.push(`translate(${-vb[0]}, ${-vb[1]})`);
        }
        const origTr = u.getAttribute("transform");
        if (origTr) trParts.unshift(origTr);
        if (trParts.length) g.setAttribute("transform", trParts.join(" "));
        for (const kid of [...sym.childNodes]) {
          if (kid.nodeType === 1) {
            const c = kid.cloneNode(true);
            if (c.getAttribute("fill") === "currentColor") c.setAttribute("fill", rootColor);
            if (c.getAttribute("stroke") === "currentColor") c.setAttribute("stroke", rootColor);
            g.appendChild(c);
          }
        }
        if (u.parentNode) { u.parentNode.replaceChild(g, u); expanded = true; }
      }
      if (!expanded) break;
    }
    return new XMLSerializer().serializeToString(clone);
  }

  const stackSort = nodes => nodes.map((n, i) => ({ n, i })).sort((a, b) => {
    const za = a.n.style && a.n.style.zIndex != null ? a.n.style.zIndex : 0;
    const zb = b.n.style && b.n.style.zIndex != null ? b.n.style.zIndex : 0;
    return za - zb || a.i - b.i;
  }).map(x => x.n);

  function childNodesOf(el) {
    if (el.tagName === "SLOT" && el.assignedNodes) { const a = el.assignedNodes({ flatten: true }); if (a.length) return a; }
    if (el.shadowRoot) return [...el.shadowRoot.childNodes];
    return [...el.childNodes];
  }
  function kidsOf(el, cs, r, org, depth, ctx, view) {
    const out = [];
    const mk = markerNode(el, cs, r, org, ctx, view); if (mk) out.push(mk);
    const b = pseudoNode(el, "::before", cs, r, org, ctx, view); if (b) out.push(b);
    for (const n of childNodesOf(el)) {
      if (ctx.seen >= ctx.max) break;
      if (n.nodeType === 3) { const ts = textNode(n, el, cs, org, ctx, view); if (ts) out.push(...ts); }
      else if (n.nodeType === 1) out.push(...build(n, org, depth + 1, ctx));
    }
    const a = pseudoNode(el, "::after", cs, r, org, ctx, view); if (a) out.push(a);
    return out;
  }

  /* the main element builder: returns 0..n nodes (display:contents / invisible wrappers are flattened) */
  function build(el, org, depth, ctx) {
    if (!el || el.nodeType !== 1) return [];
    const tU = el.tagName.toUpperCase();
    if (SKIP.has(tU) || el.id === "cs-host") return [];
    if (ctx.seen >= ctx.max || depth > MAX_DEPTH) return [];
    const view = el.ownerDocument.defaultView || window;
    const cs = view.getComputedStyle(el);
    if (cs.display === "none") return [];
    if (cs.display === "contents" || tU === "PICTURE") return kidsOf(el, cs, null, org, depth, ctx, view);
    const tag = el.tagName.toLowerCase();
    const isSvgRoot = el.namespaceURI === SVG_NS && tag === "svg";
    if (el.namespaceURI === SVG_NS && !isSvgRoot) return [];
    if (parseFloat(cs.opacity) <= 0.005 || cs.maxHeight === "0px" || cs.maxWidth === "0px") return [];
    // Skip visually hidden screen-reader accessibility traps (Framer badge copy, Tailwind .sr-only)
    if (cs.clip && /^rect\(\s*0(?:px)?\s*,\s*0(?:px)?\s*,\s*0(?:px)?\s*,\s*0(?:px)?\s*\)/i.test(cs.clip)) return [];
    if (cs.clipPath && /^inset\(\s*(?:50|100)%/i.test(cs.clipPath)) return [];
    const r = el.getBoundingClientRect();
    const isSvgOv = isSvgRoot ? svgOverflowUnion(el, cs, r) : null;
    const visRect = isSvgOv || r;
    if (ctx.viewBounds && (visRect.bottom < -40 || visRect.top > ctx.viewBounds.h + 40 || visRect.right < -40 || visRect.left > ctx.viewBounds.w + 40)) {
      if (el !== document.body && el !== document.documentElement) return [];
    }
    const clips = /hidden|clip/.test(cs.overflowX) || /hidden|clip/.test(cs.overflowY);
    if ((visRect.width <= 1.5 && visRect.height <= 1.5 && clips) || (el.classList && el.classList.contains("sr-only"))) return [];
    const hidden = cs.visibility !== "visible", tiny = visRect.width < 0.5 && visRect.height < 0.5;
    if (hidden || tiny) { if (isSvgRoot || REPLACED.has(tag)) return []; return kidsOf(el, cs, null, org, depth, ctx, view); }

    const sx = view.scrollX, sy = view.scrollY;
    const abs = { x: visRect.left + sx, y: visRect.top + sy };
    let bx = abs.x, by = abs.y, bw = visRect.width, bh = visRect.height, transform = null, elScale = ctx._curScale || 1;
    const parentRot = ctx._rotParent;
    const m = parseMatrix(cs.transform);
    let ownRot = 0;
    if (m) {
      ownRot = Math.atan2(m.b, m.a) * 180 / Math.PI;
      const msx = Math.hypot(m.a, m.b), msy = Math.hypot(m.c, m.d);
      if (Math.abs(msx - 1) > 0.02 && Math.abs(ownRot) < 0.5) elScale = msx;
      if (Math.abs(ownRot) >= 0.5) {
        transform = { matrix: cs.transform, rotation: r2(ownRot), scaleX: r2(msx), scaleY: r2(msy), translateX: P(m.e), translateY: P(m.f) };
        if (typeof el.offsetWidth === "number" && el.offsetWidth > 0 && !isSvgOv) {
          bw = el.offsetWidth * elScale; bh = el.offsetHeight * elScale;
          bx = abs.x + r.width / 2 - bw / 2; by = abs.y + r.height / 2 - bh / 2;
        }
      }
    } else if (!parentRot && typeof el.offsetWidth === "number" && el.offsetWidth > 4 && r.width > 4 && Math.abs(r.width / el.offsetWidth - 1) > 0.03) {
      elScale = r.width / el.offsetWidth;
    }
    // Inverse-rotate child center & recover unrotated offsetWidth/Height when inside a rotated card!
    let nextRotParent = parentRot;
    if (parentRot && Math.abs(parentRot.deg) >= 0.5 && cs.position !== "fixed") {
      if (typeof el.offsetWidth === "number" && el.offsetWidth > 0 && typeof el.offsetHeight === "number" && el.offsetHeight > 0 && !isSvgOv) {
        bw = el.offsetWidth * parentRot.scale;
        bh = el.offsetHeight * parentRot.scale;
      }
      const ccx = abs.x + visRect.width / 2, ccy = abs.y + visRect.height / 2;
      const vx = ccx - parentRot.cx, vy = ccy - parentRot.cy;
      const prRad = (parentRot.deg * Math.PI) / 180;
      const cos = Math.cos(prRad), sin = Math.sin(prRad);
      const localCx = parentRot.uw / 2 + (vx * cos + vy * sin);
      const localCy = parentRot.uh / 2 + (-vx * sin + vy * cos);
      bx = parentRot.bx + localCx - bw / 2;
      by = parentRot.by + localCy - bh / 2;
      if (Math.abs(ownRot) >= 0.5) {
        nextRotParent = { deg: parentRot.deg + ownRot, scale: elScale, cx: ccx, cy: ccy, uw: bw, uh: bh, bx, by };
      }
    } else if (Math.abs(ownRot) >= 0.5) {
      nextRotParent = { deg: ownRot, scale: elScale, cx: bx + bw / 2, cy: by + bh / 2, uw: bw, uh: bh, bx, by };
    }
    let type = "container";
    if (isSvgRoot) type = "svg"; else if (tag === "img") type = "image"; else if (tag === "video") type = "video";
    else if (tag === "canvas") type = "canvas"; else if (tag === "iframe") type = "iframe";
    else if (tag === "input" || tag === "textarea" || tag === "select") type = "input";
    const attrs = {};
    for (const a of ["href", "role", "type", "placeholder", "target", "title"]) { const v = el.getAttribute(a); if (v) attrs[a] = v.slice(0, 300); }
    ctx._curEl = el;
    const prevScale = ctx._curScale || 1;
    ctx._curScale = elScale;
    const nodeStyle = styleOf(cs, ctx, bw, bh, elScale);
    ctx._curEl = null;
    // Fixed overlays inside deep clipped ancestors get hoisted relative to root so they are never invisible!
    const isHoistedFixed = cs.position === "fixed" && depth > 1 && ctx.fixedOut && el !== document.body;
    const targetOrg = isHoistedFixed ? (ctx.rootOrg || { x: 0, y: 0 }) : org;
    const node = {
      id: "", type, tag, idAttribute: el.id || "", className: (el.getAttribute("class") || "").slice(0, 200),
      name: el.getAttribute("aria-label") || el.getAttribute("alt") || el.getAttribute("title") || el.getAttribute("data-testid") || el.id || tag,
      bounds: { x: P(bx - targetOrg.x), y: P(by - targetOrg.y), width: P(bw), height: P(bh) },
      text: "", asset: null, style: nodeStyle, transform, children: []
    };
    if (Object.keys(attrs).length) node.attrs = attrs;
    if (ctx.liveEls) ctx.liveEls.add(el);
    ctx.seen++;
    if (ctx.ancSet.has(el)) ctx.ancNodes.add(node);
    if (ctx.watch.size) {
      if (ctx.watch.has(el)) { ctx.nodeOf.set(el, node); ctx.ipC.set(el, contentPoint(ctx.watch.get(el).en, r)); }
      const pw = el.parentElement && ctx.watch.get(el.parentElement);
      if (pw) { const pt = contentPoint(pw.en, r); ctx.meta.set(node, { key: textKey(el), cx: pt.x, cy: pt.y }); }
    }
    const childOrg = { x: bx, y: by };
    const prevRotParent = ctx._rotParent;
    ctx._rotParent = isHoistedFixed ? null : nextRotParent;

    const finishNode = () => {
      ctx._curScale = prevScale;
      ctx._rotParent = prevRotParent;
      if (isHoistedFixed) { ctx.fixedOut.push(node); return []; }
      return [node];
    };
    // Mask-image icons/shapes (prevents solid black squares on Framer arrows & masked logos!)
    if (!isSvgRoot && nodeStyle.maskImage && !el.childElementCount && !tidy(el.textContent)) {
      const mMatch = nodeStyle.maskImage.match(/url\(\s*(['"]?)(.*?)\1\s*\)/);
      if (mMatch && mMatch[2] && nodeStyle.backgroundColor) {
        ctx.maskJobs.push({ node, url: mMatch[2], color: nodeStyle.backgroundColor, w: bw, h: bh });
      }
      nodeStyle.backgroundColor = null;
    }
    if (isSvgRoot) {
      let markup = null; try { markup = svgMarkup(el, view, isSvgOv); } catch (_) {}
      node.asset = { kind: "svg", markup };
      return finishNode();
    }
    if (tag === "img") {
      const src = el.currentSrc || el.src || "";
      node.asset = { kind: "image", url: src || null, alt: el.alt || "", naturalWidth: el.naturalWidth || 0, naturalHeight: el.naturalHeight || 0 };
      if (src && !/^data:/.test(src)) ctx.urls.add(src);
      return finishNode();
    }
    if (tag === "canvas") {
      let url = ctx.canvasShots && ctx.canvasShots.get(el);
      if (!url) { try { url = el.toDataURL("image/png"); } catch (_) {} }
      node.asset = { kind: "image", url: url || null, alt: url ? "" : "canvas (tainted)", naturalWidth: el.width, naturalHeight: el.height };
      return finishNode();
    }
    if (tag === "video") {
      let url = null;
      try {
        if (el.videoWidth && el.readyState >= 2) {
          const c = document.createElement("canvas"), k = Math.min(1, 1280 / el.videoWidth);
          c.width = Math.round(el.videoWidth * k); c.height = Math.round(el.videoHeight * k);
          c.getContext("2d").drawImage(el, 0, 0, c.width, c.height); url = c.toDataURL("image/jpeg", 0.85);
        }
      } catch (_) {}
      if (!url && el.poster) { url = el.poster; ctx.urls.add(url); }
      node.asset = { kind: "image", url, alt: "video", naturalWidth: el.videoWidth || 0, naturalHeight: el.videoHeight || 0 };
      return finishNode();
    }
    if (tag === "iframe") {
      let doc = null; try { doc = el.contentDocument; } catch (_) {}
      if (doc && doc.body) {
        const dv = doc.defaultView;
        const bgc = normColor(dv.getComputedStyle(doc.body).backgroundColor) || normColor(dv.getComputedStyle(doc.documentElement).backgroundColor);
        if (bgc && !node.style.backgroundColor) node.style.backgroundColor = bgc;
        node.style.clip = true;
        node.children = build(doc.body, { x: 0, y: 0 }, depth + 1, ctx);
      } else { node.name = "iframe: " + (el.src || el.getAttribute("src") || "(cross-origin)"); node.crossOrigin = true; }
      return finishNode();
    }
    if (type === "input") {
      const it = (el.type || "").toLowerCase();
      if (it === "checkbox" || it === "radio") node.control = { kind: it, checked: !!el.checked, accent: normColor(cs.accentColor) };
      else if (it === "range") node.control = { kind: it, value: el.value, min: el.min, max: el.max };
      node.children = controlChildren(el, tag, cs, r, childOrg, ctx, view);
      return finishNode();
    }
    if (tag === "object" || tag === "embed") return finishNode();

    node.children = stackSort(kidsOf(el, cs, r, childOrg, depth, ctx, view));
    return finishNode();
  }

  /* ───────────────────────── capture (final pass) ───────────────────────── */
  function fit(node, ctx, isRoot) {
    let mr = 0, mb = 0;
    for (const c of node.children) { fit(c, ctx, false); mr = Math.max(mr, c.bounds.x + c.bounds.width); mb = Math.max(mb, c.bounds.y + c.bounds.height); }
    if (isRoot || ctx.ancNodes.has(node)) { node.bounds.width = Math.max(node.bounds.width, r2(mr)); node.bounds.height = Math.max(node.bounds.height, r2(mb)); }
  }
  function finalize(root) {
    let i = 0; const st = { elements: 0, text: 0, images: 0, svg: 0 };
    (function walk(n) {
      n.id = n === root ? "document-root" : `node-${++i}`;
      st.elements++;
      if (n.type === "text") st.text++;
      if (n.type === "image" || n.type === "video" || n.type === "canvas") st.images++;
      if (n.type === "svg") st.svg++;
      if (n.style && n.style.backgroundLayers) for (const L of n.style.backgroundLayers) if (L.kind === "image") st.images++;
      n.children.forEach(walk);
    })(root);
    return st;
  }

  async function makeCapture(entries, harvests, restoreFns) {
    const ctx = newCtx(MAX_NODES);
    for (const h of harvests) if (h.ip && h.ip.isConnected) ctx.watch.set(h.ip, h);
    ctx.ancSet.add(document.body); ctx.ancSet.add(document.documentElement);
    for (const en of entries) goto(en, 0, 0);
    const viewOnly = !($("autoscroll") ? $("autoscroll").checked : captureMode !== "viewport");
    if (!viewOnly) {
      for (const en of entries) goto(en, 0, 0);
      const undo = expandScrollers(entries, ctx.ancSet, ctx.origClip); restoreFns.push(undo);
    }
    hideHost(true);
    await settle(viewOnly ? 80 : 260, viewOnly ? 300 : 1000);
    // Keep scroll-triggered sections & links visible + unblurred if an animation library faded/blurred them out on scroll up
    for (const el of document.querySelectorAll("section,article,div,header,footer,main,a,button,h1,h2,h3,p,img")) {
      const cs = getComputedStyle(el);
      const needsOpacity = revealedEls.has(el) && parseFloat(cs.opacity) < 0.05;
      const needsUnblur = unblurredEls.has(el) && cs.filter && /blur/i.test(cs.filter);
      if (needsOpacity || needsUnblur) {
        const prev = el.getAttribute("style");
        if (needsOpacity) el.style.setProperty("opacity", "1", "important");
        if (needsUnblur) el.style.setProperty("filter", "none", "important");
        restoreFns.push(() => { if (prev === null) el.removeAttribute("style"); else el.setAttribute("style", prev); });
      }
    }
    await waitAssets();
    // Nudge cursor-reactive & WebGL/2D canvases cleanly inside RAF before buffer swaps clear
    const canvases = [...document.querySelectorAll("canvas")];
    if (canvases.length) {
      for (const cv of canvases) {
        const cr = cv.getBoundingClientRect();
        if (cr.width > 4 && cr.height > 4) {
          const cx = cr.left + cr.width * 0.55, cy = cr.top + cr.height * 0.45;
          try {
            window.dispatchEvent(new PointerEvent("pointermove", { clientX: cx, clientY: cy, bubbles: true }));
            cv.dispatchEvent(new MouseEvent("mousemove", { clientX: cx, clientY: cy, bubbles: true }));
          } catch (_) {}
        }
      }
      await new Promise(res => requestAnimationFrame(() => requestAnimationFrame(() => {
        for (const cv of canvases) {
          try {
            const shot = cv.toDataURL("image/png");
            if (shot && shot.length > 100) ctx.canvasShots.set(cv, shot);
          } catch (_) {}
        }
        res();
      })));
    } else {
      await new Promise(res => requestAnimationFrame(res));
    }
    const body = document.body, html = document.documentElement;
    const baseViewX = viewOnly ? window.scrollX : 0;
    const baseViewY = viewOnly ? window.scrollY : 0;
    ctx.rootOrg = { x: baseViewX, y: baseViewY };
    ctx.fixedOut = [];
    ctx.viewBounds = viewOnly ? { w: innerWidth, h: innerHeight } : null;
    const bn = build(body, { x: baseViewX, y: baseViewY }, 1, ctx);
    if (ctx.fixedOut.length) bn.push(...stackSort(ctx.fixedOut));
    // Resolve CSS mask-image icons as crisp tinted PNG assets
    if (ctx.maskJobs.length) {
      const allowProxy = !!($("gmproxy") && $("gmproxy").checked);
      await Promise.all(ctx.maskJobs.map(async j => {
        try {
          const blob = /^data:/i.test(j.url) ? await (await fetch(j.url)).blob() : await fetchBlob(j.url, allowProxy);
          const bmp = await createImageBitmap(blob);
          const dpi = Math.max(2, S || 1);
          const cw = Math.max(4, Math.ceil((j.w / S) * dpi)), ch = Math.max(4, Math.ceil((j.h / S) * dpi));
          const c = document.createElement("canvas"); c.width = cw; c.height = ch;
          const cx = c.getContext("2d");
          if (cx) {
            cx.drawImage(bmp, 0, 0, cw, ch);
            cx.globalCompositeOperation = "source-in";
            cx.fillStyle = j.color;
            cx.fillRect(0, 0, cw, ch);
            j.node.type = "image";
            j.node.asset = { kind: "image", url: c.toDataURL("image/png"), alt: "masked icon", naturalWidth: cw, naturalHeight: ch };
            j.node.style.objectFit = "contain";
          }
          bmp.close();
        } catch (_) {}
      }));
    }
    const bcs = getComputedStyle(body), hcs = getComputedStyle(html);
    const docW = Math.max(html.clientWidth || innerWidth, innerWidth);
    const docH = viewOnly ? innerHeight : Math.max(html.scrollHeight, body.scrollHeight, html.offsetHeight, body.offsetHeight);
    const dark = /dark/.test(hcs.colorScheme || "") && !/light/.test(hcs.colorScheme || "");
    const root = {
      id: "document-root", type: "container", tag: "html", idAttribute: "", className: "", name: document.title || "Website page",
      bounds: { x: 0, y: 0, width: P(docW), height: P(docH) }, text: "", asset: null,
      style: { display: "block", position: "static", backgroundColor: normColor(bcs.backgroundColor) || normColor(hcs.backgroundColor) || (dark ? "rgb(18, 18, 18)" : "rgb(255, 255, 255)"), backgroundLayers: [], opacity: 1, clip: true },
      children: bn
    };
    /* merge ONLY rows that were genuinely unmounted from the DOM by virtualization */
    let recovered = 0;
    for (const [ip, h] of ctx.watch) {
      const ipNode = ctx.nodeOf.get(ip), ipC = ctx.ipC.get(ip); if (!ipNode || !ipC) continue;
      const finals = new Map(), hv = new Map();
      for (const c of ipNode.children) { const mt = ctx.meta.get(c); if (mt) { if (!finals.has(mt.key)) finals.set(mt.key, []); finals.get(mt.key).push(mt); } }
      for (const it of h.items) {
        if (it.el && (it.el.isConnected || ctx.liveEls.has(it.el))) continue;
        if (!hv.has(it.key)) hv.set(it.key, []); hv.get(it.key).push(it);
      }
      let added = 0;
      for (const [key, list] of hv) {
        const used = new Set();
        for (const f of finals.get(key) || []) {
          let best = -1, bd = Infinity;
          list.forEach((it, i) => { if (used.has(i)) return; const d = Math.abs(it.cy - f.cy); if (d < bd) { bd = d; best = i; } });
          if (best >= 0) used.add(best);
        }
        list.forEach((it, i) => {
          if (used.has(i)) return;
          it.node.bounds.x = P(it.cx - ipC.x); it.node.bounds.y = P(it.cy - ipC.y);
          ipNode.children.push(it.node); added++;
        });
      }
      if (added) { ipNode.children.sort((a, b) => a.bounds.y - b.bounds.y || a.bounds.x - b.bounds.x); recovered += added; }
    }
    fit(root, ctx, true);
    root.bounds.width = P(docW);
    root.bounds.height = viewOnly ? P(docH) : Math.max(root.bounds.height, P(docH));
    const stats = finalize(root);
    return { root, ctx, stats, recovered };
  }

  /* ───────────────────────── image embedding ───────────────────────── */
  const MIME = { png: "image/png", jpg: "image/jpeg", jpeg: "image/jpeg", gif: "image/gif", webp: "image/webp", svg: "image/svg+xml", avif: "image/avif", ico: "image/x-icon", bmp: "image/bmp" };
  const blobToDataUri = b => new Promise((res, rej) => { const f = new FileReader(); f.onload = () => res(f.result); f.onerror = () => rej(f.error); f.readAsDataURL(b); });
  const gmBlob = url => new Promise((res, rej) => {
    if (typeof GM_xmlhttpRequest !== "function") return rej(new Error("no GM"));
    GM_xmlhttpRequest({ method: "GET", url, responseType: "blob", timeout: IMG_TIMEOUT, headers: { Accept: "image/*,*/*;q=0.8", Referer: location.href },
      onload: r => (r.status >= 200 && r.status < 300 && r.response) ? res(r.response) : rej(new Error("HTTP " + r.status)),
      onerror: () => rej(new Error("network")), ontimeout: () => rej(new Error("timeout")) });
  });
  async function fetchBlob(url, allowGmProxy) {
    const ctl = new AbortController(), t = setTimeout(() => ctl.abort(), IMG_TIMEOUT);
    try {
      const r = await fetch(url, { mode: "cors", credentials: "omit", signal: ctl.signal });
      if (r.ok) return await r.blob();
      throw new Error("HTTP " + r.status);
    } catch (corsErr) {
      if (allowGmProxy) return await gmBlob(url);
      throw corsErr;
    } finally {
      clearTimeout(t);
    }
  }
  async function transcodeToFigmaDataUri(blob, mime) {
    if (!/image\/(webp|avif|bmp|x-icon|vnd\.microsoft\.icon)/i.test(mime)) return null;
    try {
      const bmp = await createImageBitmap(blob);
      const w = Math.max(1, Math.min(2048, bmp.width));
      const h = Math.max(1, Math.min(2048, bmp.height));
      const c = document.createElement("canvas");
      c.width = w; c.height = h;
      const cx = c.getContext("2d");
      if (!cx) return null;
      cx.drawImage(bmp, 0, 0, w, h);
      bmp.close();
      const pngUri = c.toDataURL("image/png");
      if (pngUri.length > 900000) {
        return { dataUri: c.toDataURL("image/jpeg", 0.9), mime: "image/jpeg" };
      }
      return { dataUri: pngUri, mime: "image/png" };
    } catch (_) {
      return null;
    }
  }
  async function fetchAsset(url, allowGmProxy) {
    const blob = await fetchBlob(url, allowGmProxy);
    if (blob.size > IMG_MAX) throw new Error("too large (" + Math.round(blob.size / 1048576) + " MB)");
    let mime = blob.type;
    if (!/^image\//.test(mime)) { const ext = (url.split("?")[0].split("#")[0].split(".").pop() || "").toLowerCase(); mime = MIME[ext] || mime || "application/octet-stream"; }
    const transcoded = await transcodeToFigmaDataUri(blob, mime);
    if (transcoded) {
      return { dataUri: transcoded.dataUri, mime: transcoded.mime, bytes: transcoded.dataUri.length };
    }
    let uri = await blobToDataUri(blob);
    uri = uri.replace(/^data:[^;,]*/, "data:" + mime);
    return { dataUri: uri, mime, bytes: blob.size };
  }
  async function inlineAssets(urls, allowGmProxy) {
    const list = [...urls], out = {}; let i = 0, done = 0;
    const worker = async () => {
      while (i < list.length) {
        checkCancel();
        const u = list[i++];
        try { out[u] = await fetchAsset(u, allowGmProxy); }
        catch (e) {
          // Leave HTTPS URL un-errored when proxy is disabled so Figma imports it natively without popups!
          if (!allowGmProxy && /^https:\/\//i.test(u)) continue;
          out[u] = { error: String((e && e.message) || e) };
        }
        done++; progress(80 + (done / Math.max(1, list.length)) * 18, "Embedding images", `Image ${done} of ${list.length}…`);
      }
    };
    await Promise.all(Array.from({ length: POOL }, worker));
    return out;
  }

  /* ───────────────────────── main scan ───────────────────────── */
  async function scan() {
    if (busy) return;
    busy = true; cancelled = false; result = null;
    $("scan").textContent = "■ Stop scan"; $("scan").classList.add("stop");
    $("download").disabled = $("copy").disabled = $("aispec").disabled = true;
    S = window.devicePixelRatio || 1;
    assetUrls.clear(); harvestCtx = newCtx(HARVEST_NODES);
    const origScroll = new Map(), entries = [], restoreFns = [];
    const htmlStyle = document.documentElement.style.scrollBehavior;
    const bodyStyle = document.body ? document.body.style.scrollBehavior : "";
    document.documentElement.style.scrollBehavior = "auto";
    if (document.body) document.body.style.scrollBehavior = "auto";
    const embed = $("embed").checked;
    const allowGmProxy = $("gmproxy").checked;
    const doScroll = $("autoscroll") ? $("autoscroll").checked : captureMode !== "viewport";
    const viewOnly = !doScroll;
    try {
      progress(1, "Preparing", "Loading fonts and resolving lazy images…");
      document.querySelectorAll('img[loading="lazy"],iframe[loading="lazy"]').forEach(n => { n.loading = "eager"; });
      document.querySelectorAll("img[data-src],img[data-lazy-src]").forEach(img => { if (!img.currentSrc && !img.getAttribute("src")) img.src = img.dataset.src || img.dataset.lazySrc; });
      document.querySelectorAll("source[data-srcset]").forEach(s => { if (!s.getAttribute("srcset")) s.srcset = s.dataset.srcset; });
      try { await Promise.race([document.fonts.ready, sleep(2000)]); } catch (_) {}

      const win = { el: scrollEl(), isWin: true, v: true, h: false, harvest: null };
      entries.push(win);
      if (!viewOnly) {
        await scrollEntry(win, "Page", 2, 30, origScroll);
        const done = new Set();
        for (let round = 0; round < 3; round++) {
          const found = findScrollers(done);
          if (!found.length) break;
          for (let i = 0; i < found.length; i++) {
            const en = found[i]; done.add(en.el); entries.push(en);
            const a = 30 + round * 10 + (i / found.length) * 10, b = a + 10 / found.length;
            await scrollEntry(en, `Scroll area ${entries.length - 1}`, a, b, origScroll);
          }
        }
      }
      checkCancel();
      progress(58, "Loading assets", "Waiting for images and fonts…");
      await waitAssets();
      if (!viewOnly) {
        for (const en of entries) goto(en, 0, 0);
        await sleep(200);
      }

      progress(62, "Analyzing design", "Reading layout, colors, text lines, gradients, SVGs and geometry…");
      await sleep(30);
      const harvests = viewOnly ? [] : entries.map(e => e.harvest).filter(Boolean);
      const cap = await makeCapture(entries, harvests, restoreFns);
      restoreFns.forEach(f => { try { f(); } catch (_) {} }); restoreFns.length = 0;
      hideHost(false);
      checkCancel();

      progress(80, "Embedding images", `${assetUrls.size} image(s) queued (no-popup CORS mode)…`);
      const assets = embed ? await inlineAssets(assetUrls, allowGmProxy) : {};
      const failed = Object.values(assets).filter(a => a.error).length;
      const fonts = [...new Set([...cap.ctx.fonts, ...harvestCtx.fonts])].map(s => { const [family, weight, style] = s.split("|"); return { family, weight, style }; });

      result = {
        format: FORMAT, version: VERSION,
        source: { url: location.href, origin: location.origin, title: document.title, language: document.documentElement.lang || null,
          userAgent: navigator.userAgent, capturedAt: new Date().toISOString(), viewport: { width: innerWidth, height: innerHeight } },
        canvas: { width: cap.root.bounds.width, height: cap.root.bounds.height, devicePixelRatio: S, unit: "px" },
        metadata: { captureMode: "full-page-deep", scannerVersion: SCANNER, elementCount: cap.stats.elements, textCount: cap.stats.text,
          imageCount: cap.stats.images, svgCount: cap.stats.svg, scrollAreas: entries.length - 1, virtualRowsRecovered: cap.recovered,
          nodeLimitReached: cap.ctx.seen >= MAX_NODES, imagesEmbedded: embed, imageFailures: failed, fonts,
          notes: "Lengths are CSS px multiplied by canvas.devicePixelRatio. Child bounds are relative to the parent node. Image URLs in asset.url and style.backgroundLayers[].url are keys into the top-level `assets` map (data URIs)." },
        assets, document: cap.root
      };
      $("s-el").textContent = cap.stats.elements.toLocaleString(); $("s-tx").textContent = cap.stats.text.toLocaleString();
      $("s-im").textContent = cap.stats.images.toLocaleString(); $("s-sv").textContent = cap.stats.svg.toLocaleString();
      busy = false;
      progress(100, "Scan complete", `${Math.round(cap.root.bounds.height / S)}px tall · ${entries.length - 1} inner scroll area(s)` +
        (cap.recovered ? ` · ${cap.recovered} virtualized rows recovered` : "") + (failed ? ` · ${failed} image(s) could not be embedded` : ""));
      $("download").disabled = $("copy").disabled = $("aispec").disabled = false;
    } catch (e) {
      busy = false;
      if (e instanceof Cancel) progress(0, "Scan stopped", "Nothing was exported.");
      else { console.error("[Component Shelf Capture]", e); progress(0, "Scan failed", (e && e.message) || "Unexpected scan error."); }
    } finally {
      restoreFns.forEach(f => { try { f(); } catch (_) {} });
      hideHost(false);
      for (const en of entries) { const o = origScroll.get(en.el); if (o) goto(en, o.x, o.y); }
      document.documentElement.style.scrollBehavior = htmlStyle;
      if (document.body) document.body.style.scrollBehavior = bodyStyle;
      busy = false; harvestCtx = null;
      $("scan").textContent = captureMode === "viewport" ? "Capture Visible Viewport" : "Scroll & Snap Whole Site"; $("scan").classList.remove("stop"); $("dot").classList.remove("on");
    }
  }

  function buildAgentSpec(res) {
    const scale = res.canvas && res.canvas.devicePixelRatio > 1 ? res.canvas.devicePixelRatio : 1;
    const px = v => Math.round((v || 0) / scale);
    const bgMap = new Map(), fgMap = new Map(), bdMap = new Map(), gradSet = new Set(), radMap = new Map(), fontMap = new Map(), widthMap = new Map();
    const bump = (m, k) => { if (k) m.set(k, (m.get(k) || 0) + 1); };
    const topK = (m, n) => [...m.entries()].sort((a, b) => b[1] - a[1]).slice(0, n);
    const links = [], media = [];
    const txtOf = n => n.type === "text" && n.text ? n.text.trim() : (n.children || []).map(txtOf).filter(Boolean).join(" ");
    (function walk(n, d) {
      const st = n.style || {}, w = px(n.bounds.width), h = px(n.bounds.height);
      bump(bgMap, st.backgroundColor); bump(fgMap, st.fill || st.color); bump(bdMap, st.borderColor || (st.outline && st.outline.color));
      if (Array.isArray(st.backgroundLayers)) st.backgroundLayers.forEach(l => { if (l.kind === "gradient" && l.value) gradSet.add(l.value); });
      if (Array.isArray(st.radii) && st.radii.some(r => r > 0)) bump(radMap, st.radii.map(r => px(r) + "px").join(" "));
      if (n.type === "text" && n.text && n.text.trim()) bump(fontMap, `${st.fontFamily || "sans-serif"} · ${px(st.fontSize)}px · w${st.fontWeight || 400}`);
      if (d <= 4 && n.type === "container" && w >= 480 && w < px(res.canvas.width) - 40 && h >= 40) bump(widthMap, w + "px");
      if ((n.tag === "a" || n.tag === "button" || (n.attrs && n.attrs.role === "button")) && links.length < 35) {
        const lbl = txtOf(n).slice(0, 60) || n.name || n.tag;
        links.push(`- **${lbl}** (<${n.tag}>)${n.attrs && n.attrs.href ? ` -> \`${n.attrs.href}\`` : ""}`);
      }
      if ((n.type === "image" || n.type === "video") && n.asset && n.asset.url && media.length < 25) {
        const u = n.asset.url.startsWith("data:") ? `[embedded image ${w}x${h}px${n.asset.alt ? " - " + n.asset.alt.slice(0, 30) : ""}]` : n.asset.url;
        media.push(`- ${n.type} (${w}x${h}px) ${u}`);
      }
      (n.children || []).forEach(c => walk(c, d + 1));
    })(res.document, 0);

    const out = [
      `# Website Design Specification — ${res.source.title || location.hostname}`,
      "",
      "> Give this file to your AI coding agent (Antigravity, Cursor, Claude, v0) and ask it to build a React / Next.js / Tailwind site replicating this design.",
      "",
      "## 1. Viewport & Meta",
      `- **URL:** ${res.source.url}`,
      `- **Canvas (1x CSS):** ${px(res.canvas.width)}px × ${px(res.canvas.height)}px`,
      `- **Root Background:** \`${res.document.style.backgroundColor || "#ffffff"}\``,
      "",
      "## 2. Design Tokens",
      `- **Backgrounds:** ${topK(bgMap, 8).map(([v, c]) => `\`${v}\` (${c})`).join(", ") || "default"}`,
      `- **Text Colors:** ${topK(fgMap, 8).map(([v, c]) => `\`${v}\` (${c})`).join(", ") || "default"}`,
      `- **Borders:** ${topK(bdMap, 6).map(([v, c]) => `\`${v}\` (${c})`).join(", ") || "none"}`,
      `- **Container Widths:** ${topK(widthMap, 5).map(([v]) => `\`${v}\``).join(", ") || "full"}`,
      `- **Border Radii:** ${topK(radMap, 6).map(([v]) => `\`${v}\``).join(", ") || "\`0px\`"}`,
      ...(gradSet.size ? ["- **Gradients:**", ...[...gradSet].slice(0, 5).map(g => `  - \`${g}\``) ] : []),
      "- **Typography Scale:**",
      ...topK(fontMap, 10).map(([v, c]) => `  - \`${v}\` (×${c})`),
      "",
      "## 3. Section & Component Blueprint",
      "```yaml"
    ];
    let lines = 0;
    (function emit(n, d) {
      if (lines >= 240 || d > 7) return;
      const pad = "  ".repeat(d), st = n.style || {}, x = px(n.bounds.x), y = px(n.bounds.y), w = px(n.bounds.width), h = px(n.bounds.height);
      if (n.type === "text" && n.text) {
        out.push(`${pad}- text: ${JSON.stringify(n.text.replace(/\s+/g, " ").trim().slice(0, 120))} # ${px(st.fontSize)}px ${st.fill || st.color || ""} @ (${x},${y} ${w}x${h})`);
        lines++; return;
      }
      if (n.type === "image" || n.type === "video") {
        const ref = n.asset && n.asset.url && !n.asset.url.startsWith("data:") ? n.asset.url : `[${n.type} ${w}x${h}]`;
        out.push(`${pad}- ${n.type}: "${ref}" # @ (${x},${y} ${w}x${h})`);
        lines++; return;
      }
      if (n.type === "svg") { out.push(`${pad}- svg_icon: "${n.name || "svg"}" # ${w}x${h} @ (${x},${y})`); lines++; return; }
      const kids = n.children || [];
      if (d > 0 && kids.length === 1 && !st.backgroundColor && !st.borderWidth && !(n.attrs && n.attrs.href) && !/^(header|nav|section|main|footer|button|a)$/.test(n.tag)) {
        emit(kids[0], d); return;
      }
      out.push(`${pad}- ${n.tag || n.type}: { pos: (${x},${y}), size: ${w}x${h}${st.display && st.display !== "block" ? ", display: " + st.display : ""}${st.backgroundColor ? ', bg: "' + st.backgroundColor + '"' : ""}${n.attrs && n.attrs.href ? ', href: "' + n.attrs.href + '"' : ""} }`);
      lines++;
      for (const k of kids) { if (lines >= 240) break; emit(k, d + 1); }
    })(res.document, 0);
    out.push("```");
    if (links.length) out.push("", "## 4. Buttons & Links", ...links);
    if (media.length) out.push("", "## 5. Media Inventory", ...media);
    return out.join("\n");
  }
  async function copyAiSpec() {
    if (!result) return;
    const md = buildAgentSpec(result);
    const kb = (md.length / 1024).toFixed(1);
    try {
      if (typeof GM_setClipboard === "function") GM_setClipboard(md, "text"); else await navigator.clipboard.writeText(md);
      progress(100, "Copied AI Spec (" + kb + " KB)", "Paste directly into Antigravity / Cursor / Claude to build the site!");
    } catch (_) {
      const blob = new Blob([md], { type: "text/markdown" });
      const url = URL.createObjectURL(blob), a = document.createElement("a");
      a.href = url; a.download = `${location.hostname}-design-spec.md`;
      document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 4000);
      progress(100, "Downloaded AI Spec (.md)", "Feed the downloaded .md file to any AI agent.");
    }
  }
  function download() {
    if (!result) return;
    const blob = new Blob([JSON.stringify(result)], { type: "application/json" });
    const url = URL.createObjectURL(blob), a = document.createElement("a");
    a.href = url; a.download = `component-shelf-${location.hostname}-${Date.now()}.json`;
    document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 4000);
  }
  async function copy() {
    if (!result) return;
    const raw = JSON.stringify(result);
    const mb = (raw.length / (1024 * 1024)).toFixed(2);
    if (raw.length > 40e6) { progress(100, "Too large to copy (" + mb + " MB)", "Use Download .json instead."); return; }
    try {
      if (typeof GM_setClipboard === "function") GM_setClipboard(raw, "text"); else await navigator.clipboard.writeText(raw);
      progress(100, "Copied " + mb + " MB to clipboard", "Click Paste Clipboard inside Component shelf — zero UI freeze.");
    } catch (_) { progress(100, "Clipboard unavailable", "Use Download .json and drop the file into Component shelf."); }
  }
  $("scan").addEventListener("click", () => { if (busy) cancelled = true; else scan(); });
  $("download").addEventListener("click", download);
  $("copy").addEventListener("click", copy);
  $("aispec").addEventListener("click", copyAiSpec);

  // Presence handshake & launcher hook for the Component shelf setup page
  if (/^(aaryanbanskota\.github\.io|localhost|127\.0\.0\.1)$/i.test(location.hostname)) {
    document.documentElement.dataset.csUserscriptVersion = SCANNER;
  }
  window.addEventListener("message", ev => {
    if (!ev.data || typeof ev.data !== "object") return;
    if (ev.data.type === "CS_USERSCRIPT_PING") {
      window.postMessage({ type: "CS_USERSCRIPT_PONG", version: SCANNER }, "*");
    } else if (ev.data.type === "CS_OPEN_SCANNER") {
      $("box").classList.remove("hidden");
      $("launcher").classList.add("hidden");
    }
  });
  } // end boot()

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot, { once: true });
    window.addEventListener("load", boot, { once: true });
  } else {
    boot();
  }
})();
