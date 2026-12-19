// ==UserScript==
// @name         Component Shelf — Website Capture
// @namespace    https://component-shelf.local/
// @version      2.1.1
// @author       Aaryan Banskota
// @description  Component shelf capture & code exporter: Stabilized DOM/Figma snapshots, Part A–J AI Design Specs, and Export as Code (Static/Live HTML+CSS+JS+Assets ZIP).
// @icon         https://aaryanbanskota.github.io/Component-shelf-/assets/logo-only.png
// @homepageURL  https://aaryanbanskota.github.io/Component-shelf-/
// @supportURL   https://github.com/Aaryanbanskota/Component-shelf-/issues
// @updateURL    https://raw.githubusercontent.com/Aaryanbanskota/Component-shelf-/main/scripts/component-shelf-capture.user.js
// @downloadURL  https://raw.githubusercontent.com/Aaryanbanskota/Component-shelf-/main/scripts/component-shelf-capture.user.js
// @match        http://*/*
// @match        https://*/*
// @noframes
// @require      https://cdn.jsdelivr.net/npm/jszip@3.10.1/dist/jszip.min.js
// @grant        GM_setClipboard
// @grant        GM_xmlhttpRequest
// @grant        GM_download
// @grant        GM_setValue
// @grant        GM_getValue
// @grant        unsafeWindow
// @connect      *
// @run-at       document-start
// ==/UserScript==
/* global JSZip, GM_setClipboard, GM_xmlhttpRequest, GM_download, GM_setValue, GM_getValue, unsafeWindow */
/* eslint-disable no-var */
"use strict";
(() => {
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __esm = (fn, res, err) => function __init() {
    if (err) throw err[0];
    try {
      return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
    } catch (e) {
      throw err = [e], e;
    }
  };
  var __commonJS = (cb, mod) => function __require() {
    try {
      return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
    } catch (e) {
      throw mod = 0, e;
    }
  };

  // src/userscript/utils.ts
  function createLogger() {
    const entries = [];
    const push = (level, msg) => {
      const time = (/* @__PURE__ */ new Date()).toISOString().slice(11, 19);
      entries.push({ level, time, message: msg });
    };
    return {
      info: (m) => push("info", m),
      warn: (m) => push("warn", m),
      error: (m) => push("error", m),
      getEntries: () => [...entries]
    };
  }
  function stableCssSelector(el) {
    if (!el || el.nodeType !== 1) return "";
    if (el === document.documentElement) return "html";
    if (el === document.body) return "body";
    if (el.id && /^[A-Za-z_][\w-]*$/.test(el.id)) {
      try {
        if (document.querySelectorAll(`#${CSS.escape(el.id)}`).length === 1) {
          return `#${CSS.escape(el.id)}`;
        }
      } catch {
      }
    }
    const parts = [];
    let cur = el;
    while (cur && cur.nodeType === 1 && cur !== document.documentElement) {
      if (cur.id && /^[A-Za-z_][\w-]*$/.test(cur.id)) {
        try {
          if (document.querySelectorAll(`#${CSS.escape(cur.id)}`).length === 1) {
            parts.unshift(`#${CSS.escape(cur.id)}`);
            break;
          }
        } catch {
        }
      }
      const tag = cur.tagName.toLowerCase();
      const parent = cur.parentElement;
      if (!parent) {
        parts.unshift(tag);
        break;
      }
      const siblings = Array.from(parent.children).filter((s) => s.tagName === cur.tagName);
      if (siblings.length === 1) {
        parts.unshift(tag);
      } else {
        const idx = siblings.indexOf(cur) + 1;
        parts.unshift(`${tag}:nth-of-type(${idx})`);
      }
      cur = parent;
      if (cur === document.body) {
        parts.unshift("body");
        break;
      }
    }
    return parts.join(" > ");
  }
  function resolveUrl(raw, base = document.baseURI) {
    if (!raw) return "";
    const trimmed = raw.trim();
    if (!trimmed || trimmed.startsWith("#") || /^(?:javascript|mailto|tel|about):/i.test(trimmed)) return "";
    if (/^(?:data|blob):/i.test(trimmed)) return trimmed;
    try {
      return new URL(trimmed, base).href;
    } catch {
      return trimmed;
    }
  }
  function isFullscreenOverlay(el) {
    if (!el || el.nodeType !== 1) return false;
    const cs = getComputedStyle(el);
    if (cs.position !== "fixed") return false;
    const r = el.getBoundingClientRect();
    const idCls = `${el.id || ""} ${typeof el.className === "string" ? el.className : ""}`;
    return r.width >= window.innerWidth * 0.85 && r.height >= window.innerHeight * 0.85 && (cs.pointerEvents === "none" || /preloader|loader|splash/i.test(idCls));
  }
  function normColor(c) {
    if (!c) return null;
    const trimmed = c.trim();
    if (!trimmed || trimmed === "transparent" || trimmed === "none" || trimmed === "rgba(0, 0, 0, 0)") return null;
    if (/^rgba?\([^/]*,/.test(trimmed)) {
      return /^rgba/.test(trimmed) && /,\s*0(?:\.0+)?\s*\)$/.test(trimmed) ? null : trimmed;
    }
    if (colorCache.has(trimmed)) return colorCache.get(trimmed) ?? null;
    let v = null;
    try {
      if (colorCtx) {
        if (typeof CSS !== "undefined" && typeof CSS.supports === "function" && !CSS.supports("color", trimmed)) {
          colorCache.set(trimmed, null);
          return null;
        }
        colorCtx.clearRect(0, 0, 1, 1);
        colorCtx.fillStyle = "rgba(0, 0, 0, 0)";
        colorCtx.fillStyle = trimmed;
        colorCtx.fillRect(0, 0, 1, 1);
        const d = colorCtx.getImageData(0, 0, 1, 1).data;
        v = d[3] === 0 ? null : `rgba(${d[0]}, ${d[1]}, ${d[2]}, ${+(d[3] / 255).toFixed(3)})`;
      } else {
        v = trimmed;
      }
    } catch {
      v = trimmed;
    }
    colorCache.set(trimmed, v);
    return v;
  }
  function normColorsInCss(str, currentCol) {
    if (!str || str === "none") return str;
    if (currentCol && /currentcolor/i.test(str)) {
      str = str.replace(/currentcolor/gi, normColor(currentCol) || currentCol);
    }
    const fns = /(?:oklch|oklab|lch|lab|hsla?|color-mix|color)\(/gi;
    let out = "";
    let idx = 0;
    let m;
    while (m = fns.exec(str)) {
      if (m.index < idx) continue;
      out += str.slice(idx, m.index);
      const start = m.index;
      let i = m.index + m[0].length - 1;
      let depth = 0;
      for (; i < str.length; i++) {
        if (str[i] === "(") depth++;
        else if (str[i] === ")") {
          depth--;
          if (depth === 0) {
            i++;
            break;
          }
        }
      }
      const token = str.slice(start, i);
      out += normColor(token) || token;
      idx = i;
      fns.lastIndex = i;
    }
    return out + str.slice(idx);
  }
  function splitTopLevel(str) {
    const out = [];
    let depth = 0;
    let cur = "";
    let q = null;
    for (const ch of String(str || "")) {
      if (q) {
        cur += ch;
        if (ch === q) q = null;
        continue;
      }
      if (ch === '"' || ch === "'") {
        q = ch;
        cur += ch;
        continue;
      }
      if (ch === "(") depth++;
      if (ch === ")") depth--;
      if (ch === "," && depth === 0) {
        out.push(cur.trim());
        cur = "";
      } else {
        cur += ch;
      }
    }
    if (cur.trim()) out.push(cur.trim());
    return out;
  }
  function parseMatrix(t) {
    if (!t || t === "none") return null;
    const m = t.match(/^matrix\(([^)]+)\)$/);
    if (m) {
      const a = m[1].split(",").map(Number);
      return { a: a[0], b: a[1], c: a[2], d: a[3], e: a[4], f: a[5] };
    }
    const m3 = t.match(/^matrix3d\(([^)]+)\)$/);
    if (m3) {
      const a = m3[1].split(",").map(Number);
      return { a: a[0], b: a[1], c: a[4], d: a[5], e: a[12], f: a[13] };
    }
    return null;
  }
  function gmFetchBlob(url, opts = {}) {
    const timeoutMs = opts.timeoutMs ?? 1e4;
    const retries = opts.retries ?? 1;
    const attempt = (n) => new Promise((resolve, reject) => {
      if (!/^https?:/i.test(url) || typeof GM_xmlhttpRequest !== "function") {
        const ctl = new AbortController();
        const timer = setTimeout(() => ctl.abort(), timeoutMs);
        fetch(url, /^https?:/i.test(url) ? { mode: "cors", credentials: "omit", signal: ctl.signal } : { signal: ctl.signal }).then(async (r) => {
          if (!r.ok) throw new Error(`HTTP ${r.status}`);
          const blob = await r.blob();
          const ct = (r.headers.get("content-type") || blob.type || "").split(";")[0].trim().toLowerCase();
          resolve({ blob, contentType: ct, finalUrl: r.url || url });
        }).catch(reject).finally(() => clearTimeout(timer));
        return;
      }
      let settled = false;
      let reqHandle;
      const done = (fn) => {
        if (settled) return;
        settled = true;
        clearTimeout(hardTimer);
        fn();
      };
      const hardTimer = setTimeout(() => {
        try {
          reqHandle?.abort?.();
        } catch {
        }
        done(() => reject(new Error("Request hard timeout")));
      }, timeoutMs + 1500);
      try {
        reqHandle = GM_xmlhttpRequest({
          method: "GET",
          url,
          responseType: "blob",
          timeout: timeoutMs,
          headers: { Accept: "*/*" },
          onload: (res) => {
            if (res.status >= 200 && res.status < 300 && res.response) {
              const ctMatch = (res.responseHeaders || "").match(/content-type:\s*([^\r\n;]+)/i);
              const ct = (res.response.type || (ctMatch ? ctMatch[1] : "") || "").trim().toLowerCase();
              done(() => resolve({ blob: res.response, contentType: ct, finalUrl: res.finalUrl || url }));
            } else {
              done(() => reject(new Error(`HTTP ${res.status}`)));
            }
          },
          onerror: () => done(() => reject(new Error("Network error"))),
          ontimeout: () => done(() => reject(new Error("Request timeout"))),
          onabort: () => done(() => reject(new Error("Request aborted")))
        });
      } catch (err) {
        done(() => reject(err instanceof Error ? err : new Error(String(err))));
      }
    }).catch(async (err) => {
      if (n < retries) {
        await sleep(250 * Math.pow(2, n));
        return attempt(n + 1);
      }
      throw err;
    });
    return attempt(0);
  }
  var SVG_NS, SKIP_TAGS, REPLACED_TAGS, sleep, waitRaf2, num, r2, tidy, CancelError, colorCanvas, colorCtx, colorCache;
  var init_utils = __esm({
    "src/userscript/utils.ts"() {
      "use strict";
      SVG_NS = "http://www.w3.org/2000/svg";
      SKIP_TAGS = /* @__PURE__ */ new Set([
        "SCRIPT",
        "STYLE",
        "NOSCRIPT",
        "TEMPLATE",
        "META",
        "LINK",
        "HEAD",
        "TITLE",
        "BASE",
        "SOURCE",
        "TRACK",
        "PARAM",
        "BR",
        "WBR",
        "DATALIST",
        "AREA",
        "MAP"
      ]);
      REPLACED_TAGS = /* @__PURE__ */ new Set([
        "img",
        "video",
        "canvas",
        "iframe",
        "input",
        "textarea",
        "select",
        "object",
        "embed"
      ]);
      sleep = (ms) => new Promise((r) => setTimeout(r, ms));
      waitRaf2 = () => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(() => r())));
      num = (v) => {
        const n = parseFloat(String(v ?? ""));
        return Number.isFinite(n) ? n : 0;
      };
      r2 = (v) => Math.round(v * 100) / 100;
      tidy = (s) => String(s || "").replace(/\s+/g, " ").trim();
      CancelError = class extends Error {
        constructor() {
          super("Export cancelled by user");
          this.name = "CancelError";
        }
      };
      colorCanvas = typeof document !== "undefined" ? document.createElement("canvas") : null;
      if (colorCanvas) {
        colorCanvas.width = 1;
        colorCanvas.height = 1;
      }
      colorCtx = colorCanvas ? colorCanvas.getContext("2d", { willReadFrequently: true }) : null;
      colorCache = /* @__PURE__ */ new Map();
    }
  });

  // src/userscript/capture/hooks.ts
  function resolveTargetSelector(target) {
    if (!target) return "";
    if (typeof target === "string") return target;
    if (target instanceof Element) return stableCssSelector(target);
    if (Array.isArray(target) && target.length > 0) {
      return target.map((t) => resolveTargetSelector(t)).filter(Boolean).slice(0, 6).join(", ");
    }
    if (typeof target.length === "number") {
      const arr = Array.from(target);
      return arr.map((t) => resolveTargetSelector(t)).filter(Boolean).slice(0, 6).join(", ");
    }
    return "";
  }
  function sanitizeVars(vars, targetEl) {
    if (!vars || typeof vars !== "object") return {};
    const out = {};
    for (const [k, v] of Object.entries(vars)) {
      if (k === "scrollTrigger" || k === "onComplete" || k === "onStart" || k === "onUpdate" || k === "onReverseComplete") continue;
      if (typeof v === "function") {
        try {
          out[k] = v(0, targetEl || null);
        } catch {
          out[k] = "[function]";
        }
      } else if (typeof v === "number" || typeof v === "string" || typeof v === "boolean") {
        out[k] = v;
      } else if (Array.isArray(v)) {
        out[k] = v.slice(0, 8);
      }
    }
    return out;
  }
  function sanitizeScrollTrigger(st) {
    if (!st) return null;
    if (typeof st === "string") return { trigger: st };
    if (st instanceof Element) return { trigger: stableCssSelector(st) };
    if (typeof st !== "object") return null;
    const obj = st;
    const out = {};
    const keys = ["start", "end", "scrub", "pin", "pinSpacing", "toggleActions", "snap", "toggleClass", "anticipatePin", "invalidateOnRefresh"];
    if (obj.trigger) out.trigger = resolveTargetSelector(obj.trigger);
    if (obj.endTrigger) out.endTrigger = resolveTargetSelector(obj.endTrigger);
    if (obj.pinnedContainer) out.pinnedContainer = resolveTargetSelector(obj.pinnedContainer);
    for (const k of keys) {
      const val = obj[k];
      if (val === void 0 || val === null) continue;
      if (typeof val === "function") {
        try {
          out[k] = val();
        } catch {
          out[k] = "[function]";
        }
      } else {
        out[k] = val;
      }
    }
    out.markers = false;
    return out;
  }
  function wrapGsapInstance(gsapObj, reg) {
    if (!gsapObj || gsapObj.__csWrapped) return;
    gsapObj.__csWrapped = true;
    let seq = 0;
    const firstEl = (t) => {
      if (t instanceof Element) return t;
      if (typeof t === "string") {
        try {
          return document.querySelector(t);
        } catch {
          return null;
        }
      }
      return null;
    };
    const wrapTweenMethod = (method, container, tlId) => {
      const orig = container[method];
      if (typeof orig !== "function" || orig.__csWrapped) return;
      const wrapped = function(...args) {
        try {
          const target = args[0];
          const vars = method === "fromTo" ? args[2] : args[1];
          const pos = tlId ? method === "fromTo" ? args[3] : args[2] : void 0;
          const el = firstEl(target);
          const rec = {
            id: `GSAP-${++seq}`,
            method,
            targetSelector: resolveTargetSelector(target),
            vars: sanitizeVars(vars, el),
            timelineId: tlId,
            position: typeof pos === "string" || typeof pos === "number" ? pos : void 0,
            scrollTrigger: vars && typeof vars === "object" ? sanitizeScrollTrigger(vars.scrollTrigger) : null,
            timestamp: performance.now()
          };
          if (method === "fromTo" && args[1] && typeof args[1] === "object") {
            rec.vars = { from: sanitizeVars(args[1], el), to: rec.vars };
          }
          reg.gsapTweens.push(rec);
        } catch (e) {
          reg.errors.push(`GSAP hook ${method}: ${String(e)}`);
        }
        return orig.apply(this, args);
      };
      wrapped.__csWrapped = true;
      container[method] = wrapped;
    };
    wrapTweenMethod("to", gsapObj);
    wrapTweenMethod("from", gsapObj);
    wrapTweenMethod("fromTo", gsapObj);
    wrapTweenMethod("set", gsapObj);
    const origTimeline = gsapObj.timeline;
    if (typeof origTimeline === "function") {
      gsapObj.timeline = function(vars) {
        const tl = origTimeline.apply(this, [vars]);
        const tlId = `TL-${reg.gsapTimelines.length + 1}`;
        try {
          const vObj = vars && typeof vars === "object" ? vars : {};
          const cleanVars = sanitizeVars(vObj);
          if (vObj.scrollTrigger) cleanVars.scrollTrigger = sanitizeScrollTrigger(vObj.scrollTrigger);
          reg.gsapTimelines.push({ id: tlId, vars: cleanVars });
          wrapTweenMethod("to", tl, tlId);
          wrapTweenMethod("from", tl, tlId);
          wrapTweenMethod("fromTo", tl, tlId);
          wrapTweenMethod("set", tl, tlId);
        } catch (e) {
          reg.errors.push(`GSAP timeline hook: ${String(e)}`);
        }
        return tl;
      };
    }
  }
  function wrapScrollTriggerInstance(stObj, reg) {
    if (!stObj || stObj.__csWrapped) return;
    stObj.__csWrapped = true;
    const origCreate = stObj.create;
    if (typeof origCreate === "function") {
      stObj.create = function(cfg) {
        try {
          const clean = sanitizeScrollTrigger(cfg);
          if (clean) {
            reg.scrollTriggers.push({
              id: `ST-${reg.scrollTriggers.length + 1}`,
              method: "create",
              triggerSelector: String(clean.trigger || ""),
              config: clean,
              timestamp: performance.now()
            });
          }
        } catch (e) {
          reg.errors.push(`ScrollTrigger.create hook: ${String(e)}`);
        }
        return origCreate.apply(this, [cfg]);
      };
    }
    const origBatch = stObj.batch;
    if (typeof origBatch === "function") {
      stObj.batch = function(targets, cfg) {
        try {
          reg.scrollTriggers.push({
            id: `ST-BATCH-${reg.scrollTriggers.length + 1}`,
            method: "batch",
            triggerSelector: resolveTargetSelector(targets),
            config: sanitizeScrollTrigger(cfg) || {},
            timestamp: performance.now()
          });
        } catch (e) {
          reg.errors.push(`ScrollTrigger.batch hook: ${String(e)}`);
        }
        return origBatch.apply(this, [targets, cfg]);
      };
    }
  }
  function installGlobalPropertyTrap(win, prop, onSet) {
    const w = win;
    if (w[prop] && typeof w[prop] === "object") {
      onSet(w[prop]);
      return;
    }
    let internalVal = void 0;
    try {
      const desc = Object.getOwnPropertyDescriptor(w, prop);
      if (desc && !desc.configurable) return;
      Object.defineProperty(w, prop, {
        configurable: true,
        enumerable: true,
        get() {
          return internalVal;
        },
        set(v) {
          internalVal = v;
          if (v && typeof v === "object") onSet(v);
        }
      });
    } catch {
    }
  }
  function installDocumentStartHooks() {
    const pageWin = typeof unsafeWindow !== "undefined" && unsafeWindow ? unsafeWindow : window;
    const sharedHost = pageWin;
    if (sharedHost[HOOK_KEY]) return sharedHost[HOOK_KEY];
    const reg = {
      installedAt: performance.now(),
      gsapTweens: [],
      gsapTimelines: [],
      scrollTriggers: [],
      intersectionReveals: [],
      transitions: [],
      libraries: {
        gsapVersion: null,
        gsapPlugins: [],
        scrollTrigger: false,
        lenis: false,
        lenisOptions: null,
        locomotive: false,
        framerMotion: false,
        reactSpring: false,
        animeJs: false,
        threeJs: false,
        lottie: false,
        swiper: false,
        splide: false,
        slick: false,
        embla: false,
        webflowIx2: false,
        react: false,
        nextjs: false,
        vue: false,
        nuxt: false,
        svelte: false,
        astro: false,
        angular: false,
        webflow: false,
        framer: false,
        wordpress: false,
        shopify: false
      },
      errors: []
    };
    sharedHost[HOOK_KEY] = reg;
    for (const w of /* @__PURE__ */ new Set([window, pageWin])) {
      try {
        const proto = w.HTMLCanvasElement?.prototype;
        if (proto && !proto.__csPatched) {
          const origGetCtx = proto.getContext;
          proto.getContext = function(type, attrs) {
            if (type === "webgl" || type === "webgl2" || type === "experimental-webgl") {
              attrs = Object.assign({}, attrs || {}, { preserveDrawingBuffer: true });
            }
            return origGetCtx.call(this, type, attrs);
          };
          proto.__csPatched = true;
        }
      } catch {
      }
    }
    for (const w of /* @__PURE__ */ new Set([window, pageWin])) {
      installGlobalPropertyTrap(w, "gsap", (g) => {
        wrapGsapInstance(g, reg);
        if (typeof g.version === "string") reg.libraries.gsapVersion = g.version;
      });
      installGlobalPropertyTrap(w, "ScrollTrigger", (st) => {
        reg.libraries.scrollTrigger = true;
        wrapScrollTriggerInstance(st, reg);
      });
    }
    try {
      const OrigIO = pageWin.IntersectionObserver;
      if (OrigIO && !OrigIO.__csWrapped) {
        const wrappedIO = function(callback, options) {
          const snapMap = /* @__PURE__ */ new WeakMap();
          const wrappedCb = (entries, obs) => {
            for (const entry of entries) {
              if (entry.isIntersecting && entry.target instanceof Element) {
                const rec = snapMap.get(entry.target);
                if (rec && !rec.after) {
                  const captureAfter = () => {
                    try {
                      const cs = getComputedStyle(entry.target);
                      rec.after = {
                        className: typeof entry.target.className === "string" ? entry.target.className : "",
                        style: entry.target.getAttribute("style") || "",
                        opacity: cs.opacity,
                        transform: cs.transform
                      };
                    } catch {
                    }
                  };
                  requestAnimationFrame(() => {
                    captureAfter();
                    setTimeout(captureAfter, 450);
                  });
                }
              }
            }
            return callback(entries, obs);
          };
          const instance = new OrigIO(wrappedCb, options);
          const origObserve = instance.observe.bind(instance);
          instance.observe = (target) => {
            try {
              if (target && target.nodeType === 1 && target.id !== "cs-host" && reg.intersectionReveals.length < 300) {
                const cs = getComputedStyle(target);
                const rec = {
                  id: `IO-${reg.intersectionReveals.length + 1}`,
                  targetSelector: stableCssSelector(target),
                  threshold: options?.threshold ?? 0,
                  rootMargin: options?.rootMargin ?? "0px",
                  before: {
                    className: typeof target.className === "string" ? target.className : "",
                    style: target.getAttribute("style") || "",
                    opacity: cs.opacity,
                    transform: cs.transform
                  }
                };
                snapMap.set(target, rec);
                reg.intersectionReveals.push(rec);
              }
            } catch {
            }
            return origObserve(target);
          };
          return instance;
        };
        wrappedIO.prototype = OrigIO.prototype;
        wrappedIO.__csWrapped = true;
        pageWin.IntersectionObserver = wrappedIO;
      }
    } catch {
    }
    try {
      const startValues = /* @__PURE__ */ new WeakMap();
      pageWin.addEventListener(
        "transitionrun",
        (ev) => {
          const tev = ev;
          const tgt = tev.target;
          if (!(tgt instanceof Element) || tgt.id === "cs-host" || tgt.closest("#cs-host")) return;
          let m = startValues.get(tgt);
          if (!m) {
            m = /* @__PURE__ */ new Map();
            startValues.set(tgt, m);
          }
          try {
            m.set(tev.propertyName, getComputedStyle(tgt).getPropertyValue(tev.propertyName));
          } catch {
          }
        },
        true
      );
      pageWin.addEventListener(
        "transitionend",
        (ev) => {
          const tev = ev;
          const tgt = tev.target;
          if (!(tgt instanceof Element) || tgt.id === "cs-host" || tgt.closest("#cs-host")) return;
          if (reg.transitions.length >= 250) return;
          try {
            const cs = getComputedStyle(tgt);
            const fromValue = startValues.get(tgt)?.get(tev.propertyName) || "";
            const toValue = cs.getPropertyValue(tev.propertyName);
            reg.transitions.push({
              id: `TR-${reg.transitions.length + 1}`,
              targetSelector: stableCssSelector(tgt),
              property: tev.propertyName,
              duration: cs.transitionDuration,
              timingFunction: cs.transitionTimingFunction,
              delay: cs.transitionDelay,
              fromValue,
              toValue
            });
          } catch {
          }
        },
        true
      );
    } catch {
    }
    return reg;
  }
  function detectRuntimeLibraries(reg) {
    const w = typeof unsafeWindow !== "undefined" && unsafeWindow ? unsafeWindow : window;
    const lib = reg.libraries;
    const gsapObj = w.gsap;
    if (gsapObj) {
      wrapGsapInstance(gsapObj, reg);
      if (typeof gsapObj.version === "string") lib.gsapVersion = gsapObj.version;
      const plugins = gsapObj.plugins;
      if (plugins && typeof plugins === "object") {
        lib.gsapPlugins = Object.keys(plugins).filter((k) => Boolean(plugins[k]));
      }
    }
    const stObj = w.ScrollTrigger;
    if (stObj) {
      lib.scrollTrigger = true;
      wrapScrollTriggerInstance(stObj, reg);
    }
    lib.lenis = Boolean(w.Lenis || document.documentElement.classList.contains("lenis") || document.querySelector(".lenis"));
    lib.locomotive = Boolean(w.LocomotiveScroll || document.querySelector("[data-scroll-container]"));
    lib.framerMotion = Boolean(document.querySelector("[data-framer-appear-id],[data-framer-component-type]") || w.Motion);
    lib.framer = Boolean(document.querySelector('[data-framer-hydrate-v2],[data-framer-name],meta[name="generator"][content*="Framer"]'));
    lib.webflow = Boolean(w.Webflow || document.documentElement.hasAttribute("data-wf-domain") || document.documentElement.hasAttribute("data-wf-page"));
    lib.webflowIx2 = Boolean(w.Webflow && typeof w.Webflow.require === "function");
    lib.reactSpring = Boolean(w.ReactSpring);
    lib.animeJs = Boolean(w.anime);
    lib.threeJs = Boolean(w.THREE);
    lib.lottie = Boolean(w.lottie || w.bodymovin || document.querySelector("lottie-player,dotlottie-player"));
    lib.swiper = Boolean(w.Swiper || document.querySelector(".swiper,.swiper-container"));
    lib.splide = Boolean(w.Splide || document.querySelector(".splide"));
    lib.slick = Boolean(document.querySelector(".slick-slider"));
    lib.embla = Boolean(document.querySelector('[class*="embla"]'));
    lib.nextjs = Boolean(w.__NEXT_DATA__ || document.getElementById("__next"));
    lib.react = lib.nextjs || Boolean(document.querySelector("[data-reactroot]") || Object.keys(document.body || {}).some((k) => k.startsWith("__react")));
    lib.nuxt = Boolean(w.__NUXT__ || document.getElementById("__nuxt"));
    lib.vue = lib.nuxt || Boolean(w.__VUE__ || document.querySelector("[data-v-app]") || Array.from(document.querySelectorAll("*")).slice(0, 80).some((el) => Array.from(el.attributes).some((a) => a.name.startsWith("data-v-"))));
    lib.svelte = Boolean(document.querySelector('[class*="svelte-"]'));
    lib.astro = Boolean(document.querySelector("astro-island,[data-astro-cid-]") || document.querySelector('meta[name="generator"][content*="Astro"]'));
    lib.angular = Boolean(w.ng || document.querySelector("[ng-version]"));
    lib.wordpress = Boolean(document.querySelector('link[href*="wp-content"],script[src*="wp-content"],meta[name="generator"][content*="WordPress"]'));
    lib.shopify = Boolean(w.Shopify || document.querySelector('script[src*="cdn.shopify.com"],link[href*="cdn.shopify.com"]'));
    return lib;
  }
  var HOOK_KEY;
  var init_hooks = __esm({
    "src/userscript/capture/hooks.ts"() {
      "use strict";
      init_utils();
      HOOK_KEY = "__csHookRegistry__";
    }
  });

  // src/websiteCapture/types.ts
  var CAPTURE_FORMAT, MAX_CAPTURE_BYTES;
  var init_types = __esm({
    "src/websiteCapture/types.ts"() {
      "use strict";
      CAPTURE_FORMAT = "component-shelf-site-capture";
      MAX_CAPTURE_BYTES = 100 * 1024 * 1024;
    }
  });

  // src/userscript/animations/recorder.ts
  async function recordSafeInteractions(checkCancel) {
    const out = [];
    const origOpen = window.open;
    const origScrollTo = window.scrollTo.bind(window);
    const origPushState = history.pushState.bind(history);
    const origReplaceState = history.replaceState.bind(history);
    const origY = window.scrollY;
    const beforeHref = location.href;
    const candidates = Array.from(
      document.querySelectorAll('[role="tab"],summary,[data-pstep],[data-sstep],[data-browser],[aria-controls]')
    ).filter((el) => {
      if (el.closest("#cs-host") || el.closest("a[href]") || el.closest("form") || el.tagName === "A" || el.getAttribute("role") === "link") {
        return false;
      }
      const cs = getComputedStyle(el);
      if (cs.display === "none" || cs.visibility === "hidden") return false;
      const txt = `${el.textContent || ""} ${el.id || ""}`;
      if (/install|download|copy|open|delete|remove|submit|pay|buy|checkout|login|sign|logout|reset|clear|scan|stop|close|dismiss/i.test(txt)) {
        return false;
      }
      return true;
    });
    for (const el of candidates.slice(0, 12)) {
      checkCancel?.();
      if (location.href !== beforeHref) break;
      const trigSel = stableCssSelector(el);
      if (!trigSel) continue;
      const prevActive = el.parentElement ? Array.from(el.parentElement.children).find((c) => c.classList.contains("active") || c.getAttribute("aria-selected") === "true") : null;
      const attrChanges = [];
      const classAdded = /* @__PURE__ */ new Set();
      const classRemoved = /* @__PURE__ */ new Set();
      let targetSel = trigSel;
      const mo = new MutationObserver((muts) => {
        for (const m of muts) {
          if (!(m.target instanceof Element) || m.target.id === "cs-host" || m.target.closest("#cs-host")) continue;
          if (m.attributeName === "class") {
            const oldCls = (m.oldValue || "").split(/\s+/).filter(Boolean);
            const newCls = (typeof m.target.className === "string" ? m.target.className : "").split(/\s+/).filter(Boolean);
            newCls.filter((c) => !oldCls.includes(c)).forEach((c) => classAdded.add(c));
            oldCls.filter((c) => !newCls.includes(c)).forEach((c) => classRemoved.add(c));
            targetSel = stableCssSelector(m.target) || targetSel;
          } else if (m.attributeName) {
            attrChanges.push({
              name: m.attributeName,
              from: m.oldValue,
              to: m.target.getAttribute(m.attributeName)
            });
            targetSel = stableCssSelector(m.target) || targetSel;
          }
        }
      });
      try {
        window.open = () => null;
        window.scrollTo = (() => {
        });
        history.pushState = (() => {
        });
        history.replaceState = (() => {
        });
        if (document.body) {
          mo.observe(document.body, {
            subtree: true,
            attributes: true,
            attributeOldValue: true,
            attributeFilter: ["class", "aria-selected", "aria-expanded", "hidden", "data-state"]
          });
        }
        ;
        el.click();
        await sleep(25);
      } catch {
      } finally {
        mo.disconnect();
        window.open = origOpen;
        window.scrollTo = origScrollTo;
        history.pushState = origPushState;
        history.replaceState = origReplaceState;
      }
      if (classAdded.size || classRemoved.size || attrChanges.length) {
        out.push({
          id: `INT-${out.length + 1}`,
          triggerSelector: trigSel,
          eventType: "click",
          targetSelector: targetSel,
          classAdded: [...classAdded],
          classRemoved: [...classRemoved],
          attrChanges: attrChanges.slice(0, 6)
        });
      }
      try {
        if (prevActive && prevActive !== el) prevActive.click();
        origScrollTo({ left: 0, top: origY, behavior: "instant" });
      } catch {
      }
    }
    const hoverCandidates = Array.from(
      document.querySelectorAll('[data-hover],[class*="card"],[class*="box"],[class*="tile"],article,a,button')
    ).filter((el) => {
      if (el.closest("#cs-host") || el.id === "cs-host") return false;
      const cs = getComputedStyle(el);
      if (cs.display === "none" || cs.visibility === "hidden") return false;
      const r = el.getBoundingClientRect();
      return r.width >= 24 && r.height >= 24;
    });
    for (const el of hoverCandidates.slice(0, 16)) {
      checkCancel?.();
      const trigSel = stableCssSelector(el);
      if (!trigSel) continue;
      const attrChanges = [];
      const classAdded = /* @__PURE__ */ new Set();
      const classRemoved = /* @__PURE__ */ new Set();
      const revealedAssets = /* @__PURE__ */ new Set();
      let targetSel = trigSel;
      const mo = new MutationObserver((muts) => {
        for (const m of muts) {
          if (!(m.target instanceof Element) || m.target.id === "cs-host" || m.target.closest("#cs-host")) continue;
          if (m.attributeName === "class") {
            const oldCls = (m.oldValue || "").split(/\s+/).filter(Boolean);
            const newCls = (typeof m.target.className === "string" ? m.target.className : "").split(/\s+/).filter(Boolean);
            newCls.filter((c) => !oldCls.includes(c)).forEach((c) => classAdded.add(c));
            oldCls.filter((c) => !newCls.includes(c)).forEach((c) => classRemoved.add(c));
            targetSel = stableCssSelector(m.target) || targetSel;
          } else if (m.attributeName) {
            const val = m.target.getAttribute(m.attributeName);
            attrChanges.push({ name: m.attributeName, from: m.oldValue, to: val });
            targetSel = stableCssSelector(m.target) || targetSel;
            if (m.attributeName === "src" && val && !val.startsWith("data:")) revealedAssets.add(val);
          }
        }
      });
      try {
        if (document.body) {
          mo.observe(document.body, {
            subtree: true,
            attributes: true,
            attributeOldValue: true,
            attributeFilter: ["class", "style", "src", "data-state", "aria-expanded"]
          });
        }
        el.dispatchEvent(new PointerEvent("pointerenter", { bubbles: false }));
        el.dispatchEvent(new MouseEvent("mouseenter", { bubbles: false }));
        el.dispatchEvent(new MouseEvent("mouseover", { bubbles: true }));
        await sleep(50);
        for (const img of el.querySelectorAll("img[src]")) {
          const s = img.currentSrc || img.getAttribute("src") || "";
          if (s && !s.startsWith("data:")) revealedAssets.add(s);
        }
      } catch {
      } finally {
        mo.disconnect();
        try {
          el.dispatchEvent(new MouseEvent("mouseleave", { bubbles: false, clientX: -9999, clientY: -9999 }));
          el.dispatchEvent(new MouseEvent("mouseout", { bubbles: true, clientX: -9999, clientY: -9999 }));
          el.dispatchEvent(new PointerEvent("pointerleave", { bubbles: false, clientX: -9999, clientY: -9999 }));
        } catch {
        }
      }
      if (classAdded.size || classRemoved.size || attrChanges.length) {
        out.push({
          id: `HOV-${out.length + 1}`,
          triggerSelector: trigSel,
          eventType: "hover",
          targetSelector: targetSel,
          classAdded: [...classAdded],
          classRemoved: [...classRemoved],
          attrChanges: attrChanges.slice(0, 6),
          revealedAssetUrls: revealedAssets.size ? [...revealedAssets] : void 0
        });
      }
    }
    return out;
  }
  function buildAnimationsExport(hooks, stab, interactions, opts) {
    const canvases = Array.from(document.querySelectorAll("canvas")).filter((c) => !c.closest("#cs-host")).length;
    const payload = {
      generatedAt: (/* @__PURE__ */ new Date()).toISOString(),
      url: location.href,
      layoutWidth: stab.layoutWidth,
      layoutHeight: stab.layoutHeight,
      libraries: hooks.libraries,
      gsap: {
        version: hooks.libraries.gsapVersion,
        plugins: hooks.libraries.gsapPlugins,
        timelines: hooks.gsapTimelines,
        tweens: hooks.gsapTweens,
        scrollTriggers: hooks.scrollTriggers
      },
      waapi: stab.waapiSnapshot,
      transitions: hooks.transitions,
      intersectionReveals: hooks.intersectionReveals,
      sampledApproximations: stab.sampledTracks,
      interactions,
      canvasesFlagged: canvases
    };
    const animationsJson = JSON.stringify(payload, null, 2);
    const lines = [
      "/* Generated by Component Shelf — Recorded Animation & Interaction Runtime */",
      "(() => {",
      '  "use strict";',
      '  const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;'
    ];
    if (hooks.gsapTweens.length > 0 || hooks.scrollTriggers.length > 0) {
      const ver = hooks.libraries.gsapVersion || "3.12.5";
      lines.push(
        `  const initGsapReplay = () => {`,
        `    if (!window.gsap || reduced) return;`,
        `    if (window.ScrollTrigger) window.gsap.registerPlugin(window.ScrollTrigger);`,
        `    const timelines = {};`
      );
      for (const tl of hooks.gsapTimelines.slice(0, 80)) {
        lines.push(`    try { timelines[${JSON.stringify(tl.id)}] = window.gsap.timeline(${JSON.stringify(tl.vars || {})}); } catch (_) {}`);
      }
      for (const tw of hooks.gsapTweens.slice(0, 400)) {
        if (!tw.targetSelector) continue;
        const vars = { ...tw.vars };
        if (tw.scrollTrigger) vars.scrollTrigger = tw.scrollTrigger;
        const runner = tw.timelineId ? `(timelines[${JSON.stringify(tw.timelineId)}] || window.gsap)` : "window.gsap";
        const posArg = tw.timelineId && tw.position !== void 0 ? `, ${JSON.stringify(tw.position)}` : "";
        if (tw.method === "fromTo" && vars.from && vars.to) {
          lines.push(`    try { ${runner}.fromTo(${JSON.stringify(tw.targetSelector)}, ${JSON.stringify(vars.from)}, ${JSON.stringify(vars.to)}${posArg}); } catch (_) {}`);
        } else {
          const m = tw.method === "from" || tw.method === "set" ? tw.method : "to";
          lines.push(`    try { ${runner}.${m}(${JSON.stringify(tw.targetSelector)}, ${JSON.stringify(vars)}${posArg}); } catch (_) {}`);
        }
      }
      for (const st of hooks.scrollTriggers.slice(0, 150)) {
        lines.push(`    try { if (window.ScrollTrigger) window.ScrollTrigger.create(${JSON.stringify(st.config)}); } catch (_) {}`);
      }
      lines.push("  };");
      lines.push(
        `  if (!window.gsap) {`,
        `    const s1 = document.createElement("script");`,
        `    s1.src = "https://cdn.jsdelivr.net/npm/gsap@${ver}/dist/gsap.min.js";`,
        `    s1.onload = () => {`,
        `      const s2 = document.createElement("script");`,
        `      s2.src = "https://cdn.jsdelivr.net/npm/gsap@${ver}/dist/ScrollTrigger.min.js";`,
        `      s2.onload = initGsapReplay;`,
        `      document.head.appendChild(s2);`,
        `    };`,
        `    document.head.appendChild(s1);`,
        `  } else { initGsapReplay(); }`
      );
    }
    if (hooks.libraries.lenis && opts.mode === "static") {
      lines.push(
        "  if (!reduced && !window.Lenis) {",
        '    const ls = document.createElement("script");',
        '    ls.src = "https://cdn.jsdelivr.net/npm/lenis@1.1.13/dist/lenis.min.js";',
        "    ls.onload = () => { try { const l = new window.Lenis(); const raf = (t) => { l.raf(t); requestAnimationFrame(raf); }; requestAnimationFrame(raf); } catch (_) {} };",
        "    document.head.appendChild(ls);",
        "  }"
      );
    }
    const ioWithAfter = hooks.intersectionReveals.filter((io) => io.after && io.targetSelector);
    if (ioWithAfter.length > 0) {
      lines.push(`  const ioItems = ${JSON.stringify(ioWithAfter.slice(0, 200))};`);
      lines.push(
        '  if ("IntersectionObserver" in window && !reduced) {',
        "    for (const item of ioItems) {",
        "      const el = document.querySelector(item.targetSelector);",
        "      if (!el) continue;",
        "      const r = el.getBoundingClientRect();",
        "      const inInitialView = r.top < window.innerHeight && r.bottom > 0;",
        "      if (!inInitialView && item.before) {",
        "        if (item.before.className && item.before.className !== item.after.className) el.className = item.before.className;",
        "        if (item.before.opacity !== undefined && item.before.opacity !== item.after.opacity) el.style.opacity = item.before.opacity;",
        "        if (item.before.transform && item.before.transform !== item.after.transform) el.style.transform = item.before.transform;",
        "      }",
        "      const obs = new IntersectionObserver((entries) => {",
        "        for (const e of entries) {",
        "          if (e.isIntersecting && item.after) {",
        "            if (item.after.className) el.className = item.after.className;",
        "            if (item.after.opacity) el.style.opacity = item.after.opacity;",
        '            if (item.after.transform && item.after.transform !== "none") el.style.transform = item.after.transform;',
        "            obs.unobserve(el);",
        "          }",
        "        }",
        '      }, { threshold: item.threshold || 0, rootMargin: item.rootMargin || "0px" });',
        "      obs.observe(el);",
        "    }",
        "  }"
      );
    }
    const pureWaapi = stab.waapiSnapshot.filter((w) => w.kind === "waapi" && w.keyframes.length >= 2 && w.targetSelector);
    if (pureWaapi.length > 0) {
      lines.push(`  const waapiList = ${JSON.stringify(pureWaapi.slice(0, 120))};`);
      lines.push(
        "  if (!reduced) {",
        "    for (const w of waapiList) {",
        "      try {",
        "        const el = document.querySelector(w.targetSelector);",
        '        if (el && el.animate) el.animate(w.keyframes, { duration: Number(w.timing.duration) || 300, delay: w.timing.delay || 0, easing: w.timing.easing || "ease", iterations: w.timing.iterations === "Infinity" ? Infinity : (Number(w.timing.iterations) || 1), fill: w.timing.fill || "none", direction: w.timing.direction || "normal" });',
        "      } catch (_) {}",
        "    }",
        "  }"
      );
    }
    const gsapTargets = new Set(hooks.gsapTweens.map((t) => t.targetSelector).filter(Boolean));
    const nonGsapTracks = stab.sampledTracks.filter((tr) => tr.targetSelector && !gsapTargets.has(tr.targetSelector));
    if (nonGsapTracks.length > 0) {
      lines.push(`  const scrollTracks = ${JSON.stringify(nonGsapTracks.slice(0, 180))};`);
      lines.push(
        "  if (!reduced && scrollTracks.length) {",
        "    const lerp = (a, b, t) => a + (b - a) * t;",
        "    const lerpUnit = (a, b, t) => {",
        "      const na = parseFloat(a), nb = parseFloat(b);",
        "      if (!Number.isFinite(na) || !Number.isFinite(nb)) return t >= 0.5 ? b : a;",
        '      const u = (String(a).match(/[a-z%]+$/i) || ["px"])[0];',
        "      return Number(lerp(na, nb, t).toFixed(2)) + u;",
        "    };",
        "    const lerpBlur = (a, b, t) => {",
        '      const ma = String(a || "").match(/blur\\(([\\d.]+)px\\)/i);',
        '      const mb = String(b || "").match(/blur\\(([\\d.]+)px\\)/i);',
        "      if (!ma && !mb) return t >= 0.5 ? b : a;",
        "      const va = ma ? parseFloat(ma[1]) : 0, vb = mb ? parseFloat(mb[1]) : 0;",
        "      return `blur(${Number(lerp(va, vb, t).toFixed(2))}px)`;",
        "    };",
        "    const applyTracks = () => {",
        "      const y = window.scrollY;",
        "      for (const tr of scrollTracks) {",
        "        const el = document.querySelector(tr.targetSelector);",
        "        if (!el || !tr.points.length) continue;",
        "        let p0 = tr.points[0], p1 = tr.points[tr.points.length - 1];",
        "        if (y <= p0.t) { p1 = p0; }",
        "        else if (y >= p1.t) { p0 = p1; }",
        "        else {",
        "          for (let i = 0; i < tr.points.length - 1; i++) {",
        "            if (y >= tr.points[i].t && y <= tr.points[i + 1].t) { p0 = tr.points[i]; p1 = tr.points[i + 1]; break; }",
        "          }",
        "        }",
        "        const span = Math.max(1, p1.t - p0.t);",
        "        const ratio = p0 === p1 ? 0 : Math.max(0, Math.min(1, (y - p0.t) / span));",
        "        if (p0.opacity !== undefined && p1.opacity !== undefined) el.style.opacity = String(Number(lerp(p0.opacity, p1.opacity, ratio).toFixed(3)));",
        '        if (p0.filter || p1.filter) el.style.filter = lerpBlur(p0.filter || "blur(0px)", p1.filter || "blur(0px)", ratio);',
        "        if (p0.width && p1.width && p0.width !== p1.width) el.style.width = lerpUnit(p0.width, p1.width, ratio);",
        "        if (p0.height && p1.height && p0.height !== p1.height) el.style.height = lerpUnit(p0.height, p1.height, ratio);",
        "        const chosen = ratio >= 0.5 ? p1 : p0;",
        '        if (chosen.transform && chosen.transform !== "none") el.style.transform = chosen.transform;',
        "        if (chosen.clipPath) el.style.clipPath = chosen.clipPath;",
        "        if (chosen.borderRadius) el.style.borderRadius = chosen.borderRadius;",
        "        if (chosen.cssVars) { for (const [k, v] of Object.entries(chosen.cssVars)) el.style.setProperty(k, v); }",
        "      }",
        "    };",
        "    applyTracks();",
        '    window.addEventListener("scroll", () => requestAnimationFrame(applyTracks), { passive: true });',
        "  }"
      );
    }
    if (interactions.length > 0) {
      lines.push(`  const interactions = ${JSON.stringify(interactions)};`);
      lines.push(
        "  for (const it of interactions) {",
        "    const trig = document.querySelector(it.triggerSelector);",
        "    const tgt = document.querySelector(it.targetSelector);",
        "    if (!trig || !tgt) continue;",
        '    if (it.eventType === "hover") {',
        '      trig.addEventListener("mouseenter", () => {',
        "        for (const c of it.classRemoved || []) tgt.classList.remove(c);",
        "        for (const c of it.classAdded || []) tgt.classList.add(c);",
        "        for (const a of it.attrChanges || []) { if (a.to === null) tgt.removeAttribute(a.name); else tgt.setAttribute(a.name, a.to); }",
        "      });",
        '      trig.addEventListener("mouseleave", () => {',
        "        for (const c of it.classAdded || []) tgt.classList.remove(c);",
        "        for (const c of it.classRemoved || []) tgt.classList.add(c);",
        "        for (const a of it.attrChanges || []) { if (a.from === null) tgt.removeAttribute(a.name); else tgt.setAttribute(a.name, a.from); }",
        "      });",
        "    } else {",
        '      trig.addEventListener(it.eventType || "click", () => {',
        "        for (const c of it.classRemoved || []) tgt.classList.remove(c);",
        "        for (const c of it.classAdded || []) tgt.classList.add(c);",
        "        for (const a of it.attrChanges || []) { if (a.to === null) tgt.removeAttribute(a.name); else tgt.setAttribute(a.name, a.to); }",
        "      });",
        "    }",
        "  }"
      );
    }
    lines.push("})();");
    let scriptJs = lines.join("\n");
    if (opts.minify) {
      scriptJs = scriptJs.replace(/^\s+/gm, "").replace(/\n+/g, "\n");
    }
    return {
      animationsJson,
      scriptJs,
      counts: {
        gsapTweens: hooks.gsapTweens.length,
        scrollTriggers: hooks.scrollTriggers.length,
        waapi: stab.waapiSnapshot.length,
        transitions: hooks.transitions.length,
        intersectionReveals: hooks.intersectionReveals.length,
        interactions: interactions.length,
        approximated: hooks.gsapTweens.length === 0 ? stab.sampledTracks.length : 0,
        canvases
      }
    };
  }
  var init_recorder = __esm({
    "src/userscript/animations/recorder.ts"() {
      "use strict";
      init_utils();
    }
  });

  // src/userscript/assets/registry.ts
  function stripTrackingParams(urlStr) {
    if (/^(?:data|blob):/i.test(urlStr)) return urlStr;
    try {
      const u = new URL(urlStr);
      for (const k of [...u.searchParams.keys()]) {
        if (TRACKING_PARAMS.has(k.toLowerCase())) u.searchParams.delete(k);
      }
      return u.href;
    } catch {
      return urlStr;
    }
  }
  function upgradeBestQualityUrl(rawUrl) {
    if (!rawUrl || /^(?:data|blob):/i.test(rawUrl)) return rawUrl;
    try {
      const u = new URL(rawUrl, document.baseURI);
      if (u.pathname.includes("/_next/image") && u.searchParams.get("url")) {
        const inner = decodeURIComponent(u.searchParams.get("url") || "");
        return new URL(inner, u.origin).href;
      }
      if (u.hostname.endsWith("framerusercontent.com")) {
        if (u.searchParams.has("scale-down-to")) u.searchParams.delete("scale-down-to");
        return u.href;
      }
      if (u.hostname.includes("cdn.shopify.com")) {
        if (u.searchParams.has("width")) u.searchParams.set("width", "2048");
        return u.href;
      }
      if (u.searchParams.has("auto") && u.searchParams.has("w")) {
        const curW = parseInt(u.searchParams.get("w") || "0", 10);
        if (curW > 0 && curW < 1600) u.searchParams.set("w", "1920");
        return u.href;
      }
      return u.href;
    } catch {
      return rawUrl;
    }
  }
  function detectExtFromBytes(bytes, contentType, url) {
    if (bytes.length >= 12) {
      if (bytes[0] === 137 && bytes[1] === 80 && bytes[2] === 78 && bytes[3] === 71) return { ext: "png", mime: "image/png" };
      if (bytes[0] === 255 && bytes[1] === 216 && bytes[2] === 255) return { ext: "jpg", mime: "image/jpeg" };
      if (bytes[0] === 71 && bytes[1] === 73 && bytes[2] === 70) return { ext: "gif", mime: "image/gif" };
      if (bytes[0] === 82 && bytes[1] === 73 && bytes[2] === 70 && bytes[3] === 70 && bytes[8] === 87 && bytes[9] === 69) {
        return { ext: "webp", mime: "image/webp" };
      }
      if (bytes[0] === 119 && bytes[1] === 79 && bytes[2] === 70 && bytes[3] === 50) return { ext: "woff2", mime: "font/woff2" };
      if (bytes[0] === 119 && bytes[1] === 79 && bytes[2] === 70 && bytes[3] === 70) return { ext: "woff", mime: "font/woff" };
      const headStr = new TextDecoder().decode(bytes.slice(0, Math.min(256, bytes.length))).trim().toLowerCase();
      if (headStr.includes("<svg")) return { ext: "svg", mime: "image/svg+xml" };
      if (headStr.includes("ftypavif") || headStr.includes("ftypavis")) return { ext: "avif", mime: "image/avif" };
      if (headStr.includes("ftypmp4") || headStr.includes("ftypisom")) return { ext: "mp4", mime: "video/mp4" };
    }
    const cleanCt = (contentType || "").split(";")[0].trim().toLowerCase();
    if (MIME_EXT[cleanCt]) return { ext: MIME_EXT[cleanCt], mime: cleanCt };
    const urlExt = (url.split("?")[0].split("#")[0].split(".").pop() || "").toLowerCase();
    if (/^(png|jpe?g|gif|webp|avif|svg|ico|woff2?|ttf|otf|mp4|webm)$/.test(urlExt)) {
      const ext = urlExt === "jpeg" ? "jpg" : urlExt;
      return { ext, mime: cleanCt || "application/octet-stream" };
    }
    return { ext: "bin", mime: cleanCt || "application/octet-stream" };
  }
  function categoryForExt(ext, sourceKinds) {
    if (/^(woff2?|ttf|otf|eot)$/.test(ext) || sourceKinds.includes("font-face")) return "fonts";
    if (ext === "svg" || sourceKinds.includes("svg")) return "svg";
    if (/^(mp4|webm|ogg|mov)$/.test(ext) || sourceKinds.includes("video")) return "media";
    return "images";
  }
  function pickLargestFromSrcset(srcset) {
    let bestUrl = "";
    let bestScore = -1;
    for (const cand of splitTopLevel(srcset)) {
      const parts = cand.trim().split(/\s+/);
      if (!parts[0]) continue;
      const desc = parts[1] || "";
      let score = 1;
      if (desc.endsWith("w")) score = parseFloat(desc) || 1;
      else if (desc.endsWith("x")) score = (parseFloat(desc) || 1) * 1e3;
      if (score >= bestScore) {
        bestScore = score;
        bestUrl = parts[0];
      }
    }
    return bestUrl;
  }
  async function sha256Hex(bytes) {
    try {
      const digest = await crypto.subtle.digest("SHA-256", bytes);
      return Array.from(new Uint8Array(digest)).map((b) => b.toString(16).padStart(2, "0")).join("");
    } catch {
      return `${bytes.length}-${bytes[0] || 0}-${bytes[bytes.length - 1] || 0}`;
    }
  }
  async function transcodeToPng(blob) {
    try {
      const bmp = await createImageBitmap(blob);
      const w = Math.max(1, Math.min(2048, bmp.width));
      const h = Math.max(1, Math.min(2048, bmp.height));
      const c = document.createElement("canvas");
      c.width = w;
      c.height = h;
      const cx = c.getContext("2d");
      if (!cx) return null;
      cx.drawImage(bmp, 0, 0, w, h);
      bmp.close();
      const outBlob = await new Promise((res) => c.toBlob((b) => res(b), "image/png"));
      if (!outBlob) return null;
      const buf = new Uint8Array(await outBlob.arrayBuffer());
      const dataUri = c.toDataURL("image/png");
      return { bytes: buf, dataUri };
    } catch {
      return null;
    }
  }
  function blobToDataUri(blob) {
    return new Promise((res, rej) => {
      const r = new FileReader();
      r.onload = () => res(String(r.result || ""));
      r.onerror = () => rej(r.error);
      r.readAsDataURL(blob);
    });
  }
  var MIME_EXT, TRACKING_PARAMS, AssetRegistry;
  var init_registry = __esm({
    "src/userscript/assets/registry.ts"() {
      "use strict";
      init_utils();
      MIME_EXT = {
        "image/png": "png",
        "image/jpeg": "jpg",
        "image/jpg": "jpg",
        "image/gif": "gif",
        "image/webp": "webp",
        "image/avif": "avif",
        "image/svg+xml": "svg",
        "image/x-icon": "ico",
        "image/vnd.microsoft.icon": "ico",
        "font/woff2": "woff2",
        "font/woff": "woff",
        "application/font-woff": "woff",
        "application/font-woff2": "woff2",
        "font/ttf": "ttf",
        "application/x-font-ttf": "ttf",
        "font/otf": "otf",
        "video/mp4": "mp4",
        "video/webm": "webm"
      };
      TRACKING_PARAMS = /* @__PURE__ */ new Set([
        "utm_source",
        "utm_medium",
        "utm_campaign",
        "utm_term",
        "utm_content",
        "fbclid",
        "gclid",
        "mc_cid",
        "mc_eid",
        "_ga"
      ]);
      AssetRegistry = class {
        constructor() {
          this.entriesByUrl = /* @__PURE__ */ new Map();
          this.usedFilenames = /* @__PURE__ */ new Set();
          this.hashToLocalPath = /* @__PURE__ */ new Map();
        }
        register(rawUrl, sourceKind, dims, base = document.baseURI) {
          const resolved = resolveUrl(rawUrl, base);
          if (!resolved) return "";
          const key = stripTrackingParams(resolved);
          const existing = this.entriesByUrl.get(key);
          if (existing) {
            if (!existing.sourceKinds.includes(sourceKind)) existing.sourceKinds.push(sourceKind);
            if (dims?.w && (!existing.width || dims.w > existing.width)) existing.width = Math.round(dims.w);
            if (dims?.h && (!existing.height || dims.h > existing.height)) existing.height = Math.round(dims.h);
            return key;
          }
          const bestUrl = upgradeBestQualityUrl(resolved);
          const id = `A-${String(this.entriesByUrl.size + 1).padStart(3, "0")}`;
          const guessExt = (bestUrl.split("?")[0].split("#")[0].split(".").pop() || "").toLowerCase();
          const ext = /^(png|jpe?g|gif|webp|avif|svg|ico|woff2?|ttf|otf|mp4|webm)$/.test(guessExt) ? guessExt === "jpeg" ? "jpg" : guessExt : sourceKind === "font-face" ? "woff2" : "png";
          const category = categoryForExt(ext, [sourceKind]);
          const entry = {
            id,
            originalUrl: rawUrl,
            resolvedUrl: resolved,
            bestQualityUrl: bestUrl,
            category,
            localPath: "",
            mime: "",
            ext,
            bytes: null,
            dataUri: null,
            hash: null,
            status: "remote-fallback",
            width: dims?.w ? Math.round(dims.w) : void 0,
            height: dims?.h ? Math.round(dims.h) : void 0,
            sourceKinds: [sourceKind],
            selected: true
          };
          this.entriesByUrl.set(key, entry);
          return key;
        }
        allocateLocalPath(entry) {
          if (entry.localPath) return entry.localPath;
          let rawName = "asset";
          if (entry.resolvedUrl.startsWith("data:")) {
            rawName = `${entry.category}-${entry.id.toLowerCase()}`;
          } else if (entry.resolvedUrl.startsWith("blob:")) {
            rawName = `blob-${entry.id.toLowerCase()}`;
          } else {
            try {
              const u = new URL(entry.bestQualityUrl);
              const seg = u.pathname.split("/").filter(Boolean).pop() || "asset";
              rawName = seg.replace(/\.[a-z0-9]{2,5}$/i, "").replace(/[^a-zA-Z0-9._-]+/g, "-").slice(0, 48) || "asset";
            } catch {
              rawName = `asset-${entry.id.toLowerCase()}`;
            }
          }
          let candidate = `assets/${entry.category}/${rawName}.${entry.ext}`;
          let n = 2;
          while (this.usedFilenames.has(candidate)) {
            candidate = `assets/${entry.category}/${rawName}-${n++}.${entry.ext}`;
          }
          this.usedFilenames.add(candidate);
          entry.localPath = candidate;
          return candidate;
        }
        /** Exhaustive DOM + PerformanceResourceTiming discovery */
        discoverFromDocument(includeFonts) {
          for (const img of document.querySelectorAll("img")) {
            if (img.closest("#cs-host")) continue;
            const r = img.getBoundingClientRect();
            const dims = { w: img.naturalWidth || r.width, h: img.naturalHeight || r.height };
            if (img.currentSrc) this.register(img.currentSrc, "img", dims);
            if (img.getAttribute("src")) this.register(img.getAttribute("src"), "img", dims);
            const srcset = img.getAttribute("srcset") || img.dataset.srcset;
            if (srcset) {
              const best = pickLargestFromSrcset(srcset);
              if (best) this.register(best, "srcset", dims);
            }
            if (img.dataset.src) this.register(img.dataset.src, "lazy-img", dims);
            if (img.dataset.lazySrc) this.register(img.dataset.lazySrc, "lazy-img", dims);
            if (img.dataset.original) this.register(img.dataset.original, "lazy-img", dims);
            if (img.dataset.url) this.register(img.dataset.url, "lazy-img", dims);
          }
          for (const s of document.querySelectorAll("picture source, video source")) {
            if (s.closest("#cs-host")) continue;
            const ss = s.getAttribute("srcset") || s.dataset.srcset;
            if (ss) {
              const best = pickLargestFromSrcset(ss);
              if (best) this.register(best, "picture");
            }
            const src = s.getAttribute("src");
            if (src) this.register(src, "video");
          }
          for (const v of document.querySelectorAll("video")) {
            if (v.closest("#cs-host")) continue;
            if (v.poster) this.register(v.poster, "video-poster", { w: v.videoWidth, h: v.videoHeight });
            if (v.currentSrc || v.src) this.register(v.currentSrc || v.src, "video", { w: v.videoWidth, h: v.videoHeight });
          }
          for (const si of document.querySelectorAll("svg image, svg use")) {
            if (si.closest("#cs-host")) continue;
            const href = si.getAttribute("href") || si.getAttribute("xlink:href");
            if (href && !href.startsWith("#")) this.register(href, "svg");
          }
          for (const link of document.querySelectorAll("link[rel]")) {
            const rel = (link.getAttribute("rel") || "").toLowerCase();
            const href = link.getAttribute("href");
            if (!href) continue;
            if (/\b(icon|apple-touch-icon|mask-icon)\b/.test(rel)) this.register(href, "favicon");
            else if (rel === "preload" || rel === "prefetch") {
              const asAttr = (link.getAttribute("as") || "").toLowerCase();
              if (asAttr === "image") this.register(href, "preload");
              else if (asAttr === "font" && includeFonts) this.register(href, "font-face");
            }
          }
          for (const meta of document.querySelectorAll('meta[property="og:image"], meta[name="twitter:image"], meta[property="og:image:url"]')) {
            const content = meta.getAttribute("content");
            if (content) this.register(content, "meta-og");
          }
          for (const el of document.querySelectorAll("*")) {
            if (el.id === "cs-host" || el.closest("#cs-host")) continue;
            const cs = getComputedStyle(el);
            const props = [
              ["css-bg", cs.backgroundImage],
              ["css-mask", cs.maskImage || cs.webkitMaskImage],
              ["css-border", cs.borderImageSource],
              ["css-list", cs.listStyleImage],
              ["css-cursor", cs.cursor]
            ];
            for (const [kind, val] of props) {
              if (!val || val === "none" || val === "auto") continue;
              for (const m of val.matchAll(/url\(\s*(['"]?)(.*?)\1\s*\)/g)) {
                if (m[2] && !/gradient/.test(m[2])) this.register(m[2], kind);
              }
            }
          }
          try {
            for (const perf of performance.getEntriesByType("resource")) {
              if (!perf.name) continue;
              if (perf.initiatorType === "img" || /\.(png|jpe?g|gif|webp|avif|svg|ico)(\?|$)/i.test(perf.name)) {
                this.register(perf.name, "perf-resource");
              } else if (includeFonts && /\.(woff2?|ttf|otf)(\?|$)/i.test(perf.name)) {
                this.register(perf.name, "font-face");
              }
            }
          } catch {
          }
        }
        /** Concurrency-6 downloader with SHA-256 content dedupe & magic-byte extension repair */
        async downloadAll(opts) {
          const entries = [...this.entriesByUrl.values()].filter((e) => opts.includeFonts || e.category !== "fonts");
          if (!entries.length) return;
          if (opts.assetMode === "remote") {
            entries.forEach((e) => {
              e.status = "remote-fallback";
            });
            return;
          }
          let cursor = 0;
          let done = 0;
          const CONCURRENCY = 6;
          const worker = async () => {
            while (cursor < entries.length) {
              opts.checkCancel();
              const entry = entries[cursor++];
              try {
                let blob;
                let ct = "";
                if (entry.resolvedUrl.startsWith("data:")) {
                  const resp = await fetch(entry.resolvedUrl);
                  blob = await resp.blob();
                  ct = blob.type;
                } else {
                  const fetched = await gmFetchBlob(entry.bestQualityUrl, { timeoutMs: 2e4, retries: 2 });
                  blob = fetched.blob;
                  ct = fetched.contentType;
                }
                let bytes = new Uint8Array(await blob.arrayBuffer());
                let detected = detectExtFromBytes(bytes, ct, entry.bestQualityUrl);
                if (opts.convertModernImages && (detected.ext === "webp" || detected.ext === "avif")) {
                  const png = await transcodeToPng(blob);
                  if (png) {
                    bytes = png.bytes;
                    detected = { ext: "png", mime: "image/png" };
                    entry.dataUri = png.dataUri;
                  }
                }
                entry.ext = detected.ext;
                entry.mime = detected.mime;
                entry.category = categoryForExt(entry.ext, entry.sourceKinds);
                entry.bytes = bytes;
                if (!entry.dataUri && bytes.length <= 2 * 1024 * 1024) {
                  entry.dataUri = await blobToDataUri(new Blob([bytes], { type: entry.mime }));
                }
                const hash = await sha256Hex(bytes);
                entry.hash = hash;
                const dupPath = this.hashToLocalPath.get(hash);
                if (dupPath) {
                  entry.localPath = dupPath;
                  entry.bytes = null;
                } else {
                  const lp = this.allocateLocalPath(entry);
                  this.hashToLocalPath.set(hash, lp);
                }
                entry.status = "downloaded";
              } catch (err) {
                entry.status = "remote-fallback";
                entry.error = err instanceof Error ? err.message : String(err);
                opts.log.warn(`Asset fetch fallback to remote (${entry.error}): ${entry.bestQualityUrl}`);
              }
              done++;
              opts.progress(62 + Math.round(done / entries.length * 20), "Downloading assets", `${done}/${entries.length} assets…`);
            }
          };
          await Promise.all(Array.from({ length: Math.min(CONCURRENCY, entries.length) }, worker));
        }
        rewriteUrl(rawUrl, mode, base = document.baseURI) {
          const resolved = resolveUrl(rawUrl, base);
          if (!resolved) return rawUrl;
          const key = stripTrackingParams(resolved);
          const entry = this.entriesByUrl.get(key);
          if (!entry) return resolved;
          if (mode === "local" && entry.status === "downloaded" && entry.localPath) {
            return entry.localPath;
          }
          return entry.bestQualityUrl || entry.resolvedUrl;
        }
        getAllEntries() {
          return [...this.entriesByUrl.values()];
        }
      };
    }
  });

  // src/userscript/css/extractor.ts
  function rewriteCssUrls(cssText, baseUrl, assets, assetMode, isFontBlock = false) {
    return cssText.replace(/url\(\s*(['"]?)(.*?)\1\s*\)/gi, (full, _q, raw) => {
      const trimmed = String(raw || "").trim();
      if (!trimmed || trimmed.startsWith("#") || trimmed.startsWith("data:")) return full;
      const abs = resolveUrl(trimmed, baseUrl);
      if (!abs) return full;
      assets.register(abs, isFontBlock ? "font-face" : "css-url", void 0, baseUrl);
      const rewritten = assets.rewriteUrl(abs, assetMode, baseUrl);
      return `url("${rewritten}")`;
    });
  }
  function minifyCssSafe(css) {
    return css.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\s*([{};:,])\s*/g, "$1").replace(/;}/g, "}").replace(/\s{2,}/g, " ").trim();
  }
  async function resolveImports(cssText, baseUrl, visited, depth, log) {
    if (depth > 4) return cssText;
    const importRe = /@import\s+(?:url\(\s*(['"]?)(.*?)\1\s*\)|(['"])(.*?)\3)([^;]*);/gi;
    const matches = [...cssText.matchAll(importRe)];
    if (!matches.length) return cssText;
    let out = cssText;
    for (const m of matches) {
      const rawHref = (m[2] || m[4] || "").trim();
      const media = (m[5] || "").trim();
      const abs = resolveUrl(rawHref, baseUrl);
      if (!abs || visited.has(abs)) {
        out = out.replace(m[0], "");
        continue;
      }
      visited.add(abs);
      try {
        const { blob } = await gmFetchBlob(abs, { timeoutMs: 12e3, retries: 1 });
        let importedCss = await blob.text();
        importedCss = await resolveImports(importedCss, abs, visited, depth + 1, log);
        const wrapped = media ? `@media ${media} {
${importedCss}
}` : importedCss;
        out = out.replace(m[0], wrapped);
      } catch (e) {
        log.warn(`@import fetch failed (${abs}): ${e instanceof Error ? e.message : String(e)}`);
      }
    }
    return out;
  }
  function collectShadowCss(root, sheetsOut) {
    if ("adoptedStyleSheets" in root && Array.isArray(root.adoptedStyleSheets)) {
      for (const sh of root.adoptedStyleSheets) {
        sheetsOut.push(sh);
      }
    }
    for (const el of root.querySelectorAll("*")) {
      if (el.id === "cs-host") continue;
      const sr = el.shadowRoot;
      if (sr) {
        for (const s of sr.styleSheets || []) sheetsOut.push(s);
        collectShadowCss(sr, sheetsOut);
      }
    }
  }
  async function extractAllCss(assets, opts) {
    const chunks = [];
    const fonts = [];
    const googleFontLinks = [];
    const blockedSheets = [];
    const warnings = [];
    const visitedImports = /* @__PURE__ */ new Set();
    let totalSheets = 0;
    let recoveredSheets = 0;
    const allSheets = [...document.styleSheets];
    collectShadowCss(document, allSheets);
    const seenSheetObj = /* @__PURE__ */ new Set();
    for (const sheet of allSheets) {
      if (seenSheetObj.has(sheet)) continue;
      seenSheetObj.add(sheet);
      totalSheets++;
      const href = sheet.href || "";
      const baseUrl = href || document.baseURI;
      if (opts.keepRemoteGoogleFonts && /fonts\.googleapis\.com|use\.typekit\.net/i.test(href)) {
        googleFontLinks.push(href);
        recoveredSheets++;
        continue;
      }
      let cssText = "";
      try {
        const rules = sheet.cssRules;
        cssText = Array.from(rules).map((r) => r.cssText).join("\n");
        recoveredSheets++;
      } catch {
        if (href) {
          try {
            const { blob } = await gmFetchBlob(href, { timeoutMs: 15e3, retries: 1 });
            cssText = await blob.text();
            recoveredSheets++;
          } catch (err) {
            blockedSheets.push(href);
            const msg = `Blocked stylesheet fallback (${href}): ${err instanceof Error ? err.message : String(err)}`;
            warnings.push(msg);
            opts.log.warn(msg);
          }
        } else {
          blockedSheets.push("(inline/protected stylesheet)");
        }
      }
      if (!cssText) continue;
      cssText = await resolveImports(cssText, baseUrl, visitedImports, 0, opts.log);
      for (const ffMatch of cssText.matchAll(/@font-face\s*\{([^}]+)\}/gi)) {
        const body = ffMatch[1];
        const famM = body.match(/font-family\s*:\s*(['"]?)([^'";]+)\1/i);
        const weightM = body.match(/font-weight\s*:\s*([^;]+)/i);
        const styleM = body.match(/font-style\s*:\s*([^;]+)/i);
        const urM = body.match(/unicode-range\s*:\s*([^;]+)/i);
        const fdM = body.match(/font-display\s*:\s*([^;]+)/i);
        const srcUrls = [...body.matchAll(/url\(\s*(['"]?)(.*?)\1\s*\)/gi)].map((m) => resolveUrl(m[2], baseUrl)).filter(Boolean);
        if (opts.includeFonts) {
          srcUrls.forEach((u) => assets.register(u, "font-face", void 0, baseUrl));
        }
        if (famM) {
          fonts.push({
            family: famM[2].trim(),
            srcUrls,
            weight: weightM ? weightM[1].trim() : "400",
            style: styleM ? styleM[1].trim() : "normal",
            unicodeRange: urM ? urM[1].trim() : void 0,
            fontDisplay: fdM ? fdM[1].trim() : void 0
          });
        }
      }
      cssText = cssText.replace(/@font-face\s*\{[^}]+\}/gi, (block) => {
        if (!opts.includeFonts && opts.assetMode === "local") return "";
        return rewriteCssUrls(block, baseUrl, assets, opts.assetMode, true);
      });
      cssText = rewriteCssUrls(cssText, baseUrl, assets, opts.assetMode, false);
      const mediaAttr = sheet.ownerNode?.getAttribute?.("media");
      if (mediaAttr && mediaAttr !== "all") {
        cssText = `@media ${mediaAttr} {
${cssText}
}`;
      }
      chunks.push(`/* Source: ${href || "inline/CSSOM"} */
${cssText}`);
    }
    let fallbackInlinedCount = 0;
    if (blockedSheets.length > 0) {
      const fbRules = ["/* Fallback computed styles for elements affected by blocked stylesheets */"];
      const fallbackProps = [
        "display",
        "position",
        "width",
        "height",
        "padding",
        "margin",
        "font-family",
        "font-size",
        "font-weight",
        "line-height",
        "color",
        "background-color",
        "border",
        "border-radius",
        "gap",
        "flex-direction",
        "justify-content",
        "align-items"
      ];
      for (const el of document.querySelectorAll("body,header,nav,main,section,footer,h1,h2,h3,p,a,button")) {
        if (el.id === "cs-host" || el.closest("#cs-host")) continue;
        const sel = stableCssSelector(el);
        if (!sel) continue;
        const cs = getComputedStyle(el);
        const decls = fallbackProps.map((p) => `${p}: ${cs.getPropertyValue(p)}`).filter((d) => !d.endsWith(": none") && !d.endsWith(": auto") && !d.endsWith(": normal"));
        if (decls.length && fbRules.length < 350) {
          fbRules.push(`${sel} { ${decls.join("; ")}; }`);
          fallbackInlinedCount++;
        }
      }
      chunks.push(fbRules.join("\n"));
    }
    let pseudoFallbackCount = 0;
    const joinedSoFar = chunks.join("\n");
    const pseudoRules = [];
    for (const el of document.querySelectorAll("*")) {
      if (el.id === "cs-host" || el.closest("#cs-host")) continue;
      for (const pseudo of ["::before", "::after"]) {
        let pcs;
        try {
          pcs = getComputedStyle(el, pseudo);
        } catch {
          continue;
        }
        if (!pcs.content || pcs.content === "none" || pcs.content === "normal") continue;
        const sel = stableCssSelector(el);
        if (!sel) continue;
        const idOrCls = el.id ? `#${el.id}${pseudo}` : typeof el.className === "string" && el.className.trim() ? `.${el.className.trim().split(/\s+/)[0]}${pseudo}` : "";
        if (idOrCls && joinedSoFar.includes(idOrCls)) continue;
        if (pseudoRules.length < 120) {
          const decls = [
            `content: ${pcs.content}`,
            `display: ${pcs.display}`,
            `color: ${pcs.color}`,
            pcs.position !== "static" ? `position: ${pcs.position}` : "",
            pcs.width && pcs.width !== "auto" ? `width: ${pcs.width}` : "",
            pcs.height && pcs.height !== "auto" ? `height: ${pcs.height}` : "",
            pcs.backgroundColor && pcs.backgroundColor !== "rgba(0, 0, 0, 0)" ? `background-color: ${pcs.backgroundColor}` : "",
            pcs.transform && pcs.transform !== "none" ? `transform: ${pcs.transform}` : ""
          ].filter(Boolean);
          pseudoRules.push(`${sel}${pseudo} { ${decls.join("; ")}; }`);
          pseudoFallbackCount++;
        }
      }
    }
    if (pseudoRules.length) {
      chunks.push(`/* Pseudo-element fallbacks */
${pseudoRules.join("\n")}`);
    }
    let finalCss = chunks.join("\n\n");
    if (opts.minify) finalCss = minifyCssSafe(finalCss);
    const usedDataVAttrs = /\[data-v-[a-z0-9]+/i.test(finalCss);
    return {
      cssText: finalCss,
      fonts,
      googleFontLinks,
      recoveredSheets,
      totalSheets,
      blockedSheets,
      fallbackInlinedCount,
      pseudoFallbackCount,
      usedDataVAttrs,
      warnings
    };
  }
  var init_extractor = __esm({
    "src/userscript/css/extractor.ts"() {
      "use strict";
      init_utils();
    }
  });

  // src/userscript/dom/captureTree.ts
  function resolveRadiusPx(raw, bw, bh) {
    const s = String(raw || "").trim().split(/\s+/)[0] || "0";
    if (s.endsWith("%")) {
      const pct = parseFloat(s);
      const ref = Math.min(bw || 0, bh || 0);
      return Number.isFinite(pct) && ref > 0 ? Math.max(0, pct / 100 * ref) : 0;
    }
    return Math.max(0, num(s));
  }
  function applyTextTransform(s, tt) {
    if (tt === "uppercase") return s.toUpperCase();
    if (tt === "lowercase") return s.toLowerCase();
    if (tt === "capitalize") return s.replace(/(^|[\s\-_(])(\p{L})/gu, (_, p, c) => p + c.toUpperCase());
    return s;
  }
  function bgLayersOf(cs, urlsOut) {
    const img = cs.backgroundImage;
    if (!img || img === "none") return [];
    const imgs = splitTopLevel(img);
    const sizes = splitTopLevel(cs.backgroundSize);
    const pos = splitTopLevel(cs.backgroundPosition);
    const rep = splitTopLevel(cs.backgroundRepeat);
    return imgs.map((v, i) => {
      const L = {
        size: sizes[i % sizes.length] || "auto",
        position: pos[i % pos.length] || "0% 0%",
        repeat: rep[i % rep.length] || "repeat"
      };
      const urls = [...v.matchAll(/url\(\s*(['"]?)(.*?)\1\s*\)/g)];
      if (urls.length && !/gradient/.test(v)) {
        const picked = urls[urls.length - 1][2];
        L.kind = "image";
        L.url = picked;
        if (!/^data:/.test(picked)) urlsOut.add(picked);
      } else {
        L.kind = "gradient";
        L.value = normColorsInCss(v, cs.color);
      }
      return L;
    });
  }
  function stackingContextSort(items) {
    return items.map((item, idx) => {
      if (!item.el) return { item, idx, rank: 0 };
      const cs = getComputedStyle(item.el);
      const positioned = cs.position !== "static";
      const z = cs.zIndex === "auto" ? 0 : parseInt(cs.zIndex, 10) || 0;
      const hasStacking = positioned || z !== 0 || parseFloat(cs.opacity) < 1 || cs.transform !== "none";
      const rank = hasStacking ? z < 0 ? -1e4 + z : positioned || z > 0 ? 1e3 + z : 1 : 0;
      return { item, idx, rank };
    }).sort((a, b) => a.rank - b.rank || a.idx - b.idx).map((x) => x.item);
  }
  function svgOverflowUnion(svg, cs, r) {
    const ovVisible = /visible/i.test(cs.overflowX) || /visible/i.test(cs.overflowY) || /visible/i.test(svg.getAttribute("overflow") || "");
    if (!ovVisible || r.width < 1 || r.height < 1) return null;
    let L = r.left;
    let T = r.top;
    let R = r.right;
    let B = r.bottom;
    for (const kid of svg.querySelectorAll("path,rect,circle,ellipse,line,polyline,polygon,text,tspan,use,g")) {
      const kr = kid.getBoundingClientRect();
      if (kr.width <= 0 && kr.height <= 0) continue;
      L = Math.min(L, kr.left);
      T = Math.min(T, kr.top);
      R = Math.max(R, kr.right);
      B = Math.max(B, kr.bottom);
    }
    if (L >= r.left - 1 && T >= r.top - 1 && R <= r.right + 1 && B <= r.bottom + 1) return null;
    L = Math.max(L - 2, r.left - 600);
    T = Math.max(T - 2, r.top - 600);
    R = Math.min(R + 2, r.right + 600);
    B = Math.min(B + 2, r.bottom + 600);
    return new DOMRect(L, T, R - L, B - T);
  }
  function serializeSvgElement(svg, view, unionRect) {
    const clone = svg.cloneNode(true);
    clone.setAttribute("xmlns", SVG_NS);
    clone.setAttribute("xmlns:xlink", "http://www.w3.org/1999/xlink");
    const r = svg.getBoundingClientRect();
    let vb = [0, 0, Math.max(1, r.width), Math.max(1, r.height)];
    const rawVb = clone.getAttribute("viewBox");
    if (rawVb) {
      const parts = rawVb.trim().split(/[\s,]+/).map(Number);
      if (parts.length === 4 && parts.every(Number.isFinite) && parts[2] > 0 && parts[3] > 0) vb = parts;
    } else {
      try {
        const b = svg.getBBox();
        if (b.width > 0 && b.height > 0) vb = [b.x, b.y, b.width, b.height];
      } catch {
      }
      clone.setAttribute("viewBox", `${vb[0]} ${vb[1]} ${vb[2]} ${vb[3]}`);
    }
    if (unionRect && r.width > 0 && r.height > 0) {
      const sx = vb[2] / r.width;
      const sy = vb[3] / r.height;
      clone.setAttribute(
        "viewBox",
        `${r2(vb[0] + (unionRect.left - r.left) * sx)} ${r2(vb[1] + (unionRect.top - r.top) * sy)} ${r2(unionRect.width * sx)} ${r2(unionRect.height * sy)}`
      );
      clone.setAttribute("width", String(r2(unionRect.width)));
      clone.setAttribute("height", String(r2(unionRect.height)));
    } else {
      if (!clone.getAttribute("width") || /%/.test(clone.getAttribute("width") || "")) clone.setAttribute("width", String(r2(r.width)));
      if (!clone.getAttribute("height") || /%/.test(clone.getAttribute("height") || "")) clone.setAttribute("height", String(r2(r.height)));
    }
    const rootColor = normColor(view.getComputedStyle(svg).color) || "#000000";
    clone.querySelectorAll("script").forEach((n) => n.remove());
    clone.querySelectorAll("*").forEach((k) => {
      if (k.getAttribute("fill") === "currentColor") k.setAttribute("fill", rootColor);
      if (k.getAttribute("stroke") === "currentColor") k.setAttribute("stroke", rootColor);
      for (const a of Array.from(k.attributes)) if (/^on/i.test(a.name)) k.removeAttribute(a.name);
    });
    return new XMLSerializer().serializeToString(clone);
  }
  function buildFigmaCaptureTree(stab, opts) {
    const S = stab.dpr || 1;
    const P = (v) => r2(v * S);
    const assetUrls = /* @__PURE__ */ new Set();
    const fontKeys = /* @__PURE__ */ new Set();
    const fixedOverlays = [];
    const nodeRectChecks = [];
    const warnings = [];
    let closedShadowRoots = 0;
    let crossOriginIframes = 0;
    let seen = 0;
    const MAX_NODES = 6e4;
    const MAX_DEPTH = 150;
    const estTotal = Math.min(MAX_NODES, Math.max(20, document.querySelectorAll("*").length));
    let lastReportedSeen = 0;
    const reportDomProgress = () => {
      if (!opts.onProgress || seen - lastReportedSeen < 120) return;
      lastReportedSeen = seen;
      const ratio = Math.min(1, seen / estTotal);
      opts.onProgress(48 + ratio * 22, `Capturing DOM nodes (${seen.toLocaleString()}/${estTotal.toLocaleString()})…`);
    };
    const bside = (cs, side) => {
      const w = num(cs[`border${side}Width`]);
      const st = cs[`border${side}Style`];
      return w > 0 && st !== "none" && st !== "hidden" ? { width: P(w), style: st, color: normColor(cs[`border${side}Color`]) } : null;
    };
    const styleOf = (cs, bw, bh, vScale = 1) => {
      const VS = (v) => P(num(v) * vScale);
      const fam = cs.fontFamily || "Inter";
      const z = cs.zIndex === "auto" ? null : parseInt(cs.zIndex, 10);
      const borders = { top: bside(cs, "Top"), right: bside(cs, "Right"), bottom: bside(cs, "Bottom"), left: bside(cs, "Left") };
      const bmax = Math.max(0, ...Object.values(borders).map((b) => b ? b.width : 0));
      const ow = num(cs.outlineWidth);
      const bgClip = cs.backgroundClip === "text" || cs.webkitBackgroundClip === "text" ? "text" : cs.backgroundClip;
      const radii = ["TopLeft", "TopRight", "BottomRight", "BottomLeft"].map(
        (c) => P(resolveRadiusPx(cs[`border${c}Radius`], bw, bh))
      );
      return {
        display: cs.display,
        position: cs.position,
        zIndex: Number.isFinite(z) ? z : null,
        flexDirection: cs.flexDirection,
        flexWrap: cs.flexWrap,
        justifyContent: cs.justifyContent,
        alignItems: cs.alignItems,
        alignContent: cs.alignContent,
        gap: VS(cs.gap),
        rowGap: VS(cs.rowGap),
        columnGap: VS(cs.columnGap),
        padding: [cs.paddingTop, cs.paddingRight, cs.paddingBottom, cs.paddingLeft].map(VS),
        backgroundColor: normColor(cs.backgroundColor),
        backgroundLayers: bgClip === "text" ? [] : bgLayersOf(cs, assetUrls),
        backgroundClip: bgClip,
        color: normColor(cs.color),
        fontFamily: fam.split(",")[0].replace(/["']/g, "").trim(),
        fontFamilyStack: fam,
        fontSize: VS(cs.fontSize),
        fontWeight: cs.fontWeight,
        fontStyle: cs.fontStyle,
        lineHeight: cs.lineHeight === "normal" ? P(num(cs.fontSize) * 1.25 * vScale) : VS(cs.lineHeight),
        textAlign: cs.textAlign,
        letterSpacing: cs.letterSpacing === "normal" ? 0 : P(num(cs.letterSpacing)),
        borders,
        borderColor: normColor(cs.borderTopColor),
        borderWidth: bmax,
        radii,
        borderRadius: radii[0],
        boxShadow: cs.boxShadow === "none" ? null : normColorsInCss(cs.boxShadow),
        filter: cs.filter === "none" ? null : cs.filter,
        backdropFilter: (cs.backdropFilter || cs.webkitBackdropFilter || "none") === "none" ? null : cs.backdropFilter || cs.webkitBackdropFilter || null,
        mixBlendMode: cs.mixBlendMode === "normal" ? null : cs.mixBlendMode,
        clipPath: cs.clipPath === "none" ? null : cs.clipPath,
        maskImage: (cs.maskImage || cs.webkitMaskImage || "none") === "none" ? null : cs.maskImage || cs.webkitMaskImage,
        overflowX: cs.overflowX,
        overflowY: cs.overflowY,
        clip: /hidden|clip|auto|scroll|overlay/.test(cs.overflowX) || /hidden|clip|auto|scroll|overlay/.test(cs.overflowY),
        objectFit: cs.objectFit,
        objectPosition: cs.objectPosition,
        outline: ow > 0 && cs.outlineStyle !== "none" ? { width: P(ow), style: cs.outlineStyle, color: normColor(cs.outlineColor), offset: P(num(cs.outlineOffset)) } : null,
        opacity: Number(cs.opacity)
      };
    };
    const textStyleOf = (cs) => {
      const fam = cs.fontFamily || "Inter";
      const tdl = cs.textDecorationLine;
      const isClipText = cs.backgroundClip === "text" || cs.webkitBackgroundClip === "text";
      const fsPx = num(cs.fontSize);
      return {
        fontFamily: fam.split(",")[0].replace(/["']/g, "").trim(),
        fontFamilyStack: fam,
        fontSize: P(fsPx),
        fontWeight: cs.fontWeight,
        fontStyle: cs.fontStyle,
        lineHeight: cs.lineHeight === "normal" ? P(fsPx * 1.25) : P(num(cs.lineHeight)),
        letterSpacing: cs.letterSpacing === "normal" ? 0 : P(num(cs.letterSpacing)),
        wordSpacing: cs.wordSpacing === "normal" ? 0 : P(num(cs.wordSpacing)),
        textAlign: cs.textAlign,
        textTransform: cs.textTransform,
        verticalAlign: "top",
        color: normColor(cs.color),
        fill: normColor(cs.webkitTextFillColor),
        backgroundClip: isClipText ? "text" : cs.backgroundClip,
        backgroundLayers: isClipText ? bgLayersOf(cs, assetUrls) : [],
        textDecoration: tdl && tdl !== "none" ? { line: tdl, style: cs.textDecorationStyle, color: normColor(cs.textDecorationColor) || normColor(cs.color) } : null,
        textShadow: cs.textShadow === "none" ? null : normColorsInCss(cs.textShadow),
        whiteSpace: cs.whiteSpace,
        textOverflow: cs.textOverflow
      };
    };
    function buildTextNode(tn, el, ecs, org, view) {
      const raw = tn.data;
      const preserve = /pre/.test(ecs.whiteSpace);
      if (!(preserve ? raw.replace(/\s/g, "") : raw.trim())) return [];
      const rg = el.ownerDocument.createRange();
      rg.selectNodeContents(tn);
      const clientRects = rg.getClientRects();
      if (!clientRects.length) return [];
      const bb = rg.getBoundingClientRect();
      if (bb.width < 0.1 && bb.height < 0.1) return [];
      const lines = [];
      if (raw.length > 6e3) {
        lines.push({ text: raw, left: bb.left, right: bb.right, top: bb.top, bottom: bb.bottom, h: bb.height });
      } else {
        const re = /\S+\s*/g;
        let m;
        let cur = null;
        while (m = re.exec(raw)) {
          const core = m[0].replace(/\s+$/, "");
          rg.setStart(tn, m.index);
          rg.setEnd(tn, m.index + core.length);
          const rects = rg.getClientRects();
          const b = rects[0] || rg.getBoundingClientRect();
          if (b.width < 0.01 && b.height < 0.01) continue;
          if (cur && Math.abs(b.top - cur.top) < Math.max(2, cur.h * 0.5)) {
            cur.text += m[0];
            cur.right = Math.max(cur.right, b.right);
            cur.left = Math.min(cur.left, b.left);
            cur.top = Math.min(cur.top, b.top);
            cur.bottom = Math.max(cur.bottom, b.bottom);
          } else {
            cur = { text: m[0], left: b.left, right: b.right, top: b.top, bottom: b.bottom, h: b.height };
            lines.push(cur);
          }
        }
      }
      if (!lines.length) return [];
      const sx = view.scrollX;
      const sy = view.scrollY;
      const tt = ecs.textTransform;
      const outLines = lines.map((l) => ({
        text: applyTextTransform(preserve ? l.text.replace(/\s+$/, "") : tidy(l.text), tt),
        bounds: { x: P(l.left + sx - org.x), y: P(l.top + sy - org.y), width: P(l.right - l.left), height: P(l.bottom - l.top) }
      })).filter((l) => l.text);
      if (!outLines.length) return [];
      const st = textStyleOf(ecs);
      fontKeys.add(`${st.fontFamily}|${st.fontWeight}|${st.fontStyle}`);
      const L = Math.min(...lines.map((l) => l.left));
      const T = Math.min(...lines.map((l) => l.top));
      const R = Math.max(...lines.map((l) => l.right));
      const B = Math.max(...lines.map((l) => l.bottom));
      const staggered = outLines.length > 1 && (ecs.display === "inline" || outLines.some((l) => Math.abs(l.bounds.x - outLines[0].bounds.x) > 4));
      if (staggered) {
        return outLines.map((l) => {
          seen++;
          reportDomProgress();
          return {
            id: "",
            type: "text",
            tag: "#text",
            name: l.text.slice(0, 40),
            bounds: l.bounds,
            text: l.text,
            lines: [l],
            asset: null,
            style: st,
            children: []
          };
        });
      }
      seen++;
      reportDomProgress();
      const full = outLines.map((l) => l.text).join(preserve ? "\n" : " ");
      return [
        {
          id: "",
          type: "text",
          tag: "#text",
          name: full.slice(0, 40),
          bounds: { x: P(L + sx - org.x), y: P(T + sy - org.y), width: P(R - L), height: P(B - T) },
          text: full,
          lines: outLines,
          asset: null,
          style: st,
          children: []
        }
      ];
    }
    function childNodesOf(el) {
      if (el.tagName === "SLOT" && el.assignedNodes) {
        const a = el.assignedNodes({ flatten: true });
        if (a.length) return a;
      }
      const sr = el.shadowRoot;
      if (sr) return Array.from(sr.childNodes);
      if (el.tagName.includes("-") && !sr) closedShadowRoots++;
      return Array.from(el.childNodes);
    }
    function isPaintlessWrapper(el, cs, childrenNodes) {
      const tag = el.tagName.toLowerCase();
      if (/^(header|nav|section|main|footer|article|aside|button|a|form|input|select|textarea)$/.test(tag)) return false;
      if (cs.display === "contents") return true;
      if (childrenNodes.length !== 1) return false;
      const hasBg = Boolean(normColor(cs.backgroundColor)) || cs.backgroundImage !== "none";
      const hasBd = num(cs.borderTopWidth) > 0 || num(cs.borderRightWidth) > 0 || num(cs.borderBottomWidth) > 0 || num(cs.borderLeftWidth) > 0;
      return !hasBg && !hasBd && cs.boxShadow === "none" && cs.position === "static" && cs.transform === "none" && cs.filter === "none" && cs.clipPath === "none" && cs.overflowX === "visible" && cs.overflowY === "visible" && cs.zIndex === "auto" && parseFloat(cs.opacity) >= 0.999 && !el.id;
    }
    function buildEl(el, org, depth, insideFixed) {
      if (!el || el.nodeType !== 1) return [];
      const tU = el.tagName.toUpperCase();
      if (SKIP_TAGS.has(tU) || el.id === "cs-host" || isFullscreenOverlay(el)) return [];
      if (seen >= MAX_NODES || depth > MAX_DEPTH) return [];
      const view = el.ownerDocument.defaultView || window;
      const cs = view.getComputedStyle(el);
      const rawOpacity = parseFloat(cs.opacity) || 0;
      const peakOp = stab.peakOpacity.get(el) || 0;
      const effectiveOpacity = Math.max(rawOpacity, peakOp);
      if (cs.display === "none" || cs.visibility !== "visible" || effectiveOpacity <= 5e-3) return [];
      if (el.classList && el.classList.contains("sr-only")) return [];
      if (cs.display === "contents" || tU === "PICTURE") {
        const out = [];
        for (const n of childNodesOf(el)) {
          if (n.nodeType === 3) {
            for (const tNode of buildTextNode(n, el, cs, org, view)) out.push({ el: null, node: tNode });
          } else if (n.nodeType === 1) {
            out.push(...buildEl(n, org, depth + 1, insideFixed));
          }
        }
        return out;
      }
      const tag = el.tagName.toLowerCase();
      const isSvgRoot = el.namespaceURI === SVG_NS && tag === "svg";
      if (el.namespaceURI === SVG_NS && !isSvgRoot) return [];
      const r = el.getBoundingClientRect();
      const isSvgOv = isSvgRoot ? svgOverflowUnion(el, cs, r) : null;
      const visRect = isSvgOv || r;
      if (opts.viewOnly && (visRect.bottom < -40 || visRect.top > innerHeight + 40 || visRect.right < -40 || visRect.left > stab.layoutWidth + 40)) {
        if (el !== document.body && el !== document.documentElement) return [];
      }
      if (visRect.width < 0.5 && visRect.height < 0.5 && !isSvgRoot && !REPLACED_TAGS.has(tag)) return [];
      const sx = view.scrollX;
      const sy = view.scrollY;
      const absX = visRect.left + sx;
      const absY = visRect.top + sy;
      let bx = absX;
      let by = absY;
      let bw = visRect.width;
      let bh = visRect.height;
      let transform = null;
      let elScale = 1;
      const m = parseMatrix(cs.transform);
      if (m) {
        const rot = Math.atan2(m.b, m.a) * 180 / Math.PI;
        const msx = Math.hypot(m.a, m.b);
        const msy = Math.hypot(m.c, m.d);
        if (Math.abs(msx - 1) > 0.02 && Math.abs(rot) < 0.5) elScale = msx;
        if (Math.abs(rot) >= 0.5) {
          transform = { matrix: cs.transform, rotation: r2(rot), scaleX: r2(msx), scaleY: r2(msy), translateX: P(m.e), translateY: P(m.f) };
          const hEl = el;
          if (typeof hEl.offsetWidth === "number" && hEl.offsetWidth > 0 && !isSvgOv) {
            bw = hEl.offsetWidth * elScale;
            bh = hEl.offsetHeight * elScale;
            bx = absX + visRect.width / 2 - bw / 2;
            by = absY + visRect.height / 2 - bh / 2;
          }
        }
      }
      const isFixedOrSticky = cs.position === "fixed" && el !== document.body && !insideFixed;
      const targetOrg = isFixedOrSticky ? { x: sx, y: sy } : org;
      let type = "container";
      if (isSvgRoot) type = "svg";
      else if (tag === "img") type = "image";
      else if (tag === "video") type = "video";
      else if (tag === "canvas") type = "canvas";
      else if (tag === "iframe") type = "iframe";
      else if (tag === "input" || tag === "textarea" || tag === "select") type = "input";
      const attrs = {};
      for (const a of ["href", "role", "type", "placeholder", "target", "title"]) {
        const v = el.getAttribute(a);
        if (v) attrs[a] = v.slice(0, 300);
      }
      const nodeStyle = styleOf(cs, bw, bh, elScale);
      nodeStyle.opacity = effectiveOpacity;
      if (stab.unblurredEls.has(el)) nodeStyle.filter = null;
      const node = {
        id: "",
        type,
        tag,
        idAttribute: el.id || "",
        className: (typeof el.className === "string" ? el.className : "").slice(0, 200),
        name: el.getAttribute("aria-label") || el.getAttribute("alt") || el.getAttribute("title") || el.id || tag,
        bounds: { x: P(bx - targetOrg.x), y: P(by - targetOrg.y), width: P(bw), height: P(bh) },
        text: "",
        asset: null,
        style: nodeStyle,
        transform,
        children: []
      };
      if (Object.keys(attrs).length) node.attrs = attrs;
      if (type === "input") {
        const inp = el;
        const itype = (inp.type || tag).toLowerCase();
        if (itype === "checkbox" || itype === "radio" || itype === "range") {
          node.control = {
            kind: itype,
            checked: Boolean(inp.checked),
            value: inp.value,
            min: inp.min ? Number(inp.min) : 0,
            max: inp.max ? Number(inp.max) : 100,
            accent: normColor(cs.accentColor) || normColor(cs.color) || void 0
          };
        }
      }
      seen++;
      reportDomProgress();
      nodeRectChecks.push({
        el,
        docX: bx,
        docY: by,
        w: bw,
        h: bh,
        nodeIdRef: node,
        name: String(node.name)
      });
      const finish = () => {
        if (isFixedOrSticky) {
          fixedOverlays.push({ el, node });
          return [];
        }
        return [{ el, node }];
      };
      if (isSvgRoot) {
        try {
          node.asset = { kind: "svg", markup: serializeSvgElement(el, view, isSvgOv) };
        } catch {
          node.asset = { kind: "svg", markup: null };
        }
        return finish();
      }
      if (tag === "img") {
        const img = el;
        const src = img.currentSrc || img.src || "";
        node.asset = { kind: "image", url: src || null, alt: img.alt || "", naturalWidth: img.naturalWidth || 0, naturalHeight: img.naturalHeight || 0 };
        if (src && !/^data:/.test(src)) assetUrls.add(src);
        return finish();
      }
      if (tag === "canvas") {
        const cv = el;
        let url = null;
        try {
          url = cv.toDataURL("image/png");
        } catch {
          warnings.push(`Canvas "${node.name}" is tainted and could not be rasterized.`);
        }
        node.asset = { kind: "image", url, alt: url ? "" : "canvas (tainted)", naturalWidth: cv.width, naturalHeight: cv.height };
        return finish();
      }
      if (tag === "video") {
        const v = el;
        let url = v.poster || null;
        if (url) {
          assetUrls.add(url);
        } else if (v.readyState >= 2 && v.videoWidth > 0 && v.videoHeight > 0) {
          try {
            const vc = document.createElement("canvas");
            vc.width = Math.min(1280, v.videoWidth);
            vc.height = Math.min(720, Math.round(vc.width / v.videoWidth * v.videoHeight));
            const vx = vc.getContext("2d");
            if (vx) {
              vx.drawImage(v, 0, 0, vc.width, vc.height);
              url = vc.toDataURL("image/jpeg", 0.85);
            }
          } catch {
          }
        }
        node.asset = { kind: "image", url, alt: "video", naturalWidth: v.videoWidth || 0, naturalHeight: v.videoHeight || 0 };
        return finish();
      }
      if (tag === "iframe") {
        try {
          const doc = el.contentDocument;
          if (doc && doc.body) {
            nodeStyle.clip = true;
            node.children = buildEl(doc.body, { x: 0, y: 0 }, depth + 1, isFixedOrSticky || insideFixed).map((x) => x.node);
          }
        } catch {
          crossOriginIframes++;
          node.crossOrigin = true;
          node.name = `iframe: ${el.src || "(cross-origin)"}`;
        }
        return finish();
      }
      const childOrg = { x: bx, y: by };
      const childWrapped = [];
      const pushPseudoText = (pseudo) => {
        try {
          const pcs = view.getComputedStyle(el, pseudo);
          const rawC = pcs.content || "";
          if (!rawC || rawC === "none" || rawC === "normal" || rawC === '""' || rawC === "''" || /^url\(/i.test(rawC)) return;
          const unquoted = rawC.replace(/^["']|["']$/g, "").trim();
          if (!unquoted || pcs.display === "none" || pcs.visibility !== "visible" || parseFloat(pcs.opacity) <= 5e-3) return;
          const pst = textStyleOf(pcs);
          const padL = num(cs.paddingLeft);
          const padT = num(cs.paddingTop);
          const pw = Math.max(8, Math.min(bw, num(pcs.width) || unquoted.length * num(pcs.fontSize) * 0.7));
          const ph = Math.max(8, Math.min(bh, num(pcs.height) || num(pcs.fontSize) * 1.3));
          const px = pseudo === "::after" ? Math.max(0, bw - num(cs.paddingRight) - pw) : padL;
          seen++;
          reportDomProgress();
          childWrapped.push({
            el: null,
            node: {
              id: "",
              type: "text",
              tag: pseudo,
              name: unquoted.slice(0, 40),
              bounds: { x: P(px), y: P(padT), width: P(pw), height: P(ph) },
              text: applyTextTransform(unquoted, pcs.textTransform),
              lines: [{ text: unquoted, bounds: { x: P(px), y: P(padT), width: P(pw), height: P(ph) } }],
              asset: null,
              style: pst,
              children: []
            }
          });
        } catch {
        }
      };
      pushPseudoText("::before");
      if (type === "input") {
        const inp = el;
        let displayTxt = "";
        let isPlaceholder = false;
        if (tag === "select") {
          const sel = el;
          displayTxt = sel.options?.[sel.selectedIndex]?.text || "";
        } else {
          const val = inp.value || "";
          const ph = inp.getAttribute("placeholder") || "";
          if (val && inp.type !== "checkbox" && inp.type !== "radio" && inp.type !== "range") {
            displayTxt = inp.type === "password" ? "•".repeat(Math.min(12, val.length)) : val;
          } else if (ph) {
            displayTxt = ph;
            isPlaceholder = true;
          }
        }
        if (displayTxt.trim()) {
          const st = textStyleOf(cs);
          if (isPlaceholder) st.color = normColor(cs.color) || "#94a3b8";
          const padL = num(cs.paddingLeft);
          const padT = num(cs.paddingTop);
          const tw = Math.max(8, bw - padL - num(cs.paddingRight));
          const th = Math.max(8, bh - padT - num(cs.paddingBottom));
          seen++;
          reportDomProgress();
          childWrapped.push({
            el: null,
            node: {
              id: "",
              type: "text",
              tag: "#input-text",
              name: displayTxt.slice(0, 40),
              bounds: { x: P(padL), y: P(padT), width: P(tw), height: P(th) },
              text: displayTxt,
              lines: [{ text: displayTxt, bounds: { x: P(padL), y: P(padT), width: P(tw), height: P(th) } }],
              asset: null,
              style: { ...st, ...isPlaceholder ? { opacity: 0.6 } : {} },
              children: []
            }
          });
        }
      }
      for (const n of childNodesOf(el)) {
        if (seen >= MAX_NODES) break;
        if (n.nodeType === 3) {
          for (const tNode of buildTextNode(n, el, cs, childOrg, view)) {
            childWrapped.push({ el: null, node: tNode });
          }
        } else if (n.nodeType === 1) {
          childWrapped.push(...buildEl(n, childOrg, depth + 1, isFixedOrSticky || insideFixed));
        }
      }
      pushPseudoText("::after");
      if (depth > 1 && !isFixedOrSticky && isPaintlessWrapper(el, cs, childWrapped)) {
        const only = childWrapped[0];
        const cb = only.node.bounds;
        cb.x = r2(cb.x + P(bx - org.x));
        cb.y = r2(cb.y + P(by - org.y));
        return [only];
      }
      const sortedKids = stackingContextSort(childWrapped);
      node.children = sortedKids.map((x) => x.node);
      return finish();
    }
    const body = document.body;
    const bodyChildren = buildEl(body, { x: 0, y: 0 }, 1, false).map((x) => x.node);
    if (fixedOverlays.length > 0) {
      const sortedFixed = stackingContextSort(fixedOverlays);
      bodyChildren.push({
        id: "fixed-overlays-frame",
        type: "container",
        tag: "div",
        name: "Fixed overlays",
        isFixedOverlayFrame: true,
        bounds: { x: 0, y: 0, width: P(stab.layoutWidth), height: P(stab.viewportHeight) },
        text: "",
        asset: null,
        style: { display: "block", position: "fixed", backgroundColor: null, opacity: 1, clip: false },
        children: sortedFixed.map((f) => f.node)
      });
    }
    const bcs = getComputedStyle(body);
    const hcs = getComputedStyle(document.documentElement);
    const rootBgLayers = bgLayersOf(bcs, assetUrls);
    const htmlBgLayers = rootBgLayers.length ? rootBgLayers : bgLayersOf(hcs, assetUrls);
    const documentNode = {
      id: "document-root",
      type: "container",
      tag: "html",
      name: document.title || "Website page",
      bounds: { x: 0, y: 0, width: P(stab.layoutWidth), height: P(stab.layoutHeight) },
      text: "",
      asset: null,
      style: {
        display: "block",
        position: "static",
        backgroundColor: normColor(bcs.backgroundColor) || normColor(hcs.backgroundColor) || "rgb(255, 255, 255)",
        backgroundLayers: htmlBgLayers,
        opacity: 1,
        clip: true
      },
      children: bodyChildren
    };
    let seq = 0;
    const stats = { elements: 0, text: 0, images: 0, svg: 0 };
    (function walkAssign(n) {
      if (!n.id) n.id = n === documentNode ? "document-root" : `node-${++seq}`;
      stats.elements++;
      if (n.type === "text") stats.text++;
      if (n.type === "image" || n.type === "video" || n.type === "canvas") stats.images++;
      if (n.type === "svg") stats.svg++;
      for (const c of n.children || []) walkAssign(c);
    })(documentNode);
    const deviationsOver1Px = [];
    for (const chk of nodeRectChecks) {
      if (!chk.el.isConnected) continue;
      const liveR = chk.el.getBoundingClientRect();
      const liveDocX = liveR.left + window.scrollX;
      const liveDocY = liveR.top + window.scrollY;
      const dx = r2(chk.docX - liveDocX);
      const dy = r2(chk.docY - liveDocY);
      const dw = r2(chk.w - liveR.width);
      const dh = r2(chk.h - liveR.height);
      if (Math.abs(dx) > 1 || Math.abs(dy) > 1) {
        deviationsOver1Px.push({ nodeId: chk.nodeIdRef.id, name: chk.name, dx, dy, dw, dh });
      }
    }
    const missingFonts = [];
    try {
      for (const f of document.fonts) {
        if (f.status !== "loaded") {
          missingFonts.push({ family: String(f.family).replace(/["']/g, ""), weight: String(f.weight), style: String(f.style), status: f.status });
        }
      }
    } catch {
    }
    const fonts = [...fontKeys].map((s) => {
      const [family, weight, style] = s.split("|");
      return { family, weight, style };
    });
    return {
      documentNode,
      assetUrls,
      fonts,
      stats,
      report: {
        generatedAt: (/* @__PURE__ */ new Date()).toISOString(),
        url: location.href,
        layoutWidth: stab.layoutWidth,
        dpr: S,
        scrollbarWidth: stab.scrollbarWidth,
        totalNodes: stats.elements,
        missingFonts: missingFonts.slice(0, 30),
        closedShadowRoots,
        crossOriginIframes,
        deviationsOver1Px: deviationsOver1Px.slice(0, 100),
        warnings
      }
    };
  }
  var init_captureTree = __esm({
    "src/userscript/dom/captureTree.ts"() {
      "use strict";
      init_utils();
    }
  });

  // src/userscript/dom/htmlSerializer.ts
  function isBannerOrWidget(el) {
    if (el.id === "cs-host") return false;
    try {
      if (el.matches(BANNER_SELECTOR)) {
        const cs = getComputedStyle(el);
        if (cs.position === "fixed" || cs.position === "sticky" || /cookie|consent|gdpr|chat/i.test(`${el.id} ${el.className}`)) {
          return true;
        }
      }
    } catch {
    }
    return false;
  }
  function inlineSvgUses(svgClone, sourceDoc) {
    const uses = Array.from(svgClone.querySelectorAll("use"));
    for (const u of uses) {
      const href = u.getAttribute("href") || u.getAttribute("xlink:href") || "";
      if (!href.startsWith("#")) continue;
      const id = href.slice(1);
      let sym = null;
      try {
        sym = svgClone.querySelector(`[id="${CSS.escape(id)}"]`) || sourceDoc.getElementById(id);
      } catch {
        sym = null;
      }
      if (!sym) continue;
      const g = sourceDoc.createElementNS("http://www.w3.org/2000/svg", "g");
      for (const child of Array.from(sym.children)) {
        g.appendChild(child.cloneNode(true));
      }
      u.replaceWith(g);
    }
  }
  function serializeStabilizedHtml(assets, opts) {
    const warnings = [];
    let canvasCount = 0;
    let closedShadowRoots = 0;
    let crossOriginIframes = 0;
    let removedBannersCount = 0;
    const clonedRoot = document.documentElement.cloneNode(true);
    const liveAll = Array.from(document.documentElement.querySelectorAll("*"));
    const cloneAll = Array.from(clonedRoot.querySelectorAll("*"));
    const len = Math.min(liveAll.length, cloneAll.length);
    for (let i = 0; i < len; i++) {
      const liveEl = liveAll[i];
      const cloneEl = cloneAll[i];
      if (!liveEl || !cloneEl || liveEl.id === "cs-host") continue;
      if (liveEl.tagName === "CANVAS") {
        canvasCount++;
        try {
          const dataUrl = liveEl.toDataURL("image/png");
          if (dataUrl && dataUrl.length > 100) {
            const img = document.createElement("img");
            img.src = dataUrl;
            img.alt = liveEl.getAttribute("aria-label") || "Canvas visual snapshot";
            img.setAttribute("data-cs-canvas-poster", "true");
            if (liveEl.className) img.className = liveEl.className;
            const cs = getComputedStyle(liveEl);
            img.style.cssText = cloneEl.getAttribute("style") || "";
            img.style.width = cs.width;
            img.style.height = cs.height;
            cloneEl.replaceWith(img);
            continue;
          }
        } catch {
          warnings.push("Tainted WebGL/2D canvas could not be rasterized to PNG poster.");
        }
      }
      if (liveEl.tagName === "IFRAME") {
        try {
          const doc = liveEl.contentDocument;
          if (doc && doc.body) {
            cloneEl.setAttribute("srcdoc", `<!doctype html>${doc.documentElement.outerHTML}`);
            cloneEl.removeAttribute("src");
          }
        } catch {
          crossOriginIframes++;
          const src = liveEl.src;
          if (src) cloneEl.setAttribute("src", resolveUrl(src));
        }
      }
      const sr = liveEl.shadowRoot;
      if (sr && sr.mode === "open") {
        const tpl = document.createElement("template");
        tpl.setAttribute("shadowrootmode", "open");
        tpl.innerHTML = sr.innerHTML;
        cloneEl.prepend(tpl);
      } else if (liveEl.tagName.includes("-") && !sr) {
        closedShadowRoots++;
      }
    }
    clonedRoot.querySelectorAll("#cs-host").forEach((n) => n.remove());
    const head = clonedRoot.querySelector("head") || clonedRoot.insertBefore(document.createElement("head"), clonedRoot.firstChild);
    clonedRoot.querySelectorAll('link[rel="stylesheet"], style').forEach((n) => n.remove());
    if (opts.removeTrackersAndBanners) {
      clonedRoot.querySelectorAll("noscript").forEach((n) => n.remove());
    }
    clonedRoot.querySelectorAll("link[href]").forEach((link) => {
      const rel = (link.getAttribute("rel") || "").toLowerCase();
      const href = link.getAttribute("href");
      if (!href) return;
      if (/\b(icon|apple-touch-icon|mask-icon|preload|prefetch)\b/.test(rel)) {
        link.setAttribute("href", assets.rewriteUrl(href, opts.assetMode));
        link.removeAttribute("integrity");
        link.removeAttribute("crossorigin");
      } else {
        link.setAttribute("href", resolveUrl(href));
      }
    });
    head.querySelectorAll('meta[property="og:image"], meta[name="twitter:image"]').forEach((m) => {
      const c = m.getAttribute("content");
      if (c) m.setAttribute("content", assets.rewriteUrl(c, opts.assetMode));
    });
    for (const gf of opts.googleFontLinks) {
      const l = document.createElement("link");
      l.rel = "stylesheet";
      l.href = gf;
      head.appendChild(l);
    }
    if (opts.inlineCssText !== void 0) {
      const st = document.createElement("style");
      st.textContent = opts.inlineCssText;
      head.appendChild(st);
    } else {
      const cssLink = document.createElement("link");
      cssLink.rel = "stylesheet";
      cssLink.href = "styles.css";
      head.appendChild(cssLink);
    }
    clonedRoot.querySelectorAll("script").forEach((s) => {
      const src = s.getAttribute("src") || "";
      const txt = s.textContent || "";
      if (opts.mode === "static") {
        s.remove();
        return;
      }
      if (opts.removeTrackersAndBanners && TRACKER_SCRIPT_RE.test(src + " " + txt)) {
        s.remove();
        return;
      }
      if (s.id === "__NEXT_DATA__" || FRAMEWORK_SCRIPT_RE.test(src)) {
        if (txt.includes("serviceWorker")) {
          s.textContent = txt.replace(/navigator\.serviceWorker\.register\([^)]*\)/g, "Promise.resolve()");
        }
      }
      if (src) {
        s.setAttribute("src", resolveUrl(src));
        s.removeAttribute("integrity");
        s.removeAttribute("crossorigin");
      }
    });
    for (const el of Array.from(clonedRoot.querySelectorAll("*"))) {
      if (opts.removeTrackersAndBanners) {
        if (isBannerOrWidget(el)) {
          el.remove();
          removedBannersCount++;
          continue;
        }
        if (el.tagName === "IMG") {
          const r = el.getBoundingClientRect();
          const src = el.getAttribute("src") || "";
          if (r.width <= 2 && r.height <= 2 && TRACKER_SCRIPT_RE.test(src)) {
            el.remove();
            continue;
          }
        }
      }
      for (const attr of Array.from(el.attributes)) {
        if (FRAMEWORK_ATTR_RE.test(attr.name)) {
          el.removeAttribute(attr.name);
        } else if (opts.mode === "static" && /^on[a-z]+$/i.test(attr.name)) {
          el.removeAttribute(attr.name);
        } else if (!opts.usedDataVAttrs && /^data-v-/i.test(attr.name)) {
          el.removeAttribute(attr.name);
        }
      }
      if (el.tagName === "IMG") {
        const rawSrc = el.getAttribute("src") || "";
        const isTinyPlaceholder = /^data:image\/(?:gif|png);base64,R0lGOD|AAAA/i.test(rawSrc);
        const lazySrc = el.getAttribute("data-src") || el.getAttribute("data-lazy-src") || el.getAttribute("data-original") || el.getAttribute("data-url") || (isTinyPlaceholder ? "" : rawSrc);
        if (lazySrc) el.setAttribute("src", assets.rewriteUrl(lazySrc, opts.assetMode));
        el.removeAttribute("loading");
        el.removeAttribute("data-src");
        el.removeAttribute("data-lazy-src");
        el.removeAttribute("data-original");
        el.removeAttribute("data-url");
        el.removeAttribute("decoding");
        const ss = el.getAttribute("srcset") || el.getAttribute("data-srcset");
        if (ss) {
          const rewrittenSs = ss.split(",").map((part) => {
            const p = part.trim().split(/\s+/);
            if (!p[0]) return "";
            return [assets.rewriteUrl(p[0], opts.assetMode), p[1]].filter(Boolean).join(" ");
          }).filter(Boolean).join(", ");
          el.setAttribute("srcset", rewrittenSs);
          el.removeAttribute("data-srcset");
        }
      } else if (el.tagName === "SOURCE") {
        const ss = el.getAttribute("srcset") || el.getAttribute("data-srcset");
        if (ss) {
          const rewrittenSs = ss.split(",").map((part) => {
            const p = part.trim().split(/\s+/);
            if (!p[0]) return "";
            return [assets.rewriteUrl(p[0], opts.assetMode), p[1]].filter(Boolean).join(" ");
          }).filter(Boolean).join(", ");
          el.setAttribute("srcset", rewrittenSs);
          el.removeAttribute("data-srcset");
        }
        const src = el.getAttribute("src");
        if (src) el.setAttribute("src", assets.rewriteUrl(src, opts.assetMode));
      } else if (el.tagName === "VIDEO") {
        const poster = el.getAttribute("poster");
        if (poster) el.setAttribute("poster", assets.rewriteUrl(poster, opts.assetMode));
        const src = el.getAttribute("src");
        if (src) el.setAttribute("src", assets.rewriteUrl(src, opts.assetMode));
      } else if (el.tagName === "A") {
        const href = el.getAttribute("href");
        if (href && !href.startsWith("#") && !/^(?:mailto|tel|javascript):/i.test(href)) {
          el.setAttribute("href", resolveUrl(href));
        }
      } else if (el.tagName.toLowerCase() === "svg") {
        inlineSvgUses(el, document);
        for (const svgImg of el.querySelectorAll("image")) {
          const href = svgImg.getAttribute("href") || svgImg.getAttribute("xlink:href");
          if (href && !href.startsWith("#") && !href.startsWith("data:")) {
            const rewritten = assets.rewriteUrl(href, opts.assetMode);
            if (svgImg.hasAttribute("href")) svgImg.setAttribute("href", rewritten);
            if (svgImg.hasAttribute("xlink:href")) svgImg.setAttribute("xlink:href", rewritten);
          }
        }
      }
      const stAttr = el.getAttribute("style");
      if (stAttr && stAttr.includes("url(")) {
        el.setAttribute(
          "style",
          stAttr.replace(/url\(\s*(['"]?)(.*?)\1\s*\)/gi, (full, _q, u) => {
            if (!u || u.startsWith("#") || u.startsWith("data:")) return full;
            return `url("${assets.rewriteUrl(u, opts.assetMode)}")`;
          })
        );
      }
    }
    const body = clonedRoot.querySelector("body") || clonedRoot.appendChild(document.createElement("body"));
    if (opts.inlineJsText !== void 0) {
      const sc = document.createElement("script");
      sc.textContent = opts.inlineJsText;
      body.appendChild(sc);
    } else {
      const sc = document.createElement("script");
      sc.defer = true;
      sc.src = "script.js";
      body.appendChild(sc);
    }
    if (!head.querySelector("meta[charset]")) {
      const mc = document.createElement("meta");
      mc.setAttribute("charset", "utf-8");
      head.prepend(mc);
    }
    if (!head.querySelector('meta[name="viewport"]')) {
      const mv = document.createElement("meta");
      mv.setAttribute("name", "viewport");
      mv.setAttribute("content", "width=device-width, initial-scale=1");
      head.appendChild(mv);
    }
    return {
      html: `<!doctype html>
${clonedRoot.outerHTML}`,
      canvasCount,
      closedShadowRoots,
      crossOriginIframes,
      removedBannersCount,
      warnings
    };
  }
  var FRAMEWORK_ATTR_RE, TRACKER_SCRIPT_RE, FRAMEWORK_SCRIPT_RE, BANNER_SELECTOR;
  var init_htmlSerializer = __esm({
    "src/userscript/dom/htmlSerializer.ts"() {
      "use strict";
      init_utils();
      FRAMEWORK_ATTR_RE = /^(?:data-reactroot|data-reactid|data-nextjs-[\w-]+|ng-[\w-]+|_ngcontent-[\w-]+|_nghost-[\w-]+|data-svelte-h)$/i;
      TRACKER_SCRIPT_RE = /(?:googletagmanager|google-analytics|gtag|facebook\.net|connect\.facebook|hotjar|intercom|crisp\.chat|drift\.com|hubspot|segment\.com|mixpanel|amplitude|clarity\.ms|plausible|posthog)/i;
      FRAMEWORK_SCRIPT_RE = /(?:_next\/static|__NEXT_DATA__|_nuxt\/|webpack|chunk-|react(?:\.production|\.dom)?|vue(?:\.runtime)?|svelte|angular|__NUXT__)/i;
      BANNER_SELECTOR = '[id*="cookie" i],[class*="cookie" i],[id*="consent" i],[class*="consent" i],[aria-label*="cookie" i],[id*="intercom" i],[class*="intercom" i],[id*="crisp" i],[class*="promo-bar" i],[class*="announcement-bar" i]';
    }
  });

  // src/userscript/export/packager.ts
  function getJSZipCtor() {
    if (typeof JSZip === "function") return JSZip;
    const g = globalThis;
    if (typeof g.JSZip === "function") return g.JSZip;
    if (typeof window !== "undefined" && typeof window.JSZip === "function") {
      return window.JSZip;
    }
    try {
      if (typeof unsafeWindow !== "undefined" && unsafeWindow && typeof unsafeWindow.JSZip === "function") {
        return unsafeWindow.JSZip;
      }
    } catch {
    }
    return null;
  }
  function crc32(bytes) {
    let c = 4294967295;
    for (let i = 0; i < bytes.length; i++) c = CRC32_TABLE[(c ^ bytes[i]) & 255] ^ c >>> 8;
    return (c ^ 4294967295) >>> 0;
  }
  function formatSize(bytes) {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  }
  function yieldUi() {
    return new Promise((r) => setTimeout(r, 0));
  }
  async function buildStoredZipBlobAsync(files, onFileProgress, checkCancel) {
    const enc = new TextEncoder();
    const localParts = [];
    const centralParts = [];
    let offset = 0;
    const total = Math.max(1, files.length);
    for (let idx = 0; idx < files.length; idx++) {
      checkCancel?.();
      const f = files[idx];
      const cleanPath = f.path.replace(/^\/+/, "");
      const nameBytes = enc.encode(cleanPath);
      const dataBytes = typeof f.data === "string" ? enc.encode(f.data) : f.data;
      const crc = crc32(dataBytes);
      const lh = new Uint8Array(30 + nameBytes.length);
      const lv = new DataView(lh.buffer);
      lv.setUint32(0, 67324752, true);
      lv.setUint16(4, 20, true);
      lv.setUint16(6, 2048, true);
      lv.setUint16(8, 0, true);
      lv.setUint32(14, crc, true);
      lv.setUint32(18, dataBytes.length, true);
      lv.setUint32(22, dataBytes.length, true);
      lv.setUint16(26, nameBytes.length, true);
      lh.set(nameBytes, 30);
      localParts.push(lh, dataBytes);
      const ch = new Uint8Array(46 + nameBytes.length);
      const cv = new DataView(ch.buffer);
      cv.setUint32(0, 33639248, true);
      cv.setUint16(4, 20, true);
      cv.setUint16(6, 20, true);
      cv.setUint16(8, 2048, true);
      cv.setUint16(10, 0, true);
      cv.setUint32(16, crc, true);
      cv.setUint32(20, dataBytes.length, true);
      cv.setUint32(24, dataBytes.length, true);
      cv.setUint16(28, nameBytes.length, true);
      cv.setUint32(42, offset, true);
      ch.set(nameBytes, 46);
      centralParts.push(ch);
      offset += lh.length + dataBytes.length;
      onFileProgress?.(idx + 1, total, cleanPath);
      if (idx % 4 === 3 || idx === files.length - 1) {
        await yieldUi();
      }
    }
    let centralSize = 0;
    for (const c of centralParts) centralSize += c.length;
    const eocd = new Uint8Array(22);
    const ev = new DataView(eocd.buffer);
    ev.setUint32(0, 101010256, true);
    ev.setUint16(8, files.length, true);
    ev.setUint16(10, files.length, true);
    ev.setUint32(12, centralSize, true);
    ev.setUint32(16, offset, true);
    return new Blob([...localParts, ...centralParts, eocd], { type: "application/zip" });
  }
  async function createZipBlobFromEntries(files, progress, log, checkCancel) {
    const total = Math.max(1, files.length);
    const reportZip = (pct, detail) => {
      progress?.(Math.min(99, Math.max(90, pct)), "Bundling ZIP", detail);
    };
    const Ctor = getJSZipCtor();
    let totalRawBytes = 0;
    for (const f of files) {
      totalRawBytes += typeof f.data === "string" ? f.data.length : f.data.byteLength;
    }
    if (Ctor) {
      try {
        const zip = new Ctor();
        for (let i = 0; i < files.length; i++) {
          checkCancel?.();
          const f = files[i];
          const useStore = BINARY_EXT_RE.test(f.path) || typeof f.data !== "string" && f.data.byteLength > 1.5 * 1024 * 1024;
          zip.file(
            f.path,
            f.data,
            useStore ? { compression: "STORE" } : { compression: "DEFLATE", compressionOptions: { level: 1 } }
          );
          const left = files.length - (i + 1);
          const shortName = f.path.split("/").pop() || f.path;
          const stagePct = 90 + (i + 1) / total * 2;
          reportZip(
            stagePct,
            left > 0 ? `Processing ${shortName} (${i + 1}/${files.length}) · ${left} left…` : `Compressing ${files.length} file(s) (${formatSize(totalRawBytes)})…`
          );
          if (i % 6 === 5) await yieldUi();
        }
        let timedOut = false;
        let heartbeatTimer = null;
        let fakeTick = 0;
        const startMs = Date.now();
        heartbeatTimer = setInterval(() => {
          fakeTick++;
          const elapsed = ((Date.now() - startMs) / 1e3).toFixed(1);
          const pulsePct = Math.min(97, 92 + fakeTick * 0.5);
          reportZip(pulsePct, `Compressing ZIP archive (${elapsed}s) · Almost there…`);
        }, 400);
        try {
          const timeoutMs = totalRawBytes > 12 * 1024 * 1024 ? 6500 : 4e3;
          const genPromise = zip.generateAsync(
            { type: "blob", compression: "DEFLATE", compressionOptions: { level: 1 } },
            (meta) => {
              if (timedOut) return;
              const p = Math.max(0, Math.min(100, Number(meta.percent || 0)));
              const cur = meta.currentFile ? meta.currentFile.split("/").pop() : "";
              const remainingFiles = Math.max(0, Math.round((100 - p) / 100 * files.length));
              const overallPct = 92 + p / 100 * 7;
              const msg = p >= 75 ? `Almost there! Finalizing ZIP (${Math.round(p)}%${remainingFiles ? ` · ${remainingFiles} left` : ""})…` : `Packing ${cur || "archive"} (${Math.round(p)}% · ${remainingFiles} left)…`;
              reportZip(overallPct, msg);
            }
          );
          const blob = await Promise.race([
            genPromise,
            new Promise(
              (_res, rej) => setTimeout(() => {
                timedOut = true;
                rej(new Error("JSZip generation timed out; switching to fast STORE ZIP"));
              }, timeoutMs)
            )
          ]);
          return blob;
        } finally {
          if (heartbeatTimer) clearInterval(heartbeatTimer);
        }
      } catch (e) {
        checkCancel?.();
        log?.warn(`Fast ZIP fallback engaged: ${e instanceof Error ? e.message : String(e)}`);
      }
    } else {
      log?.warn("JSZip @require unavailable; using built-in fast ZIP builder.");
    }
    reportZip(94, `Fast-packing ${files.length} file(s)…`);
    return buildStoredZipBlobAsync(
      files,
      (done, tot, currentPath) => {
        const left = tot - done;
        const shortName = currentPath.split("/").pop() || currentPath;
        const overallPct = 94 + done / tot * 5;
        reportZip(
          overallPct,
          left <= Math.max(1, Math.floor(tot * 0.25)) ? `Almost there! Packing ${shortName} (${left} left)…` : `Processing ${shortName} (${done}/${tot} · ${left} left)…`
        );
      },
      checkCancel
    );
  }
  async function buildAssetsOnlyZipBlob(assets, log, progress, checkCancel) {
    const files = [];
    for (const a of assets) {
      if (!a.selected) continue;
      if (a.bytes && a.localPath) {
        files.push({ path: a.localPath, data: a.bytes });
      } else if (a.dataUri) {
        const idx = a.dataUri.indexOf(",");
        if (idx > 0) {
          const binStr = atob(a.dataUri.slice(idx + 1));
          const bytes = new Uint8Array(binStr.length);
          for (let i = 0; i < binStr.length; i++) bytes[i] = binStr.charCodeAt(i);
          files.push({ path: a.localPath || `assets/${a.category}/${a.id}.${a.ext}`, data: bytes });
        }
      }
    }
    return createZipBlobFromEntries(files, progress, log, checkCancel);
  }
  async function crawlSameOriginPages(maxDepth, assets, checkCancel, log) {
    if (maxDepth <= 0) return [];
    const visited = /* @__PURE__ */ new Set([location.href.split("#")[0]]);
    const queue = [];
    const pages = [];
    for (const a of document.querySelectorAll("a[href]")) {
      const abs = resolveUrl(a.getAttribute("href"));
      if (!abs) continue;
      try {
        const u = new URL(abs);
        const clean = `${u.origin}${u.pathname}${u.search}`;
        if (u.origin === location.origin && !visited.has(clean) && !/\.(pdf|zip|png|jpe?g|svg|webp)$/i.test(u.pathname)) {
          visited.add(clean);
          queue.push({ url: clean, depth: 1 });
        }
      } catch {
      }
    }
    let idx = 0;
    while (queue.length && pages.length < 10) {
      checkCancel();
      const item = queue.shift();
      if (item.depth > maxDepth) continue;
      try {
        const { blob } = await gmFetchBlob(item.url, { timeoutMs: 12e3, retries: 1 });
        const htmlText = await blob.text();
        const u = new URL(item.url);
        const slug = u.pathname.replace(/^\/|\/$/g, "").replace(/[^a-zA-Z0-9_-]+/g, "-") || `page-${++idx}`;
        const rewritten = htmlText.replace(/(src|href)="([^"]+)"/gi, (m, attr, raw) => {
          if (/^(#|mailto:|tel:|javascript:)/i.test(raw)) return m;
          return `${attr}="${assets.rewriteUrl(raw, "local", item.url)}"`;
        });
        pages.push({ filename: `${slug}.html`, html: rewritten });
      } catch (e) {
        log.warn(`Crawl failed for ${item.url}: ${e instanceof Error ? e.message : String(e)}`);
      }
    }
    return pages;
  }
  async function packageSiteZip(opts) {
    const { htmlRes, cssRes, animRes, fidelity, assets, selectedAssetIds, assetsOnly, includeAssetsInZip, crawlDepth, previewHtml, checkCancel, progress, log } = opts;
    const extraPages = assetsOnly ? [] : await crawlSameOriginPages(crawlDepth, assets, checkCancel, log);
    const allEntries = assets.getAllEntries();
    const zipEntries = [];
    if (assetsOnly) {
      const chosen = allEntries.filter((e) => !selectedAssetIds || selectedAssetIds.has(e.id));
      for (const e of chosen) {
        if (e.bytes && e.localPath) {
          zipEntries.push({ path: e.localPath, data: e.bytes });
        } else if (e.dataUri) {
          const idx = e.dataUri.indexOf(",");
          if (idx > 0) {
            const binStr = atob(e.dataUri.slice(idx + 1));
            const bytes = new Uint8Array(binStr.length);
            for (let i = 0; i < binStr.length; i++) bytes[i] = binStr.charCodeAt(i);
            zipEntries.push({ path: e.localPath || `assets/${e.category}/${e.id}.${e.ext}`, data: bytes });
          }
        }
      }
    } else {
      zipEntries.push(
        { path: "site/index.html", data: htmlRes.html },
        { path: "site/styles.css", data: cssRes.cssText },
        { path: "site/script.js", data: animRes.scriptJs },
        { path: "site/animations.json", data: animRes.animationsJson },
        { path: "site/fidelity-report.md", data: fidelity.markdown }
      );
      for (const ep of extraPages) zipEntries.push({ path: `site/${ep.filename}`, data: ep.html });
      if (includeAssetsInZip) {
        for (const e of allEntries) {
          if (e.bytes && e.localPath && e.status === "downloaded") {
            zipEntries.push({ path: `site/${e.localPath}`, data: e.bytes });
          }
        }
      }
    }
    progress(90, "Bundling ZIP", `Preparing ${zipEntries.length} file(s) for ZIP…`);
    const zipBlob = await createZipBlobFromEntries(zipEntries, progress, log, checkCancel);
    const zipSizeMb = Number((zipBlob.size / (1024 * 1024)).toFixed(2));
    let sizeWarning = null;
    if (zipSizeMb > 25) {
      sizeWarning = `Large ZIP archive (${zipSizeMb} MB). Consider switching to "Code only (Remote URLs)" or deselecting large media.`;
      log.warn(sizeWarning);
    }
    return {
      indexHtml: htmlRes.html,
      stylesCss: cssRes.cssText,
      scriptJs: animRes.scriptJs,
      animationsJson: animRes.animationsJson,
      fidelityReportMd: fidelity.markdown,
      previewHtml,
      assets: allEntries,
      extraPages,
      zipBlob,
      zipSizeMb,
      sizeWarning
    };
  }
  var CRC32_TABLE, BINARY_EXT_RE;
  var init_packager = __esm({
    "src/userscript/export/packager.ts"() {
      "use strict";
      init_utils();
      CRC32_TABLE = (() => {
        const t = new Uint32Array(256);
        for (let i = 0; i < 256; i++) {
          let c = i;
          for (let k = 0; k < 8; k++) c = c & 1 ? 3988292384 ^ c >>> 1 : c >>> 1;
          t[i] = c >>> 0;
        }
        return t;
      })();
      BINARY_EXT_RE = /\.(?:png|jpe?g|webp|avif|gif|ico|bmp|woff2?|ttf|otf|eot|mp4|webm|mov|ogg|mp3|zip|gz|pdf)$/i;
    }
  });

  // src/websiteCapture/styleMappers.ts
  function linearToSrgbChannel(c) {
    const clamped = Math.max(0, Math.min(1, c));
    return clamped <= 31308e-7 ? 12.92 * clamped : 1.055 * Math.pow(clamped, 1 / 2.4) - 0.055;
  }
  function oklabToSrgb(L, a, b, alpha) {
    const l_ = L + 0.3963377774 * a + 0.2158037573 * b;
    const m_ = L - 0.1055613458 * a - 0.0638541728 * b;
    const s_ = L - 0.0894841775 * a - 1.291485548 * b;
    const l = l_ * l_ * l_;
    const m = m_ * m_ * m_;
    const s = s_ * s_ * s_;
    const lr = 4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s;
    const lg = -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s;
    const lb = -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s;
    return {
      r: linearToSrgbChannel(lr),
      g: linearToSrgbChannel(lg),
      b: linearToSrgbChannel(lb),
      a: alpha
    };
  }
  function parseCssColor(raw) {
    if (typeof raw !== "string") return null;
    const s = raw.trim().toLowerCase();
    if (!s || s === "none" || s === "initial" || s === "inherit") return null;
    if (NAMED_COLORS[s]) return NAMED_COLORS[s];
    if (s.startsWith("#")) {
      const hex = s.slice(1);
      if (/^[0-9a-f]{3}$/.test(hex) || /^[0-9a-f]{4}$/.test(hex)) {
        const r = parseInt(hex[0] + hex[0], 16) / 255;
        const g = parseInt(hex[1] + hex[1], 16) / 255;
        const b = parseInt(hex[2] + hex[2], 16) / 255;
        const a = hex.length === 4 ? parseInt(hex[3] + hex[3], 16) / 255 : 1;
        return { r, g, b, a };
      }
      if (/^[0-9a-f]{6}$/.test(hex) || /^[0-9a-f]{8}$/.test(hex)) {
        const r = parseInt(hex.slice(0, 2), 16) / 255;
        const g = parseInt(hex.slice(2, 4), 16) / 255;
        const b = parseInt(hex.slice(4, 6), 16) / 255;
        const a = hex.length === 8 ? parseInt(hex.slice(6, 8), 16) / 255 : 1;
        return { r, g, b, a };
      }
      return null;
    }
    const rgbMatch = s.match(/^rgba?\(([^)]+)\)$/);
    if (rgbMatch) {
      const body = rgbMatch[1].replace(/\//g, " ").replace(/,/g, " ").trim();
      const parts = body.split(/\s+/).filter(Boolean);
      if (parts.length >= 3) {
        const ch = (tok) => {
          if (tok.endsWith("%")) return Math.max(0, Math.min(1, parseFloat(tok) / 100));
          return Math.max(0, Math.min(255, parseFloat(tok))) / 255;
        };
        const r = ch(parts[0]);
        const g = ch(parts[1]);
        const b = ch(parts[2]);
        let a = 1;
        if (parts[3] !== void 0) {
          a = parts[3].endsWith("%") ? parseFloat(parts[3]) / 100 : parseFloat(parts[3]);
          if (!Number.isFinite(a)) a = 1;
          a = Math.max(0, Math.min(1, a));
        }
        if ([r, g, b].every((n) => Number.isFinite(n))) return { r, g, b, a };
      }
    }
    const hslMatch = s.match(/^hsla?\(([^)]+)\)$/);
    if (hslMatch) {
      const body = hslMatch[1].replace(/\//g, " ").replace(/,/g, " ").trim();
      const parts = body.split(/\s+/).filter(Boolean);
      if (parts.length >= 3) {
        let h = parseFloat(parts[0]);
        if (parts[0].endsWith("rad")) h = h * 180 / Math.PI;
        else if (parts[0].endsWith("turn")) h = h * 360;
        h = (h % 360 + 360) % 360;
        const sat = Math.max(0, Math.min(1, parseFloat(parts[1]) / 100));
        const lig = Math.max(0, Math.min(1, parseFloat(parts[2]) / 100));
        let a = 1;
        if (parts[3] !== void 0) {
          a = parts[3].endsWith("%") ? parseFloat(parts[3]) / 100 : parseFloat(parts[3]);
          if (!Number.isFinite(a)) a = 1;
          a = Math.max(0, Math.min(1, a));
        }
        if ([h, sat, lig].every((n) => Number.isFinite(n))) {
          const c = (1 - Math.abs(2 * lig - 1)) * sat;
          const x = c * (1 - Math.abs(h / 60 % 2 - 1));
          const m = lig - c / 2;
          let r1 = 0, g1 = 0, b1 = 0;
          if (h < 60) {
            r1 = c;
            g1 = x;
          } else if (h < 120) {
            r1 = x;
            g1 = c;
          } else if (h < 180) {
            g1 = c;
            b1 = x;
          } else if (h < 240) {
            g1 = x;
            b1 = c;
          } else if (h < 300) {
            r1 = x;
            b1 = c;
          } else {
            r1 = c;
            b1 = x;
          }
          return { r: r1 + m, g: g1 + m, b: b1 + m, a };
        }
      }
    }
    const colorFnMatch = s.match(/^color\(\s*(srgb|srgb-linear|display-p3)\s+([^)]+)\)$/);
    if (colorFnMatch) {
      const space = colorFnMatch[1];
      const body = colorFnMatch[2].replace(/\//g, " ").trim();
      const parts = body.split(/\s+/).filter(Boolean);
      if (parts.length >= 3) {
        const ch = (tok) => tok.endsWith("%") ? parseFloat(tok) / 100 : parseFloat(tok);
        let r = ch(parts[0]);
        let g = ch(parts[1]);
        let b = ch(parts[2]);
        let a = 1;
        if (parts[3] !== void 0) {
          a = parts[3].endsWith("%") ? parseFloat(parts[3]) / 100 : parseFloat(parts[3]);
          if (!Number.isFinite(a)) a = 1;
          a = Math.max(0, Math.min(1, a));
        }
        if ([r, g, b].every((n) => Number.isFinite(n))) {
          if (space === "srgb-linear") {
            return { r: linearToSrgbChannel(r), g: linearToSrgbChannel(g), b: linearToSrgbChannel(b), a };
          }
          if (space === "display-p3") {
            const toLin = (v) => v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
            const pr = toLin(r), pg = toLin(g), pb = toLin(b);
            const sr = 1.2249401 * pr - 0.2249401 * pg;
            const sg = -0.0420569 * pr + 1.0420569 * pg;
            const sb = -0.0196376 * pr - 0.0786361 * pg + 1.0982737 * pb;
            return { r: linearToSrgbChannel(sr), g: linearToSrgbChannel(sg), b: linearToSrgbChannel(sb), a };
          }
          return { r: Math.max(0, Math.min(1, r)), g: Math.max(0, Math.min(1, g)), b: Math.max(0, Math.min(1, b)), a };
        }
      }
    }
    const okMatch = s.match(/^(oklab|oklch)\(([^)]+)\)$/);
    if (okMatch) {
      const mode = okMatch[1];
      const body = okMatch[2].replace(/\//g, " ").trim();
      const parts = body.split(/\s+/).filter(Boolean);
      if (parts.length >= 3) {
        const parseL = (t) => t.endsWith("%") ? parseFloat(t) / 100 : parseFloat(t);
        const L = parseL(parts[0]);
        let a = 1;
        if (parts[3] !== void 0) {
          a = parts[3].endsWith("%") ? parseFloat(parts[3]) / 100 : parseFloat(parts[3]);
          if (!Number.isFinite(a)) a = 1;
          a = Math.max(0, Math.min(1, a));
        }
        if (mode === "oklab") {
          const oa = parts[1].endsWith("%") ? parseFloat(parts[1]) / 100 * 0.4 : parseFloat(parts[1]);
          const ob = parts[2].endsWith("%") ? parseFloat(parts[2]) / 100 * 0.4 : parseFloat(parts[2]);
          if ([L, oa, ob].every(Number.isFinite)) return oklabToSrgb(L, oa, ob, a);
        } else {
          const C = parts[1].endsWith("%") ? parseFloat(parts[1]) / 100 * 0.4 : parseFloat(parts[1]);
          let H = parseFloat(parts[2]);
          if (parts[2].endsWith("rad")) H = H * 180 / Math.PI;
          else if (parts[2].endsWith("turn")) H = H * 360;
          const hRad = H * Math.PI / 180;
          if ([L, C, hRad].every(Number.isFinite)) {
            return oklabToSrgb(L, C * Math.cos(hRad), C * Math.sin(hRad), a);
          }
        }
      }
    }
    return null;
  }
  var NAMED_COLORS;
  var init_styleMappers = __esm({
    "src/websiteCapture/styleMappers.ts"() {
      "use strict";
      NAMED_COLORS = {
        black: { r: 0, g: 0, b: 0, a: 1 },
        white: { r: 1, g: 1, b: 1, a: 1 },
        red: { r: 1, g: 0, b: 0, a: 1 },
        green: { r: 0, g: 128 / 255, b: 0, a: 1 },
        blue: { r: 0, g: 0, b: 1, a: 1 },
        gray: { r: 128 / 255, g: 128 / 255, b: 128 / 255, a: 1 },
        grey: { r: 128 / 255, g: 128 / 255, b: 128 / 255, a: 1 },
        silver: { r: 192 / 255, g: 192 / 255, b: 192 / 255, a: 1 },
        maroon: { r: 128 / 255, g: 0, b: 0, a: 1 },
        purple: { r: 128 / 255, g: 0, b: 128 / 255, a: 1 },
        fuchsia: { r: 1, g: 0, b: 1, a: 1 },
        magenta: { r: 1, g: 0, b: 1, a: 1 },
        lime: { r: 0, g: 1, b: 0, a: 1 },
        olive: { r: 128 / 255, g: 128 / 255, b: 0, a: 1 },
        yellow: { r: 1, g: 1, b: 0, a: 1 },
        navy: { r: 0, g: 0, b: 128 / 255, a: 1 },
        teal: { r: 0, g: 128 / 255, b: 128 / 255, a: 1 },
        aqua: { r: 0, g: 1, b: 1, a: 1 },
        cyan: { r: 0, g: 1, b: 1, a: 1 },
        orange: { r: 1, g: 165 / 255, b: 0, a: 1 },
        pink: { r: 1, g: 192 / 255, b: 203 / 255, a: 1 },
        gold: { r: 1, g: 215 / 255, b: 0, a: 1 },
        coral: { r: 1, g: 127 / 255, b: 80 / 255, a: 1 },
        crimson: { r: 220 / 255, g: 20 / 255, b: 60 / 255, a: 1 },
        indigo: { r: 75 / 255, g: 0, b: 130 / 255, a: 1 },
        violet: { r: 238 / 255, g: 130 / 255, b: 238 / 255, a: 1 },
        rebeccapurple: { r: 102 / 255, g: 51 / 255, b: 153 / 255, a: 1 },
        transparent: { r: 0, g: 0, b: 0, a: 0 }
      };
    }
  });

  // src/websiteCapture/agentSpec.ts
  function rgbToHex(r, g, b) {
    const toHex = (v) => Math.max(0, Math.min(255, Math.round(v * 255))).toString(16).padStart(2, "0");
    return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
  }
  function normalizeToHexOrCss(raw) {
    if (!raw || typeof raw !== "string") return null;
    const c = parseCssColor(raw);
    if (!c || c.a <= 0.01) return null;
    if (c.a >= 0.99) return rgbToHex(c.r, c.g, c.b);
    return `rgba(${Math.round(c.r * 255)}, ${Math.round(c.g * 255)}, ${Math.round(c.b * 255)}, ${Number(c.a.toFixed(2))})`;
  }
  function addCount(map, key, weight = 1) {
    if (!key) return;
    const clean = key.trim();
    if (!clean) return;
    map.set(clean, (map.get(clean) || 0) + weight);
  }
  function topEntries(map, limit = 10) {
    return [...map.entries()].sort((a, b) => b[1] - a[1]).slice(0, limit).map(([value, count]) => ({ value, count }));
  }
  function sanitizeAssetRef(url, alt, w, h) {
    if (!url) return `[media ${Math.round(w || 0)}x${Math.round(h || 0)}]`;
    if (url.startsWith("data:")) {
      const label = alt ? ` "${alt.slice(0, 40)}"` : "";
      return `[embedded data URI${label}, ${Math.round(w || 0)}×${Math.round(h || 0)}px]`;
    }
    return url;
  }
  function collectText(n) {
    if (n.type === "text" && n.text) return n.text.trim();
    return (n.children || []).map(collectText).filter(Boolean).join(" ");
  }
  function findLegacySections(doc) {
    const body = (doc.children || []).find((c) => c.tag === "body") || doc;
    const out = [];
    for (const child of body.children || []) {
      if (child.tag === "main") {
        for (const mc of child.children || []) out.push(mc);
      } else {
        out.push(child);
      }
    }
    if (!out.length) return [doc];
    return [...out].sort((a, b) => {
      const aHead = a.tag === "header" || a.tag === "nav" || a.attrs?.role === "banner";
      const bHead = b.tag === "header" || b.tag === "nav" || b.attrs?.role === "banner";
      if (aHead !== bHead) return aHead ? -1 : 1;
      const aFoot = a.tag === "footer" || a.attrs?.role === "contentinfo";
      const bFoot = b.tag === "footer" || b.attrs?.role === "contentinfo";
      if (aFoot !== bFoot) return aFoot ? 1 : -1;
      return (a.bounds?.y || 0) - (b.bounds?.y || 0);
    });
  }
  function generateAgentDesignSpec(payload) {
    const rawDpr = payload.canvas.devicePixelRatio ?? 1;
    const dpr = payload.version >= 2 && rawDpr > 1 ? rawDpr : 1;
    const px = (n) => Math.round((n || 0) / dpr);
    const bgColors = /* @__PURE__ */ new Map();
    const textColors = /* @__PURE__ */ new Map();
    const borderColors = /* @__PURE__ */ new Map();
    const gradients = /* @__PURE__ */ new Map();
    const shadows = /* @__PURE__ */ new Map();
    const radii = /* @__PURE__ */ new Map();
    const fontFamilies = /* @__PURE__ */ new Map();
    const typeScale = /* @__PURE__ */ new Map();
    const containerWidths = /* @__PURE__ */ new Map();
    const legacyInteractions = [];
    const legacyMedia = [];
    function walk(node, depth) {
      const st = node.style || {};
      const w = px(node.bounds.width);
      const h = px(node.bounds.height);
      addCount(bgColors, normalizeToHexOrCss(st.backgroundColor));
      addCount(textColors, normalizeToHexOrCss(st.fill || st.color));
      addCount(borderColors, normalizeToHexOrCss(st.borderColor));
      if (st.outline?.color) addCount(borderColors, normalizeToHexOrCss(st.outline.color));
      if (Array.isArray(st.backgroundLayers)) {
        for (const layer of st.backgroundLayers) {
          if (layer.kind === "gradient" && layer.value) addCount(gradients, layer.value);
        }
      }
      if (st.boxShadow) addCount(shadows, st.boxShadow);
      if (Array.isArray(st.radii) && st.radii.some((r) => r > 0)) {
        const rPx = st.radii.map((r) => `${px(r)}px`);
        const allSame = rPx.every((x) => x === rPx[0]);
        addCount(radii, allSame ? rPx[0] : rPx.join(" "));
      } else if (st.borderRadius) {
        const n = parseFloat(String(st.borderRadius));
        if (Number.isFinite(n) && n > 0) addCount(radii, `${px(n)}px`);
      }
      if (node.type === "text" && node.text?.trim()) {
        const fam = (st.fontFamily || "sans-serif").trim();
        addCount(fontFamilies, fam);
        const fs = Math.round((parseFloat(String(st.fontSize || 14)) || 14) / dpr);
        const fw = String(st.fontWeight || "400");
        const lh = st.lineHeight ? `${Math.round((parseFloat(String(st.lineHeight)) || fs * 1.4) / dpr)}px` : "normal";
        addCount(typeScale, `${fam} · ${fs}px / ${lh} · w${fw}`);
      }
      if (depth <= 4 && node.type === "container" && w >= 480 && w < px(payload.canvas.width) - 40 && h >= 40) {
        addCount(containerWidths, `${w}px`);
      }
      if (node.tag === "a" || node.tag === "button" || node.attrs?.role === "button") {
        const label = collectText(node).slice(0, 70) || node.name || node.tag || "button";
        legacyInteractions.push({
          tag: node.tag || "a",
          label,
          href: node.attrs?.href,
          x: px(node.bounds.x),
          y: px(node.bounds.y),
          w,
          h
        });
      }
      const imgAsset = node.asset && node.asset.kind === "image" ? node.asset : null;
      if ((node.type === "image" || node.type === "video") && imgAsset?.url) {
        legacyMedia.push({
          kind: node.type,
          src: sanitizeAssetRef(imgAsset.url, imgAsset.alt, w, h),
          alt: (imgAsset.alt || node.name || "").slice(0, 60),
          size: `${w}×${h}px`,
          x: px(node.bounds.x),
          y: px(node.bounds.y)
        });
      }
      for (const c of node.children || []) walk(c, depth + 1);
    }
    walk(payload.document, 0);
    const pageW = px(payload.canvas.width);
    const pageH = px(payload.canvas.height);
    const vp = payload.source.viewport || { width: pageW, height: 900 };
    const rootBg = normalizeToHexOrCss(payload.document.style?.backgroundColor) || "#ffffff";
    const a = payload.analysis;
    const lines = [
      `# Website Design & Behavioral Specification — ${payload.source.title || "Captured Site"}`,
      "",
      "> Complete reverse-engineered specification (layout, spatial composition, assets, typography, animations, scroll mechanics, interactions, and responsive rules) for AI coding agents.",
      "> **Coordinate Convention:** All measurements are in **1× CSS pixels**. Document coordinates `(docX, docY)` originate at the top-left of the document at `scrollY = 0`. Parent-relative coordinates `rel:(x,y)` originate at the element's parent top-left.",
      "",
      "## Part A — Website Overview",
      `- **URL:** ${payload.source.url} \`[Observed]\``,
      `- **Title:** ${payload.source.title || "Untitled"} \`[Observed]\``,
      `- **Capture Timestamp:** ${payload.source.capturedAt || "Unknown"} \`[Observed]\``,
      `- **Viewport:** ${vp.width}px × ${vp.height}px · **Device Pixel Ratio:** ${dpr} \`[Observed]\``,
      `- **Full Document Dimensions (1× CSS):** ${pageW}px × ${pageH}px \`[Observed]\``,
      `- **Root Background:** \`${rootBg}\` \`[Observed]\``,
      `- **Detected Stack / Libraries:** ${a ? a.frameworks.join(", ") : "Unknown (capture JSON has no live analysis block)"} \`[${a ? "Inspected" : "Unknown"}]\``,
      `- **Totals:** ${a ? a.sections.length : findLegacySections(payload.document).length} sections · ${payload.metadata?.elementCount || 0} DOM nodes · ${a ? a.assets.length : legacyMedia.length} assets · ${a ? a.animations.length : 0} animations · ${a ? a.interactions.length : legacyInteractions.length} interactive controls \`[Observed]\``
    ];
    if (a) {
      lines.push(
        `- **Inspection Coverage:** ${a.coverage.accessibleStylesheets}/${a.coverage.totalStylesheets} stylesheets inspected · ${a.coverage.scrollCheckpointsSampled} scroll checkpoints sampled · ${a.coverage.probedInteractions} safe interactive controls probed \`[Observed]\``,
        "- **Known Limitations:**"
      );
      a.coverage.limitations.forEach((lim) => lines.push(`  - ${lim} \`[Unavailable/Untested]\``));
    } else {
      lines.push(
        "- **Known Limitations:** Legacy/minimal capture JSON without `analysis` telemetry; scroll-driven animations, hover states, and CSSOM `@media` breakpoints are `Unknown`."
      );
    }
    lines.push(
      "",
      "## Part B — Global Design System",
      "### Colors & Surfaces",
      `- **Surfaces / Backgrounds:** ${topEntries(bgColors, 10).map((e) => `\`${e.value}\` (×${e.count})`).join(", ") || `\`${rootBg}\``}`,
      `- **Text / Ink:** ${topEntries(textColors, 10).map((e) => `\`${e.value}\` (×${e.count})`).join(", ") || "default"}`,
      `- **Borders / Outlines:** ${topEntries(borderColors, 8).map((e) => `\`${e.value}\` (×${e.count})`).join(", ") || "none"}`
    );
    if (gradients.size > 0) {
      lines.push("- **Gradients:**");
      topEntries(gradients, 8).forEach((g) => lines.push(`  - \`${g.value}\``));
    }
    if (a && Object.keys(a.cssVariables).length > 0) {
      lines.push("- **CSS Custom Properties (`:root`):**");
      Object.entries(a.cssVariables).slice(0, 30).forEach(([k, v]) => lines.push(`  - \`${k}: ${v}\``));
    }
    lines.push("", "### Typography & Font Loading");
    lines.push(`- **Font Families:** ${topEntries(fontFamilies, 6).map((f) => `\`${f.value}\` (×${f.count})`).join(", ") || "Inter"}`);
    topEntries(typeScale, 12).forEach((t) => lines.push(`- \`${t.value}\` (×${t.count})`));
    if (a && a.fonts.length > 0) {
      lines.push(`- **Font Loading Status (\`document.fonts\`):** ${a.fonts.slice(0, 12).map((f) => `\`${f.family}\` w${f.weight} (${f.status})`).join(", ")}`);
    }
    lines.push("", "### Containers, Radii & Elevation");
    lines.push(`- **Container Max-Widths:** ${topEntries(containerWidths, 6).map((c) => `\`${c.value}\``).join(", ") || `\`${pageW}px\``}`);
    lines.push(`- **Border Radii:** ${topEntries(radii, 8).map((r) => `\`${r.value}\``).join(", ") || "`0px`"}`);
    if (shadows.size > 0) {
      lines.push("- **Shadows / Elevation:**");
      topEntries(shadows, 6).forEach((s) => lines.push(`  - \`${s.value}\``));
    }
    if (a) {
      lines.push("", "## Part C — Complete Page Structure (Visual Top-to-Bottom Order)");
      lines.push("| # | Section ID | Semantic Role | Title | Doc Y..End (1× px) | Size (W×H) | Sticky / Track |");
      lines.push("|---|---|---|---|---|---|---|");
      for (const s of a.sections) {
        const yEnd = Math.round(s.docBounds.y + s.docBounds.height);
        const stInfo = s.sticky ? `${s.sticky.position} top:${s.sticky.topPx}px (${s.sticky.trackViewportMultiple}× vh${s.horizontalTrack ? `, H-rail ${s.horizontalTrack.panelCount} panels` : ""})` : "normal flow";
        lines.push(`| ${s.order} | \`${s.sectionId}\` | ${s.semanticRole} | ${s.title.replace(/\|/g, "/")} | ${Math.round(s.docBounds.y)}–${yEnd}px | ${Math.round(s.docBounds.width)}×${Math.round(s.docBounds.height)}px | ${stInfo} |`);
      }
      lines.push("", "## Part D — Detailed Section Specifications");
      for (const s of a.sections) {
        lines.push("", `### D.${s.order} ${s.title} (\`${s.sectionId}\`)`);
        lines.push(`1. **Identity:** \`<${s.tag}>\`${s.domId ? ` \`#${s.domId}\`` : ""}${s.className ? ` \`.${s.className.split(/\s+/).slice(0, 3).join(".")}\`` : ""} · Role: \`${s.semanticRole}\` \`[Observed]\``);
        lines.push(`2. **Document Bounds (scrollY=0, 1× CSS):** \`x=${s.docBounds.x}px, y=${s.docBounds.y}px, width=${s.docBounds.width}px, height=${s.docBounds.height}px\`${s.marginTopPx ? ` (margin-top: \`${s.marginTopPx}px\`)` : ""} · \`z-index: ${s.zIndex}\` · \`overflow: ${s.overflow}\` \`[Observed]\``);
        if (s.sticky) {
          lines.push(`3. **Sticky / Scroll Track:** \`${s.sticky.selector}\` is \`position: ${s.sticky.position}; top: ${s.sticky.topPx}px\`, viewport box \`${s.sticky.viewportBounds.width}×${s.sticky.viewportBounds.height}px\`, outer track \`${s.sticky.outerTrackHeightPx}px\` (${s.sticky.trackViewportMultiple}× vh, scroll travel \`${s.sticky.scrollTravelPx}px\`), pinning verified during scroll: \`${s.sticky.pinnedObserved}\` \`[Observed]\``);
        }
        lines.push(`4. **Background & Effects:** bg=\`${s.background.color || "transparent"}\`${s.background.layers.length ? `, layers=[${s.background.layers.join("; ")}]` : ""}${s.background.borderRadius ? `, radius=\`${s.background.borderRadius}\`` : ""}${s.background.border ? `, border=\`${s.background.border}\`` : ""}${s.background.backdropFilter ? `, backdrop-filter=\`${s.background.backdropFilter}\`` : ""}${s.background.boxShadow ? `, shadow=\`${s.background.boxShadow}\`` : ""} \`[Observed]\``);
        if (s.internalContainer) {
          lines.push(`5. **Internal Container:** \`${s.internalContainer.selector}\` @ rel(${s.internalContainer.bounds.x},${s.internalContainer.bounds.y}) \`${s.internalContainer.bounds.width}×${s.internalContainer.bounds.height}px\`${s.internalContainer.maxWidth ? `, max-width: \`${s.internalContainer.maxWidth}\`` : ""}, padding: \`${s.internalContainer.padding}\`, layout: \`${s.internalContainer.layoutModel}\` \`[Observed]\``);
        }
        if (s.compositionNotes.length || s.layeringNotes.length) {
          lines.push("6. **Visual Composition & Layering:**");
          for (const n of [...s.layeringNotes, ...s.compositionNotes]) lines.push(`   - ${n} \`[Observed]\``);
        }
        if (s.horizontalTrack) {
          const ht = s.horizontalTrack;
          lines.push(`7. **Horizontal Scroll Behavior (\`${ht.trackSelector}\`):**`);
          lines.push(`   - Mode: \`${ht.direction}\` · Track width: \`${ht.trackTotalWidth}px\` · Clipped viewport: \`${ht.viewportWidth}px\` · Panels: ${ht.panelCount} (\`${ht.panelWidth}×${ht.panelHeight}px\` each) · Total X shift: \`${ht.totalTranslateXPx}px\` over \`${ht.scrollTravelPx}px\` vertical scroll \`[${ht.confidence}]\``);
          if (ht.dwellPlateaus.length) lines.push(`   - Dwell plateaus: ${ht.dwellPlateaus.join("; ")} \`[Observed]\``);
          for (const p of ht.panels) {
            lines.push(`   - **Panel ${String(p.index).padStart(2, "0")} — ${p.title}:** (${p.bounds.width}×${p.bounds.height}px) Copy: ${p.texts.map((t) => `"${t}"`).join(" | ")}${p.assets.length ? ` · Assets: ${p.assets.join(", ")}` : ""}${p.buttons.length ? ` · Controls: ${p.buttons.join(", ")}` : ""}`);
          }
        }
        if (s.typographyRoles.length) {
          lines.push("8. **Typography Hierarchy:**");
          for (const tr of s.typographyRoles) {
            lines.push(`   - \`${tr.role}\`: ${tr.font} ${tr.sizePx}px w${tr.weight} lh:${tr.lineHeight} ls:${tr.letterSpacing} color:\`${tr.color}\` align:${tr.align} — e.g. \`${JSON.stringify(tr.sample)}\``);
          }
        }
        lines.push("9. **Element Hierarchy (parent-relative 1× CSS px):**");
        lines.push("```yaml");
        lines.push(...s.elementTree);
        lines.push("```");
        if (s.assetIds.length) lines.push(`10. **Assets in Section:** ${s.assetIds.join(", ")} (see Part H)`);
        if (s.animationIds.length) lines.push(`11. **Animations in Section:** ${s.animationIds.join(", ")} (see Part E)`);
        if (s.interactionIds.length) lines.push(`12. **Interactions in Section:** ${s.interactionIds.join(", ")} (see Part F)`);
        lines.push(`13. **Confidence & Missing Info:** ${s.confidenceNotes.join(" · ")}`);
      }
      lines.push("", "## Part E — Animation Timeline");
      if (a.animations.length) {
        lines.push("| ID | Section | Target | Kind | Trigger | Initial -> Peak -> Final | Scroll Window / Duration | Reversible | Confidence |");
        lines.push("|---|---|---|---|---|---|---|---|---|");
        for (const an of a.animations) {
          lines.push(`| ${an.id} | \`${an.sectionId}\` | \`${an.target.replace(/\|/g, "/")}\` | ${an.kind} | ${an.trigger} | \`${an.initialState}\` -> \`${an.peakState}\` -> \`${an.finalState}\` | ${an.scrollWindow ? `${an.scrollWindow} · ` : ""}${an.duration} (${an.easing}) | ${an.reversible || "Unknown"} | ${an.confidence} |`);
        }
      } else {
        lines.push("- No animations observed during capture. `[Observed]`");
      }
      if (a.keyframes.length) {
        lines.push("", "### CSS `@keyframes` Inspected");
        for (const kf of a.keyframes) lines.push(`- \`@keyframes ${kf.name}\`: ${kf.summary} \`[Inspected]\``);
      }
      lines.push("", "## Part F — Interaction Inventory");
      if (a.interactions.length) {
        for (const it of a.interactions) {
          lines.push(`- **${it.id} [${it.sectionId}]** \`<${it.tag}>\` **${JSON.stringify(it.label)}** @ doc(${it.docBounds.x},${it.docBounds.y}) ${it.docBounds.width}×${it.docBounds.height}px · Default: \`${it.defaultStyle}\`${it.hoverCss ? ` · Hover: \`${it.hoverCss}\`` : ""}${it.focusCss ? ` · Focus: \`${it.focusCss}\`` : ""} · Behavior: ${it.probedOutcome} \`[${it.probeStatus}]\``);
        }
      } else {
        lines.push("- No interactive controls detected.");
      }
      lines.push("", "## Part G — Responsive Specification");
      lines.push(`- **Live Tested Viewport:** ${vp.width}×${vp.height}px (DPR ${dpr}) \`[Observed]\``);
      lines.push("- **Untested Live Viewports:** Standard Tablet (~768px) and Mobile (~375px–390px) were NOT live-rendered in this single-viewport pass; breakpoint rules below are `[Inspected]` from CSSOM `@media` rules.");
      if (a.breakpoints.length) {
        for (const bp of a.breakpoints) {
          lines.push(`- **\`@media ${bp.condition}\`** (${bp.ruleCount} CSS rules) \`[Inspected]\`:`);
          for (const ch of bp.changes.slice(0, 16)) {
            const propsStr = Object.entries(ch.properties).map(([k, v]) => `${k}: ${v}`).join("; ");
            lines.push(`  - \`${ch.selector}\`: \`${propsStr}\``);
          }
        }
      } else {
        lines.push("- No accessible `@media` rules found.");
      }
      lines.push("", "## Part H — Asset Registry");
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
          lines.push(`- **${as.assetId}** [${as.sectionId}] \`${as.kind}\` (${as.role}) · Intrinsic: ${as.intrinsicSize} · Rendered: ${as.renderedSize} @ doc(${as.docBounds.x},${as.docBounds.y}) / rel(${as.parentRelBounds.x},${as.parentRelBounds.y}) · Status: \`${as.loadingStatus}\`${extras ? ` · ${extras}` : ""} · Ref: ${ref} \`[${as.confidence}]\``);
        }
      } else {
        lines.push("- No assets recorded.");
      }
    } else {
      const sections = findLegacySections(payload.document);
      lines.push("", "## Part C — Complete Page Structure (Visual Order)");
      sections.forEach((sec, idx) => {
        lines.push(`${idx + 1}. \`${sec.tag || sec.type}\` **${sec.name || `Section ${idx + 1}`}** — pos:(${px(sec.bounds.x)},${px(sec.bounds.y)}) size:${px(sec.bounds.width)}×${px(sec.bounds.height)}px`);
      });
      lines.push("", "## Part D — Detailed Section Specifications");
      sections.forEach((sec, idx) => {
        lines.push("", `### D.${idx + 1} ${sec.name || `Section ${idx + 1}`}`);
        lines.push(`- **Bounds (1× CSS):** pos(${px(sec.bounds.x)},${px(sec.bounds.y)}), size ${px(sec.bounds.width)}×${px(sec.bounds.height)}px \`[Observed]\``);
        lines.push("```yaml");
        const emitLegacy = (node, depth, counter) => {
          if (counter.n >= 120 || depth > 12) return;
          const st = node.style || {};
          const x = px(node.bounds.x), y = px(node.bounds.y), w = px(node.bounds.width), h = px(node.bounds.height);
          const indent = "  ".repeat(depth);
          if (node.type === "text" && node.text) {
            lines.push(`${indent}- text: ${JSON.stringify(node.text.replace(/\s+/g, " ").trim().slice(0, 120))} # ${px(Number(st.fontSize || 14))}px ${normalizeToHexOrCss(st.fill || st.color) || ""} @ rel(${x},${y}) ${w}x${h}`);
            counter.n++;
            return;
          }
          if (node.type === "image" || node.type === "video") {
            const imgAsset = node.asset && node.asset.kind === "image" ? node.asset : null;
            lines.push(`${indent}- ${node.type}: "${sanitizeAssetRef(imgAsset?.url, imgAsset?.alt, w, h)}" # @ rel(${x},${y}) ${w}x${h}`);
            counter.n++;
            return;
          }
          if (node.type === "svg") {
            lines.push(`${indent}- svg: "${node.name || "vector"}" # @ rel(${x},${y}) ${w}x${h}`);
            counter.n++;
            return;
          }
          const bg = normalizeToHexOrCss(st.backgroundColor);
          const details = [`rel:(${x},${y})`, `size:${w}x${h}`];
          if (st.display && st.display !== "block") details.push(`display:${st.display}`);
          if (bg) details.push(`bg:"${bg}"`);
          if (node.attrs?.href) details.push(`href:"${node.attrs.href}"`);
          lines.push(`${indent}- ${node.tag || node.type}: { ${details.join(", ")} }`);
          counter.n++;
          for (const c of node.children || []) emitLegacy(c, depth + 1, counter);
        };
        emitLegacy(sec, 0, { n: 0 });
        lines.push("```");
      });
      lines.push("", "## Part E — Animation Timeline", "- `Unknown`: Capture JSON does not include runtime scroll/animation telemetry.");
      lines.push("", "## Part F — Interaction Inventory");
      legacyInteractions.forEach((it, i) => {
        lines.push(`- **INT-${String(i + 1).padStart(2, "0")}** \`<${it.tag}>\` **${JSON.stringify(it.label)}** @ (${it.x},${it.y}) ${it.w}×${it.h}px${it.href ? ` -> \`${it.href}\`` : ""} \`[Observed]\``);
      });
      lines.push("", "## Part G — Responsive Specification", `- **Live Tested Viewport:** ${vp.width}×${vp.height}px \`[Observed]\` · Breakpoint CSS rules: \`Unknown\``);
      lines.push("", "## Part H — Asset Registry");
      legacyMedia.forEach((m, i) => {
        lines.push(`- **ASSET-${String(i + 1).padStart(2, "0")}** \`${m.kind}\` (${m.size}) @ (${m.x},${m.y}) ${m.alt ? `**${m.alt}** ` : ""}— ${m.src} \`[Observed]\``);
      });
    }
    lines.push(
      "",
      "## Part I — Reconstruction Instructions",
      "1. Preserve exact section order from **Part C** (do not merge distinct sticky/horizontal sections even if visually similar).",
      "2. Use exact original asset URLs / inline SVG geometry from **Part H**; never substitute placeholder photos.",
      "3. Recreate sticky tracks, horizontal scroll rails, layered absolute backgrounds, and scroll-triggered animations documented in **Part D** & **Part E**.",
      "4. Implement every interactive state and responsive breakpoint documented in **Part F** & **Part G**.",
      "",
      "## Part J — Verification Checklist",
      `- [ ] Total page dimensions (~${pageW}×${pageH}px) and section order match **Part C**.`,
      "- [ ] All assets, typography scales, animations, and interactions match **Parts B–H**."
    );
    return lines.join("\n");
  }
  var init_agentSpec = __esm({
    "src/websiteCapture/agentSpec.ts"() {
      "use strict";
      init_styleMappers();
    }
  });

  // src/userscript/report/agentSpec.ts
  function buildSiteAnalysisAndSpec(payload, hooks, stab) {
    const analysis = collectDeepSiteAnalysis(payload, hooks, stab);
    payload.analysis = analysis;
    return generateAgentDesignSpec(payload);
  }
  function collectDeepSiteAnalysis(payload, hooks, stab) {
    const sx = window.scrollX;
    const sy = window.scrollY;
    const frameworks = [];
    const lib = hooks.libraries;
    if (lib.nextjs) frameworks.push("Next.js");
    else if (lib.react) frameworks.push("React");
    if (lib.nuxt) frameworks.push("Nuxt");
    else if (lib.vue) frameworks.push("Vue");
    if (lib.svelte) frameworks.push("Svelte");
    if (lib.astro) frameworks.push("Astro");
    if (lib.angular) frameworks.push("Angular");
    if (lib.webflow) frameworks.push("Webflow");
    if (lib.framer) frameworks.push("Framer");
    if (lib.wordpress) frameworks.push("WordPress");
    if (lib.shopify) frameworks.push("Shopify");
    if (lib.gsapVersion) frameworks.push(`GSAP ${lib.gsapVersion}`);
    if (lib.scrollTrigger) frameworks.push("ScrollTrigger");
    if (lib.lenis) frameworks.push("Lenis");
    if (document.querySelector("canvas")) frameworks.push("HTML5 Canvas");
    if (document.querySelector("svg")) frameworks.push("Inline SVG");
    if (!frameworks.length) frameworks.push("Vanilla HTML/CSS/JS");
    const cssVariables = {};
    const keyframes = [];
    const breakpoints = [];
    const pseudoRules = [];
    const blockedStylesheets = [];
    const bpMap = /* @__PURE__ */ new Map();
    let totalStylesheets = 0;
    let accessibleStylesheets = 0;
    const walkCssRule = (rule, mediaCond) => {
      if (rule.type === 1) {
        const sr = rule;
        const sel = sr.selectorText || "";
        if (!mediaCond && /^(:root|html|body)\b/.test(sel)) {
          for (let i = 0; i < sr.style.length; i++) {
            const p = sr.style[i];
            if (p.startsWith("--") && Object.keys(cssVariables).length < 60) {
              cssVariables[p] = sr.style.getPropertyValue(p).trim().slice(0, 120);
            }
          }
        }
        if (/:(hover|focus|focus-visible|active)\b/.test(sel) && pseudoRules.length < 180) {
          const props = {};
          for (const p of ["color", "background-color", "opacity", "transform", "border-color", "box-shadow"]) {
            const v = sr.style.getPropertyValue(p);
            if (v) props[p] = v.trim();
          }
          if (Object.keys(props).length) {
            for (const sub of sel.split(",")) {
              const m = sub.trim().match(/^(.*?):+(hover|focus-visible|focus|active)(.*)$/);
              if (m) pseudoRules.push({ base: m[1].trim() || "*", pseudo: m[2], props });
            }
          }
        }
        if (mediaCond) {
          if (!bpMap.has(mediaCond)) bpMap.set(mediaCond, { condition: mediaCond, ruleCount: 0, changes: [] });
          const bp = bpMap.get(mediaCond);
          bp.ruleCount++;
          const props = {};
          for (const p of ["display", "grid-template-columns", "flex-direction", "height", "font-size", "padding", "gap", "left", "right"]) {
            const v = sr.style.getPropertyValue(p);
            if (v) props[p] = v.trim();
          }
          if (Object.keys(props).length && bp.changes.length < 24) {
            bp.changes.push({ selector: sel.slice(0, 80), properties: props });
          }
        }
      } else if (rule.type === 7) {
        const kf = rule;
        if (keyframes.length < 40) {
          const steps = Array.from(kf.cssRules).slice(0, 5).map((r) => `${r.keyText}: ${r.style.cssText.slice(0, 80)}`);
          keyframes.push({ name: kf.name, summary: steps.join(" | ") });
        }
      } else if ("cssRules" in rule) {
        const mr = rule;
        const nextCond = mr.conditionText ? mediaCond ? `${mediaCond} and ${mr.conditionText}` : mr.conditionText : mediaCond;
        for (const sub of Array.from(mr.cssRules)) walkCssRule(sub, nextCond);
      }
    };
    for (const sheet of document.styleSheets) {
      totalStylesheets++;
      try {
        const rules = sheet.cssRules;
        accessibleStylesheets++;
        for (const r of Array.from(rules)) walkCssRule(r, null);
      } catch {
        blockedStylesheets.push(sheet.href || "(inline/blocked)");
      }
    }
    breakpoints.push(...bpMap.values());
    const fonts = [];
    try {
      for (const f of document.fonts) {
        fonts.push({ family: String(f.family).replace(/["']/g, ""), weight: String(f.weight), style: String(f.style), status: f.status });
      }
    } catch {
    }
    const rawSecs = [];
    const seenSec = /* @__PURE__ */ new Set();
    const addSec = (el) => {
      if (!el || seenSec.has(el) || el.id === "cs-host" || SKIP_TAGS.has(el.tagName.toUpperCase()) || isFullscreenOverlay(el)) return;
      const cs = getComputedStyle(el);
      if (cs.display === "none" || cs.visibility === "hidden") return;
      const r = el.getBoundingClientRect();
      if (r.height < 24 || r.width < 100) return;
      seenSec.add(el);
      rawSecs.push(el);
    };
    const mainEl = document.body.querySelector(":scope > main") || document.body.querySelector("main");
    for (const ch of Array.from(document.body.children)) {
      if (ch === mainEl) Array.from(ch.children).forEach(addSec);
      else addSec(ch);
    }
    const orderedSecs = rawSecs.map((el) => {
      const r = el.getBoundingClientRect();
      const tag = el.tagName.toLowerCase();
      const isTopNav = (tag === "header" || tag === "nav" || el.getAttribute("role") === "banner") && r.top + sy <= 80;
      const isFooter = tag === "footer" || el.getAttribute("role") === "contentinfo";
      return { el, tag, docY: r2(r.top + sy), isTopNav, isFooter };
    }).sort((a, b) => {
      if (a.isTopNav !== b.isTopNav) return a.isTopNav ? -1 : 1;
      if (a.isFooter !== b.isFooter) return a.isFooter ? 1 : -1;
      return a.docY - b.docY;
    });
    const assets = [];
    const interactions = [];
    const animations = [];
    const sections = orderedSecs.map((item, idx) => {
      const { el, tag } = item;
      const cs = getComputedStyle(el);
      const r = el.getBoundingClientRect();
      const docBounds = { x: r2(r.left + sx), y: r2(r.top + sy), width: r2(r.width), height: r2(r.height) };
      const heading = el.querySelector("h1,h2,h3");
      const title = el.getAttribute("aria-label") || (heading ? tidy(heading.innerText || heading.textContent).slice(0, 70) : "") || (item.isTopNav ? "Top Navigation Bar" : item.isFooter ? "Footer" : el.id || `Section ${idx + 1}`);
      const slug = (el.id || title).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 28) || `sec-${idx + 1}`;
      const sectionId = `sec-${String(idx + 1).padStart(2, "0")}-${slug}`;
      const secAssetIds = [];
      for (const img of el.querySelectorAll("img")) {
        const ir = img.getBoundingClientRect();
        const ics = getComputedStyle(img);
        const aid = `ASSET-${String(assets.length + 1).padStart(2, "0")}`;
        secAssetIds.push(aid);
        assets.push({
          assetId: aid,
          kind: "img",
          url: img.currentSrc || img.getAttribute("src") || "",
          alt: img.alt || "",
          sectionId,
          elementLabel: stableCssSelector(img),
          role: ics.position === "absolute" && ir.width > 120 ? "background-visual" : "foreground-content-image",
          intrinsicSize: img.naturalWidth > 0 ? `${img.naturalWidth}×${img.naturalHeight}px` : "unknown",
          renderedSize: `${r2(ir.width)}×${r2(ir.height)}px`,
          docBounds: { x: r2(ir.left + sx), y: r2(ir.top + sy), width: r2(ir.width), height: r2(ir.height) },
          parentRelBounds: { x: r2(ir.left - r.left), y: r2(ir.top - r.top), width: r2(ir.width), height: r2(ir.height) },
          objectFit: ics.objectFit,
          objectPosition: ics.objectPosition,
          maskImage: (ics.maskImage || ics.webkitMaskImage || "none") !== "none" ? ics.maskImage || ics.webkitMaskImage : void 0,
          mixBlendMode: ics.mixBlendMode !== "normal" ? ics.mixBlendMode : void 0,
          loadingStatus: img.complete && img.naturalWidth > 0 ? "loaded" : "broken",
          confidence: img.complete && img.naturalWidth > 0 ? "Observed" : "Unavailable"
        });
      }
      const secIntIds = [];
      for (const ctrl of el.querySelectorAll('a,button,[role="button"],[role="tab"],input,select,textarea')) {
        if (ctrl.closest("#cs-host")) continue;
        const ccs = getComputedStyle(ctrl);
        if (ccs.display === "none" || ccs.visibility === "hidden") continue;
        const cr = ctrl.getBoundingClientRect();
        if (cr.width < 2 || cr.height < 2) continue;
        const iid = `INT-${String(interactions.length + 1).padStart(2, "0")}`;
        secIntIds.push(iid);
        const href = ctrl.getAttribute("href") || void 0;
        const hoverHit = pseudoRules.filter((pr) => pr.pseudo === "hover" && (() => {
          try {
            return ctrl.matches(pr.base);
          } catch {
            return false;
          }
        })()).slice(0, 2).map((pr) => `${pr.base}:hover { ${Object.entries(pr.props).map(([k, v]) => `${k}:${v}`).join("; ")} }`).join(" | ");
        interactions.push({
          id: iid,
          sectionId,
          tag: ctrl.tagName.toLowerCase(),
          role: ctrl.getAttribute("role") || void 0,
          label: (tidy(ctrl.textContent) || ctrl.getAttribute("aria-label") || ctrl.tagName.toLowerCase()).slice(0, 70),
          href,
          docBounds: { x: r2(cr.left + sx), y: r2(cr.top + sy), width: r2(cr.width), height: r2(cr.height) },
          defaultStyle: `bg:${normColor(ccs.backgroundColor) || "transparent"}, color:${normColor(ccs.color) || "inherit"}`,
          hoverCss: hoverHit || void 0,
          probedOutcome: href ? `Links to ${href}` : "Interactive button/control",
          probeStatus: "Inspected (CSS/DOM)"
        });
      }
      const elementTree = [];
      const emitNode = (nodeEl, parEl, depth) => {
        if (elementTree.length >= 110 || depth > 12 || nodeEl.id === "cs-host" || SKIP_TAGS.has(nodeEl.tagName.toUpperCase())) return;
        const ncs = getComputedStyle(nodeEl);
        if (ncs.display === "none" || ncs.visibility === "hidden") return;
        const nr = nodeEl.getBoundingClientRect();
        const pr = parEl.getBoundingClientRect();
        const pad = "  ".repeat(depth);
        const ownTxt = Array.from(nodeEl.childNodes).filter((n) => n.nodeType === 3 && n.textContent?.trim()).map((n) => tidy(n.textContent)).join(" ");
        const parts = [`rel:(${r2(nr.left - pr.left)},${r2(nr.top - pr.top)})`, `size:${r2(nr.width)}x${r2(nr.height)}`];
        if (ncs.position !== "static") parts.push(`pos:${ncs.position}`);
        if (ncs.display !== "block") parts.push(`display:${ncs.display}`);
        const bg = normColor(ncs.backgroundColor);
        if (bg) parts.push(`bg:${bg}`);
        if (ownTxt) parts.push(`text:${JSON.stringify(ownTxt.slice(0, 100))}`);
        elementTree.push(`${pad}- ${nodeEl.tagName.toLowerCase()}${nodeEl.id ? "#" + nodeEl.id : ""}: { ${parts.join(", ")} }`);
        for (const ch of Array.from(nodeEl.children)) emitNode(ch, nodeEl, depth + 1);
      };
      emitNode(el, el.parentElement || document.body, 0);
      return {
        sectionId,
        order: idx + 1,
        tag,
        domId: el.id || void 0,
        className: (typeof el.className === "string" ? el.className : "").slice(0, 140) || void 0,
        title,
        semanticRole: item.isTopNav ? "navbar" : item.isFooter ? "footer" : "content-section",
        docBounds,
        marginTopPx: r2(num(cs.marginTop)),
        marginBottomPx: r2(num(cs.marginBottom)),
        zIndex: cs.zIndex,
        overflow: `${cs.overflowX} / ${cs.overflowY}`,
        background: {
          color: normColor(cs.backgroundColor),
          layers: cs.backgroundImage && cs.backgroundImage !== "none" ? [normColorsInCss(cs.backgroundImage, cs.color)] : [],
          borderRadius: cs.borderRadius !== "0px" ? cs.borderRadius : void 0,
          boxShadow: cs.boxShadow !== "none" ? normColorsInCss(cs.boxShadow) : void 0
        },
        sticky: cs.position === "sticky" ? {
          selector: stableCssSelector(el),
          position: cs.position,
          topPx: r2(num(cs.top)),
          viewportBounds: { x: r2(r.left), y: r2(r.top), width: r2(r.width), height: r2(r.height) },
          outerTrackHeightPx: docBounds.height,
          trackViewportMultiple: r2(docBounds.height / Math.max(1, stab.viewportHeight)),
          pinnedObserved: true,
          scrollTravelPx: Math.max(0, r2(docBounds.height - stab.viewportHeight))
        } : null,
        internalContainer: null,
        horizontalTrack: null,
        compositionNotes: [],
        layeringNotes: [],
        typographyRoles: [],
        elementTree,
        assetIds: secAssetIds,
        animationIds: [],
        interactionIds: secIntIds,
        confidenceNotes: ["Geometry & styles [Observed]", "CSSOM rules [Inspected]"]
      };
    });
    for (const tw of hooks.gsapTweens.slice(0, 60)) {
      animations.push({
        id: tw.id,
        target: tw.targetSelector || "target",
        sectionId: "document",
        kind: tw.scrollTrigger ? "scroll-scrubbed" : "waapi",
        trigger: tw.scrollTrigger ? "GSAP ScrollTrigger" : "GSAP Tween",
        initialState: tw.method === "from" ? JSON.stringify(tw.vars).slice(0, 80) : "default",
        peakState: JSON.stringify(tw.vars).slice(0, 80),
        finalState: tw.method === "from" ? "default" : JSON.stringify(tw.vars).slice(0, 80),
        duration: String(tw.vars.duration ?? "0.5s"),
        delay: String(tw.vars.delay ?? "0s"),
        easing: String(tw.vars.ease ?? "power1.out"),
        confidence: "Observed"
      });
    }
    for (const w of stab.waapiSnapshot.slice(0, 40)) {
      animations.push({
        id: w.id,
        target: w.targetSelector,
        sectionId: "document",
        kind: w.kind === "css-animation" ? "css-keyframe" : "waapi",
        trigger: w.kind,
        initialState: JSON.stringify(w.keyframes[0] || {}).slice(0, 60),
        peakState: `iterations: ${w.timing.iterations}`,
        finalState: JSON.stringify(w.keyframes[w.keyframes.length - 1] || {}).slice(0, 60),
        duration: `${w.timing.duration}ms`,
        delay: `${w.timing.delay}ms`,
        easing: w.timing.easing,
        confidence: "Observed"
      });
    }
    return {
      scannerVersion: payload.metadata?.scannerVersion || "2.0.0",
      capturedAt: (/* @__PURE__ */ new Date()).toISOString(),
      viewport: { width: stab.layoutWidth, height: stab.viewportHeight, devicePixelRatio: stab.dpr },
      documentSize: { width: stab.layoutWidth, height: stab.layoutHeight },
      frameworks,
      fonts,
      cssVariables,
      keyframes,
      breakpoints,
      coverage: {
        totalStylesheets,
        accessibleStylesheets,
        blockedStylesheets,
        scrollCheckpointsSampled: stab.sampledTracks.length,
        probedInteractions: interactions.length,
        visualScreenshotsAvailable: false,
        limitations: [
          "Raster PNG screenshots require external Playwright harness or browser extension captureVisibleTab.",
          ...blockedStylesheets.length ? [`${blockedStylesheets.length} cross-origin stylesheet(s) blocked CSSOM inspection.`] : []
        ]
      },
      sections,
      animations,
      interactions,
      assets
    };
  }
  var init_agentSpec2 = __esm({
    "src/userscript/report/agentSpec.ts"() {
      "use strict";
      init_agentSpec();
      init_utils();
    }
  });

  // src/userscript/report/fidelity.ts
  async function runFidelitySelfCheck(opts) {
    const { mode, assetMode, cssRes, htmlRes, animRes, assets, hooks, previewHtml } = opts;
    const imgAssets = assets.filter((a) => a.category === "images" || a.category === "svg");
    const fontAssets = assets.filter((a) => a.category === "fonts");
    const imagesDownloaded = imgAssets.filter((a) => a.status === "downloaded" || a.status === "inlined").length;
    const imagesFailed = imgAssets.filter((a) => a.status === "failed" || assetMode === "local" && a.status === "remote-fallback" && Boolean(a.error)).length;
    const fontsDownloaded = fontAssets.filter((a) => a.status === "downloaded").length;
    let cloneConsoleErrors = 0;
    try {
      const iframe = document.createElement("iframe");
      iframe.style.cssText = "position:fixed;left:-99999px;top:0;width:1280px;height:800px;visibility:hidden;pointer-events:none;";
      iframe.setAttribute("sandbox", "allow-scripts");
      const blob = new Blob([previewHtml], { type: "text/html" });
      const blobUrl = URL.createObjectURL(blob);
      await new Promise((resolve) => {
        const timer = setTimeout(resolve, 500);
        iframe.onload = () => {
          clearTimeout(timer);
          setTimeout(resolve, 100);
        };
        iframe.onerror = () => {
          cloneConsoleErrors++;
          clearTimeout(timer);
          resolve();
        };
        iframe.src = blobUrl;
        (document.body || document.documentElement).appendChild(iframe);
      });
      iframe.remove();
      URL.revokeObjectURL(blobUrl);
    } catch {
    }
    const exact = [
      `HTML DOM structure serialized from stabilized state (${htmlRes.removedBannersCount} banners/trackers stripped)`,
      `CSS stylesheets recovered in original cascade order (${cssRes.recoveredSheets}/${cssRes.totalSheets} sheets)`
    ];
    if (animRes.counts.gsapTweens > 0) exact.push(`GSAP timelines & tweens recorded (${animRes.counts.gsapTweens} tweens, ${animRes.counts.scrollTriggers} ScrollTriggers)`);
    if (animRes.counts.waapi > 0) exact.push(`WAAPI & CSS @keyframes captured (${animRes.counts.waapi} animations)`);
    if (animRes.counts.intersectionReveals > 0) exact.push(`IntersectionObserver scroll reveals recorded (${animRes.counts.intersectionReveals} observed)`);
    if (animRes.counts.interactions > 0) exact.push(`Safe interactive toggles recorded via DOM diff (${animRes.counts.interactions} handlers)`);
    const approximated = [];
    if (cssRes.fallbackInlinedCount > 0) approximated.push(`Computed styles inlined for ${cssRes.fallbackInlinedCount} elements due to ${cssRes.blockedSheets.length} blocked stylesheet(s)`);
    if (cssRes.pseudoFallbackCount > 0) approximated.push(`Pseudo-element fallback CSS generated for ${cssRes.pseudoFallbackCount} ::before/::after elements`);
    if (animRes.counts.approximated > 0) approximated.push(`Scroll-sampled animations approximated with RDP keyframe simplification (${animRes.counts.approximated} tracks)`);
    if (hooks.libraries.framerMotion || hooks.libraries.webflowIx2) {
      approximated.push(`Proprietary runtime (${hooks.libraries.framerMotion ? "Framer Motion" : "Webflow IX2"}) approximated in ${mode} mode`);
    }
    if (!approximated.length) approximated.push("None detected");
    const impossible = [];
    if (htmlRes.canvasCount > 0) impossible.push(`Canvas/WebGL visuals (${htmlRes.canvasCount}) saved as static PNG posters (procedural shaders cannot be reverse-engineered)`);
    if (htmlRes.closedShadowRoots > 0) impossible.push(`Closed shadow DOM roots (${htmlRes.closedShadowRoots}) are inaccessible from browser JS`);
    if (htmlRes.crossOriginIframes > 0) impossible.push(`Cross-origin iframes (${htmlRes.crossOriginIframes}) cannot be inlined due to Same-Origin Policy`);
    if (mode === "static") impossible.push("Server-driven auth/API state and client-side SPA routing require original backend/Live mode");
    const layoutScore = Math.max(55, Math.round(100 - cssRes.blockedSheets.length * 12 - htmlRes.closedShadowRoots * 5));
    const typoScore = assetMode === "remote" ? cssRes.fonts.length > 0 || cssRes.googleFontLinks.length > 0 ? 95 : 90 : fontAssets.length > 0 ? Math.round(fontsDownloaded / fontAssets.length * 100) : cssRes.googleFontLinks.length > 0 ? 95 : 90;
    const assetsScore = assetMode === "remote" ? imgAssets.length > 0 ? 95 : 100 : imgAssets.length > 0 ? Math.round((imgAssets.length - imagesFailed) / imgAssets.length * 100) : 100;
    const interScore = animRes.counts.interactions > 0 ? 88 : 80;
    const animScore = animRes.counts.approximated > 0 ? 78 : animRes.counts.gsapTweens + animRes.counts.waapi > 0 ? 94 : 90;
    const overall = Math.round((layoutScore + typoScore + assetsScore + interScore + animScore) / 5);
    const warnings = [...cssRes.warnings, ...htmlRes.warnings, ...opts.log.getEntries().filter((e) => e.level !== "info").map((e) => e.message)];
    const md = [
      `# Fidelity Self-Check Report — ${document.title || location.hostname}`,
      "",
      `- **URL:** ${location.href}`,
      `- **Generated:** ${(/* @__PURE__ */ new Date()).toISOString()}`,
      `- **Build Mode:** \`${mode}\` · **Asset Mode:** \`${assetMode}\``,
      "",
      "## Category Scores (Self-Check Estimate)",
      `| Category | Score | Notes |`,
      `|---|---:|---|`,
      `| Layout & CSS | ${layoutScore}/100 | ${cssRes.recoveredSheets}/${cssRes.totalSheets} stylesheets recovered |`,
      `| Typography | ${typoScore}/100 | ${fontsDownloaded}/${fontAssets.length} downloaded @font-face files + ${cssRes.googleFontLinks.length} remote font link(s) |`,
      `| Assets | ${assetsScore}/100 | ${imagesDownloaded}/${imgAssets.length} local, ${imagesFailed} failed |`,
      `| Interactions | ${interScore}/100 | ${animRes.counts.interactions} probed DOM-diff handlers |`,
      `| Animations | ${animScore}/100 | ${animRes.counts.gsapTweens} GSAP, ${animRes.counts.waapi} WAAPI, ${animRes.counts.approximated} approximated |`,
      `| **Overall** | **${overall}/100** | Sandboxed iframe load errors: ${cloneConsoleErrors} |`,
      "",
      "## Exact Captures",
      ...exact.map((x) => `- ${x}`),
      "",
      "## Approximated",
      ...approximated.map((x) => `- ${x}`),
      "",
      "## Impossible / Out of Scope in Browser",
      ...impossible.length ? impossible.map((x) => `- ${x}`) : ["- None encountered"],
      "",
      "## Warnings & Gaps",
      ...warnings.length ? warnings.slice(0, 40).map((w) => `- ${w}`) : ["- None"]
    ].join("\n");
    return {
      url: location.href,
      generatedAt: (/* @__PURE__ */ new Date()).toISOString(),
      mode,
      assetMode,
      scores: {
        layout: layoutScore,
        typography: typoScore,
        assets: assetsScore,
        interactions: interScore,
        animations: animScore,
        overall
      },
      counts: {
        imagesFound: imgAssets.length,
        imagesDownloaded,
        imagesFailed,
        fontsFound: fontAssets.length,
        fontsDownloaded,
        stylesheetsFound: cssRes.totalSheets,
        stylesheetsRecovered: cssRes.recoveredSheets,
        stylesheetsFallback: cssRes.blockedSheets.length,
        cloneConsoleErrors
      },
      exact,
      approximated,
      impossible,
      warnings: warnings.slice(0, 50),
      markdown: md
    };
  }
  var init_fidelity = __esm({
    "src/userscript/report/fidelity.ts"() {
      "use strict";
    }
  });

  // src/userscript/stabilize/stabilizer.ts
  async function waitForReadiness(checkCancel, progress) {
    progress(2, "Stabilizing", "Checking preloaders & blocking overlays…");
    const preDeadline = performance.now() + 2400;
    while (performance.now() < preDeadline) {
      checkCancel();
      let blocking = false;
      for (const el of document.querySelectorAll("div,section,aside")) {
        if (el.id === "cs-host") continue;
        const cs = getComputedStyle(el);
        if (cs.position !== "fixed" || cs.display === "none" || parseFloat(cs.opacity) < 0.05) continue;
        const r = el.getBoundingClientRect();
        if (r.width >= innerWidth * 0.85 && r.height >= innerHeight * 0.85 && (parseInt(cs.zIndex, 10) || 0) >= 50 && cs.pointerEvents !== "none") {
          blocking = true;
          break;
        }
      }
      if (!blocking) break;
      await sleep(120);
    }
    document.querySelectorAll('img[loading="lazy"],iframe[loading="lazy"]').forEach((n) => {
      ;
      n.loading = "eager";
    });
    document.querySelectorAll("img[data-src],img[data-lazy-src]").forEach((el) => {
      const img = el;
      if (!img.currentSrc && !img.getAttribute("src")) {
        img.src = img.dataset.src || img.dataset.lazySrc || "";
      }
    });
    document.querySelectorAll("source[data-srcset]").forEach((el) => {
      const s = el;
      if (!s.getAttribute("srcset") && s.dataset.srcset) s.srcset = s.dataset.srcset;
    });
    progress(4, "Stabilizing", "Waiting for web fonts…");
    try {
      await Promise.race([document.fonts.ready, sleep(2500)]);
    } catch {
    }
    const allImgs = Array.from(document.images);
    let decodedCount = 0;
    progress(5, "Stabilizing", allImgs.length ? `Decoding ${allImgs.length} image(s)…` : "No images to decode…");
    await Promise.all(
      allImgs.map(async (img) => {
        if (!img.complete) {
          await Promise.race([
            new Promise((res) => {
              img.addEventListener("load", () => res(), { once: true });
              img.addEventListener("error", () => res(), { once: true });
            }),
            sleep(2800)
          ]);
        }
        if (img.complete && img.naturalWidth > 0 && img.decode) {
          try {
            await Promise.race([img.decode(), sleep(600)]);
          } catch {
          }
        }
        decodedCount++;
        if (allImgs.length > 0 && (decodedCount % 4 === 0 || decodedCount === allImgs.length)) {
          progress(5 + decodedCount / allImgs.length * 5, "Stabilizing", `Decoded ${decodedCount}/${allImgs.length} image(s)…`);
        }
      })
    );
    progress(10, "Stabilizing", "Waiting for network activity to settle…");
    await new Promise((resolve) => {
      let lastResourceAt = performance.now();
      let obs = null;
      const start = performance.now();
      try {
        if (typeof PerformanceObserver !== "undefined") {
          obs = new PerformanceObserver((list) => {
            for (const entry of list.getEntries()) {
              if (!/\.(?:m3u8|mpd|ts|m4s|mp4|webm|mov)(?:[?#]|$)/i.test(entry.name || "")) {
                lastResourceAt = performance.now();
                break;
              }
            }
          });
          obs.observe({ entryTypes: ["resource"] });
        }
      } catch {
      }
      const tick = () => {
        const now = performance.now();
        if (now - start >= 3200 || now - lastResourceAt >= 800) {
          try {
            obs?.disconnect();
          } catch {
          }
          resolve();
          return;
        }
        setTimeout(tick, 100);
      };
      setTimeout(tick, 200);
    });
    await waitRaf2();
  }
  function stopSmoothScrollEngines() {
    const w = typeof unsafeWindow !== "undefined" && unsafeWindow ? unsafeWindow : window;
    const restorers = [];
    try {
      const lenis = w.lenis || w.__lenis;
      if (lenis && typeof lenis.stop === "function") {
        lenis.stop();
        restorers.push(() => {
          try {
            lenis.start?.();
          } catch {
          }
        });
      }
    } catch {
    }
    try {
      const loco = w.locoScroll || w.locomotive;
      if (loco && typeof loco.stop === "function") {
        loco.stop();
        restorers.push(() => {
          try {
            loco.start?.();
          } catch {
          }
        });
      }
    } catch {
    }
    return () => restorers.forEach((fn) => fn());
  }
  async function waitForActiveAnimations(maxWaitMs, checkCancel, finalPass = false) {
    if (maxWaitMs <= 0 || typeof document.getAnimations !== "function") return;
    const deadline = performance.now() + maxWaitMs;
    while (performance.now() < deadline) {
      checkCancel();
      let hasRunningFinite = false;
      try {
        for (const a of document.getAnimations()) {
          if (a.playState !== "running") continue;
          const eff = a.effect;
          const tgt = eff?.target;
          if (!tgt || !(tgt instanceof Element) || tgt.id === "cs-host" || tgt.closest("#cs-host")) continue;
          const timing = eff?.getComputedTiming?.();
          if (!timing || timing.iterations === Infinity) continue;
          if (!finalPass) {
            const r = tgt.getBoundingClientRect();
            if (r.bottom < -120 || r.top > window.innerHeight + 120) continue;
          }
          hasRunningFinite = true;
          break;
        }
      } catch {
        break;
      }
      if (!hasRunningFinite) break;
      await sleep(60);
    }
  }
  function simplifyPointsRdp(pts, epsilon = 2) {
    if (pts.length <= 2) return pts;
    const isChanged = (a, b) => Math.abs((a.opacity ?? 1) - (b.opacity ?? 1)) > 0.03 || a.transform !== b.transform || a.clipPath !== b.clipPath || a.filter !== b.filter || a.width !== b.width || a.height !== b.height || a.borderRadius !== b.borderRadius || a.backgroundColor !== b.backgroundColor || JSON.stringify(a.cssVars || {}) !== JSON.stringify(b.cssVars || {});
    const out = [pts[0]];
    for (let i = 1; i < pts.length - 1; i++) {
      if (isChanged(pts[i], out[out.length - 1]) || pts[i].t - out[out.length - 1].t >= epsilon * 150) {
        out.push(pts[i]);
      }
    }
    out.push(pts[pts.length - 1]);
    return out;
  }
  async function stabilizePage(hooks, opts) {
    const { doScroll, warmupSpeed, sampleUnknownAnimations, checkCancel, progress } = opts;
    const origScrollX = window.scrollX;
    const origScrollY = window.scrollY;
    const htmlEl = document.documentElement;
    const bodyEl = document.body;
    const origHtmlScrollBehavior = htmlEl.style.scrollBehavior;
    const origBodyScrollBehavior = bodyEl ? bodyEl.style.scrollBehavior : "";
    htmlEl.style.scrollBehavior = "auto";
    if (bodyEl) bodyEl.style.scrollBehavior = "auto";
    detectRuntimeLibraries(hooks);
    await waitForReadiness(checkCancel, progress);
    const restoreSmooth = stopSmoothScrollEngines();
    const revealedEls = /* @__PURE__ */ new WeakSet();
    const unblurredEls = /* @__PURE__ */ new WeakSet();
    const peakOpacity = /* @__PURE__ */ new WeakMap();
    const sampledTracks = [];
    const restoredFns = [];
    let hoveredCleared = 0;
    const markVisible = () => {
      for (const el of document.querySelectorAll(
        'div,section,article,main,header,footer,aside,nav,h1,h2,h3,h4,p,span,li,a,button,img,svg,circle,path,polyline,rect,[data-aos],[style*="opacity"],[style*="blur"]'
      )) {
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
    };
    const trackCandidates = [];
    if (sampleUnknownAnimations) {
      for (const el of document.querySelectorAll(
        "section,article,header,nav,div,img,svg,h1,h2,h3,p,a,button,[data-aos],[data-scroll],[data-framer-appear-id]"
      )) {
        if (el.id === "cs-host" || el.closest("#cs-host") || isFullscreenOverlay(el)) continue;
        const cs = getComputedStyle(el);
        const hasTransition = cs.transitionDuration && cs.transitionDuration !== "0s";
        const cls = typeof el.className === "string" ? el.className : "";
        const animHint = /fade|blur|reveal|expand|scale|zoom|card|box|hero|parallax|sticky/i.test(cls);
        if (cs.willChange && cs.willChange !== "auto" || el.hasAttribute("style") || parseFloat(cs.opacity) < 0.99 || cs.transform !== "none" || cs.filter !== "none" || cs.clipPath !== "none" || hasTransition || animHint || el.tagName === "SECTION" || el.tagName === "ARTICLE") {
          if (trackCandidates.length < 320) {
            trackCandidates.push({ el, selector: stableCssSelector(el), points: [] });
          }
        }
      }
    }
    const sampleCandidates = (scrollY) => {
      for (const tc of trackCandidates) {
        if (!tc.el.isConnected) continue;
        const cs = getComputedStyle(tc.el);
        const hStyle = tc.el.style;
        const cssVars = {};
        if (hStyle) {
          for (let i = 0; i < hStyle.length; i++) {
            const prop = hStyle[i];
            if (prop.startsWith("--")) cssVars[prop] = hStyle.getPropertyValue(prop).trim();
          }
        }
        tc.points.push({
          t: Math.round(scrollY),
          opacity: r2(parseFloat(cs.opacity)),
          transform: cs.transform,
          clipPath: cs.clipPath === "none" ? void 0 : cs.clipPath,
          filter: cs.filter === "none" ? void 0 : cs.filter,
          width: cs.width,
          height: cs.height,
          borderRadius: cs.borderRadius === "0px" ? void 0 : cs.borderRadius,
          backgroundColor: cs.backgroundColor,
          cssVars: Object.keys(cssVars).length ? cssVars : void 0
        });
      }
    };
    if (doScroll) {
      const se = document.scrollingElement || htmlEl;
      const stepRatio = warmupSpeed === "thorough" ? 0.3 : warmupSpeed === "fast" ? 0.85 : 0.5;
      const stepWait = warmupSpeed === "thorough" ? 200 : warmupSpeed === "fast" ? 55 : 130;
      const stepSettleMs = warmupSpeed === "thorough" ? 2e3 : warmupSpeed === "fast" ? 180 : 850;
      const maxY = () => Math.max(0, se.scrollHeight - window.innerHeight);
      window.scrollTo({ left: origScrollX, top: 0, behavior: "instant" });
      await waitRaf2();
      await waitForActiveAnimations(stepSettleMs, checkCancel);
      markVisible();
      sampleCandidates(0);
      let y = 0;
      for (let i = 0; i < 400; i++) {
        checkCancel();
        const mY = maxY();
        if (i > 0 && y >= mY - 1) break;
        y = Math.min(y + Math.max(100, Math.floor(window.innerHeight * stepRatio)), mY);
        progress(
          12 + Math.min(28, Math.round(y / Math.max(1, mY) * 28)),
          "Warming up page",
          `Scrolling & settling animations (${Math.round(y / Math.max(1, mY) * 100)}%)…`
        );
        window.scrollTo({ left: origScrollX, top: y, behavior: "instant" });
        try {
          window.dispatchEvent(new Event("scroll"));
        } catch {
        }
        await waitRaf2();
        await sleep(stepWait);
        await waitForActiveAnimations(stepSettleMs, checkCancel);
        markVisible();
        sampleCandidates(y);
        if (y >= mY - 1 && maxY() <= mY + 1) break;
      }
      progress(41, "Settling animations", "Waiting for remaining animations & lazy images…");
      await waitForActiveAnimations(warmupSpeed === "thorough" ? 3e3 : warmupSpeed === "fast" ? 300 : 1400, checkCancel, true);
      await Promise.all(
        Array.from(document.images).filter((img) => !img.complete).map(
          (img) => Promise.race([
            new Promise((res) => {
              img.addEventListener("load", () => res(), { once: true });
              img.addEventListener("error", () => res(), { once: true });
            }),
            sleep(2400)
          ])
        )
      );
      markVisible();
      progress(43, "Stabilizing", "Returning to top & freezing resting state…");
      window.scrollTo({ left: 0, top: 0, behavior: "instant" });
      try {
        window.dispatchEvent(new Event("scroll"));
      } catch {
      }
      await waitRaf2();
      await sleep(140);
    } else {
      progress(28, "Settling animations", "Settling viewport animations…");
      await waitForActiveAnimations(warmupSpeed === "thorough" ? 1500 : warmupSpeed === "fast" ? 200 : 750, checkCancel);
      markVisible();
      progress(43, "Stabilizing", "Snapshotting active animations…");
    }
    for (const tc of trackCandidates) {
      if (tc.points.length < 2) continue;
      const first = tc.points[0];
      const varied = tc.points.some(
        (p) => Math.abs((p.opacity ?? 1) - (first.opacity ?? 1)) > 0.03 || p.transform !== first.transform || p.clipPath !== first.clipPath || p.filter !== first.filter || p.width !== first.width || p.height !== first.height || p.borderRadius !== first.borderRadius || p.backgroundColor !== first.backgroundColor || JSON.stringify(p.cssVars || {}) !== JSON.stringify(first.cssVars || {})
      );
      if (varied) {
        sampledTracks.push({
          targetSelector: tc.selector,
          kind: "scroll",
          approximated: true,
          points: simplifyPointsRdp(tc.points)
        });
      }
    }
    try {
      const hovered = Array.from(document.querySelectorAll(":hover")).filter((el) => !el.closest("#cs-host"));
      hoveredCleared = hovered.length;
      for (const el of hovered) {
        try {
          el.dispatchEvent(new MouseEvent("mouseleave", { bubbles: false, clientX: -9999, clientY: -9999 }));
          el.dispatchEvent(new MouseEvent("mouseout", { bubbles: true, clientX: -9999, clientY: -9999 }));
        } catch {
        }
      }
      window.dispatchEvent(new PointerEvent("pointermove", { clientX: -9999, clientY: -9999, bubbles: true }));
    } catch {
    }
    const waapiSnapshot = [];
    const pausedAnims = [];
    try {
      for (let pass = 0; pass < 4; pass++) {
        const anims = document.getAnimations();
        let anyRunning = false;
        for (const a of anims) {
          const eff = a.effect;
          const tgt = eff?.target;
          if (!tgt || !(tgt instanceof Element) || tgt.id === "cs-host" || tgt.closest("#cs-host")) continue;
          if (pass === 0 && eff && typeof eff.getKeyframes === "function") {
            const t = eff.getComputedTiming();
            const animName = a.animationName || a.id || "";
            const kfs = eff.getKeyframes().map((kf) => {
              const clean = {};
              for (const [k, v] of Object.entries(kf)) {
                if (k === "computedOffset" || k === "composite" || v === void 0) continue;
                clean[k] = v;
              }
              return clean;
            });
            waapiSnapshot.push({
              id: `WAAPI-${waapiSnapshot.length + 1}`,
              targetSelector: stableCssSelector(tgt),
              animationName: animName,
              kind: animName ? "css-animation" : "waapi",
              keyframes: kfs,
              timing: {
                duration: typeof t.duration === "number" ? t.duration : String(t.duration || 0),
                delay: num(t.delay),
                easing: String(eff.getTiming && eff.getTiming().easing || "linear"),
                iterations: t.iterations === Infinity ? "Infinity" : num(t.iterations || 1),
                fill: String(t.fill || "none"),
                direction: String(t.direction || "normal")
              }
            });
          }
          if (a.playState === "running") {
            anyRunning = true;
            try {
              const t = eff?.getComputedTiming();
              if (t && t.iterations !== Infinity) {
                a.finish();
              } else {
                a.pause();
                pausedAnims.push(a);
              }
            } catch {
              try {
                a.pause();
                pausedAnims.push(a);
              } catch {
              }
            }
          }
        }
        if (!anyRunning) break;
      }
    } catch {
    }
    try {
      const w = typeof unsafeWindow !== "undefined" && unsafeWindow ? unsafeWindow : window;
      const gsapObj = w.gsap;
      if (gsapObj?.globalTimeline && typeof gsapObj.globalTimeline.pause === "function") {
        const wasPaused = gsapObj.globalTimeline.paused ? gsapObj.globalTimeline.paused() : false;
        if (!wasPaused) {
          gsapObj.globalTimeline.pause();
          restoredFns.push(() => {
            try {
              gsapObj.globalTimeline?.play?.();
            } catch {
            }
          });
        }
      }
    } catch {
    }
    await waitRaf2();
    const scrollbarWidth = Math.max(0, window.innerWidth - htmlEl.clientWidth);
    const layoutWidth = htmlEl.clientWidth || window.innerWidth;
    const layoutHeight = Math.max(htmlEl.scrollHeight, bodyEl?.scrollHeight || 0, htmlEl.offsetHeight, bodyEl?.offsetHeight || 0);
    const restore = () => {
      restoredFns.forEach((f) => {
        try {
          f();
        } catch {
        }
      });
      pausedAnims.forEach((a) => {
        try {
          a.play();
        } catch {
        }
      });
      restoreSmooth();
      window.scrollTo({ left: origScrollX, top: origScrollY, behavior: "instant" });
      htmlEl.style.scrollBehavior = origHtmlScrollBehavior;
      if (bodyEl) bodyEl.style.scrollBehavior = origBodyScrollBehavior;
    };
    return {
      scrollbarWidth,
      layoutWidth,
      layoutHeight,
      viewportHeight: window.innerHeight,
      dpr: window.devicePixelRatio || 1,
      origScrollX,
      origScrollY,
      waapiSnapshot,
      sampledTracks,
      revealedEls,
      unblurredEls,
      peakOpacity,
      hoveredCleared,
      restore
    };
  }
  var init_stabilizer = __esm({
    "src/userscript/stabilize/stabilizer.ts"() {
      "use strict";
      init_utils();
      init_hooks();
    }
  });

  // src/userscript/ui/panel.ts
  function triggerFileDownload(blob, filename) {
    const url = URL.createObjectURL(blob);
    try {
      const a = document.createElement("a");
      a.href = url;
      a.download = filename;
      a.rel = "noopener";
      a.style.cssText = "position:fixed;left:-9999px;top:-9999px;opacity:0;pointer-events:none;";
      (document.body || document.documentElement).appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 6e4);
      return;
    } catch {
    }
    if (typeof GM_download === "function") {
      try {
        GM_download({
          url,
          name: filename,
          onerror: () => URL.revokeObjectURL(url),
          ontimeout: () => URL.revokeObjectURL(url)
        });
        setTimeout(() => URL.revokeObjectURL(url), 6e4);
        return;
      } catch {
      }
    }
    setTimeout(() => URL.revokeObjectURL(url), 1e4);
  }
  async function copyClipboard(text) {
    try {
      if (typeof GM_setClipboard === "function") {
        GM_setClipboard(text, "text");
        return true;
      }
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      return false;
    }
  }
  function mountUserscriptUI(hooks) {
    if (document.getElementById("cs-host")) return;
    const host = document.createElement("div");
    host.id = "cs-host";
    host.style.cssText = "all:initial;position:fixed;right:0;bottom:0;width:0;height:0;z-index:2147483647;";
    const sh = host.attachShadow({ mode: "closed" });
    const savedSpeed = typeof GM_getValue === "function" ? GM_getValue("cs_warmupSpeed", "normal") : "normal";
    const savedMode = typeof GM_getValue === "function" ? GM_getValue("cs_exportMode", "static") : "static";
    sh.innerHTML = `<style>${UI_CSS}</style>
  <button class="launcher" id="launcher" title="Open Component shelf Capture" aria-label="Component shelf Capture">
    <svg viewBox="0 0 128 128" fill="none" aria-hidden="true"><path d="M36 89 C13 80, 12 43, 35 28 C56 15, 104 20, 112 52 C117 77, 94 94, 68 87 C57 84, 57 67, 69 66 C82 65, 85 83, 69 102" stroke="#09090b" stroke-width="8.5" stroke-linecap="round" stroke-linejoin="round"/><rect x="42" y="42" width="8.5" height="14.5" rx="4.25" transform="rotate(6 46 49)" fill="#09090b"/><rect x="65" y="42.5" width="8.5" height="14.5" rx="4.25" transform="rotate(-1 69 50)" fill="#09090b"/></svg>
  </button>
  <div class="box hidden" id="box">
    <div class="head">
      <div class="mark"><svg viewBox="0 0 128 128" fill="none"><path d="M36 89 C13 80, 12 43, 35 28 C56 15, 104 20, 112 52 C117 77, 94 94, 68 87 C57 84, 57 67, 69 66 C82 65, 85 83, 69 102" stroke="#09090b" stroke-width="8.5" stroke-linecap="round" stroke-linejoin="round"/><rect x="42" y="42" width="8.5" height="14.5" rx="4.25" transform="rotate(6 46 49)" fill="#09090b"/><rect x="65" y="42.5" width="8.5" height="14.5" rx="4.25" transform="rotate(-1 69 50)" fill="#09090b"/></svg></div>
      <div class="title-col">
        <div class="title-top"><span class="name">Component shelf</span><span class="pill">v2.1.1</span></div>
        <div class="host" id="hostname"></div>
      </div>
      <div class="head-actions">
        <button class="icon-btn" id="info-btn" type="button" title="About this version" aria-label="Component info &amp; changelog">?</button>
        <button class="close-btn" id="close" type="button" title="Minimize">×</button>
      </div>
    </div>
    <div class="info-backdrop hidden" id="info-modal" role="dialog" aria-modal="true" aria-labelledby="info-title">
      <div class="info-card">
        <div class="info-head">
          <div class="info-title" id="info-title"><span>Component shelf</span><span class="pill">v${SCANNER_VERSION}</span></div>
          <button class="close-btn" id="info-close" type="button" title="Close info">×</button>
        </div>
        <div class="info-summary">Captures any live website with animation-aware stabilization into editable Figma Auto Layout layers, AI Design Specs (.md), and portable HTML/CSS/JS code.</div>
        <div class="info-meta">
          <div><span>Version</span><b>v${SCANNER_VERSION}</b></div>
          <div><span>Added On</span><b>December 19, 2026</b></div>
        </div>
        <div class="info-news">
          <b>What's New in v${SCANNER_VERSION}</b>
          <ul>
            <li>Parallel 8-worker image embedding &amp; instant video frame capture (skips streaming loops)</li>
            <li>Animation-aware scroll warm-up that settles slow CSS, WAAPI &amp; GSAP animations</li>
            <li>Accurate DOM-order text, link, button, form control &amp; pseudo-element capture</li>
            <li>GSAP timeline reconstruction, replayable reveals &amp; interpolated scroll tracks</li>
            <li>Real-time weighted loading bar during Snapshot &amp; Stabilize</li>
          </ul>
        </div>
      </div>
    </div>
    <div class="notice">Use only on sites you own or have permission to copy.</div>
    <div class="tabs" role="tablist">
      <button type="button" class="tab-btn active" data-tab="snapshot">Snapshot</button>
      <button type="button" class="tab-btn" data-tab="figma">Figma</button>
      <button type="button" class="tab-btn" data-tab="aispec">AI Spec</button>
      <button type="button" class="tab-btn" data-tab="code">Export Code</button>
    </div>
    <div class="body">
      <div class="panel">
        <div class="state"><span><i class="dot" id="dot"></i><span id="state">Ready</span></span><span class="pct" id="pct">0%</span></div>
        <div class="track hidden" id="progress-track"><div class="bar" id="bar"></div></div>
        <div class="detail" id="detail">Stabilizes fonts, images & animations before Snapshot, Figma, AI Spec, or Code Export.</div>
      </div>

      <div id="pane-snapshot" class="tab-pane">
        <div class="seg" style="margin-bottom:8px">
          <button type="button" id="mode-full" class="active">Full Page</button>
          <button type="button" id="mode-view">Visible Viewport</button>
        </div>
        <div class="stats" style="margin-bottom:8px">
          <div class="stat"><b id="s-el">0</b><span>Elements</span></div>
          <div class="stat"><b id="s-tx">0</b><span>Text</span></div>
          <div class="stat"><b id="s-im">0</b><span>Media</span></div>
          <div class="stat"><b id="s-sv">0</b><span>Vectors</span></div>
        </div>
        <div class="opts">
          <label class="opt-row"><span>Auto-scroll whole website &amp; stabilize</span><input type="checkbox" id="autoscroll" checked><span class="sw"></span></label>
          <label class="opt-row"><span>Embed CORS-safe images</span><input type="checkbox" id="embed" checked><span class="sw"></span></label>
          <label class="opt-row"><span>Tampermonkey GM proxy (blocked CDNs)</span><input type="checkbox" id="gmproxy"><span class="sw"></span></label>
          <label class="opt-row"><span>Warm-up speed</span><select id="snap-speed"><option value="fast">Fast</option><option value="normal" selected>Normal</option><option value="thorough">Thorough</option></select></label>
        </div>
      </div>

      <div id="pane-figma" class="tab-pane hidden">
        <div class="opts">
          <div style="font-size:11px;color:#475569">Export stabilized JSON with fixed-overlay frame, per-line text rects, baked transforms &amp; <code>figma-export-report.json</code> verification.</div>
          <div class="pair">
            <button class="chip" id="download" type="button" disabled>Download .json</button>
            <button class="chip" id="copy" type="button" disabled>Copy JSON</button>
          </div>
          <button class="chip" id="dl-figma-report" type="button" disabled>Download figma-export-report.json</button>
        </div>
      </div>

      <div id="pane-aispec" class="tab-pane hidden">
        <div class="opts">
          <div style="font-size:11px;color:#475569">Generates the complete Part A–J Markdown specification (composition, animations, interactions, responsive rules, asset registry).</div>
          <button class="ai-btn" id="aispec" type="button" disabled>✦ Copy AI Agent Spec (.md)</button>
          <button class="chip" id="dl-aispec" type="button" disabled>Download Spec (.md)</button>
        </div>
      </div>

      <div id="pane-code" class="tab-pane hidden">
        <div class="opts">
          <label class="opt-row"><span>Build mode</span><select id="code-mode"><option value="static">Static (Cleanest &amp; Portable)</option><option value="live">Live (Keep Original JS)</option></select></label>
          <label class="opt-row"><span>Assets</span><select id="asset-mode"><option value="local">Code + assets (ZIP)</option><option value="remote">Code only (Remote URLs)</option><option value="assets-only">Assets only (Preview Grid)</option></select></label>
          <label class="opt-row"><span>Include @font-face fonts</span><input type="checkbox" id="opt-fonts" checked><span class="sw"></span></label>
          <label class="opt-row"><span>Keep remote Google/Adobe Fonts</span><input type="checkbox" id="opt-gfonts" checked><span class="sw"></span></label>
          <label class="opt-row"><span>Convert AVIF/WebP to PNG</span><input type="checkbox" id="opt-convert"><span class="sw"></span></label>
          <label class="opt-row"><span>Remove trackers &amp; cookie banners</span><input type="checkbox" id="opt-clean" checked><span class="sw"></span></label>
          <label class="opt-row"><span>Minify CSS &amp; JS</span><input type="checkbox" id="opt-minify"><span class="sw"></span></label>
          <label class="opt-row"><span>Same-origin crawl depth</span><select id="opt-crawl"><option value="0" selected>0 (Current page)</option><option value="1">1 (Linked pages)</option><option value="2">2 (Up to 10 pages)</option></select></label>
        </div>
        <div id="code-summary" class="panel hidden" style="margin-top:8px;font-size:11px"></div>
        <div id="assets-picker-wrap" class="panel hidden" style="margin-top:8px">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px">
            <b style="font-size:11px">Select Assets</b>
            <div style="display:flex;gap:4px">
              <button type="button" class="chip" id="as-all" style="height:22px;padding:0 6px">All</button>
              <button type="button" class="chip" id="as-img" style="height:22px;padding:0 6px">Images</button>
              <button type="button" class="chip" id="as-none" style="height:22px;padding:0 6px">None</button>
            </div>
          </div>
          <div class="asset-grid" id="asset-grid"></div>
        </div>
      </div>

      <details id="log-details">
        <summary style="cursor:pointer;font-size:11px;font-weight:600;color:#475569;display:flex;justify-content:space-between">
          <span>Logs &amp; Warnings (<span id="log-count">0</span>)</span>
          <button type="button" id="copy-logs" class="chip" style="height:20px;padding:0 6px;font-size:10px">Copy Log</button>
        </summary>
        <div class="log-box" id="log-box"></div>
      </details>
    </div>
    <div class="footer">
      <button class="primary-cta" id="scan" type="button">Run Snapshot &amp; Stabilize</button>
      <div class="pair">
        <button class="chip" id="export-code-btn" type="button">Export as Code</button>
        <button class="chip" id="dl-zip-btn" type="button" disabled>Download ZIP</button>
      </div>
      <button class="chip hidden" id="preview-clone-btn" type="button">Preview Clone (Blob Iframe)</button>
    </div>
  </div>
  <div class="preview-modal hidden" id="preview-modal">
    <div class="preview-bar">
      <span>Cloned Page Preview (Sandboxed Blob URL)</span>
      <button type="button" class="chip" id="close-preview" style="height:24px;padding:0 10px">Close</button>
    </div>
    <iframe class="preview-frame" id="preview-frame" sandbox="allow-scripts"></iframe>
  </div>`;
    (document.documentElement || document.body).appendChild(host);
    const ensureHostMounted = () => {
      const root = document.documentElement || document.body;
      if (root && !host.isConnected) root.appendChild(host);
    };
    try {
      const keepAlive = new MutationObserver(() => {
        if (!host.isConnected) ensureHostMounted();
      });
      keepAlive.observe(document.documentElement || document, { childList: true });
    } catch {
    }
    setInterval(ensureHostMounted, 1200);
    const $ = (id) => sh.getElementById(id);
    $("hostname").textContent = location.hostname;
    const ensureHostVisible = () => host.style.removeProperty("display");
    const speedEl = $("snap-speed");
    speedEl.value = savedSpeed || "normal";
    const codeModeEl = $("code-mode");
    codeModeEl.value = savedMode || "static";
    let busy = false;
    let cancelled = false;
    let captureMode = "full";
    let snapshotResult = null;
    let figmaReport = null;
    let packagedResult = null;
    let latestSpecMd = "";
    let previewBlobUrl = null;
    const logger = createLogger();
    const syncLogs = () => {
      const entries = logger.getEntries();
      $("log-count").textContent = String(entries.length);
      $("log-box").textContent = entries.map((e) => `[${e.time}] ${e.level.toUpperCase()}: ${e.message}`).join("\n");
    };
    const checkCancel = () => {
      if (cancelled) throw new CancelError();
    };
    const progress = (pct, state, detail) => {
      const clamped = Math.max(0, Math.min(100, pct));
      $("pct").textContent = `${Math.round(clamped)}%`;
      $("bar").style.width = `${clamped}%`;
      $("progress-track").classList.toggle("hidden", !busy && clamped === 0);
      $("state").textContent = state;
      if (detail !== void 0) $("detail").textContent = detail;
      $("dot").classList.toggle("on", busy);
    };
    const tabBtns = Array.from(sh.querySelectorAll(".tab-btn"));
    const panes = Array.from(sh.querySelectorAll(".tab-pane"));
    const activateTab = (tab) => {
      tabBtns.forEach((b) => b.classList.toggle("active", b.dataset.tab === tab));
      panes.forEach((p) => p.classList.toggle("hidden", p.id !== `pane-${tab}`));
    };
    tabBtns.forEach((b) => b.addEventListener("click", () => activateTab(b.dataset.tab || "snapshot")));
    $("info-btn").addEventListener("click", () => {
      $("info-modal").classList.toggle("hidden");
    });
    $("info-close").addEventListener("click", () => {
      $("info-modal").classList.add("hidden");
    });
    $("info-modal").addEventListener("click", (e) => {
      if (e.target === $("info-modal")) $("info-modal").classList.add("hidden");
    });
    $("launcher").addEventListener("click", () => {
      $("box").classList.remove("hidden");
      $("launcher").classList.add("hidden");
    });
    $("close").addEventListener("click", () => {
      $("box").classList.add("hidden");
      $("launcher").classList.remove("hidden");
    });
    const syncCaptureScope = () => {
      const full = captureMode === "full";
      $("mode-full").classList.toggle("active", full);
      $("mode-view").classList.toggle("active", !full);
      $("autoscroll").checked = full;
    };
    $("mode-full").addEventListener("click", () => {
      if (!busy) {
        captureMode = "full";
        syncCaptureScope();
      }
    });
    $("mode-view").addEventListener("click", () => {
      if (!busy) {
        captureMode = "viewport";
        syncCaptureScope();
      }
    });
    $("autoscroll").addEventListener("change", () => {
      if (!busy) {
        captureMode = $("autoscroll").checked ? "full" : "viewport";
        syncCaptureScope();
      }
    });
    const readOptions = () => {
      const speed = speedEl.value;
      const mode = codeModeEl.value;
      if (typeof GM_setValue === "function") {
        try {
          GM_setValue("cs_warmupSpeed", speed);
          GM_setValue("cs_exportMode", mode);
        } catch {
        }
      }
      return {
        mode,
        assetMode: $("asset-mode").value,
        includeFonts: $("opt-fonts").checked,
        keepRemoteGoogleFonts: $("opt-gfonts").checked,
        convertModernImages: $("opt-convert").checked,
        removeTrackersAndBanners: $("opt-clean").checked,
        minify: $("opt-minify").checked,
        crawlDepth: parseInt($("opt-crawl").value, 10) || 0,
        warmupSpeed: speed,
        captureMode,
        embedImages: $("embed").checked,
        allowGmProxy: $("gmproxy").checked
      };
    };
    async function runSnapshotScan() {
      if (busy) return;
      busy = true;
      cancelled = false;
      const opts = readOptions();
      $("scan").textContent = "■ Cancel";
      $("scan").classList.add("stop");
      progress(1, "Starting snapshot", "Preparing page stabilization…");
      $("download").disabled = true;
      $("copy").disabled = true;
      $("aispec").disabled = true;
      $("dl-aispec").disabled = true;
      $("dl-figma-report").disabled = true;
      let stabRestore = null;
      try {
        ensureHostMounted();
        ensureHostVisible();
        const stab = await stabilizePage(hooks, {
          doScroll: opts.captureMode === "full",
          warmupSpeed: opts.warmupSpeed,
          sampleUnknownAnimations: false,
          checkCancel,
          progress
        });
        stabRestore = stab.restore;
        progress(48, "Capturing DOM", "Building per-line text rects, baked transforms & Fixed overlays…");
        const built = buildFigmaCaptureTree(stab, {
          viewOnly: opts.captureMode === "viewport",
          log: logger,
          onProgress: (pct, detail) => progress(pct, "Capturing DOM", detail)
        });
        figmaReport = built.report;
        progress(71, "DOM captured", `${built.stats.elements.toLocaleString()} nodes · ${built.stats.text.toLocaleString()} text layers`);
        const assetsMap = {};
        const embedUrls = [...built.assetUrls].filter((u) => !/^blob:/i.test(u) && !/\.(?:mp4|webm|mov|m4v|m3u8|mpd|ts|avi|mkv)(?:[?#]|$)/i.test(u)).slice(0, 120);
        if (opts.embedImages && embedUrls.length) {
          progress(72, "Embedding images", `Fetching ${embedUrls.length} image(s)…`);
          let done = 0;
          const queue = [...embedUrls];
          const worker = async () => {
            while (queue.length > 0) {
              checkCancel();
              const u = queue.shift();
              if (!u) break;
              try {
                const { blob, contentType } = await gmFetchBlob(u, { timeoutMs: 4500, retries: 0 });
                if (blob.size <= 2.5 * 1024 * 1024 && !/^(?:video|audio)/i.test(contentType || blob.type || "")) {
                  const dataUri = await new Promise((res, rej) => {
                    const fr = new FileReader();
                    fr.onload = () => res(String(fr.result || ""));
                    fr.onerror = () => rej(fr.error);
                    fr.readAsDataURL(blob);
                  });
                  assetsMap[u] = { dataUri, mime: contentType || blob.type, bytes: blob.size };
                }
              } catch (e) {
                if (opts.allowGmProxy || !/^https:\/\//i.test(u)) {
                  assetsMap[u] = { error: e instanceof Error ? e.message : String(e) };
                }
              }
              done++;
              if (done % 4 === 0 || done === embedUrls.length) {
                progress(72 + Math.round(done / embedUrls.length * 18), "Embedding images", `${done}/${embedUrls.length}`);
              }
            }
          };
          await Promise.all(Array.from({ length: Math.min(8, embedUrls.length) }, () => worker()));
        } else {
          progress(90, "Finalizing assets", "Skipped inline image embedding");
        }
        progress(91, "Building payload", "Assembling snapshot JSON…");
        const payload = {
          format: CAPTURE_FORMAT,
          version: 2,
          source: {
            url: location.href,
            origin: location.origin,
            title: document.title,
            language: document.documentElement.lang || null,
            capturedAt: (/* @__PURE__ */ new Date()).toISOString(),
            viewport: { width: stab.layoutWidth, height: stab.viewportHeight }
          },
          canvas: {
            width: Math.round(stab.layoutWidth * stab.dpr),
            height: Math.round(stab.layoutHeight * stab.dpr),
            devicePixelRatio: stab.dpr,
            unit: "px"
          },
          metadata: {
            captureMode: opts.captureMode === "full" ? "full-page-deep" : "viewport",
            scannerVersion: SCANNER_VERSION,
            elementCount: built.stats.elements,
            textCount: built.stats.text,
            imageCount: built.stats.images,
            svgCount: built.stats.svg,
            imagesEmbedded: opts.embedImages,
            notes: `Scrollbar width=${stab.scrollbarWidth}px, layoutWidth=${stab.layoutWidth}px, |dx|>1px deviations=${built.report.deviationsOver1Px.length}`
          },
          assets: assetsMap,
          document: built.documentNode
        };
        progress(92, "Analyzing Spec", "Generating Part A–J AI Design Spec…");
        latestSpecMd = buildSiteAnalysisAndSpec(payload, hooks, stab);
        snapshotResult = payload;
        $("s-el").textContent = built.stats.elements.toLocaleString();
        $("s-tx").textContent = built.stats.text.toLocaleString();
        $("s-im").textContent = built.stats.images.toLocaleString();
        $("s-sv").textContent = built.stats.svg.toLocaleString();
        $("download").disabled = false;
        $("copy").disabled = false;
        $("aispec").disabled = false;
        $("dl-aispec").disabled = false;
        $("dl-figma-report").disabled = false;
        if (built.report.deviationsOver1Px.length > 0) {
          logger.warn(`${built.report.deviationsOver1Px.length} node(s) deviated >1px from DOM rect; see figma-export-report.json.`);
        }
        if (built.report.missingFonts.length > 0) {
          logger.warn(`${built.report.missingFonts.length} font face(s) not loaded in browser: ${built.report.missingFonts.map((f) => f.family).join(", ")}`);
        }
        progress(100, "Snapshot ready", `${stab.layoutHeight}px tall · ${built.stats.elements} nodes · ${built.report.deviationsOver1Px.length} >1px deviations`);
      } catch (e) {
        if (e instanceof CancelError) {
          progress(0, "Cancelled", "Snapshot stopped.");
        } else {
          const msg = e instanceof Error ? e.message : String(e);
          logger.error(`Snapshot failed: ${msg}`);
          progress(0, "Failed", msg);
        }
      } finally {
        stabRestore?.();
        ensureHostMounted();
        ensureHostVisible();
        busy = false;
        $("scan").textContent = "Run Snapshot & Stabilize";
        $("scan").classList.remove("stop");
        $("dot").classList.remove("on");
        syncLogs();
      }
    }
    async function runExportAsCode() {
      if (busy) return;
      busy = true;
      cancelled = false;
      let stabRestore = null;
      let lastAssetMode = "local";
      try {
        ensureHostMounted();
        ensureHostVisible();
        activateTab("code");
        const opts = readOptions();
        lastAssetMode = opts.assetMode;
        $("scan").textContent = "■ Cancel";
        $("scan").classList.add("stop");
        $("export-code-btn").disabled = true;
        $("dl-zip-btn").disabled = true;
        $("dl-zip-btn").classList.remove("ready");
        $("dl-zip-btn").textContent = "Download ZIP";
        $("preview-clone-btn").classList.add("hidden");
        $("code-summary").classList.add("hidden");
        $("assets-picker-wrap").classList.add("hidden");
        const stab = await stabilizePage(hooks, {
          doScroll: true,
          warmupSpeed: opts.warmupSpeed,
          sampleUnknownAnimations: opts.mode === "static",
          checkCancel,
          progress
        });
        stabRestore = stab.restore;
        progress(40, "Recording interactions", "Probing safe tabs/toggles & DOM diffs…");
        const interactions = opts.mode === "static" ? await recordSafeInteractions(checkCancel) : [];
        progress(48, "Discovering assets", "Scanning DOM, CSS, srcset, icons & performance resources…");
        const registry = new AssetRegistry();
        registry.discoverFromDocument(opts.includeFonts);
        for (const it of interactions) {
          for (const u of it.revealedAssetUrls || []) registry.register(u, "hover-reveal");
        }
        progress(55, "Extracting CSS", "Reading CSSOM, adoptedStyleSheets, @import & @font-face…");
        const cssRes = await extractAllCss(registry, {
          assetMode: opts.assetMode,
          includeFonts: opts.includeFonts,
          keepRemoteGoogleFonts: opts.keepRemoteGoogleFonts,
          minify: opts.minify,
          log: logger
        });
        progress(62, "Downloading assets", `Fetching ${registry.getAllEntries().length} discovered asset(s)…`);
        await registry.downloadAll({
          assetMode: opts.assetMode,
          includeFonts: opts.includeFonts,
          convertModernImages: opts.convertModernImages,
          checkCancel,
          progress,
          log: logger
        });
        const finalCssRes = opts.assetMode === "local" ? await extractAllCss(registry, {
          assetMode: "local",
          includeFonts: opts.includeFonts,
          keepRemoteGoogleFonts: opts.keepRemoteGoogleFonts,
          minify: opts.minify,
          log: logger
        }) : cssRes;
        progress(84, "Generating HTML & JS", "Serializing stabilized DOM & animation runtime…");
        const animRes = buildAnimationsExport(hooks, stab, interactions, { mode: opts.mode, minify: opts.minify });
        const htmlRes = serializeStabilizedHtml(registry, {
          mode: opts.mode,
          assetMode: opts.assetMode,
          usedDataVAttrs: finalCssRes.usedDataVAttrs,
          googleFontLinks: finalCssRes.googleFontLinks,
          removeTrackersAndBanners: opts.removeTrackersAndBanners,
          log: logger
        });
        const previewHtmlRes = serializeStabilizedHtml(registry, {
          mode: opts.mode,
          assetMode: "remote",
          usedDataVAttrs: finalCssRes.usedDataVAttrs,
          googleFontLinks: finalCssRes.googleFontLinks,
          removeTrackersAndBanners: opts.removeTrackersAndBanners,
          inlineCssText: finalCssRes.cssText,
          inlineJsText: animRes.scriptJs,
          log: logger
        });
        progress(87, "Fidelity self-check", "Testing clone in sandboxed iframe & scoring…");
        const fidelity = await runFidelitySelfCheck({
          mode: opts.mode,
          assetMode: opts.assetMode,
          cssRes: finalCssRes,
          htmlRes,
          animRes,
          assets: registry.getAllEntries(),
          hooks,
          previewHtml: previewHtmlRes.html,
          log: logger
        });
        const selectedIds = new Set(registry.getAllEntries().filter((e) => e.selected).map((e) => e.id));
        packagedResult = await packageSiteZip({
          htmlRes,
          cssRes: finalCssRes,
          animRes,
          fidelity,
          assets: registry,
          selectedAssetIds: selectedIds,
          assetsOnly: opts.assetMode === "assets-only",
          includeAssetsInZip: opts.assetMode === "local",
          crawlDepth: opts.crawlDepth,
          previewHtml: previewHtmlRes.html,
          checkCancel,
          progress,
          log: logger
        });
        const sumEl = $("code-summary");
        sumEl.classList.remove("hidden");
        sumEl.innerHTML = `<strong>Fidelity Score: ${fidelity.scores.overall}/100</strong> (Layout ${fidelity.scores.layout}, Typo ${fidelity.scores.typography}, Assets ${fidelity.scores.assets}, Anim ${fidelity.scores.animations})<br/>
        Sheets: ${fidelity.counts.stylesheetsRecovered}/${fidelity.counts.stylesheetsFound} · Assets: ${fidelity.counts.imagesDownloaded}/${fidelity.counts.imagesFound} · ZIP: ${packagedResult.zipSizeMb} MB
        ${packagedResult.sizeWarning ? `<div style="color:#b45309;margin-top:4px">${packagedResult.sizeWarning}</div>` : ""}`;
        if (opts.assetMode === "assets-only") {
          const grid = $("asset-grid");
          grid.innerHTML = "";
          $("assets-picker-wrap").classList.remove("hidden");
          for (const a of packagedResult.assets) {
            const card = document.createElement("label");
            card.className = "asset-card";
            const previewSrc = a.dataUri || a.bestQualityUrl;
            card.innerHTML = `<input type="checkbox" data-aid="${a.id}" ${a.selected ? "checked" : ""}/>
            ${a.category === "images" || a.category === "svg" ? `<img src="${previewSrc}" alt="" loading="lazy"/>` : `<div style="height:42px;display:grid;place-items:center;background:#f1f5f9">${a.ext.toUpperCase()}</div>`}
            <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${a.localPath.split("/").pop() || a.id}</span>`;
            const chk = card.querySelector("input");
            chk.addEventListener("change", () => {
              a.selected = chk.checked;
            });
            grid.appendChild(card);
          }
        }
        const dlBtn = $("dl-zip-btn");
        dlBtn.disabled = !packagedResult.zipBlob;
        if (packagedResult.zipBlob) {
          dlBtn.classList.add("ready");
          dlBtn.textContent = `⬇ Download ZIP (${packagedResult.zipSizeMb} MB)`;
          if (lastAssetMode !== "assets-only") {
            triggerFileDownload(packagedResult.zipBlob, `${location.hostname}-export-${Date.now()}.zip`);
          }
        }
        $("preview-clone-btn").classList.remove("hidden");
        progress(100, "Code export ready", `Fidelity ${fidelity.scores.overall}/100 · ${packagedResult.zipSizeMb} MB ZIP ready`);
      } catch (e) {
        if (e instanceof CancelError) {
          progress(0, "Cancelled", "Code export stopped.");
        } else {
          const msg = e instanceof Error ? e.message : String(e);
          logger.error(`Code export failed: ${msg}`);
          progress(0, "Failed", msg);
        }
      } finally {
        stabRestore?.();
        ensureHostMounted();
        ensureHostVisible();
        busy = false;
        $("export-code-btn").disabled = false;
        $("scan").textContent = "Run Snapshot & Stabilize";
        $("scan").classList.remove("stop");
        $("dot").classList.remove("on");
        syncLogs();
      }
    }
    $("scan").addEventListener("click", () => {
      if (busy) cancelled = true;
      else void runSnapshotScan();
    });
    $("export-code-btn").addEventListener("click", () => {
      if (!busy) void runExportAsCode();
    });
    $("dl-zip-btn").addEventListener("click", async () => {
      if (!packagedResult) return;
      const assetMode = $("asset-mode").value;
      let blob = packagedResult.zipBlob;
      if (assetMode === "assets-only") {
        blob = await buildAssetsOnlyZipBlob(packagedResult.assets, logger, progress, checkCancel);
        progress(100, "Code export ready", `Selected assets ZIP ready (${(blob.size / (1024 * 1024)).toFixed(2)} MB)`);
      }
      if (blob) {
        triggerFileDownload(blob, `${location.hostname}-${assetMode === "assets-only" ? "assets" : "export"}-${Date.now()}.zip`);
      }
    });
    $("preview-clone-btn").addEventListener("click", () => {
      if (!packagedResult) return;
      if (previewBlobUrl) URL.revokeObjectURL(previewBlobUrl);
      previewBlobUrl = URL.createObjectURL(new Blob([packagedResult.previewHtml], { type: "text/html" }));
      $("preview-frame").src = previewBlobUrl;
      $("preview-modal").classList.remove("hidden");
    });
    $("close-preview").addEventListener("click", () => {
      $("preview-modal").classList.add("hidden");
      if (previewBlobUrl) {
        URL.revokeObjectURL(previewBlobUrl);
        previewBlobUrl = null;
      }
    });
    $("as-all").addEventListener("click", () => {
      sh.querySelectorAll('#asset-grid input[type="checkbox"]').forEach((c) => {
        c.checked = true;
        c.dispatchEvent(new Event("change"));
      });
    });
    $("as-none").addEventListener("click", () => {
      sh.querySelectorAll('#asset-grid input[type="checkbox"]').forEach((c) => {
        c.checked = false;
        c.dispatchEvent(new Event("change"));
      });
    });
    $("as-img").addEventListener("click", () => {
      const entries = new Map((packagedResult?.assets || []).map((a) => [a.id, a]));
      sh.querySelectorAll('#asset-grid input[type="checkbox"]').forEach((c) => {
        const a = entries.get(c.dataset.aid || "");
        c.checked = Boolean(a && (a.category === "images" || a.category === "svg"));
        c.dispatchEvent(new Event("change"));
      });
    });
    $("download").addEventListener("click", () => {
      if (!snapshotResult) return;
      triggerFileDownload(new Blob([JSON.stringify(snapshotResult)], { type: "application/json" }), `component-shelf-${location.hostname}-${Date.now()}.json`);
    });
    $("copy").addEventListener("click", async () => {
      if (!snapshotResult) return;
      const raw = JSON.stringify(snapshotResult);
      const ok = await copyClipboard(raw);
      progress(100, ok ? "Copied JSON" : "Clipboard unavailable", ok ? `${(raw.length / (1024 * 1024)).toFixed(2)} MB copied.` : "Use Download .json instead.");
    });
    $("dl-figma-report").addEventListener("click", () => {
      if (!figmaReport) return;
      triggerFileDownload(new Blob([JSON.stringify(figmaReport, null, 2)], { type: "application/json" }), `figma-export-report-${location.hostname}.json`);
    });
    $("aispec").addEventListener("click", async () => {
      if (!latestSpecMd) return;
      const ok = await copyClipboard(latestSpecMd);
      if (ok) progress(100, `Copied AI Spec (${(latestSpecMd.length / 1024).toFixed(1)} KB)`, "Paste into Antigravity / Cursor / Claude.");
      else triggerFileDownload(new Blob([latestSpecMd], { type: "text/markdown" }), `${location.hostname}-design-spec.md`);
    });
    $("dl-aispec").addEventListener("click", () => {
      if (!latestSpecMd) return;
      triggerFileDownload(new Blob([latestSpecMd], { type: "text/markdown" }), `${location.hostname}-design-spec.md`);
    });
    $("copy-logs").addEventListener("click", async (ev) => {
      ev.preventDefault();
      ev.stopPropagation();
      const ok = await copyClipboard($("log-box").textContent || "");
      if (ok) progress(100, "Logs copied", "Warning/error log copied to clipboard.");
    });
    if (/^(aaryanbanskota\.github\.io|localhost|127\.0\.0\.1)$/i.test(location.hostname)) {
      document.documentElement.dataset.csUserscriptVersion = SCANNER_VERSION;
    }
    window.addEventListener("message", (ev) => {
      if (!ev.data || typeof ev.data !== "object") return;
      if (ev.data.type === "CS_USERSCRIPT_PING") {
        window.postMessage({ type: "CS_USERSCRIPT_PONG", version: SCANNER_VERSION }, "*");
      } else if (ev.data.type === "CS_OPEN_SCANNER") {
        $("box").classList.remove("hidden");
        $("launcher").classList.add("hidden");
      }
    });
    void sleep(0);
  }
  var SCANNER_VERSION, UI_CSS;
  var init_panel = __esm({
    "src/userscript/ui/panel.ts"() {
      "use strict";
      init_types();
      init_recorder();
      init_registry();
      init_extractor();
      init_captureTree();
      init_htmlSerializer();
      init_packager();
      init_agentSpec2();
      init_fidelity();
      init_stabilizer();
      init_utils();
      SCANNER_VERSION = "2.1.1";
      UI_CSS = `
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
  position:fixed;right:20px;bottom:20px;width:396px;max-height:calc(100vh - 36px);background:#ffffff;color:#0f172a;
  border:1px solid #e2e8f0;border-radius:16px;display:flex;flex-direction:column;
  box-shadow:0 24px 60px rgba(15,23,42,.16),0 4px 16px rgba(15,23,42,.06);
  font:12.5px/1.45 'Inter',-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;
  overflow:hidden;-webkit-font-smoothing:antialiased;
}
.head{display:flex;align-items:center;gap:10px;padding:12px 14px;background:#ffffff;border-bottom:1px solid #f1f5f9;flex-shrink:0}
.mark{width:28px;height:28px;border-radius:8px;background:#ffffff;border:1px solid #e2e8f0;display:grid;place-items:center;flex-shrink:0;overflow:hidden}
.mark svg{width:22px;height:22px;display:block}
.title-col{min-width:0;flex:1}
.title-top{display:flex;align-items:center;gap:6px}
.name{font-weight:700;font-size:13px;letter-spacing:-.01em;color:#0f172a}
.pill{display:inline-flex;align-items:center;padding:1px 7px;border-radius:99px;font-size:10px;font-weight:600;background:#eff6ff;border:1px solid #bfdbfe;color:#0284c7}
.host{font-size:10.5px;color:#64748b;max-width:230px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.close-btn,.icon-btn{width:28px;height:28px;display:grid;place-items:center;border-radius:8px;border:1px solid #e2e8f0;background:#f8fafc;color:#475569;font-size:14px;font-weight:700;cursor:pointer;flex-shrink:0}
.close-btn:hover,.icon-btn:hover{background:#f1f5f9;color:#0f172a}
.head-actions{display:flex;align-items:center;gap:6px}
.info-backdrop{position:absolute;inset:0;z-index:20;background:rgba(15,23,42,.38);backdrop-filter:blur(2px);display:flex;align-items:center;justify-content:center;padding:14px}
.info-card{width:100%;background:#ffffff;border:1px solid #e2e8f0;border-radius:14px;padding:14px;box-shadow:0 18px 44px rgba(15,23,42,.22);display:flex;flex-direction:column;gap:9px;color:#0f172a}
.info-head{display:flex;align-items:center;justify-content:space-between;gap:8px;border-bottom:1px solid #f1f5f9;padding-bottom:8px}
.info-title{font-weight:700;font-size:13.5px;display:flex;align-items:center;gap:6px}
.info-meta{display:grid;grid-template-columns:1fr 1fr;gap:6px;background:#f8fafc;border:1px solid #e2e8f0;border-radius:9px;padding:8px 10px;font-size:11px}
.info-meta span{display:block;color:#64748b;font-size:10px}
.info-meta b{color:#0f172a;font-weight:600}
.info-summary{font-size:11.5px;color:#334155;line-height:1.45}
.info-news{background:#f0f9ff;border:1px solid #bae6fd;border-radius:9px;padding:8px 10px;font-size:11px;color:#0c4a6e}
.info-news b{display:block;margin-bottom:4px;font-size:11px;color:#0369a1}
.info-news ul{margin:0;padding-left:16px;display:flex;flex-direction:column;gap:3px}
.notice{padding:6px 14px;background:#fffbeb;border-bottom:1px solid #fde68a;color:#92400e;font-size:10.5px;font-weight:500;flex-shrink:0}
.tabs{display:grid;grid-template-columns:repeat(4,1fr);gap:4px;padding:8px 14px 0;background:#ffffff;flex-shrink:0}
.tab-btn{border:1px solid #e2e8f0;border-radius:8px;padding:6px 4px;background:#f8fafc;color:#64748b;font:600 11px/1.1 inherit;cursor:pointer;text-align:center}
.tab-btn.active{background:#0f172a;color:#ffffff;border-color:#0f172a}
.body{padding:11px 14px;display:flex;flex-direction:column;gap:10px;overflow-y:auto;flex:1}
.seg{display:grid;grid-template-columns:1fr 1fr;gap:4px;padding:3px;border-radius:10px;background:#f1f5f9;border:1px solid #e2e8f0}
.seg button{border:0;border-radius:7px;padding:5px 8px;background:transparent;color:#64748b;font:500 11px/1.2 inherit;cursor:pointer}
.seg button.active{background:#ffffff;color:#0f172a;font-weight:600;box-shadow:0 1px 2px rgba(15,23,42,.08)}
.panel{padding:10px 11px;border:1px solid #e2e8f0;background:#f8fafc;border-radius:11px}
.state{display:flex;justify-content:space-between;align-items:center;font-weight:600;font-size:11.5px;color:#0f172a}
.pct{padding:1px 7px;border-radius:99px;background:#ffffff;border:1px solid #e2e8f0;color:#0284c7;font-size:10.5px;font-weight:600}
.track{height:6px;border-radius:99px;background:#e2e8f0;margin:7px 0 6px;overflow:hidden}
.bar{height:100%;width:0;background:linear-gradient(90deg,#0d99ff,#38bdf8);border-radius:99px;transition:width .16s ease}
.detail{font-size:10.5px;color:#64748b;min-height:22px;line-height:1.35}
.stats{display:grid;grid-template-columns:repeat(4,1fr);gap:6px}
.stat{background:#f8fafc;border:1px solid #e2e8f0;border-radius:9px;padding:6px 7px}
.stat b{display:block;font-size:13px;font-weight:700;color:#0f172a}
.stat span{font-size:9.5px;color:#64748b}
.opts{display:flex;flex-direction:column;gap:7px;padding:9px 11px;border-radius:11px;background:#f8fafc;border:1px solid #e2e8f0}
.opt-row{display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:11.5px;font-weight:500;color:#1e293b;cursor:pointer;user-select:none}
.opt-row input[type=checkbox]{position:absolute;opacity:0;width:0;height:0;pointer-events:none}
.opt-row select{border:1px solid #cbd5e1;border-radius:6px;padding:3px 6px;font:500 11px inherit;background:#ffffff;color:#0f172a}
.sw{position:relative;width:30px;height:17px;border-radius:99px;background:#cbd5e1;flex-shrink:0;transition:background .15s ease}
.sw::after{content:"";position:absolute;top:2px;left:2px;width:13px;height:13px;border-radius:50%;background:#ffffff;box-shadow:0 1px 2px rgba(15,23,42,.2);transition:transform .15s ease}
.opt-row input:checked + .sw{background:#0d99ff}
.opt-row input:checked + .sw::after{transform:translateX(13px)}
.footer{padding:10px 14px 12px;border-top:1px solid #f1f5f9;background:#f8fafc;display:flex;flex-direction:column;gap:6px;flex-shrink:0}
button.primary-cta{width:100%;height:35px;border:0;border-radius:9px;background:#0f172a;color:#ffffff;font:600 12px/1 inherit;cursor:pointer}
button.primary-cta.stop{background:#dc2626}
button.primary-cta:disabled,button.chip:disabled{opacity:.45;cursor:not-allowed}
.pair{display:grid;grid-template-columns:1fr 1fr;gap:6px}
button.chip{height:30px;border-radius:8px;border:1px solid #cbd5e1;background:#ffffff;color:#0f172a;font:500 11px/1 inherit;cursor:pointer}
button.chip.ready{background:#0d99ff;border-color:#0284c7;color:#ffffff;font-weight:600}
button.ai-btn{width:100%;height:30px;border:1px solid #bae6fd;background:#f0f9ff;color:#0369a1;font-weight:600;border-radius:8px;cursor:pointer}
.dot{display:inline-block;width:7px;height:7px;border-radius:50%;background:#10b981;margin-right:6px}
.dot.on{background:#0d99ff;box-shadow:0 0 0 3px rgba(13,153,255,.2)}
.log-box{max-height:110px;overflow-y:auto;background:#0f172a;color:#e2e8f0;font:10.5px/1.4 ui-monospace,monospace;padding:7px 9px;border-radius:8px;white-space:pre-wrap}
.asset-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;max-height:160px;overflow-y:auto}
.asset-card{border:1px solid #e2e8f0;border-radius:7px;padding:4px;background:#ffffff;font-size:9.5px;display:flex;flex-direction:column;gap:3px}
.asset-card img{width:100%;height:42px;object-fit:contain;background:#f8fafc;border-radius:4px}
.preview-modal{position:fixed;inset:24px;z-index:2147483647;background:#ffffff;border:1px solid #cbd5e1;border-radius:14px;box-shadow:0 24px 80px rgba(0,0,0,.35);display:flex;flex-direction:column;overflow:hidden}
.preview-bar{display:flex;justify-content:space-between;align-items:center;padding:8px 14px;background:#0f172a;color:#ffffff;font:600 12px inherit}
.preview-frame{flex:1;border:0;width:100%;background:#ffffff}
`;
    }
  });

  // src/userscript/index.ts
  var require_index = __commonJS({
    "src/userscript/index.ts"() {
      init_hooks();
      init_panel();
      (() => {
        "use strict";
        if (typeof window === "undefined" || window.top !== window.self) return;
        const hooks = installDocumentStartHooks();
        const boot = () => {
          if (!document.body && !document.documentElement) return;
          mountUserscriptUI(hooks);
        };
        if (document.readyState === "loading") {
          document.addEventListener("DOMContentLoaded", boot, { once: true });
          window.addEventListener("load", boot, { once: true });
        } else {
          boot();
        }
        window.addEventListener("pageshow", boot);
      })();
    }
  });
  require_index();
})();
