import {
  AnimationExportResult,
  HookRegistry,
  RecordedInteractionEffect,
  StabilizeResult,
} from '../types'
import { sleep, stableCssSelector } from '../utils'

/**
 * Safely probes interactive controls (tabs, accordions, step pills, toggles)
 * without triggering navigation, downloads, or clipboard writes, and records
 * exact class/attribute diffs for script.js reproduction.
 */
export async function recordSafeInteractions(checkCancel?: () => void): Promise<RecordedInteractionEffect[]> {
  const out: RecordedInteractionEffect[] = []
  const origOpen = window.open
  const origScrollTo = window.scrollTo.bind(window)
  const origPushState = history.pushState.bind(history)
  const origReplaceState = history.replaceState.bind(history)
  const origY = window.scrollY
  const beforeHref = location.href

  const candidates = Array.from(
    document.querySelectorAll('[role="tab"],summary,[data-pstep],[data-sstep],[data-browser],[aria-controls]')
  ).filter((el) => {
    if (el.closest('#cs-host') || el.closest('a[href]') || el.closest('form') || el.tagName === 'A' || el.getAttribute('role') === 'link') {
      return false
    }
    const cs = getComputedStyle(el)
    if (cs.display === 'none' || cs.visibility === 'hidden') return false
    const txt = `${el.textContent || ''} ${el.id || ''}`
    if (/install|download|copy|open|delete|remove|submit|pay|buy|checkout|login|sign|logout|reset|clear|scan|stop|close|dismiss/i.test(txt)) {
      return false
    }
    return true
  })

  for (const el of candidates.slice(0, 12)) {
    checkCancel?.()
    if (location.href !== beforeHref) break
    const trigSel = stableCssSelector(el)
    if (!trigSel) continue
    const prevActive = el.parentElement
      ? Array.from(el.parentElement.children).find((c) => c.classList.contains('active') || c.getAttribute('aria-selected') === 'true')
      : null

    const attrChanges: RecordedInteractionEffect['attrChanges'] = []
    const classAdded = new Set<string>()
    const classRemoved = new Set<string>()
    let targetSel = trigSel

    const mo = new MutationObserver((muts) => {
      for (const m of muts) {
        if (!(m.target instanceof Element) || m.target.id === 'cs-host' || m.target.closest('#cs-host')) continue
        if (m.attributeName === 'class') {
          const oldCls = (m.oldValue || '').split(/\s+/).filter(Boolean)
          const newCls = (typeof (m.target as HTMLElement).className === 'string' ? (m.target as HTMLElement).className : '')
            .split(/\s+/)
            .filter(Boolean)
          newCls.filter((c) => !oldCls.includes(c)).forEach((c) => classAdded.add(c))
          oldCls.filter((c) => !newCls.includes(c)).forEach((c) => classRemoved.add(c))
          targetSel = stableCssSelector(m.target) || targetSel
        } else if (m.attributeName) {
          attrChanges.push({
            name: m.attributeName,
            from: m.oldValue,
            to: m.target.getAttribute(m.attributeName),
          })
          targetSel = stableCssSelector(m.target) || targetSel
        }
      }
    })

    try {
      window.open = () => null
      window.scrollTo = (() => {}) as typeof window.scrollTo
      history.pushState = (() => {}) as typeof history.pushState
      history.replaceState = (() => {}) as typeof history.replaceState
      if (document.body) {
        mo.observe(document.body, {
          subtree: true,
          attributes: true,
          attributeOldValue: true,
          attributeFilter: ['class', 'aria-selected', 'aria-expanded', 'hidden', 'data-state'],
        })
      }
      ;(el as HTMLElement).click()
      await sleep(25)
    } catch {
      // ignore click error
    } finally {
      mo.disconnect()
      window.open = origOpen
      window.scrollTo = origScrollTo
      history.pushState = origPushState
      history.replaceState = origReplaceState
    }

    if (classAdded.size || classRemoved.size || attrChanges.length) {
      out.push({
        id: `INT-${out.length + 1}`,
        triggerSelector: trigSel,
        eventType: 'click',
        targetSelector: targetSel,
        classAdded: [...classAdded],
        classRemoved: [...classRemoved],
        attrChanges: attrChanges.slice(0, 6),
      })
    }

    try {
      if (prevActive && prevActive !== el) (prevActive as HTMLElement).click()
      origScrollTo({ left: 0, top: origY, behavior: 'instant' as ScrollBehavior })
    } catch {
      // ignore restore failure
    }
  }

  // Probe interactive cards/boxes/buttons for JS-driven hover animations & hover-revealed images
  const hoverCandidates = Array.from(
    document.querySelectorAll('[data-hover],[class*="card"],[class*="box"],[class*="tile"],article,a,button')
  ).filter((el) => {
    if (el.closest('#cs-host') || el.id === 'cs-host') return false
    const cs = getComputedStyle(el)
    if (cs.display === 'none' || cs.visibility === 'hidden') return false
    const r = el.getBoundingClientRect()
    return r.width >= 24 && r.height >= 24
  })

  for (const el of hoverCandidates.slice(0, 16)) {
    checkCancel?.()
    const trigSel = stableCssSelector(el)
    if (!trigSel) continue
    const attrChanges: RecordedInteractionEffect['attrChanges'] = []
    const classAdded = new Set<string>()
    const classRemoved = new Set<string>()
    const revealedAssets = new Set<string>()
    let targetSel = trigSel

    const mo = new MutationObserver((muts) => {
      for (const m of muts) {
        if (!(m.target instanceof Element) || m.target.id === 'cs-host' || m.target.closest('#cs-host')) continue
        if (m.attributeName === 'class') {
          const oldCls = (m.oldValue || '').split(/\s+/).filter(Boolean)
          const newCls = (typeof (m.target as HTMLElement).className === 'string' ? (m.target as HTMLElement).className : '')
            .split(/\s+/)
            .filter(Boolean)
          newCls.filter((c) => !oldCls.includes(c)).forEach((c) => classAdded.add(c))
          oldCls.filter((c) => !newCls.includes(c)).forEach((c) => classRemoved.add(c))
          targetSel = stableCssSelector(m.target) || targetSel
        } else if (m.attributeName) {
          const val = m.target.getAttribute(m.attributeName)
          attrChanges.push({ name: m.attributeName, from: m.oldValue, to: val })
          targetSel = stableCssSelector(m.target) || targetSel
          if (m.attributeName === 'src' && val && !val.startsWith('data:')) revealedAssets.add(val)
        }
      }
    })

    try {
      if (document.body) {
        mo.observe(document.body, {
          subtree: true,
          attributes: true,
          attributeOldValue: true,
          attributeFilter: ['class', 'style', 'src', 'data-state', 'aria-expanded'],
        })
      }
      el.dispatchEvent(new PointerEvent('pointerenter', { bubbles: false }))
      el.dispatchEvent(new MouseEvent('mouseenter', { bubbles: false }))
      el.dispatchEvent(new MouseEvent('mouseover', { bubbles: true }))
      await sleep(50)
      for (const img of el.querySelectorAll('img[src]')) {
        const s = (img as HTMLImageElement).currentSrc || img.getAttribute('src') || ''
        if (s && !s.startsWith('data:')) revealedAssets.add(s)
      }
    } catch {
      // ignore hover probe error
    } finally {
      mo.disconnect()
      try {
        el.dispatchEvent(new MouseEvent('mouseleave', { bubbles: false, clientX: -9999, clientY: -9999 }))
        el.dispatchEvent(new MouseEvent('mouseout', { bubbles: true, clientX: -9999, clientY: -9999 }))
        el.dispatchEvent(new PointerEvent('pointerleave', { bubbles: false, clientX: -9999, clientY: -9999 }))
      } catch {
        // ignore leave error
      }
    }

    if (classAdded.size || classRemoved.size || attrChanges.length) {
      out.push({
        id: `HOV-${out.length + 1}`,
        triggerSelector: trigSel,
        eventType: 'hover',
        targetSelector: targetSel,
        classAdded: [...classAdded],
        classRemoved: [...classRemoved],
        attrChanges: attrChanges.slice(0, 6),
        revealedAssetUrls: revealedAssets.size ? [...revealedAssets] : undefined,
      })
    }
  }

  return out
}

/**
 * Part 3.4: Produces animations.json (source of truth) and standalone script.js
 * reproducing GSAP/ScrollTrigger, Lenis, WAAPI, CSS transitions, IntersectionObserver
 * reveals, safe interactions, and approximated scroll-scrub tracks.
 */
export function buildAnimationsExport(
  hooks: HookRegistry,
  stab: StabilizeResult,
  interactions: RecordedInteractionEffect[],
  opts: { mode: 'static' | 'live'; minify: boolean }
): AnimationExportResult {
  const canvases = Array.from(document.querySelectorAll('canvas')).filter((c) => !c.closest('#cs-host')).length
  const payload = {
    generatedAt: new Date().toISOString(),
    url: location.href,
    layoutWidth: stab.layoutWidth,
    layoutHeight: stab.layoutHeight,
    libraries: hooks.libraries,
    gsap: {
      version: hooks.libraries.gsapVersion,
      plugins: hooks.libraries.gsapPlugins,
      timelines: hooks.gsapTimelines,
      tweens: hooks.gsapTweens,
      scrollTriggers: hooks.scrollTriggers,
    },
    waapi: stab.waapiSnapshot,
    transitions: hooks.transitions,
    intersectionReveals: hooks.intersectionReveals,
    sampledApproximations: stab.sampledTracks,
    interactions,
    canvasesFlagged: canvases,
  }

  const animationsJson = JSON.stringify(payload, null, 2)

  // Generate clean standalone script.js
  const lines: string[] = [
    '/* Generated by Component Shelf — Recorded Animation & Interaction Runtime */',
    '(() => {',
    '  "use strict";',
    '  const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;',
  ]

  // 1. GSAP / ScrollTrigger loader + timeline-aware replay (when detected)
  if (hooks.gsapTweens.length > 0 || hooks.scrollTriggers.length > 0) {
    const ver = hooks.libraries.gsapVersion || '3.12.5'
    lines.push(
      `  const initGsapReplay = () => {`,
      `    if (!window.gsap || reduced) return;`,
      `    if (window.ScrollTrigger) window.gsap.registerPlugin(window.ScrollTrigger);`,
      `    const timelines = {};`
    )
    for (const tl of hooks.gsapTimelines.slice(0, 80)) {
      lines.push(`    try { timelines[${JSON.stringify(tl.id)}] = window.gsap.timeline(${JSON.stringify(tl.vars || {})}); } catch (_) {}`)
    }
    for (const tw of hooks.gsapTweens.slice(0, 400)) {
      if (!tw.targetSelector) continue
      const vars = { ...tw.vars }
      if (tw.scrollTrigger) vars.scrollTrigger = tw.scrollTrigger
      const runner = tw.timelineId ? `(timelines[${JSON.stringify(tw.timelineId)}] || window.gsap)` : 'window.gsap'
      const posArg = tw.timelineId && tw.position !== undefined ? `, ${JSON.stringify(tw.position)}` : ''
      if (tw.method === 'fromTo' && vars.from && vars.to) {
        lines.push(`    try { ${runner}.fromTo(${JSON.stringify(tw.targetSelector)}, ${JSON.stringify(vars.from)}, ${JSON.stringify(vars.to)}${posArg}); } catch (_) {}`)
      } else {
        const m = tw.method === 'from' || tw.method === 'set' ? tw.method : 'to'
        lines.push(`    try { ${runner}.${m}(${JSON.stringify(tw.targetSelector)}, ${JSON.stringify(vars)}${posArg}); } catch (_) {}`)
      }
    }
    for (const st of hooks.scrollTriggers.slice(0, 150)) {
      lines.push(`    try { if (window.ScrollTrigger) window.ScrollTrigger.create(${JSON.stringify(st.config)}); } catch (_) {}`)
    }
    lines.push('  };')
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
    )
  }

  // 2. Lenis smooth scroll
  if (hooks.libraries.lenis && opts.mode === 'static') {
    lines.push(
      '  if (!reduced && !window.Lenis) {',
      '    const ls = document.createElement("script");',
      '    ls.src = "https://cdn.jsdelivr.net/npm/lenis@1.1.13/dist/lenis.min.js";',
      '    ls.onload = () => { try { const l = new window.Lenis(); const raf = (t) => { l.raf(t); requestAnimationFrame(raf); }; requestAnimationFrame(raf); } catch (_) {} };',
      '    document.head.appendChild(ls);',
      '  }'
    )
  }

  // 3. IntersectionObserver reveals (restore initial before-state offscreen so reveals replay on scroll)
  const ioWithAfter = hooks.intersectionReveals.filter((io) => io.after && io.targetSelector)
  if (ioWithAfter.length > 0) {
    lines.push(`  const ioItems = ${JSON.stringify(ioWithAfter.slice(0, 200))};`)
    lines.push(
      '  if ("IntersectionObserver" in window && !reduced) {',
      '    for (const item of ioItems) {',
      '      const el = document.querySelector(item.targetSelector);',
      '      if (!el) continue;',
      '      const r = el.getBoundingClientRect();',
      '      const inInitialView = r.top < window.innerHeight && r.bottom > 0;',
      '      if (!inInitialView && item.before) {',
      '        if (item.before.className && item.before.className !== item.after.className) el.className = item.before.className;',
      '        if (item.before.opacity !== undefined && item.before.opacity !== item.after.opacity) el.style.opacity = item.before.opacity;',
      '        if (item.before.transform && item.before.transform !== item.after.transform) el.style.transform = item.before.transform;',
      '      }',
      '      const obs = new IntersectionObserver((entries) => {',
      '        for (const e of entries) {',
      '          if (e.isIntersecting && item.after) {',
      '            if (item.after.className) el.className = item.after.className;',
      '            if (item.after.opacity) el.style.opacity = item.after.opacity;',
      '            if (item.after.transform && item.after.transform !== "none") el.style.transform = item.after.transform;',
      '            obs.unobserve(el);',
      '          }',
      '        }',
      '      }, { threshold: item.threshold || 0, rootMargin: item.rootMargin || "0px" });',
      '      obs.observe(el);',
      '    }',
      '  }'
    )
  }

  // 4. WAAPI playback for standalone non-CSS animations
  const pureWaapi = stab.waapiSnapshot.filter((w) => w.kind === 'waapi' && w.keyframes.length >= 2 && w.targetSelector)
  if (pureWaapi.length > 0) {
    lines.push(`  const waapiList = ${JSON.stringify(pureWaapi.slice(0, 120))};`)
    lines.push(
      '  if (!reduced) {',
      '    for (const w of waapiList) {',
      '      try {',
      '        const el = document.querySelector(w.targetSelector);',
      '        if (el && el.animate) el.animate(w.keyframes, { duration: Number(w.timing.duration) || 300, delay: w.timing.delay || 0, easing: w.timing.easing || "ease", iterations: w.timing.iterations === "Infinity" ? Infinity : (Number(w.timing.iterations) || 1), fill: w.timing.fill || "none", direction: w.timing.direction || "normal" });',
      '      } catch (_) {}',
      '    }',
      '  }'
    )
  }

  // 5. Smoothly interpolated scroll-scrubbed approximations for elements not handled by GSAP
  const gsapTargets = new Set(hooks.gsapTweens.map((t) => t.targetSelector).filter(Boolean))
  const nonGsapTracks = stab.sampledTracks.filter((tr) => tr.targetSelector && !gsapTargets.has(tr.targetSelector))
  if (nonGsapTracks.length > 0) {
    lines.push(`  const scrollTracks = ${JSON.stringify(nonGsapTracks.slice(0, 180))};`)
    lines.push(
      '  if (!reduced && scrollTracks.length) {',
      '    const lerp = (a, b, t) => a + (b - a) * t;',
      '    const lerpUnit = (a, b, t) => {',
      '      const na = parseFloat(a), nb = parseFloat(b);',
      '      if (!Number.isFinite(na) || !Number.isFinite(nb)) return t >= 0.5 ? b : a;',
      '      const u = (String(a).match(/[a-z%]+$/i) || ["px"])[0];',
      '      return Number(lerp(na, nb, t).toFixed(2)) + u;',
      '    };',
      '    const lerpBlur = (a, b, t) => {',
      '      const ma = String(a || "").match(/blur\\(([\\d.]+)px\\)/i);',
      '      const mb = String(b || "").match(/blur\\(([\\d.]+)px\\)/i);',
      '      if (!ma && !mb) return t >= 0.5 ? b : a;',
      '      const va = ma ? parseFloat(ma[1]) : 0, vb = mb ? parseFloat(mb[1]) : 0;',
      '      return `blur(${Number(lerp(va, vb, t).toFixed(2))}px)`;',
      '    };',
      '    const applyTracks = () => {',
      '      const y = window.scrollY;',
      '      for (const tr of scrollTracks) {',
      '        const el = document.querySelector(tr.targetSelector);',
      '        if (!el || !tr.points.length) continue;',
      '        let p0 = tr.points[0], p1 = tr.points[tr.points.length - 1];',
      '        if (y <= p0.t) { p1 = p0; }',
      '        else if (y >= p1.t) { p0 = p1; }',
      '        else {',
      '          for (let i = 0; i < tr.points.length - 1; i++) {',
      '            if (y >= tr.points[i].t && y <= tr.points[i + 1].t) { p0 = tr.points[i]; p1 = tr.points[i + 1]; break; }',
      '          }',
      '        }',
      '        const span = Math.max(1, p1.t - p0.t);',
      '        const ratio = p0 === p1 ? 0 : Math.max(0, Math.min(1, (y - p0.t) / span));',
      '        if (p0.opacity !== undefined && p1.opacity !== undefined) el.style.opacity = String(Number(lerp(p0.opacity, p1.opacity, ratio).toFixed(3)));',
      '        if (p0.filter || p1.filter) el.style.filter = lerpBlur(p0.filter || "blur(0px)", p1.filter || "blur(0px)", ratio);',
      '        if (p0.width && p1.width && p0.width !== p1.width) el.style.width = lerpUnit(p0.width, p1.width, ratio);',
      '        if (p0.height && p1.height && p0.height !== p1.height) el.style.height = lerpUnit(p0.height, p1.height, ratio);',
      '        const chosen = ratio >= 0.5 ? p1 : p0;',
      '        if (chosen.transform && chosen.transform !== "none") el.style.transform = chosen.transform;',
      '        if (chosen.clipPath) el.style.clipPath = chosen.clipPath;',
      '        if (chosen.borderRadius) el.style.borderRadius = chosen.borderRadius;',
      '        if (chosen.cssVars) { for (const [k, v] of Object.entries(chosen.cssVars)) el.style.setProperty(k, v); }',
      '      }',
      '    };',
      '    applyTracks();',
      '    window.addEventListener("scroll", () => requestAnimationFrame(applyTracks), { passive: true });',
      '  }'
    )
  }

  // 6. Recorded interaction handlers (click & hover)
  if (interactions.length > 0) {
    lines.push(`  const interactions = ${JSON.stringify(interactions)};`)
    lines.push(
      '  for (const it of interactions) {',
      '    const trig = document.querySelector(it.triggerSelector);',
      '    const tgt = document.querySelector(it.targetSelector);',
      '    if (!trig || !tgt) continue;',
      '    if (it.eventType === "hover") {',
      '      trig.addEventListener("mouseenter", () => {',
      '        for (const c of it.classRemoved || []) tgt.classList.remove(c);',
      '        for (const c of it.classAdded || []) tgt.classList.add(c);',
      '        for (const a of it.attrChanges || []) { if (a.to === null) tgt.removeAttribute(a.name); else tgt.setAttribute(a.name, a.to); }',
      '      });',
      '      trig.addEventListener("mouseleave", () => {',
      '        for (const c of it.classAdded || []) tgt.classList.remove(c);',
      '        for (const c of it.classRemoved || []) tgt.classList.add(c);',
      '        for (const a of it.attrChanges || []) { if (a.from === null) tgt.removeAttribute(a.name); else tgt.setAttribute(a.name, a.from); }',
      '      });',
      '    } else {',
      '      trig.addEventListener(it.eventType || "click", () => {',
      '        for (const c of it.classRemoved || []) tgt.classList.remove(c);',
      '        for (const c of it.classAdded || []) tgt.classList.add(c);',
      '        for (const a of it.attrChanges || []) { if (a.to === null) tgt.removeAttribute(a.name); else tgt.setAttribute(a.name, a.to); }',
      '      });',
      '    }',
      '  }'
    )
  }

  lines.push('})();')

  let scriptJs = lines.join('\n')
  if (opts.minify) {
    scriptJs = scriptJs.replace(/^\s+/gm, '').replace(/\n+/g, '\n')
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
      canvases: canvases,
    },
  }
}
