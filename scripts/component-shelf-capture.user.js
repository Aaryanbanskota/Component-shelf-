// ==UserScript==
// @name         Component Shelf — Website Capture
// @namespace    https://component-shelf.local/
// @version      1.1.0
// @author       Aaryan Banskota
// @description  Component shelf Website Capture mascot. High-fidelity universal DOM/JS/SPA/ShadowDOM/SVG/WebGL capture with deep behavioral, scroll, animation, interaction, asset & Part A–J AI Design Spec export.
// @icon         https://aaryanbanskota.github.io/Component-shelf-/assets/logo-only.png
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
/* global GM_setClipboard, GM_xmlhttpRequest, unsafeWindow */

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
  const SCANNER = "1.1.0";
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
          <div class="title-top"><span class="name">Component shelf</span><span class="pill">v1.1</span></div>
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
  const peakOpacity = new WeakMap();
  const isFullscreenOverlay = el => {
    if (!el || el.nodeType !== 1) return false;
    const cs = getComputedStyle(el);
    if (cs.position !== "fixed") return false;
    const r = el.getBoundingClientRect();
    return r.width >= innerWidth * 0.85 && r.height >= innerHeight * 0.85 && (cs.pointerEvents === "none" || /preloader|loader|splash/i.test((el.id || "") + " " + (el.className || "")));
  };
  function markVisible() {
    for (const el of document.querySelectorAll("div,section,article,main,header,footer,aside,nav,h1,h2,h3,h4,p,span,li,a,button,img,svg,circle,path,polyline,rect,[data-aos],[style*='opacity'],[style*='blur']")) {
      if (el.id === "cs-host" || isFullscreenOverlay(el)) continue;
      const r = el.getBoundingClientRect();
      if (r.height > 1 && r.bottom > 0 && r.top < innerHeight) {
        const cs = getComputedStyle(el);
        const op = parseFloat(cs.opacity);
        if (Number.isFinite(op)) {
          const prev = peakOpacity.get(el) || 0;
          if (op > prev) peakOpacity.set(el, op);
          if (op >= 0.45) revealedEls.add(el);
        }
        if (!cs.filter || cs.filter === "none") unblurredEls.add(el);
      }
    }
  }
  const waitRaf2 = () => new Promise(res => requestAnimationFrame(() => requestAnimationFrame(res)));
  async function scrollEntry(en, label, p0, p1, origScroll, extraCheckpoints, onStepSample) {
    if (!origScroll.has(en.el)) origScroll.set(en.el, { x: getX(en), y: getY(en) });
    const span = p1 - p0;
    if (en.v) {
      goto(en, getX(en), 0); await settle(); await waitRaf2();
      if (onStepSample) onStepSample(0);
      if (en.isWin && Array.isArray(extraCheckpoints) && extraCheckpoints.length) {
        let y = 0;
        const pts = new Set([0]);
        const mY0 = maxY(en);
        const step = Math.max(120, Math.min(360, Math.floor(viewH(en) * 0.42)));
        for (let sy = step; sy < mY0; sy += step) pts.add(sy);
        pts.add(mY0);
        for (const cy of extraCheckpoints) { if (cy >= 0 && cy <= mY0) pts.add(Math.round(cy)); }
        const sorted = [...pts].sort((a, b) => a - b);
        const filtered = [];
        for (const p of sorted) {
          if (!filtered.length || p - filtered[filtered.length - 1] >= 12 || p === mY0) filtered.push(p);
        }
        for (let idx = 0; idx < filtered.length && idx < MAX_STEPS; idx++) {
          checkCancel();
          y = filtered[idx];
          if (!en.harvest && maxY(en) > viewH(en) * 1.2) en.harvest = makeHarvest(en);
          if (en.harvest) collect(en.harvest);
          goto(en, getX(en), y);
          progress(p0 + span * (idx / Math.max(1, filtered.length - 1)) * 0.9, "Scrolling", `${label}: ${Math.round(y)} / ${Math.round(maxY(en))} px`);
          try { window.dispatchEvent(new Event("scroll")); } catch (_) {}
          await waitRaf2();
          markVisible();
          if (onStepSample) onStepSample(y);
          await settle(45, 240);
          if (en.harvest) collect(en.harvest);
        }
      } else {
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
          await waitRaf2();
          markVisible();
          if (onStepSample) onStepSample(y);
          await settle();
          if (en.harvest) collect(en.harvest);
          if (y >= mY - 1 && maxY(en) <= mY + 1) break;          // bottom reached, nothing new loaded
        }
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
    await waitRaf2();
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
  function textStyleOf(cs, ctx, _vScale = 1) {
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
  function controlChildren(el, tag, cs, r, _org, ctx, view) {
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
    // Keep scroll-triggered sections & elements visible + unblurred if an animation library faded/blurred them out on scroll up
    for (const el of document.querySelectorAll("section,article,div,header,footer,main,aside,nav,a,button,h1,h2,h3,h4,p,span,li,img,svg,circle,path,polyline,rect")) {
      if (isFullscreenOverlay(el)) continue;
      const cs = getComputedStyle(el);
      const needsOpacity = revealedEls.has(el) && parseFloat(cs.opacity) < 0.05;
      const needsUnblur = unblurredEls.has(el) && cs.filter && /blur/i.test(cs.filter);
      if (needsOpacity || needsUnblur) {
        const prev = el.getAttribute("style");
        if (needsOpacity) el.style.setProperty("opacity", String(Math.min(1, Math.max(0.95, peakOpacity.get(el) || 1))), "important");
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

  /* ───────────────────────── deep inspection & AI spec engine ───────────────────────── */
  const elSelector = el => {
    if (!el || el.nodeType !== 1) return "";
    const tag = el.tagName.toLowerCase();
    const id = el.id ? "#" + el.id : "";
    const cls = typeof el.className === "string" && el.className.trim()
      ? "." + el.className.trim().split(/\s+/).slice(0, 2).join(".")
      : "";
    return `${tag}${id}${cls}`.slice(0, 80);
  };
  const rect1x = (el, sx = window.scrollX, sy = window.scrollY) => {
    const r = el.getBoundingClientRect();
    return { x: r2(r.left + sx), y: r2(r.top + sy), width: r2(r.width), height: r2(r.height) };
  };
  const relRect1x = (el, parentEl) => {
    const r = el.getBoundingClientRect();
    const p = parentEl ? parentEl.getBoundingClientRect() : { left: 0, top: 0 };
    return { x: r2(r.left - p.left), y: r2(r.top - p.top), width: r2(r.width), height: r2(r.height) };
  };

  async function waitPreloader() {
    const deadline = performance.now() + 2400;
    while (performance.now() < deadline) {
      let blocking = false;
      for (const el of document.querySelectorAll("div,section,aside")) {
        if (el.id === "cs-host") continue;
        const cs = getComputedStyle(el);
        if (cs.position !== "fixed" || cs.display === "none" || parseFloat(cs.opacity) < 0.05) continue;
        const r = el.getBoundingClientRect();
        if (r.width >= innerWidth * 0.85 && r.height >= innerHeight * 0.85 && (parseInt(cs.zIndex, 10) || 0) >= 50 && cs.pointerEvents !== "none") {
          blocking = true; break;
        }
      }
      if (!blocking) break;
      await sleep(120);
    }
  }

  function inspectEnvironment() {
    const frameworks = [];
    try {
      const w = typeof unsafeWindow !== "undefined" ? unsafeWindow : window;
      if (w.__NEXT_DATA__ || document.getElementById("__next")) frameworks.push("Next.js");
      if (document.querySelector("[data-reactroot]") || Object.keys(document.body || {}).some(k => k.startsWith("__react"))) frameworks.push("React");
      if (w.__VUE__ || document.querySelector("[data-v-app]")) frameworks.push("Vue");
      if (document.querySelector("[class*='svelte-']")) frameworks.push("Svelte");
      if (w.gsap || w.ScrollTrigger) frameworks.push("GSAP");
      if (w.Lenis || document.documentElement.classList.contains("lenis")) frameworks.push("Lenis");
      if (document.querySelector("[data-aos]")) frameworks.push("AOS");
      if (w.THREE) frameworks.push("Three.js");
      if (document.querySelector('link[href*="fonts.googleapis.com"]')) frameworks.push("Google Fonts");
      if (document.querySelector("canvas")) frameworks.push("HTML5 Canvas");
      const hasInlineSvg = document.querySelectorAll("svg").length > 0;
      if (hasInlineSvg) frameworks.push("Inline SVG");
    } catch (_) {}

    const fontStatus = [];
    const seenFont = new Set();
    try {
      if (document.fonts && document.fonts.size) {
        for (const f of document.fonts) {
          const fam = String(f.family || "").replace(/["']/g, "").trim();
          const key = `${fam}|${f.weight}|${f.style}|${f.status}`;
          if (!fam || seenFont.has(key)) continue;
          seenFont.add(key);
          fontStatus.push({ family: fam, weight: String(f.weight || "400"), style: String(f.style || "normal"), status: String(f.status || "unknown") });
        }
      }
    } catch (_) {}

    return {
      frameworks: frameworks.length ? [...new Set(frameworks)] : ["Vanilla HTML/CSS/JS (no framework markers detected)"],
      fonts: fontStatus
    };
  }

  function inspectStyleSheets() {
    const cssVariables = {};
    const keyframes = [];
    const pseudoRules = [];
    const bpMap = new Map();
    const blockedStylesheets = [];
    let totalStylesheets = 0, accessibleStylesheets = 0;

    const pickDecl = style => {
      const props = {};
      const wanted = ["display","position","flex-direction","flex-wrap","justify-content","align-items","grid-template-columns","grid-template-rows","gap","width","height","max-width","min-height","padding","margin","font-size","line-height","color","background","background-color","border-color","opacity","transform","filter","box-shadow","left","right","top","bottom","transition"];
      for (const p of wanted) {
        const v = style.getPropertyValue(p);
        if (v) props[p] = v.trim().slice(0, 120);
      }
      return props;
    };

    const walkRule = (rule, mediaCond) => {
      if (!rule) return;
      if (rule.type === 1 && rule.style) { // CSSStyleRule
        const sel = rule.selectorText || "";
        if (!mediaCond && /^(:root|html|body)\b/.test(sel)) {
          for (let i = 0; i < rule.style.length; i++) {
            const p = rule.style[i];
            if (p.startsWith("--") && Object.keys(cssVariables).length < 60) {
              cssVariables[p] = rule.style.getPropertyValue(p).trim().slice(0, 120);
            }
          }
        }
        if (/:(hover|focus|focus-visible|active)\b/.test(sel) && pseudoRules.length < 180) {
          const props = pickDecl(rule.style);
          if (Object.keys(props).length) {
            for (const sub of sel.split(",")) {
              const s = sub.trim();
              const m = s.match(/^(.*?):+(hover|focus-visible|focus|active)(.*)$/);
              if (m) pseudoRules.push({ base: m[1].trim() || "*", pseudo: m[2], tail: m[3] || "", props });
            }
          }
        }
        if (mediaCond) {
          if (!bpMap.has(mediaCond)) bpMap.set(mediaCond, { condition: mediaCond, ruleCount: 0, changes: [] });
          const bp = bpMap.get(mediaCond);
          bp.ruleCount++;
          const props = pickDecl(rule.style);
          if (Object.keys(props).length && bp.changes.length < 28) {
            bp.changes.push({ selector: sel.slice(0, 80), properties: props });
          }
        }
      } else if (rule.type === 7 || rule.name) { // CSSKeyframesRule
        if (keyframes.length < 40 && rule.cssRules) {
          const steps = [...rule.cssRules].slice(0, 6).map(kr => `${kr.keyText}: ${kr.style ? kr.style.cssText.slice(0, 100) : ""}`);
          keyframes.push({ name: rule.name || "anonymous", summary: steps.join(" | ") });
        }
      } else if (rule.cssRules) {
        const nextMedia = rule.conditionText ? (mediaCond ? `${mediaCond} and ${rule.conditionText}` : rule.conditionText) : mediaCond;
        for (const sub of rule.cssRules) walkRule(sub, nextMedia);
      }
    };

    for (const sheet of document.styleSheets) {
      totalStylesheets++;
      try {
        const rules = sheet.cssRules;
        accessibleStylesheets++;
        for (const r of rules) walkRule(r, null);
      } catch (_) {
        blockedStylesheets.push(sheet.href || "(inline/blocked stylesheet)");
      }
    }
    return {
      totalStylesheets,
      accessibleStylesheets,
      blockedStylesheets: blockedStylesheets.slice(0, 10),
      cssVariables,
      keyframes,
      pseudoRules,
      breakpoints: [...bpMap.values()]
    };
  }

  function discoverSections() {
    const body = document.body;
    if (!body) return [];
    const candidates = [];
    const seen = new Set();
    const addEl = el => {
      if (!el || el.nodeType !== 1 || seen.has(el) || el.id === "cs-host" || SKIP.has(el.tagName.toUpperCase())) return;
      if (isFullscreenOverlay(el)) return;
      const cs = getComputedStyle(el);
      if (cs.display === "none" || cs.visibility === "hidden") return;
      const r = el.getBoundingClientRect();
      if (r.height < 24 || r.width < 100) return;
      if (!hasContent(el) && !normColor(cs.backgroundColor) && cs.backgroundImage === "none") return;
      seen.add(el);
      candidates.push(el);
    };

    const mainEl = body.querySelector(":scope > main") || body.querySelector("main");
    for (const child of body.children) {
      if (child === mainEl) {
        for (const mc of child.children) addEl(mc);
      } else if (mainEl && child.contains(mainEl)) {
        for (const sc of child.children) {
          if (sc === mainEl) { for (const mc of sc.children) addEl(mc); }
          else addEl(sc);
        }
      } else {
        addEl(child);
      }
    }

    const sx = window.scrollX, sy = window.scrollY;
    const raw = candidates.map(el => {
      const cs = getComputedStyle(el);
      const b = rect1x(el, sx, sy);
      const tag = el.tagName.toLowerCase();
      const isTopNav = (tag === "header" || tag === "nav" || el.getAttribute("role") === "banner") && b.y <= 80;
      const isFooter = tag === "footer" || el.getAttribute("role") === "contentinfo";
      return { el, tag, b, cs, isTopNav, isFooter };
    });
    raw.sort((a, b) => {
      if (a.isTopNav !== b.isTopNav) return a.isTopNav ? -1 : 1;
      if (a.isFooter !== b.isFooter) return a.isFooter ? 1 : -1;
      return a.b.y - b.b.y;
    });

    return raw.map((item, idx) => {
      const { el, tag, b, cs } = item;
      const heading = el.querySelector("h1,h2,h3");
      const aria = el.getAttribute("aria-label") || "";
      let title = aria || (heading ? tidy(heading.innerText || heading.textContent).slice(0, 70) : "");
      if (!title) {
        if (item.isTopNav) title = "Top Navigation Bar";
        else if (item.isFooter) title = "Footer";
        else if (el.id) title = el.id;
        else title = `Section ${idx + 1}`;
      }
      const slug = (el.id || title).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 28) || `sec-${idx + 1}`;
      const sectionId = `sec-${String(idx + 1).padStart(2, "0")}-${slug}`;

      // Sticky stage inside section
      let stickyEl = null, stickyCs = null;
      if (cs.position === "sticky" || cs.position === "fixed") { stickyEl = el; stickyCs = cs; }
      else {
        for (const desc of el.querySelectorAll(":scope > *, :scope > * > *")) {
          const dcs = getComputedStyle(desc);
          if (dcs.position === "sticky" || dcs.position === "fixed") { stickyEl = desc; stickyCs = dcs; break; }
        }
      }

      // Internal container
      let containerEl = null;
      const rootStage = stickyEl || el;
      for (const c of [rootStage, ...rootStage.querySelectorAll(":scope > div, :scope > section")]) {
        if (c.id === "cs-host") continue;
        const ccs = getComputedStyle(c);
        const cb = c.getBoundingClientRect();
        if (cb.height >= 24 && (ccs.maxWidth !== "none" || num(ccs.paddingLeft) >= 12 || /flex|grid/.test(ccs.display))) {
          containerEl = c;
          if (c !== rootStage) break;
        }
      }

      const bgImgLayers = bgLayers(cs, { urls: new Set() }).map(l => l.kind === "gradient" ? l.value : `url(${l.url}) ${l.size} ${l.position}`);
      const stBgLayers = stickyEl && stickyEl !== el ? bgLayers(stickyCs, { urls: new Set() }).map(l => l.kind === "gradient" ? l.value : `url(${l.url})`) : [];

      return {
        el,
        stickyEl,
        containerEl,
        sectionId,
        order: idx + 1,
        tag,
        domId: el.id || "",
        className: (typeof el.className === "string" ? el.className : "").slice(0, 160),
        role: el.getAttribute("role") || "",
        title,
        isTopNav: item.isTopNav,
        isFooter: item.isFooter,
        docBounds: b,
        marginTopPx: r2(num(cs.marginTop)),
        marginBottomPx: r2(num(cs.marginBottom)),
        zIndex: cs.zIndex,
        overflow: `${cs.overflowX} / ${cs.overflowY}`,
        background: {
          color: normColor(stickyCs && stickyEl !== el ? stickyCs.backgroundColor : cs.backgroundColor) || normColor(cs.backgroundColor),
          layers: [...bgImgLayers, ...stBgLayers],
          borderRadius: (stickyCs || cs).borderRadius !== "0px" ? (stickyCs || cs).borderRadius : undefined,
          boxShadow: (stickyCs || cs).boxShadow !== "none" ? normColorsInCss((stickyCs || cs).boxShadow) : undefined,
          border: num((stickyCs || cs).borderBottomWidth) > 0 ? `${(stickyCs || cs).borderBottomWidth} ${(stickyCs || cs).borderBottomStyle} ${normColor((stickyCs || cs).borderBottomColor)}` : undefined,
          backdropFilter: ((stickyCs || cs).backdropFilter || (stickyCs || cs).webkitBackdropFilter || "none") !== "none" ? ((stickyCs || cs).backdropFilter || (stickyCs || cs).webkitBackdropFilter) : undefined
        },
        sticky: stickyEl ? {
          selector: elSelector(stickyEl),
          position: stickyCs.position,
          topPx: r2(num(stickyCs.top)),
          viewportBounds: rect1x(stickyEl, 0, 0),
          outerTrackHeightPx: b.height,
          trackViewportMultiple: r2(b.height / Math.max(1, innerHeight)),
          pinnedObserved: false,
          scrollTravelPx: Math.max(0, r2(b.height - innerHeight))
        } : null
      };
    });
  }

  function createScrollProbe(sectionsMeta) {
    const navEl = sectionsMeta.find(s => s.isTopNav)?.el;
    const navH = navEl ? navEl.offsetHeight : 0;

    // Dense checkpoints for tall sections so scroll-triggered / horizontal stages are never skipped
    const checkpoints = [];
    for (const sec of sectionsMeta) {
      if (sec.docBounds.height > innerHeight * 1.15) {
        const startY = Math.max(0, sec.docBounds.y - navH);
        const span = Math.max(1, sec.docBounds.height - innerHeight);
        for (const f of [0.04, 0.18, 0.34, 0.50, 0.66, 0.82, 0.94]) {
          checkpoints.push(startY + span * f);
        }
      }
    }

    const readInlineVars = el => {
      const vars = {};
      if (!el.style) return vars;
      for (let i = 0; i < el.style.length; i++) {
        const p = el.style[i];
        if (p.startsWith("--")) vars[p] = el.style.getPropertyValue(p).trim();
      }
      return vars;
    };

    const snapEl = el => {
      const cs = getComputedStyle(el);
      const r = el.getBoundingClientRect();
      const m = parseMatrix(cs.transform);
      const tx = m ? r2(m.e) : 0, ty = m ? r2(m.f) : 0;
      const sx = m ? r2(Math.hypot(m.a, m.b)) : 1, sy = m ? r2(Math.hypot(m.c, m.d)) : 1;
      const rot = m ? r2(Math.atan2(m.b, m.a) * 180 / Math.PI) : 0;
      return {
        op: r2(parseFloat(cs.opacity)),
        tx, ty, sx, sy, rot,
        dash: cs.strokeDashoffset && cs.strokeDashoffset !== "0px" ? r2(parseFloat(cs.strokeDashoffset)) : 0,
        filter: cs.filter === "none" ? "" : cs.filter,
        scrollLeft: r2(el.scrollLeft || 0),
        top: r2(r.top), left: r2(r.left), width: r2(r.width), height: r2(r.height),
        vars: readInlineVars(el)
      };
    };

    // Identify candidate animated/horizontal/sticky elements per section
    const targets = [];
    const hRails = [];
    const seenTarget = new Set();
    for (const sec of sectionsMeta) {
      const addTarget = (el, reason) => {
        if (!el || seenTarget.has(el) || el.id === "cs-host" || isFullscreenOverlay(el)) return;
        seenTarget.add(el);
        targets.push({ el, selector: elSelector(el), sectionId: sec.sectionId, reason, base: snapEl(el), samples: [], returnSnap: null });
      };

      const all = [sec.el, ...sec.el.querySelectorAll("*")];
      for (const el of all) {
        if (el.id === "cs-host") continue;
        const cs = getComputedStyle(el);
        const par = el.parentElement;
        const pcs = par ? getComputedStyle(par) : null;
        if (par && pcs && /hidden|clip|auto|scroll/.test(pcs.overflowX) && (el.scrollWidth > par.clientWidth * 1.15 || el.offsetWidth > par.clientWidth * 1.15) && el.children.length >= 2) {
          if (!hRails.some(h => h.el === el)) {
            hRails.push({ el, selector: elSelector(el), sectionId: sec.sectionId, viewportEl: par, samples: [], base: snapEl(el) });
          }
          addTarget(el, "horizontal-track");
        }
        const hasWillChange = cs.willChange && cs.willChange !== "auto";
        const hasAnim = cs.animationName && cs.animationName !== "none";
        const hasTrans = cs.transitionDuration && cs.transitionDuration !== "0s";
        const hasDash = cs.strokeDasharray && cs.strokeDasharray !== "none";
        const zeroOp = parseFloat(cs.opacity) < 0.05 && cs.display !== "none" && cs.visibility !== "hidden";
        const hasStyleAttr = el.hasAttribute("style");
        if (hasWillChange || hasAnim || hasTrans || hasDash || zeroOp || hasStyleAttr || el.tagName === "IMG" && /hero|parallax|zoom/i.test(el.className || el.id)) {
          addTarget(el, hasDash ? "svg-stroke" : zeroOp ? "scroll-reveal" : "dynamic-style");
        }
      }
    }

    const stickySamples = new Map();
    let sampleCount = 0;

    function sample(scrollY) {
      sampleCount++;
      for (const sec of sectionsMeta) {
        if (!sec.sticky || !sec.stickyEl) continue;
        const sr = sec.el.getBoundingClientRect();
        const stR = sec.stickyEl.getBoundingClientRect();
        const expTop = sec.sticky.topPx;
        if (sr.top <= expTop + 6 && sr.bottom >= expTop + stR.height - 6 && Math.abs(stR.top - expTop) <= 8) {
          stickySamples.set(sec.sectionId, (stickySamples.get(sec.sectionId) || 0) + 1);
        }
      }
      for (const t of targets) {
        if (!t.el.isConnected) continue;
        const sec = sectionsMeta.find(s => s.sectionId === t.sectionId);
        const startY = Math.max(0, sec.docBounds.y - navH);
        const span = Math.max(1, sec.docBounds.height - innerHeight);
        const prog = sec.docBounds.height > innerHeight * 1.1 ? r2(Math.max(0, Math.min(1, (scrollY - startY) / span))) : null;
        t.samples.push({ y: Math.round(scrollY), prog, ...snapEl(t.el) });
      }
      for (const hr of hRails) {
        if (!hr.el.isConnected) continue;
        const sec = sectionsMeta.find(s => s.sectionId === hr.sectionId);
        const startY = Math.max(0, sec.docBounds.y - navH);
        const span = Math.max(1, sec.docBounds.height - innerHeight);
        const prog = r2(Math.max(0, Math.min(1, (scrollY - startY) / span)));
        hr.samples.push({ y: Math.round(scrollY), prog, ...snapEl(hr.el) });
      }
    }

    function sampleReturnToZero() {
      for (const t of targets) {
        if (t.el.isConnected) t.returnSnap = snapEl(t.el);
      }
    }

    function finalize() {
      const animations = [];
      const horizontalTracks = [];
      let animIdx = 0;

      for (const sec of sectionsMeta) {
        if (sec.sticky && (stickySamples.get(sec.sectionId) || 0) >= 2) {
          sec.sticky.pinnedObserved = true;
        }
      }

      for (const hr of hRails) {
        const allPts = [hr.base, ...hr.samples];
        const txs = allPts.map(p => p.tx);
        const sls = allPts.map(p => p.scrollLeft);
        const minTx = Math.min(...txs), maxTx = Math.max(...txs);
        const maxSl = Math.max(...sls);
        const vpW = r2(hr.viewportEl.clientWidth || hr.viewportEl.getBoundingClientRect().width);
        const trkW = r2(Math.max(hr.el.scrollWidth, hr.el.offsetWidth, hr.el.getBoundingClientRect().width));
        const kids = [...hr.el.children].filter(c => c.getBoundingClientRect().width > 20);
        if (Math.abs(maxTx - minTx) > 40 || maxSl > 40 || trkW > vpW * 1.15) {
          const panelW = kids.length ? r2(kids[0].getBoundingClientRect().width) : vpW;
          const panelH = kids.length ? r2(kids[0].getBoundingClientRect().height) : r2(hr.el.getBoundingClientRect().height);
          const sec = sectionsMeta.find(s => s.sectionId === hr.sectionId);

          // Detect dwell plateaus in sorted section-progress samples
          const inSec = hr.samples.filter(s => s.prog >= 0 && s.prog <= 1).sort((a, b) => a.prog - b.prog);
          const dwells = [];
          for (let i = 1; i < inSec.length; i++) {
            if (Math.abs(inSec[i].tx - inSec[i - 1].tx) <= 15 && inSec[i].prog - inSec[i - 1].prog >= 0.08) {
              dwells.push(`~${Math.round(inSec[i - 1].prog * 100)}–${Math.round(inSec[i].prog * 100)}% (translateX ≈ ${inSec[i].tx}px)`);
            }
          }

          const panels = kids.map((k, idx) => {
            const hEl = k.querySelector("h1,h2,h3,h4");
            const texts = [...k.querySelectorAll("h1,h2,h3,h4,p,span")].map(x => tidy(x.textContent)).filter(Boolean).filter((v, i, a) => a.indexOf(v) === i).slice(0, 8);
            const assets = [...k.querySelectorAll("img,svg,video,canvas")].map(x => x.tagName === "IMG" ? (x.getAttribute("src") || x.currentSrc || x.alt || "img") : x.tagName.toLowerCase());
            const buttons = [...k.querySelectorAll("button,a")].map(x => tidy(x.textContent)).filter(Boolean).slice(0, 6);
            return {
              index: idx + 1,
              title: hEl ? tidy(hEl.textContent).slice(0, 60) : `Panel ${idx + 1}`,
              summary: texts.slice(0, 3).join(" — "),
              bounds: rect1x(k, 0, 0),
              texts,
              assets,
              buttons
            };
          });

          horizontalTracks.push({
            sectionId: hr.sectionId,
            trackSelector: hr.selector,
            viewportWidth: vpW,
            trackTotalWidth: trkW,
            panelCount: kids.length || Math.max(1, Math.round(trkW / Math.max(1, vpW))),
            panelWidth: panelW,
            panelHeight: panelH,
            scrollTravelPx: sec ? Math.max(0, r2(sec.docBounds.height - innerHeight)) : 0,
            totalTranslateXPx: r2(minTx - maxTx),
            direction: Math.abs(maxTx - minTx) > 40 ? "vertical-scroll -> horizontal-left (translate3d)" : "native-horizontal-scroll",
            dwellPlateaus: dwells.slice(0, 6),
            panels,
            confidence: Math.abs(maxTx - minTx) > 40 ? "Observed" : "Inspected"
          });
        }
      }

      for (const t of targets) {
        const pts = [t.base, ...t.samples];
        const ops = pts.map(p => p.op), txs = pts.map(p => p.tx), tys = pts.map(p => p.ty), sxs = pts.map(p => p.sx), dashes = pts.map(p => p.dash);
        const opDelta = Math.max(...ops) - Math.min(...ops);
        const txDelta = Math.max(...txs) - Math.min(...txs);
        const tyDelta = Math.max(...tys) - Math.min(...tys);
        const sxDelta = Math.max(...sxs) - Math.min(...sxs);
        const dashDelta = Math.max(...dashes) - Math.min(...dashes);
        const varKeys = new Set(); pts.forEach(p => Object.keys(p.vars || {}).forEach(k => varKeys.add(k)));
        const varChanges = [];
        for (const vk of varKeys) {
          const vals = pts.map(p => p.vars[vk]).filter(v => v !== undefined);
          if (vals.length >= 2 && new Set(vals).size >= 2) varChanges.push(`${vk}: ${vals[0]} -> ${vals[vals.length - 1]}`);
        }

        if (opDelta < 0.05 && txDelta < 4 && tyDelta < 4 && sxDelta < 0.02 && dashDelta < 2 && !varChanges.length) continue;

        const fmtState = p => {
          const parts = [];
          if (opDelta >= 0.05) parts.push(`opacity: ${p.op}`);
          if (txDelta >= 4 || tyDelta >= 4) parts.push(`translate(${p.tx}px, ${p.ty}px)`);
          if (sxDelta >= 0.02) parts.push(`scale(${p.sx})`);
          if (dashDelta >= 2) parts.push(`strokeDashoffset: ${p.dash}`);
          if (varChanges.length && Object.keys(p.vars || {}).length) parts.push(Object.entries(p.vars).map(([k, v]) => `${k}=${v}`).join(", "));
          return parts.join("; ") || "unchanged";
        };

        const activeSamples = t.samples.filter(s => s.prog !== null && (Math.abs(s.op - t.base.op) > 0.04 || Math.abs(s.tx - t.base.tx) > 4 || Math.abs(s.ty - t.base.ty) > 4 || Math.abs(s.sx - t.base.sx) > 0.02 || Math.abs(s.dash - t.base.dash) > 2));
        const scrollWin = activeSamples.length
          ? `${Math.round(Math.min(...activeSamples.map(s => s.prog)) * 100)}%–${Math.round(Math.max(...activeSamples.map(s => s.prog)) * 100)}% section scroll`
          : "during page scroll";

        const peak = pts.reduce((best, cur) => {
          if (opDelta >= 0.05 && cur.op > best.op) return cur;
          if (dashDelta >= 2 && cur.dash < best.dash) return cur;
          if (sxDelta >= 0.02 && cur.sx > best.sx) return cur;
          return best;
        }, pts[Math.floor(pts.length / 2)] || pts[0]);
        const midPt = t.samples.length ? t.samples[Math.floor(t.samples.length / 2)] : peak;
        const endPt = t.samples.length ? t.samples[t.samples.length - 1] : peak;
        const midDisplay = (txDelta >= 4 || tyDelta >= 4) && opDelta < 0.05 ? midPt : peak;
        const reversible = t.returnSnap
          ? (Math.abs(t.returnSnap.op - t.base.op) < 0.05 && Math.abs(t.returnSnap.tx - t.base.tx) < 4 && Math.abs(t.returnSnap.ty - t.base.ty) < 4 && Math.abs(t.returnSnap.dash - t.base.dash) < 2 ? "Yes (Observed on return to scrollY=0)" : "No / Partial")
          : "Unknown";

        const kind = dashDelta >= 2 ? "svg-stroke" : (opDelta >= 0.05 || txDelta >= 4 || tyDelta >= 4 || sxDelta >= 0.02 || varChanges.length) ? "scroll-scrubbed" : "scroll-triggered";
        const cs = getComputedStyle(t.el);
        animations.push({
          id: `ANIM-${String(++animIdx).padStart(2, "0")}`,
          target: t.selector,
          sectionId: t.sectionId,
          kind,
          trigger: "Scroll progress (window.scroll / rAF)",
          initialState: fmtState(t.base),
          peakState: fmtState(midDisplay),
          finalState: fmtState(endPt),
          duration: cs.transitionDuration && cs.transitionDuration !== "0s" ? `${cs.transitionDuration} (CSS transition) / scroll-coupled` : "Scroll-coupled (scrubbed by scroll distance)",
          delay: cs.transitionDelay && cs.transitionDelay !== "0s" ? cs.transitionDelay : "0s",
          easing: cs.transitionTimingFunction && cs.transitionTimingFunction !== "ease" ? cs.transitionTimingFunction : "JS scroll curve / smoothstep or linear",
          scrollWindow: scrollWin,
          reversible,
          repeats: "Every scroll pass",
          confidence: "Observed"
        });
      }

      // WAAPI / CSS active animations
      try {
        for (const a of document.getAnimations({ subtree: true })) {
          const tgt = a.effect && a.effect.target;
          if (!tgt || tgt.id === "cs-host" || (tgt.closest && tgt.closest("#cs-host"))) continue;
          const sec = sectionsMeta.find(s => s.el.contains(tgt));
          const timing = a.effect.getTiming ? a.effect.getTiming() : {};
          const animName = a.animationName || a.id || (a.transitionProperty ? `transition(${a.transitionProperty})` : "waapi");
          animations.push({
            id: `ANIM-${String(++animIdx).padStart(2, "0")}`,
            target: `${elSelector(tgt)} (${animName})`,
            sectionId: sec ? sec.sectionId : "document",
            kind: a.transitionProperty ? "css-transition" : "waapi",
            trigger: a.transitionProperty ? "CSS property transition" : "CSS / WAAPI animation",
            initialState: "Computed start",
            peakState: `playState: ${a.playState}`,
            finalState: "Computed end",
            duration: typeof timing.duration === "number" ? `${timing.duration}ms` : String(timing.duration || "Unknown"),
            delay: typeof timing.delay === "number" ? `${timing.delay}ms` : "0ms",
            easing: String(timing.easing || "linear"),
            repeats: timing.iterations === Infinity ? "Infinite" : String(timing.iterations ?? 1),
            reversible: String(timing.direction || "normal"),
            confidence: "Inspected"
          });
        }
      } catch (_) {}

      return { animations, horizontalTracks, sampleCount };
    }

    return { checkpoints, sample, sampleReturnToZero, finalize };
  }

  async function probeCanvasAnimations(sectionsMeta) {
    const out = [];
    const canvases = [...document.querySelectorAll("canvas")].filter(c => !c.closest("#cs-host"));
    if (!canvases.length) return out;
    const snapPx = c => {
      try {
        const ctx2 = c.getContext("2d");
        if (ctx2 && c.width > 0 && c.height > 0) {
          const sx = Math.max(0, Math.floor(c.width * 0.2));
          const sy = Math.max(0, Math.floor(c.height * 0.2));
          const sw = Math.max(1, Math.min(c.width - sx, 360));
          const sh = Math.max(1, Math.min(c.height - sy, 220));
          const d = ctx2.getImageData(sx, sy, sw, sh).data;
          let sum = 0; for (let i = 0; i < d.length; i += 11) sum = (sum * 31 + d[i]) >>> 0;
          return `2d:${sum}`;
        }
      } catch (_) {}
      try { return `uri:${c.toDataURL().slice(-80)}`; } catch (_) { return null; }
    };
    const f1 = canvases.map(snapPx);
    await sleep(90);
    await waitRaf2();
    const f2 = canvases.map(snapPx);
    canvases.forEach((c, i) => {
      const sec = sectionsMeta.find(s => s.el.contains(c));
      const changed = f1[i] && f2[i] && f1[i] !== f2[i];
      if (changed) {
        out.push({
          id: `ANIM-CVS-${i + 1}`,
          target: elSelector(c),
          sectionId: sec ? sec.sectionId : "document",
          kind: "canvas-raf",
          trigger: "Continuous requestAnimationFrame loop",
          initialState: "2D/WebGL canvas frame N",
          peakState: "Pixels mutating every animation frame",
          finalState: "Continuous loop",
          duration: "Continuous (60fps / rAF)",
          delay: "0ms",
          easing: "Custom canvas draw loop",
          repeats: "Infinite (unless prefers-reduced-motion: reduce)",
          reversible: "N/A",
          confidence: "Observed"
        });
      }
    });
    return out;
  }

  async function probeInteractions(sectionsMeta, cssInfo) {
    const items = [];
    const matchPseudo = (el, pseudo) => {
      const hits = [];
      for (const r of cssInfo.pseudoRules) {
        if (r.pseudo !== pseudo) continue;
        let matched = false;
        try { matched = el.matches(r.base); } catch (_) { matched = false; }
        if (matched) {
          const kv = Object.entries(r.props).map(([k, v]) => `${k}: ${v}`).join("; ");
          if (kv) hits.push(`${r.base}:${pseudo}${r.tail} { ${kv} }`);
        }
      }
      return hits.slice(0, 3).join(" | ");
    };

    const interactiveEls = [...document.querySelectorAll("a,button,[role='button'],[role='tab'],summary,input,select,textarea")].filter(el => !el.closest("#cs-host"));
    const sx = window.scrollX, sy = window.scrollY;
    const origOpen = window.open;
    const origClip = navigator.clipboard && navigator.clipboard.writeText ? navigator.clipboard.writeText.bind(navigator.clipboard) : null;
    let probedCount = 0;

    for (let idx = 0; idx < interactiveEls.length; idx++) {
      const el = interactiveEls[idx];
      const cs = getComputedStyle(el);
      if (cs.display === "none" || cs.visibility === "hidden") continue;
      const r = el.getBoundingClientRect();
      if (r.width < 2 || r.height < 2) continue;
      const sec = sectionsMeta.find(s => s.el.contains(el));
      const sectionId = sec ? sec.sectionId : "document";
      const tag = el.tagName.toLowerCase();
      const label = tidy(el.textContent) || el.getAttribute("aria-label") || el.getAttribute("title") || el.getAttribute("placeholder") || el.value || tag;
      const href = el.getAttribute("href") || undefined;
      const target = el.getAttribute("target") || undefined;
      const role = el.getAttribute("role") || undefined;
      const type = el.getAttribute("type") || undefined;

      const bg = normColor(cs.backgroundColor) || "transparent";
      const col = normColor(cs.color) || "inherit";
      const br = cs.borderRadius !== "0px" ? `radius: ${cs.borderRadius}` : "";
      const bd = num(cs.borderTopWidth) > 0 ? `border: ${cs.borderTopWidth} ${normColor(cs.borderTopColor)}` : "";
      const defaultStyle = [`bg: ${bg}`, `color: ${col}`, br, bd, `font: ${r2(num(cs.fontSize))}px w${cs.fontWeight}`].filter(Boolean).join(", ");
      const hoverCss = matchPseudo(el, "hover") || undefined;
      const focusCss = matchPseudo(el, "focus") || matchPseudo(el, "focus-visible") || undefined;
      const activeCss = matchPseudo(el, "active") || undefined;

      let probedOutcome = "";
      let probeStatus = "Inspected (CSS/DOM)";

      if (href) {
        if (href.startsWith("#")) {
          const tgtSec = sectionsMeta.find(s => s.domId === href.slice(1));
          probedOutcome = `In-page anchor link scrolling to ${href}${tgtSec ? ` (${tgtSec.title})` : ""}`;
        } else {
          probedOutcome = `Navigates to ${href}${target === "_blank" ? " (new tab)" : ""}`;
        }
      } else if (tag === "button" || role === "button" || role === "tab" || tag === "summary") {
        const unsafe = /install|download|copy|open|delete|remove|submit|pay|buy|checkout|login|sign|logout|reset|clear|scan|stop|close|dismiss|reinstall/i.test(label + " " + (el.id || ""));
        const isSafeSwitch = !unsafe && (role === "tab" || el.hasAttribute("data-pstep") || el.hasAttribute("data-sstep") || el.hasAttribute("data-browser") || el.hasAttribute("aria-controls") || el.hasAttribute("aria-selected") || el.hasAttribute("aria-expanded") || tag === "summary");
        if (isSafeSwitch && probedCount < 14) {
          probedCount++;
          const origY = window.scrollY;
          const prevActive = el.parentElement ? [...el.parentElement.children].find(c => c.classList.contains("active") || c.getAttribute("aria-selected") === "true") : null;
          const changes = [];
          const mo = new MutationObserver(muts => {
            for (const m of muts) {
              if (m.target.id === "cs-host" || (m.target.closest && m.target.closest("#cs-host"))) continue;
              if (m.type === "characterData" && m.target.parentElement) {
                changes.push(`${elSelector(m.target.parentElement)} text -> "${tidy(m.target.parentElement.textContent).slice(0, 60)}"`);
              } else if (m.type === "attributes") {
                if (m.attributeName === "class" && m.target.classList.contains("active")) changes.push(`${elSelector(m.target)} became .active`);
                else if (m.attributeName === "href" || m.attributeName === "aria-selected" || m.attributeName === "aria-expanded") {
                  changes.push(`${elSelector(m.target)}[${m.attributeName}]="${m.target.getAttribute(m.attributeName)}"`);
                }
              }
            }
          });
          let scrolledTarget = null;
          const origScrollTo = window.scrollTo.bind(window);
          try {
            window.open = () => null;
            if (navigator.clipboard && origClip) navigator.clipboard.writeText = async () => {};
            window.scrollTo = (a, b) => {
              const topVal = typeof a === "object" && a ? a.top : b;
              if (Number.isFinite(topVal)) scrolledTarget = Math.round(topVal);
            };
            mo.observe(document.body, { subtree: true, attributes: true, characterData: true, attributeFilter: ["class", "aria-selected", "aria-expanded", "href", "hidden"] });
            el.click();
            await sleep(40);
          } catch (_) {
          } finally {
            mo.disconnect();
            window.scrollTo = origScrollTo;
            window.open = origOpen;
            if (navigator.clipboard && origClip) navigator.clipboard.writeText = origClip;
          }
          const uniqChanges = [...new Set(changes)].slice(0, 5);
          const parts = [];
          if (scrolledTarget !== null) parts.push(`Scrolls window to y ≈ ${scrolledTarget}px`);
          if (uniqChanges.length) parts.push(`DOM updates: ${uniqChanges.join("; ")}`);
          probedOutcome = parts.length ? parts.join(" | ") : "Clicked without immediate DOM/scroll mutation (may require user gesture or async state)";
          probeStatus = "Observed (probed)";
          // Restore previous active tab/state if changed
          try {
            if (prevActive && prevActive !== el) prevActive.click();
            origScrollTo(0, origY);
          } catch (_) {}
        } else if (unsafe) {
          probeStatus = "Skipped (side-effect guarded)";
          probedOutcome = "Skipped synthetic click (external/clipboard/install/action button) — inspect JS handler or test manually";
        } else {
          probeStatus = "Unknown";
          probedOutcome = "Click handler not auto-probed (no declarative tab/step/aria attributes)";
        }
      }

      items.push({
        id: `INT-${String(items.length + 1).padStart(2, "0")}`,
        sectionId,
        tag,
        role,
        type,
        label: label.slice(0, 80),
        href,
        target,
        docBounds: { x: r2(r.left + sx), y: r2(r.top + sy), width: r2(r.width), height: r2(r.height) },
        defaultStyle,
        hoverCss,
        focusCss,
        activeCss,
        probedOutcome,
        probeStatus
      });
    }
    return { items, probedCount };
  }

  function buildSiteAnalysis(sectionsMeta, envInfo, cssInfo, scrollRes, interactionInfo, cap) {
    const assetRecords = [];
    const seenAssetEl = new Map();
    const registerAsset = (el, rec) => {
      const id = `ASSET-${String(assetRecords.length + 1).padStart(2, "0")}`;
      assetRecords.push({ assetId: id, ...rec });
      if (el) seenAssetEl.set(el, id);
      return id;
    };

    const parentClipped = el => {
      const p = el.parentElement;
      if (!p || p === document.body) return false;
      const pcs = getComputedStyle(p);
      if (!(/hidden|clip/.test(pcs.overflowX) || /hidden|clip/.test(pcs.overflowY))) return false;
      const er = el.getBoundingClientRect(), pr = p.getBoundingClientRect();
      return er.width > pr.width + 2 || er.height > pr.height + 2 || er.left < pr.left - 2 || er.right > pr.right + 2 || er.top < pr.top - 2 || er.bottom > pr.bottom + 2;
    };
    const isActuallyVisible = el => {
      for (let cur = el; cur && cur.nodeType === 1; cur = cur.parentElement) {
        if (cur.hasAttribute("hidden")) return false;
        const cs = getComputedStyle(cur);
        if (cs.display === "none" || cs.visibility === "hidden") return false;
      }
      return true;
    };

    const sx = window.scrollX, sy = window.scrollY;
    for (const sec of sectionsMeta) {
      sec.docBounds = rect1x(sec.el, sx, sy);
      const imgs = sec.el.querySelectorAll("img");
      for (const img of imgs) {
        if (!isActuallyVisible(img)) continue;
        const r = img.getBoundingClientRect();
        const cs = getComputedStyle(img);
        const url = img.currentSrc || img.getAttribute("src") || "";
        const isLogo = /logo|brand|mascot|icon/i.test((img.alt || "") + " " + (img.className || "") + " " + url) && r.width <= 420;
        const inBg = !!img.closest("[class*='bg']") || (cs.position === "absolute" && r.width > 120) || (img.parentElement && getComputedStyle(img.parentElement).position === "absolute" && r.width > 120);
        const role = inBg ? "background-visual" : isLogo ? "brand-or-mascot-image" : "foreground-content-image";
        registerAsset(img, {
          kind: "img",
          url: url || "(missing src)",
          alt: img.alt || "",
          sectionId: sec.sectionId,
          elementLabel: elSelector(img),
          role,
          intrinsicSize: img.naturalWidth > 0 ? `${img.naturalWidth}×${img.naturalHeight}px` : "0×0 (unloaded/unknown)",
          renderedSize: `${r2(r.width)}×${r2(r.height)}px`,
          docBounds: rect1x(img, sx, sy),
          parentRelBounds: relRect1x(img, img.parentElement),
          objectFit: cs.objectFit,
          objectPosition: cs.objectPosition,
          maskImage: (cs.maskImage || cs.webkitMaskImage || "none") !== "none" ? (cs.maskImage || cs.webkitMaskImage) : undefined,
          mixBlendMode: cs.mixBlendMode !== "normal" ? cs.mixBlendMode : undefined,
          clipPath: cs.clipPath !== "none" ? cs.clipPath : undefined,
          borderRadius: cs.borderRadius !== "0px" ? cs.borderRadius : undefined,
          opacity: r2(parseFloat(cs.opacity)),
          filter: cs.filter !== "none" ? cs.filter : undefined,
          transform: cs.transform !== "none" ? cs.transform : undefined,
          croppedByParent: parentClipped(img),
          loadingStatus: img.complete && img.naturalWidth > 0 ? "loaded" : img.complete ? "broken" : "pending",
          confidence: img.complete && img.naturalWidth > 0 ? "Observed" : "Unavailable"
        });
      }

      const svgs = sec.el.querySelectorAll("svg");
      for (const svg of svgs) {
        if (svg.closest("#cs-host")) continue;
        const r = svg.getBoundingClientRect();
        if (r.width < 1 && r.height < 1) continue;
        const cs = getComputedStyle(svg);
        const shapes = {};
        const colors = new Set();
        const elemSummaries = [];
        const shapeEls = [...svg.querySelectorAll("path,polyline,polygon,circle,ellipse,rect,line")];
        for (const shEl of shapeEls) {
          const st = shEl.tagName.toLowerCase();
          shapes[st] = (shapes[st] || 0) + 1;
          const scs = getComputedStyle(shEl);
          if (scs.fill && scs.fill !== "none") colors.add(normColor(scs.fill) || scs.fill);
          if (scs.stroke && scs.stroke !== "none") colors.add(normColor(scs.stroke) || scs.stroke);
          if (shapeEls.length <= 14) {
            const pts = shEl.getAttribute("points") ? ` points="${shEl.getAttribute("points")}"` : "";
            const dAttr = shEl.getAttribute("d") ? ` d="${shEl.getAttribute("d").slice(0, 48)}"` : "";
            const geom = st === "circle" ? ` cx=${shEl.getAttribute("cx")} cy=${shEl.getAttribute("cy")} r=${shEl.getAttribute("r")}` : "";
            elemSummaries.push(`${elSelector(shEl)}${pts}${geom}${dAttr}`);
          }
        }
        registerAsset(svg, {
          kind: "inline-svg",
          url: `inline-svg:${elSelector(svg)}`,
          alt: svg.getAttribute("aria-label") || "",
          sectionId: sec.sectionId,
          elementLabel: elSelector(svg),
          role: r.width >= 200 ? "diagram-or-illustration-svg" : "icon-or-avatar-svg",
          intrinsicSize: svg.getAttribute("viewBox") ? `viewBox(${svg.getAttribute("viewBox")})` : "no viewBox",
          renderedSize: `${r2(r.width)}×${r2(r.height)}px`,
          docBounds: rect1x(svg, sx, sy),
          parentRelBounds: relRect1x(svg, svg.parentElement),
          opacity: r2(parseFloat(cs.opacity)),
          croppedByParent: parentClipped(svg),
          svgSummary: { viewBox: svg.getAttribute("viewBox") || undefined, shapes, colors: [...colors].slice(0, 8), elements: elemSummaries.length ? elemSummaries : undefined },
          loadingStatus: "inline",
          confidence: "Observed"
        });
      }

      for (const cv of sec.el.querySelectorAll("canvas")) {
        if (cv.closest("#cs-host")) continue;
        const r = cv.getBoundingClientRect();
        let status = "rendered";
        try { cv.toDataURL(); } catch (_) { status = "tainted-canvas"; }
        registerAsset(cv, {
          kind: "canvas",
          url: `canvas:${elSelector(cv)}`,
          sectionId: sec.sectionId,
          elementLabel: elSelector(cv),
          role: getComputedStyle(cv).position === "absolute" ? "animated-background-canvas" : "canvas-visual",
          intrinsicSize: `${cv.width}×${cv.height}px`,
          renderedSize: `${r2(r.width)}×${r2(r.height)}px`,
          docBounds: rect1x(cv, sx, sy),
          parentRelBounds: relRect1x(cv, cv.parentElement),
          loadingStatus: status,
          confidence: "Observed"
        });
      }

      for (const v of sec.el.querySelectorAll("video")) {
        const r = v.getBoundingClientRect();
        const url = v.currentSrc || v.src || v.poster || "(no src)";
        registerAsset(v, {
          kind: "video",
          url,
          sectionId: sec.sectionId,
          elementLabel: elSelector(v),
          role: "video-media",
          intrinsicSize: v.videoWidth ? `${v.videoWidth}×${v.videoHeight}px` : "unknown",
          renderedSize: `${r2(r.width)}×${r2(r.height)}px`,
          docBounds: rect1x(v, sx, sy),
          parentRelBounds: relRect1x(v, v.parentElement),
          objectFit: getComputedStyle(v).objectFit,
          loadingStatus: v.readyState >= 2 ? "loaded" : "metadata-only",
          confidence: "Observed"
        });
      }

      // CSS background images inside section
      for (const el of sec.el.querySelectorAll("*")) {
        const cs = getComputedStyle(el);
        for (const l of bgLayers(cs, { urls: new Set() })) {
          if (l.kind === "image" && l.url) {
            const r = el.getBoundingClientRect();
            registerAsset(null, {
              kind: "css-bg",
              url: l.url,
              sectionId: sec.sectionId,
              elementLabel: elSelector(el),
              role: "css-background-image",
              intrinsicSize: "unknown (CSS background)",
              renderedSize: `${r2(r.width)}×${r2(r.height)}px`,
              docBounds: rect1x(el, sx, sy),
              parentRelBounds: relRect1x(el, el.parentElement),
              backgroundSize: l.size,
              backgroundPosition: l.position,
              backgroundRepeat: l.repeat,
              loadingStatus: "inspected-from-css",
              confidence: "Inspected"
            });
          }
        }
      }
    }

    // Build section specifications with full element trees (no 240-line global cap!)
    const allAnims = [...scrollRes.animations];
    const sections = sectionsMeta.map(sec => {
      const stageEl = sec.stickyEl || sec.el;
      const stageRect = stageEl.getBoundingClientRect();
      const compositionNotes = [];
      const layeringNotes = [];

      if (sec.sticky) {
        compositionNotes.push(
          `Outer track \`${elSelector(sec.el)}\` spans ${sec.docBounds.height}px (${sec.sticky.trackViewportMultiple}× viewport height) while inner \`${sec.sticky.selector}\` uses \`position: ${sec.sticky.position}; top: ${sec.sticky.topPx}px\` (${sec.sticky.viewportBounds.width}×${sec.sticky.viewportBounds.height}px pinned viewport).`
        );
      }
      if (sec.marginTopPx < -10) {
        layeringNotes.push(`Overlaps previous section via \`margin-top: ${sec.marginTopPx}px\` and \`z-index: ${sec.zIndex}\` (stacking curtain effect).`);
      }

      // Inspect direct & near-stage children for absolute overlays, alignment, cropping
      const absLayers = [], flowLayers = [];
      for (const c of stageEl.children) {
        if (c.id === "cs-host") continue;
        const ccs = getComputedStyle(c);
        if (ccs.display === "none") continue;
        const cb = relRect1x(c, stageEl);
        const info = { el: c, sel: elSelector(c), cs: ccs, cb };
        if (ccs.position === "absolute" || ccs.position === "fixed") absLayers.push(info);
        else flowLayers.push(info);
      }
      if (absLayers.length && flowLayers.length) {
        layeringNotes.push(
          `Layered composition: ${absLayers.map(a => `\`${a.sel}\` (absolute, z:${a.cs.zIndex}, ${a.cb.width}×${a.cb.height}px)`).join(", ")} layered alongside flow container(s) ${flowLayers.map(f => `\`${f.sel}\` (pos:${f.cs.position}, z:${f.cs.zIndex})`).join(", ")}.`
        );
      }

      // Check off-viewport / scroll-staged children inside section
      const offStage = [];
      for (const c of stageEl.querySelectorAll("article,div,section")) {
        if (c.id === "cs-host") continue;
        const ccs = getComputedStyle(c);
        if (ccs.position !== "absolute") continue;
        const rel = relRect1x(c, stageEl);
        if (rel.y > stageRect.height - 10) {
          offStage.push(`${elSelector(c)} starts at relY=${rel.y}px (below sticky stage)`);
        } else if (rel.x > stageRect.width - 10) {
          offStage.push(`${elSelector(c)} starts at relX=${rel.x}px (to right of stage)`);
        }
      }
      if (offStage.length) {
        compositionNotes.push(`Scroll-staged off-viewport elements at scroll=0: ${offStage.slice(0, 8).join("; ")}.`);
      }

      // Check cropped assets in this section
      const secAssets = assetRecords.filter(a => a.sectionId === sec.sectionId);
      for (const a of secAssets) {
        if (a.croppedByParent) {
          compositionNotes.push(`Asset ${a.assetId} (\`${a.elementLabel}\`, ${a.renderedSize}) extends beyond its \`overflow: hidden\` parent and is visually cropped.`);
        }
      }

      const hTrack = scrollRes.horizontalTracks.find(h => h.sectionId === sec.sectionId) || null;
      if (hTrack) {
        compositionNotes.push(
          `Horizontal scroll rail \`${hTrack.trackSelector}\`: ${hTrack.trackTotalWidth}px wide across ${hTrack.panelCount} panels (${hTrack.panelWidth}×${hTrack.panelHeight}px each) inside a ${hTrack.viewportWidth}px clipped viewport; vertical scroll drives horizontal translation (${hTrack.totalTranslateXPx}px).`
        );
      }

      // Internal container description
      let internalContainer = null;
      if (sec.containerEl) {
        const ccs = getComputedStyle(sec.containerEl);
        const layoutParts = [`display: ${ccs.display}`];
        if (ccs.display.includes("flex")) layoutParts.push(`direction: ${ccs.flexDirection}`, `justify: ${ccs.justifyContent}`, `align: ${ccs.alignItems}`, `wrap: ${ccs.flexWrap}`);
        if (ccs.display.includes("grid")) layoutParts.push(`cols: ${ccs.gridTemplateColumns}`, `rows: ${ccs.gridTemplateRows}`);
        if (num(ccs.gap) > 0) layoutParts.push(`gap: ${ccs.gap}`);
        internalContainer = {
          selector: elSelector(sec.containerEl),
          bounds: relRect1x(sec.containerEl, sec.el),
          maxWidth: ccs.maxWidth !== "none" ? ccs.maxWidth : undefined,
          padding: [ccs.paddingTop, ccs.paddingRight, ccs.paddingBottom, ccs.paddingLeft].join(" "),
          layoutModel: layoutParts.join(", ")
        };
      }

      // Typography hierarchy in section
      const typographyRoles = [];
      const seenTypo = new Set();
      for (const tEl of sec.el.querySelectorAll("h1,h2,h3,h4,p,a,button,span,strong,code,li")) {
        if (tEl.closest("#cs-host") || !isActuallyVisible(tEl)) continue;
        const tcs = getComputedStyle(tEl);
        if (tcs.display === "none" || tcs.visibility === "hidden") continue;
        const ownTxt = [...tEl.childNodes].filter(n => n.nodeType === 3 && n.data.trim()).map(n => tidy(n.data)).join(" ");
        const txt = ownTxt || (tEl.children.length === 0 ? tidy(tEl.textContent) : "");
        if (!txt) continue;
        const tag = tEl.tagName.toLowerCase();
        const role = /^h1$/.test(tag) ? "main-heading" : /^h[2-4]$/.test(tag) ? "section-heading"
          : tag === "a" || tag === "button" ? "interactive-label"
          : tag === "p" ? "paragraph" : "supporting-label";
        const fs = r2(num(tcs.fontSize));
        const key = `${role}|${fs}|${tcs.fontWeight}|${normColor(tcs.color)}`;
        if (seenTypo.has(key) || typographyRoles.length >= 16) continue;
        seenTypo.add(key);
        typographyRoles.push({
          role,
          sample: txt.slice(0, 64),
          font: (tcs.fontFamily || "").split(",")[0].replace(/["']/g, "").trim(),
          sizePx: fs,
          weight: String(tcs.fontWeight),
          lineHeight: tcs.lineHeight,
          letterSpacing: tcs.letterSpacing,
          color: normColor(tcs.color) || tcs.color,
          align: tcs.textAlign
        });
      }

      // Build clean per-section element tree (parent-relative coords, collapsing pure unstyled single-child wrappers)
      const elementTree = [];
      const MAX_SEC_LINES = 140;
      const emitTree = (el, parentEl, depth) => {
        if (elementTree.length >= MAX_SEC_LINES || depth > 14 || !el || el.nodeType !== 1 || el.id === "cs-host") return;
        const t = el.tagName.toLowerCase();
        if (SKIP.has(el.tagName.toUpperCase())) return;
        const cs = getComputedStyle(el);
        if (cs.display === "none" || cs.visibility === "hidden") return;
        const rb = relRect1x(el, parentEl);
        if (rb.width < 0.5 && rb.height < 0.5 && cs.display !== "contents") return;

        const bg = normColor(cs.backgroundColor);
        const bgGrad = cs.backgroundImage && cs.backgroundImage !== "none" ? normColorsInCss(cs.backgroundImage, cs.color) : "";
        const hasBd = num(cs.borderTopWidth) > 0 || num(cs.borderBottomWidth) > 0;
        const blurFx = (cs.backdropFilter || cs.webkitBackdropFilter || "none") !== "none" ? (cs.backdropFilter || cs.webkitBackdropFilter) : "";
        const isPos = cs.position !== "static";
        const isFlexGrid = /flex|grid/.test(cs.display);
        const isStyled = !!(bg || bgGrad || hasBd || blurFx || cs.boxShadow !== "none" || cs.transform !== "none" || parseFloat(cs.opacity) < 0.99 || el.id || isPos || isFlexGrid);
        const kids = [...el.children].filter(k => k.id !== "cs-host" && !SKIP.has(k.tagName.toUpperCase()) && getComputedStyle(k).display !== "none");
        const ownTxt = [...el.childNodes].filter(n => n.nodeType === 3 && n.data.trim()).map(n => tidy(n.data)).join(" ");

        // Collapse pure unstyled wrapper div with 1 child and no own text
        if (depth > 0 && t === "div" && !isStyled && kids.length === 1 && !ownTxt) {
          emitTree(kids[0], parentEl, depth);
          return;
        }

        const pad = "  ".repeat(depth);
        const parts = [`rel:(${rb.x},${rb.y})`, `size:${rb.width}x${rb.height}`];
        if (cs.position !== "static") parts.push(`pos:${cs.position}`);
        if (cs.zIndex !== "auto") parts.push(`z:${cs.zIndex}`);
        if (cs.display !== "block") parts.push(`display:${cs.display}`);
        if (cs.display.includes("flex") && cs.flexDirection !== "row") parts.push(`dir:${cs.flexDirection}`);
        if (cs.display.includes("grid") && cs.gridTemplateColumns !== "none") parts.push(`cols:${cs.gridTemplateColumns}`);
        if (num(cs.gap) > 0) parts.push(`gap:${cs.gap}`);
        if (bg) parts.push(`bg:${bg}`);
        if (bgGrad) parts.push(`bgImg:${bgGrad.slice(0, 120)}`);
        if (hasBd) parts.push(`border:${cs.borderTopWidth} ${normColor(cs.borderTopColor) || cs.borderTopColor}`);
        if (cs.borderRadius !== "0px") parts.push(`r:${cs.borderRadius}`);
        if (blurFx) parts.push(`blur:${blurFx}`);
        if (cs.mixBlendMode !== "normal") parts.push(`blend:${cs.mixBlendMode}`);
        if (parseFloat(cs.opacity) < 0.99) parts.push(`op:${r2(parseFloat(cs.opacity))}`);
        if (cs.transform !== "none") parts.push(`tr:${cs.transform}`);
        const href = el.getAttribute("href");
        if (href) parts.push(`href:${JSON.stringify(href)}`);

        const assetId = seenAssetEl.get(el);
        if (assetId) parts.push(`asset:${assetId}`);
        if (ownTxt) parts.push(`text:${JSON.stringify(ownTxt.slice(0, 110))} (${r2(num(cs.fontSize))}px w${cs.fontWeight} ${normColor(cs.color) || cs.color})`);
        else if (!kids.length && tidy(el.textContent)) parts.push(`text:${JSON.stringify(tidy(el.textContent).slice(0, 110))}`);

        elementTree.push(`${pad}- ${elSelector(el)}: { ${parts.join(", ")} }`);
        for (const k of kids) {
          if (elementTree.length >= MAX_SEC_LINES) { elementTree.push(`${pad}  # ... additional child nodes omitted at ${MAX_SEC_LINES}-line section cap`); break; }
          emitTree(k, el, depth + 1);
        }
      };
      emitTree(sec.el, sec.el.parentElement || document.body, 0);

      const secAnims = allAnims.filter(a => a.sectionId === sec.sectionId);
      const secInts = interactionInfo.items.filter(i => i.sectionId === sec.sectionId);
      const semanticRole = sec.isTopNav ? "navbar" : sec.isFooter ? "footer"
        : hTrack ? "horizontal-scroll-section"
        : secAnims.length >= 2 && sec.sticky ? "scroll-animated-sticky-section"
        : sec.order === 2 && sec.el.querySelector("h1") ? "hero"
        : "content-section";

      const confidenceNotes = [
        "Section geometry, computed styles, and text hierarchy: [Observed]",
        secAnims.length ? `Scroll/runtime animations (${secAnims.length} detected): [Observed]` : "No runtime animations observed in this section: [Observed]",
        cssInfo.blockedStylesheets.length ? `Cross-origin stylesheets blocked (${cssInfo.blockedStylesheets.length}); CSS rules from accessible sheets: [Inspected]` : "All page stylesheets accessible: [Inspected]"
      ];

      return {
        sectionId: sec.sectionId,
        order: sec.order,
        tag: sec.tag,
        domId: sec.domId || undefined,
        className: sec.className || undefined,
        role: sec.role || undefined,
        title: sec.title,
        semanticRole,
        docBounds: sec.docBounds,
        marginTopPx: sec.marginTopPx,
        marginBottomPx: sec.marginBottomPx,
        zIndex: sec.zIndex,
        overflow: sec.overflow,
        background: sec.background,
        sticky: sec.sticky,
        internalContainer,
        horizontalTrack: hTrack,
        compositionNotes,
        layeringNotes,
        typographyRoles,
        elementTree,
        assetIds: secAssets.map(a => a.assetId),
        animationIds: secAnims.map(a => a.id),
        interactionIds: secInts.map(i => i.id),
        confidenceNotes
      };
    });

    const limitations = [
      "Tampermonkey userscript sandbox cannot capture full-page raster PNG screenshots (`captureVisibleTab` requires browser extension or headless CDP); visual pixel diffing requires external screenshot capture.",
      "Responsive breakpoints are [Inspected] from CSSOM `@media` rules rather than live-rendered at resized tablet/mobile viewports; live mobile layout remains [Untested] unless re-scanned at mobile viewport."
    ];
    if (cssInfo.blockedStylesheets.length) {
      limitations.push(`${cssInfo.blockedStylesheets.length} cross-origin stylesheet(s) blocked CSSOM inspection (${cssInfo.blockedStylesheets.join(", ")}).`);
    }

    return {
      scannerVersion: SCANNER,
      capturedAt: new Date().toISOString(),
      viewport: { width: innerWidth, height: innerHeight, devicePixelRatio: S },
      documentSize: { width: Math.round(cap.root.bounds.width / S), height: Math.round(cap.root.bounds.height / S) },
      frameworks: envInfo.frameworks,
      fonts: envInfo.fonts,
      cssVariables: cssInfo.cssVariables,
      keyframes: cssInfo.keyframes,
      breakpoints: cssInfo.breakpoints,
      coverage: {
        totalStylesheets: cssInfo.totalStylesheets,
        accessibleStylesheets: cssInfo.accessibleStylesheets,
        blockedStylesheets: cssInfo.blockedStylesheets,
        scrollCheckpointsSampled: scrollRes.sampleCount,
        probedInteractions: interactionInfo.probedCount,
        visualScreenshotsAvailable: false,
        limitations
      },
      sections,
      animations: allAnims,
      interactions: interactionInfo.items,
      assets: assetRecords
    };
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
      progress(1, "Preparing", "Waiting for preloader, fonts and lazy images…");
      await waitPreloader();
      document.querySelectorAll('img[loading="lazy"],iframe[loading="lazy"]').forEach(n => { n.loading = "eager"; });
      document.querySelectorAll("img[data-src],img[data-lazy-src]").forEach(img => { if (!img.currentSrc && !img.getAttribute("src")) img.src = img.dataset.src || img.dataset.lazySrc; });
      document.querySelectorAll("source[data-srcset]").forEach(s => { if (!s.getAttribute("srcset")) s.srcset = s.dataset.srcset; });
      try { await Promise.race([document.fonts.ready, sleep(2000)]); } catch (_) {}

      const envInfo = inspectEnvironment();
      const cssInfo = inspectStyleSheets();
      const sectionsMeta = discoverSections();
      const scrollProbe = createScrollProbe(sectionsMeta);

      const win = { el: scrollEl(), isWin: true, v: true, h: false, harvest: null };
      entries.push(win);
      if (!viewOnly) {
        await scrollEntry(win, "Page", 2, 30, origScroll, scrollProbe.checkpoints, y => scrollProbe.sample(y));
        scrollProbe.sampleReturnToZero();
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
        await waitRaf2();
        await sleep(160);
      }

      progress(62, "Analyzing design", "Reading layout, colors, text lines, gradients, SVGs and geometry…");
      await sleep(30);
      const harvests = viewOnly ? [] : entries.map(e => e.harvest).filter(Boolean);
      const cap = await makeCapture(entries, harvests, restoreFns);
      restoreFns.forEach(f => { try { f(); } catch (_) {} }); restoreFns.length = 0;
      hideHost(false);
      checkCancel();

      progress(72, "Probing behavior", "Inspecting canvas animations, section composition & interactions…");
      const canvasAnims = await probeCanvasAnimations(sectionsMeta);
      const scrollRes = scrollProbe.finalize();
      scrollRes.animations.push(...canvasAnims);
      const analysis = buildSiteAnalysis(sectionsMeta, envInfo, cssInfo, scrollRes, { items: [], probedCount: 0 }, cap);
      const interactionInfo = await probeInteractions(sectionsMeta, cssInfo);
      analysis.interactions = interactionInfo.items;
      analysis.coverage.probedInteractions = interactionInfo.probedCount;
      for (const sec of analysis.sections) {
        sec.interactionIds = interactionInfo.items.filter(i => i.sectionId === sec.sectionId).map(i => i.id);
      }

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
        assets, analysis, document: cap.root
      };
      $("s-el").textContent = cap.stats.elements.toLocaleString(); $("s-tx").textContent = cap.stats.text.toLocaleString();
      $("s-im").textContent = cap.stats.images.toLocaleString(); $("s-sv").textContent = cap.stats.svg.toLocaleString();
      busy = false;
      progress(100, "Scan complete", `${Math.round(cap.root.bounds.height / S)}px tall · ${analysis.sections.length} sections · ${analysis.animations.length} animations · ${analysis.assets.length} assets`);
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
    const bgMap = new Map(), fgMap = new Map(), bdMap = new Map(), gradSet = new Set(), shadowSet = new Set(), radMap = new Map(), fontMap = new Map(), widthMap = new Map();
    const bump = (m, k) => { if (k) m.set(k, (m.get(k) || 0) + 1); };
    const topK = (m, n) => [...m.entries()].sort((a, b) => b[1] - a[1]).slice(0, n);

    (function walk(n, d) {
      const st = n.style || {}, w = px(n.bounds.width), h = px(n.bounds.height);
      bump(bgMap, st.backgroundColor); bump(fgMap, st.fill || st.color); bump(bdMap, st.borderColor || (st.outline && st.outline.color));
      if (Array.isArray(st.backgroundLayers)) st.backgroundLayers.forEach(l => { if (l.kind === "gradient" && l.value) gradSet.add(l.value); });
      if (st.boxShadow) shadowSet.add(st.boxShadow);
      if (Array.isArray(st.radii) && st.radii.some(r => r > 0)) bump(radMap, st.radii.map(r => px(r) + "px").join(" "));
      if (n.type === "text" && n.text && n.text.trim()) bump(fontMap, `${st.fontFamily || "sans-serif"} · ${px(st.fontSize)}px · w${st.fontWeight || 400}`);
      if (d <= 4 && n.type === "container" && w >= 480 && w < px(res.canvas.width) - 40 && h >= 40) bump(widthMap, w + "px");
      (n.children || []).forEach(c => walk(c, d + 1));
    })(res.document, 0);

    const a = res.analysis;
    const pageW = px(res.canvas.width), pageH = px(res.canvas.height);
    const vp = res.source.viewport || { width: pageW, height: 900 };
    const rootBg = (res.document.style && res.document.style.backgroundColor) || "#ffffff";
    const out = [
      `# Website Design & Behavioral Specification — ${res.source.title || "Captured Site"}`,
      "",
      "> Complete reverse-engineered specification (layout, spatial composition, assets, typography, animations, scroll mechanics, interactions, and responsive rules) for AI coding agents.",
      "> **Coordinate Convention:** All measurements are in **1× CSS pixels**. Document coordinates `(docX, docY)` originate at the top-left of the document at `scrollY = 0`. Parent-relative coordinates `rel:(x,y)` originate at the element's parent top-left.",
      "",
      "## Part A — Website Overview",
      `- **URL:** ${res.source.url} \`[Observed]\``,
      `- **Title:** ${res.source.title || "Untitled"} \`[Observed]\``,
      `- **Capture Timestamp:** ${res.source.capturedAt || new Date().toISOString()} \`[Observed]\``,
      `- **Viewport:** ${vp.width}px × ${vp.height}px · **Device Pixel Ratio:** ${scale} \`[Observed]\``,
      `- **Full Document Dimensions (1× CSS):** ${pageW}px × ${pageH}px \`[Observed]\``,
      `- **Root Background:** \`${rootBg}\` \`[Observed]\``,
      `- **Detected Stack / Libraries:** ${a ? a.frameworks.join(", ") : "Unknown (legacy capture)"} \`[Inspected]\``,
      `- **Totals:** ${a ? a.sections.length : "Unknown"} top-level sections · ${res.metadata ? res.metadata.elementCount : 0} DOM nodes · ${a ? a.assets.length : (res.metadata ? res.metadata.imageCount : 0)} mapped assets · ${a ? a.animations.length : 0} animations · ${a ? a.interactions.length : 0} interactive controls \`[Observed]\``,
      ...(a ? [
        `- **Inspection Coverage:** ${a.coverage.accessibleStylesheets}/${a.coverage.totalStylesheets} stylesheets inspected · ${a.coverage.scrollCheckpointsSampled} scroll checkpoints sampled · ${a.coverage.probedInteractions} safe interactive controls probed \`[Observed]\``,
        "- **Known Limitations:**",
        ...a.coverage.limitations.map(l => `  - ${l} \`[Unavailable/Untested]\``)
      ] : ["- **Known Limitations:** Legacy JSON capture without live behavioral `analysis` payload; runtime scroll/animation/hover data is `Unknown`."]),
      "",
      "## Part B — Global Design System",
      "### Colors & Surfaces",
      `- **Backgrounds:** ${topK(bgMap, 10).map(([v, c]) => `\`${v}\` (×${c})`).join(", ") || `\`${rootBg}\``}`,
      `- **Text / Ink:** ${topK(fgMap, 10).map(([v, c]) => `\`${v}\` (×${c})`).join(", ") || "default"}`,
      `- **Borders / Outlines:** ${topK(bdMap, 8).map(([v, c]) => `\`${v}\` (×${c})`).join(", ") || "none"}`,
      ...(gradSet.size ? ["- **Gradients:**", ...[...gradSet].slice(0, 8).map(g => `  - \`${g}\``)] : []),
      ...(a && Object.keys(a.cssVariables).length ? [
        "- **CSS Custom Properties (`:root`):**",
        ...Object.entries(a.cssVariables).slice(0, 30).map(([k, v]) => `  - \`${k}: ${v}\``)
      ] : []),
      "",
      "### Typography & Font Loading",
      ...topK(fontMap, 12).map(([v, c]) => `- \`${v}\` (×${c})`),
      ...(a && a.fonts.length ? [
        "- **Font Loading Status (`document.fonts`):** " + a.fonts.slice(0, 12).map(f => `\`${f.family}\` w${f.weight} (${f.status})`).join(", ")
      ] : []),
      "",
      "### Containers, Radii & Elevation",
      `- **Container Widths:** ${topK(widthMap, 6).map(([v]) => `\`${v}\``).join(", ") || `\`${pageW}px\``}`,
      `- **Border Radii:** ${topK(radMap, 8).map(([v]) => `\`${v}\``).join(", ") || "`0px`"}`,
      ...(shadowSet.size ? ["- **Box Shadows:**", ...[...shadowSet].slice(0, 6).map(s => `  - \`${s}\``)] : [])
    ];

    if (a) {
      out.push("", "## Part C — Complete Page Structure (Visual Top-to-Bottom Order)");
      out.push("| # | Section ID | Semantic Role | Title | Doc Y..End (1× px) | Size (W×H) | Sticky / Track |");
      out.push("|---|---|---|---|---|---|---|");
      for (const s of a.sections) {
        const yEnd = Math.round(s.docBounds.y + s.docBounds.height);
        const stInfo = s.sticky
          ? `${s.sticky.position} top:${s.sticky.topPx}px (${s.sticky.trackViewportMultiple}× vh${s.horizontalTrack ? `, H-rail ${s.horizontalTrack.panelCount} panels` : ""})`
          : "normal flow";
        out.push(`| ${s.order} | \`${s.sectionId}\` | ${s.semanticRole} | ${s.title.replace(/\|/g, "/")} | ${Math.round(s.docBounds.y)}–${yEnd}px | ${Math.round(s.docBounds.width)}×${Math.round(s.docBounds.height)}px | ${stInfo} |`);
      }

      out.push("", "## Part D — Detailed Section Specifications");
      for (const s of a.sections) {
        out.push("", `### D.${s.order} ${s.title} (\`${s.sectionId}\`)`);
        out.push(`1. **Identity:** \`<${s.tag}>\`${s.domId ? ` \`#${s.domId}\`` : ""}${s.className ? ` \`.${s.className.split(/\s+/).slice(0, 3).join(".")}\`` : ""} · Role: \`${s.semanticRole}\` \`[Observed]\``);
        out.push(`2. **Document Bounds (scrollY=0, 1× CSS):** \`x=${s.docBounds.x}px, y=${s.docBounds.y}px, width=${s.docBounds.width}px, height=${s.docBounds.height}px\`${s.marginTopPx ? ` (margin-top: \`${s.marginTopPx}px\`)` : ""} · \`z-index: ${s.zIndex}\` · \`overflow: ${s.overflow}\` \`[Observed]\``);
        if (s.sticky) {
          out.push(`3. **Sticky / Scroll Track:** \`${s.sticky.selector}\` is \`position: ${s.sticky.position}; top: ${s.sticky.topPx}px\`, viewport box \`${s.sticky.viewportBounds.width}×${s.sticky.viewportBounds.height}px\`, outer track \`${s.sticky.outerTrackHeightPx}px\` (${s.sticky.trackViewportMultiple}× vh, scroll travel \`${s.sticky.scrollTravelPx}px\`), pinning verified during scroll: \`${s.sticky.pinnedObserved}\` \`[Observed]\``);
        }
        out.push(`4. **Background & Effects:** bg=\`${s.background.color || "transparent"}\`${s.background.layers.length ? `, layers=[${s.background.layers.join("; ")}]` : ""}${s.background.borderRadius ? `, radius=\`${s.background.borderRadius}\`` : ""}${s.background.border ? `, border=\`${s.background.border}\`` : ""}${s.background.backdropFilter ? `, backdrop-filter=\`${s.background.backdropFilter}\`` : ""}${s.background.boxShadow ? `, shadow=\`${s.background.boxShadow}\`` : ""} \`[Observed]\``);
        if (s.internalContainer) {
          out.push(`5. **Internal Container:** \`${s.internalContainer.selector}\` @ rel(${s.internalContainer.bounds.x},${s.internalContainer.bounds.y}) \`${s.internalContainer.bounds.width}×${s.internalContainer.bounds.height}px\`${s.internalContainer.maxWidth ? `, max-width: \`${s.internalContainer.maxWidth}\`` : ""}, padding: \`${s.internalContainer.padding}\`, layout: \`${s.internalContainer.layoutModel}\` \`[Observed]\``);
        }
        if (s.compositionNotes.length || s.layeringNotes.length) {
          out.push("6. **Visual Composition & Layering:**");
          for (const n of [...s.layeringNotes, ...s.compositionNotes]) out.push(`   - ${n} \`[Observed]\``);
        }
        if (s.horizontalTrack) {
          const ht = s.horizontalTrack;
          out.push(`7. **Horizontal Scroll Behavior (\`${ht.trackSelector}\`):**`);
          out.push(`   - Mode: \`${ht.direction}\` · Track width: \`${ht.trackTotalWidth}px\` · Clipped viewport: \`${ht.viewportWidth}px\` · Panels: ${ht.panelCount} (\`${ht.panelWidth}×${ht.panelHeight}px\` each) · Total X shift: \`${ht.totalTranslateXPx}px\` over \`${ht.scrollTravelPx}px\` vertical scroll \`[${ht.confidence}]\``);
          if (ht.dwellPlateaus.length) out.push(`   - Dwell plateaus: ${ht.dwellPlateaus.join("; ")} \`[Observed]\``);
          for (const p of ht.panels) {
            out.push(`   - **Panel ${String(p.index).padStart(2, "0")} — ${p.title}:** (${p.bounds.width}×${p.bounds.height}px) Copy: ${p.texts.map(t => `"${t}"`).join(" | ")}${p.assets.length ? ` · Assets: ${p.assets.join(", ")}` : ""}${p.buttons.length ? ` · Controls: ${p.buttons.join(", ")}` : ""}`);
          }
        }
        if (s.typographyRoles.length) {
          out.push("8. **Typography Hierarchy:**");
          for (const tr of s.typographyRoles) {
            out.push(`   - \`${tr.role}\`: ${tr.font} ${tr.sizePx}px w${tr.weight} lh:${tr.lineHeight} ls:${tr.letterSpacing} color:\`${tr.color}\` align:${tr.align} — e.g. \`${JSON.stringify(tr.sample)}\``);
          }
        }
        out.push("9. **Element Hierarchy (parent-relative 1× CSS px):**");
        out.push("```yaml");
        out.push(...s.elementTree);
        out.push("```");
        if (s.assetIds.length) out.push(`10. **Assets in Section:** ${s.assetIds.join(", ")} (see Part H)`);
        if (s.animationIds.length) out.push(`11. **Animations in Section:** ${s.animationIds.join(", ")} (see Part E)`);
        if (s.interactionIds.length) out.push(`12. **Interactions in Section:** ${s.interactionIds.join(", ")} (see Part F)`);
        out.push(`13. **Confidence & Missing Info:** ${s.confidenceNotes.join(" · ")}`);
      }

      out.push("", "## Part E — Animation Timeline");
      if (a.animations.length) {
        out.push("| ID | Section | Target | Kind | Trigger | Initial -> Peak -> Final | Scroll Window / Duration | Reversible | Confidence |");
        out.push("|---|---|---|---|---|---|---|---|---|");
        for (const an of a.animations) {
          out.push(`| ${an.id} | \`${an.sectionId}\` | \`${an.target.replace(/\|/g, "/")}\` | ${an.kind} | ${an.trigger} | \`${an.initialState}\` -> \`${an.peakState}\` -> \`${an.finalState}\` | ${an.scrollWindow ? an.scrollWindow + " · " : ""}${an.duration} (${an.easing}) | ${an.reversible || "Unknown"} | ${an.confidence} |`);
        }
      } else {
        out.push("- No CSS, WAAPI, Canvas, or scroll-driven animations were observed during capture. `[Observed]`");
      }
      if (a.keyframes.length) {
        out.push("", "### CSS `@keyframes` Inspected");
        for (const kf of a.keyframes) out.push(`- \`@keyframes ${kf.name}\`: ${kf.summary} \`[Inspected]\``);
      }

      out.push("", "## Part F — Interaction Inventory");
      if (a.interactions.length) {
        for (const it of a.interactions) {
          out.push(`- **${it.id} [${it.sectionId}]** \`<${it.tag}>\` **${JSON.stringify(it.label)}** @ doc(${it.docBounds.x},${it.docBounds.y}) ${it.docBounds.width}×${it.docBounds.height}px · Default: \`${it.defaultStyle}\`${it.hoverCss ? ` · Hover: \`${it.hoverCss}\`` : ""}${it.focusCss ? ` · Focus: \`${it.focusCss}\`` : ""} · Behavior: ${it.probedOutcome} \`[${it.probeStatus}]\``);
        }
      } else {
        out.push("- No interactive controls detected.");
      }

      out.push("", "## Part G — Responsive Specification");
      out.push(`- **Live Tested Viewport:** ${vp.width}×${vp.height}px (DPR ${scale}) \`[Observed]\``);
      out.push("- **Untested Live Viewports:** Standard Tablet (~768px) and Mobile (~375px–390px) were NOT live-rendered in this single-viewport userscript pass; breakpoint rules below are `[Inspected]` from CSSOM `@media` rules.");
      if (a.breakpoints.length) {
        for (const bp of a.breakpoints) {
          out.push(`- **\`@media ${bp.condition}\`** (${bp.ruleCount} CSS rules) \`[Inspected]\`:`);
          for (const ch of bp.changes.slice(0, 16)) {
            const propsStr = Object.entries(ch.properties).map(([k, v]) => `${k}: ${v}`).join("; ");
            out.push(`  - \`${ch.selector}\`: \`${propsStr}\``);
          }
        }
      } else {
        out.push("- No accessible `@media` rules found in inspected stylesheets.");
      }

      out.push("", "## Part H — Asset Registry");
      if (a.assets.length) {
        for (const as of a.assets) {
          const ref = as.url && as.url.startsWith("data:") ? `[embedded data URI, ${as.intrinsicSize}]` : as.url;
          const extras = [
            as.objectFit ? `object-fit:${as.objectFit}` : "",
            as.objectPosition ? `object-pos:${as.objectPosition}` : "",
            as.backgroundSize ? `bg-size:${as.backgroundSize}` : "",
            as.maskImage ? `mask:${as.maskImage}` : "",
            as.mixBlendMode ? `blend:${as.mixBlendMode}` : "",
            as.croppedByParent ? "CROPPED_BY_PARENT" : "",
            as.svgSummary ? `svg(${as.svgSummary.viewBox || "no-vb"}, shapes:${JSON.stringify(as.svgSummary.shapes)}${as.svgSummary.elements ? `, elements:[${as.svgSummary.elements.join("; ")}]` : ""})` : ""
          ].filter(Boolean).join(" · ");
          out.push(`- **${as.assetId}** [${as.sectionId}] \`${as.kind}\` (${as.role}) · Intrinsic: ${as.intrinsicSize} · Rendered: ${as.renderedSize} @ doc(${as.docBounds.x},${as.docBounds.y}) / rel(${as.parentRelBounds.x},${as.parentRelBounds.y}) · Status: \`${as.loadingStatus}\`${extras ? ` · ${extras}` : ""} · Ref: ${ref} \`[${as.confidence}]\``);
        }
      } else {
        out.push("- No media/SVG/canvas assets recorded.");
      }
    }

    out.push("", "## Part I — Reconstruction Instructions");
    out.push("1. Preserve exact section order from **Part C** (do not merge distinct sticky/horizontal sections even if visually similar).");
    out.push("2. Use the exact original asset URLs / inline SVG geometry from **Part H**; never substitute placeholder photos for missing/cropped assets.");
    out.push("3. Recreate sticky tracks (`height > 100vh` outer track + `position: sticky; top: <navH>px` inner stage) and horizontal scroll rails (`translate3d(-X%, 0, 0)` driven by scroll progress) exactly as documented in **Part D** & **Part E**.");
    out.push("4. Preserve layered absolute backgrounds, masks (`mask-image`), `mix-blend-mode`, `backdrop-filter`, and off-viewport staged cards (`Part D`) rather than flattening them into static grids.");
    out.push("5. Implement every interactive state, hover transition, anchor jump, and tab/step selector mutation listed in **Part F**.");
    out.push("6. Apply all `@media` breakpoint overrides from **Part G** and verify mobile overflow, stacked grids, and hidden nav items.");

    out.push("", "## Part J — Verification Checklist");
    if (a) {
      out.push(`- [ ] Header height (\`${a.sections[0] ? a.sections[0].docBounds.height : 64}px\`), sticky behavior, logo, and all nav links match **Part D.1**.`);
      out.push(`- [ ] Total page height (~${pageH}px at ${vp.width}×${vp.height}px) and all ${a.sections.length} section vertical positions match **Part C**.`);
      out.push(`- [ ] All ${a.assets.length} assets from **Part H** load with matching \`object-fit\`, \`mask-image\`, \`mix-blend-mode\`, and cropping.`);
      out.push(`- [ ] All ${a.animations.length} observed scroll/SVG/canvas animations in **Part E** trigger and reverse across their exact scroll progress windows.`);
      out.push(`- [ ] All ${a.interactions.length} interactive controls in **Part F** reproduce their hover styles and probed click outcomes.`);
      out.push(`- [ ] Responsive breakpoints in **Part G** verified at <900px / mobile viewport (since live mobile rendering was not captured in desktop pass).`);
    } else {
      out.push("- [ ] Verify section order, typography, asset URLs, and interactive states against the original site.");
    }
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
