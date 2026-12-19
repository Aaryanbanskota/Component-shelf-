import {
  HookRegistry,
  ProgressReporter,
  RecordedWaapiAnimation,
  SampledScrollTrack,
  StabilizeResult,
  WarmupSpeed,
} from '../types'
import { CancelError, isFullscreenOverlay, num, r2, sleep, stableCssSelector, waitRaf2 } from '../utils'
import { detectRuntimeLibraries } from '../capture/hooks'

declare const unsafeWindow: Window | undefined

/**
 * Wait until fonts are loaded, images are decoded, resource network activity
 * is quiet for 800ms (with a bounded ceiling), and at least 2 rAFs have painted.
 */
async function waitForReadiness(checkCancel: () => void, progress: ProgressReporter): Promise<void> {
  progress(2, 'Stabilizing', 'Checking preloaders & blocking overlays…')

  // Wait briefly for fullscreen preloaders if actively animating away
  const preDeadline = performance.now() + 2400
  while (performance.now() < preDeadline) {
    checkCancel()
    let blocking = false
    for (const el of document.querySelectorAll('div,section,aside')) {
      if (el.id === 'cs-host') continue
      const cs = getComputedStyle(el)
      if (cs.position !== 'fixed' || cs.display === 'none' || parseFloat(cs.opacity) < 0.05) continue
      const r = el.getBoundingClientRect()
      if (r.width >= innerWidth * 0.85 && r.height >= innerHeight * 0.85 && (parseInt(cs.zIndex, 10) || 0) >= 50 && cs.pointerEvents !== 'none') {
        blocking = true
        break
      }
    }
    if (!blocking) break
    await sleep(120)
  }

  // Trigger eager image loading
  document.querySelectorAll('img[loading="lazy"],iframe[loading="lazy"]').forEach((n) => {
    ;(n as HTMLImageElement).loading = 'eager'
  })
  document.querySelectorAll('img[data-src],img[data-lazy-src]').forEach((el) => {
    const img = el as HTMLImageElement
    if (!img.currentSrc && !img.getAttribute('src')) {
      img.src = img.dataset.src || img.dataset.lazySrc || ''
    }
  })
  document.querySelectorAll('source[data-srcset]').forEach((el) => {
    const s = el as HTMLSourceElement
    if (!s.getAttribute('srcset') && s.dataset.srcset) s.srcset = s.dataset.srcset
  })

  progress(4, 'Stabilizing', 'Waiting for web fonts…')
  try {
    await Promise.race([document.fonts.ready, sleep(2500)])
  } catch {
    // ignore font API failure
  }

  const allImgs = Array.from(document.images)
  let decodedCount = 0
  progress(5, 'Stabilizing', allImgs.length ? `Decoding ${allImgs.length} image(s)…` : 'No images to decode…')
  await Promise.all(
    allImgs.map(async (img) => {
      if (!img.complete) {
        await Promise.race([
          new Promise<void>((res) => {
            img.addEventListener('load', () => res(), { once: true })
            img.addEventListener('error', () => res(), { once: true })
          }),
          sleep(2800),
        ])
      }
      if (img.complete && img.naturalWidth > 0 && img.decode) {
        try {
          await Promise.race([img.decode(), sleep(600)])
        } catch {
          // ignore decode error
        }
      }
      decodedCount++
      if (allImgs.length > 0 && (decodedCount % 4 === 0 || decodedCount === allImgs.length)) {
        progress(5 + (decodedCount / allImgs.length) * 5, 'Stabilizing', `Decoded ${decodedCount}/${allImgs.length} image(s)…`)
      }
    })
  )

  progress(10, 'Stabilizing', 'Waiting for network activity to settle…')

  // Network idle: wait until PerformanceObserver sees 800ms quiet (max 3.2s ceiling)
  await new Promise<void>((resolve) => {
    let lastResourceAt = performance.now()
    let obs: PerformanceObserver | null = null
    const start = performance.now()
    try {
      if (typeof PerformanceObserver !== 'undefined') {
        obs = new PerformanceObserver((list) => {
          for (const entry of list.getEntries()) {
            if (!/\.(?:m3u8|mpd|ts|m4s|mp4|webm|mov)(?:[?#]|$)/i.test(entry.name || '')) {
              lastResourceAt = performance.now()
              break
            }
          }
        })
        obs.observe({ entryTypes: ['resource'] })
      }
    } catch {
      // ignore unsupported observer
    }
    const tick = () => {
      const now = performance.now()
      if (now - start >= 3200 || now - lastResourceAt >= 800) {
        try {
          obs?.disconnect()
        } catch {
          // ignore
        }
        resolve()
        return
      }
      setTimeout(tick, 100)
    }
    setTimeout(tick, 200)
  })

  await waitRaf2()
}

function stopSmoothScrollEngines(): () => void {
  const w = (typeof unsafeWindow !== 'undefined' && unsafeWindow ? unsafeWindow : window) as unknown as Record<string, unknown>
  const restorers: Array<() => void> = []
  try {
    const lenis = (w.lenis || w.__lenis) as { stop?: () => void; start?: () => void } | undefined
    if (lenis && typeof lenis.stop === 'function') {
      lenis.stop()
      restorers.push(() => {
        try {
          lenis.start?.()
        } catch {
          // ignore
        }
      })
    }
  } catch {
    // ignore
  }
  try {
    const loco = (w.locoScroll || w.locomotive) as { stop?: () => void; start?: () => void } | undefined
    if (loco && typeof loco.stop === 'function') {
      loco.stop()
      restorers.push(() => {
        try {
          loco.start?.()
        } catch {
          // ignore
        }
      })
    }
  } catch {
    // ignore
  }
  return () => restorers.forEach((fn) => fn())
}

/**
 * Waits for finite running animations/transitions inside or near the current
 * viewport (and overall document when finalPass=true) so slow animations are
 * not cut off by fast scroll steps.
 */
async function waitForActiveAnimations(
  maxWaitMs: number,
  checkCancel: () => void,
  finalPass = false
): Promise<void> {
  if (maxWaitMs <= 0 || typeof document.getAnimations !== 'function') return
  const deadline = performance.now() + maxWaitMs
  while (performance.now() < deadline) {
    checkCancel()
    let hasRunningFinite = false
    try {
      for (const a of document.getAnimations()) {
        if (a.playState !== 'running') continue
        const eff = a.effect as KeyframeEffect | null
        const tgt = eff?.target
        if (!tgt || !(tgt instanceof Element) || tgt.id === 'cs-host' || tgt.closest('#cs-host')) continue
        const timing = eff?.getComputedTiming?.()
        if (!timing || timing.iterations === Infinity) continue
        if (!finalPass) {
          const r = tgt.getBoundingClientRect()
          if (r.bottom < -120 || r.top > window.innerHeight + 120) continue
        }
        hasRunningFinite = true
        break
      }
    } catch {
      break
    }
    if (!hasRunningFinite) break
    await sleep(60)
  }
}

function simplifyPointsRdp(
  pts: SampledScrollTrack['points'],
  epsilon = 2
): SampledScrollTrack['points'] {
  if (pts.length <= 2) return pts
  const isChanged = (a: SampledScrollTrack['points'][0], b: SampledScrollTrack['points'][0]) =>
    Math.abs((a.opacity ?? 1) - (b.opacity ?? 1)) > 0.03 ||
    a.transform !== b.transform ||
    a.clipPath !== b.clipPath ||
    a.filter !== b.filter ||
    a.width !== b.width ||
    a.height !== b.height ||
    a.borderRadius !== b.borderRadius ||
    a.backgroundColor !== b.backgroundColor ||
    JSON.stringify(a.cssVars || {}) !== JSON.stringify(b.cssVars || {})

  const out: SampledScrollTrack['points'] = [pts[0]]
  for (let i = 1; i < pts.length - 1; i++) {
    if (isChanged(pts[i], out[out.length - 1]) || pts[i].t - out[out.length - 1].t >= epsilon * 150) {
      out.push(pts[i])
    }
  }
  out.push(pts[pts.length - 1])
  return out
}

/**
 * Part 1: Full stabilization pipeline shared by Snapshot, Figma, AI Spec, and Export as Code.
 */
export async function stabilizePage(
  hooks: HookRegistry,
  opts: {
    doScroll: boolean
    warmupSpeed: WarmupSpeed
    sampleUnknownAnimations: boolean
    checkCancel: () => void
    progress: ProgressReporter
  }
): Promise<StabilizeResult> {
  const { doScroll, warmupSpeed, sampleUnknownAnimations, checkCancel, progress } = opts
  const origScrollX = window.scrollX
  const origScrollY = window.scrollY
  const htmlEl = document.documentElement
  const bodyEl = document.body
  const origHtmlScrollBehavior = htmlEl.style.scrollBehavior
  const origBodyScrollBehavior = bodyEl ? bodyEl.style.scrollBehavior : ''
  htmlEl.style.scrollBehavior = 'auto'
  if (bodyEl) bodyEl.style.scrollBehavior = 'auto'

  detectRuntimeLibraries(hooks)
  await waitForReadiness(checkCancel, progress)

  const restoreSmooth = stopSmoothScrollEngines()
  const revealedEls = new WeakSet<Element>()
  const unblurredEls = new WeakSet<Element>()
  const peakOpacity = new WeakMap<Element, number>()
  const sampledTracks: SampledScrollTrack[] = []
  const restoredFns: Array<() => void> = []
  let hoveredCleared = 0

  const markVisible = () => {
    for (const el of document.querySelectorAll(
      'div,section,article,main,header,footer,aside,nav,h1,h2,h3,h4,p,span,li,a,button,img,svg,circle,path,polyline,rect,[data-aos],[style*="opacity"],[style*="blur"]'
    )) {
      if (el.id === 'cs-host' || isFullscreenOverlay(el)) continue
      const r = el.getBoundingClientRect()
      if (r.height > 1 && r.bottom > 0 && r.top < innerHeight) {
        const cs = getComputedStyle(el)
        const op = parseFloat(cs.opacity)
        if (Number.isFinite(op)) {
          const prev = peakOpacity.get(el) || 0
          if (op > prev) peakOpacity.set(el, op)
          if (op >= 0.45) revealedEls.add(el)
        }
        if (!cs.filter || cs.filter === 'none') unblurredEls.add(el)
      }
    }
  }

  // Track candidates for unknown JS scroll-driven animations when GSAP isn't handling them
  const trackCandidates: Array<{
    el: Element
    selector: string
    points: SampledScrollTrack['points']
  }> = []

  if (sampleUnknownAnimations) {
    for (const el of document.querySelectorAll(
      'section,article,header,nav,div,img,svg,h1,h2,h3,p,a,button,[data-aos],[data-scroll],[data-framer-appear-id]'
    )) {
      if (el.id === 'cs-host' || el.closest('#cs-host') || isFullscreenOverlay(el)) continue
      const cs = getComputedStyle(el)
      const hasTransition = cs.transitionDuration && cs.transitionDuration !== '0s'
      const cls = typeof (el as HTMLElement).className === 'string' ? (el as HTMLElement).className : ''
      const animHint = /fade|blur|reveal|expand|scale|zoom|card|box|hero|parallax|sticky/i.test(cls)
      if (
        (cs.willChange && cs.willChange !== 'auto') ||
        el.hasAttribute('style') ||
        parseFloat(cs.opacity) < 0.99 ||
        cs.transform !== 'none' ||
        cs.filter !== 'none' ||
        cs.clipPath !== 'none' ||
        hasTransition ||
        animHint ||
        el.tagName === 'SECTION' ||
        el.tagName === 'ARTICLE'
      ) {
        if (trackCandidates.length < 320) {
          trackCandidates.push({ el, selector: stableCssSelector(el), points: [] })
        }
      }
    }
  }

  const sampleCandidates = (scrollY: number) => {
    for (const tc of trackCandidates) {
      if (!tc.el.isConnected) continue
      const cs = getComputedStyle(tc.el)
      const hStyle = (tc.el as HTMLElement).style
      const cssVars: Record<string, string> = {}
      if (hStyle) {
        for (let i = 0; i < hStyle.length; i++) {
          const prop = hStyle[i]
          if (prop.startsWith('--')) cssVars[prop] = hStyle.getPropertyValue(prop).trim()
        }
      }
      tc.points.push({
        t: Math.round(scrollY),
        opacity: r2(parseFloat(cs.opacity)),
        transform: cs.transform,
        clipPath: cs.clipPath === 'none' ? undefined : cs.clipPath,
        filter: cs.filter === 'none' ? undefined : cs.filter,
        width: cs.width,
        height: cs.height,
        borderRadius: cs.borderRadius === '0px' ? undefined : cs.borderRadius,
        backgroundColor: cs.backgroundColor,
        cssVars: Object.keys(cssVars).length ? cssVars : undefined,
      })
    }
  }

  // Warm-up scroll top -> bottom in animation-aware steps -> settle -> return to y=0
  if (doScroll) {
    const se = document.scrollingElement || htmlEl
    const stepRatio = warmupSpeed === 'thorough' ? 0.3 : warmupSpeed === 'fast' ? 0.85 : 0.5
    const stepWait = warmupSpeed === 'thorough' ? 200 : warmupSpeed === 'fast' ? 55 : 130
    const stepSettleMs = warmupSpeed === 'thorough' ? 2000 : warmupSpeed === 'fast' ? 180 : 850
    const maxY = () => Math.max(0, se.scrollHeight - window.innerHeight)

    window.scrollTo({ left: origScrollX, top: 0, behavior: 'instant' as ScrollBehavior })
    await waitRaf2()
    await waitForActiveAnimations(stepSettleMs, checkCancel)
    markVisible()
    sampleCandidates(0)

    let y = 0
    for (let i = 0; i < 400; i++) {
      checkCancel()
      const mY = maxY()
      if (i > 0 && y >= mY - 1) break
      y = Math.min(y + Math.max(100, Math.floor(window.innerHeight * stepRatio)), mY)
      progress(
        12 + Math.min(28, Math.round((y / Math.max(1, mY)) * 28)),
        'Warming up page',
        `Scrolling & settling animations (${Math.round((y / Math.max(1, mY)) * 100)}%)…`
      )
      window.scrollTo({ left: origScrollX, top: y, behavior: 'instant' as ScrollBehavior })
      try {
        window.dispatchEvent(new Event('scroll'))
      } catch {
        // ignore
      }
      await waitRaf2()
      await sleep(stepWait)
      await waitForActiveAnimations(stepSettleMs, checkCancel)
      markVisible()
      sampleCandidates(y)
      if (y >= mY - 1 && maxY() <= mY + 1) break
    }

    // Final settle pass before returning to top so slow transitions & lazy images complete cleanly
    progress(41, 'Settling animations', 'Waiting for remaining animations & lazy images…')
    await waitForActiveAnimations(warmupSpeed === 'thorough' ? 3000 : warmupSpeed === 'fast' ? 300 : 1400, checkCancel, true)
    await Promise.all(
      Array.from(document.images)
        .filter((img) => !img.complete)
        .map((img) =>
          Promise.race([
            new Promise<void>((res) => {
              img.addEventListener('load', () => res(), { once: true })
              img.addEventListener('error', () => res(), { once: true })
            }),
            sleep(2400),
          ])
        )
    )
    markVisible()

    progress(43, 'Stabilizing', 'Returning to top & freezing resting state…')
    window.scrollTo({ left: 0, top: 0, behavior: 'instant' as ScrollBehavior })
    try {
      window.dispatchEvent(new Event('scroll'))
    } catch {
      // ignore
    }
    await waitRaf2()
    await sleep(140)
  } else {
    progress(28, 'Settling animations', 'Settling viewport animations…')
    await waitForActiveAnimations(warmupSpeed === 'thorough' ? 1500 : warmupSpeed === 'fast' ? 200 : 750, checkCancel)
    markVisible()
    progress(43, 'Stabilizing', 'Snapshotting active animations…')
  }

  for (const tc of trackCandidates) {
    if (tc.points.length < 2) continue
    const first = tc.points[0]
    const varied = tc.points.some(
      (p) =>
        Math.abs((p.opacity ?? 1) - (first.opacity ?? 1)) > 0.03 ||
        p.transform !== first.transform ||
        p.clipPath !== first.clipPath ||
        p.filter !== first.filter ||
        p.width !== first.width ||
        p.height !== first.height ||
        p.borderRadius !== first.borderRadius ||
        p.backgroundColor !== first.backgroundColor ||
        JSON.stringify(p.cssVars || {}) !== JSON.stringify(first.cssVars || {})
    )
    if (varied) {
      sampledTracks.push({
        targetSelector: tc.selector,
        kind: 'scroll',
        approximated: true,
        points: simplifyPointsRdp(tc.points),
      })
    }
  }

  // Clear hover states so hover transforms aren't baked into resting geometry
  try {
    const hovered = Array.from(document.querySelectorAll(':hover')).filter((el) => !el.closest('#cs-host'))
    hoveredCleared = hovered.length
    for (const el of hovered) {
      try {
        el.dispatchEvent(new MouseEvent('mouseleave', { bubbles: false, clientX: -9999, clientY: -9999 }))
        el.dispatchEvent(new MouseEvent('mouseout', { bubbles: true, clientX: -9999, clientY: -9999 }))
      } catch {
        // ignore
      }
    }
    window.dispatchEvent(new PointerEvent('pointermove', { clientX: -9999, clientY: -9999, bubbles: true }))
  } catch {
    // ignore
  }

  // Snapshot WAAPI / CSS animations BEFORE finishing them
  const waapiSnapshot: RecordedWaapiAnimation[] = []
  const pausedAnims: Animation[] = []
  try {
    for (let pass = 0; pass < 4; pass++) {
      const anims = document.getAnimations()
      let anyRunning = false
      for (const a of anims) {
        const eff = a.effect as KeyframeEffect | null
        const tgt = eff?.target
        if (!tgt || !(tgt instanceof Element) || tgt.id === 'cs-host' || tgt.closest('#cs-host')) continue
        if (pass === 0 && eff && typeof eff.getKeyframes === 'function') {
          const t = eff.getComputedTiming()
          const animName = (a as CSSAnimation).animationName || a.id || ''
          const kfs = eff.getKeyframes().map((kf) => {
            const clean: Record<string, unknown> = {}
            for (const [k, v] of Object.entries(kf)) {
              if (k === 'computedOffset' || k === 'composite' || v === undefined) continue
              clean[k] = v
            }
            return clean
          })
          waapiSnapshot.push({
            id: `WAAPI-${waapiSnapshot.length + 1}`,
            targetSelector: stableCssSelector(tgt),
            animationName: animName,
            kind: animName ? 'css-animation' : 'waapi',
            keyframes: kfs,
            timing: {
              duration: typeof t.duration === 'number' ? t.duration : String(t.duration || 0),
              delay: num(t.delay),
              easing: String((eff.getTiming && eff.getTiming().easing) || 'linear'),
              iterations: t.iterations === Infinity ? 'Infinity' : num(t.iterations || 1),
              fill: String(t.fill || 'none'),
              direction: String(t.direction || 'normal'),
            },
          })
        }
        if (a.playState === 'running') {
          anyRunning = true
          try {
            const t = eff?.getComputedTiming()
            if (t && t.iterations !== Infinity) {
              a.finish()
            } else {
              a.pause()
              pausedAnims.push(a)
            }
          } catch {
            try {
              a.pause()
              pausedAnims.push(a)
            } catch {
              // ignore
            }
          }
        }
      }
      if (!anyRunning) break
    }
  } catch {
    // ignore WAAPI error
  }

  // Pause GSAP globalTimeline AFTER timelines have been recorded
  try {
    const w = (typeof unsafeWindow !== 'undefined' && unsafeWindow ? unsafeWindow : window) as unknown as Record<string, unknown>
    const gsapObj = w.gsap as { globalTimeline?: { pause?: () => void; play?: () => void; paused?: () => boolean } } | undefined
    if (gsapObj?.globalTimeline && typeof gsapObj.globalTimeline.pause === 'function') {
      const wasPaused = gsapObj.globalTimeline.paused ? gsapObj.globalTimeline.paused() : false
      if (!wasPaused) {
        gsapObj.globalTimeline.pause()
        restoredFns.push(() => {
          try {
            gsapObj.globalTimeline?.play?.()
          } catch {
            // ignore
          }
        })
      }
    }
  } catch {
    // ignore
  }

  await waitRaf2()

  const scrollbarWidth = Math.max(0, window.innerWidth - htmlEl.clientWidth)
  const layoutWidth = htmlEl.clientWidth || window.innerWidth
  const layoutHeight = Math.max(htmlEl.scrollHeight, bodyEl?.scrollHeight || 0, htmlEl.offsetHeight, bodyEl?.offsetHeight || 0)

  const restore = () => {
    restoredFns.forEach((f) => {
      try {
        f()
      } catch {
        // ignore
      }
    })
    pausedAnims.forEach((a) => {
      try {
        a.play()
      } catch {
        // ignore
      }
    })
    restoreSmooth()
    window.scrollTo({ left: origScrollX, top: origScrollY, behavior: 'instant' as ScrollBehavior })
    htmlEl.style.scrollBehavior = origHtmlScrollBehavior
    if (bodyEl) bodyEl.style.scrollBehavior = origBodyScrollBehavior
  }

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
    restore,
  }
}
