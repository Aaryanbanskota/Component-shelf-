import { DetectedLibraries, HookRegistry, RecordedGsapTween, RecordedIntersectionReveal } from '../types'
import { stableCssSelector } from '../utils'

declare const unsafeWindow: Window | undefined

const HOOK_KEY = '__csHookRegistry__'

function resolveTargetSelector(target: unknown): string {
  if (!target) return ''
  if (typeof target === 'string') return target
  if (target instanceof Element) return stableCssSelector(target)
  if (Array.isArray(target) && target.length > 0) {
    return target.map((t) => resolveTargetSelector(t)).filter(Boolean).slice(0, 6).join(', ')
  }
  if (typeof (target as NodeList).length === 'number') {
    const arr = Array.from(target as ArrayLike<unknown>)
    return arr.map((t) => resolveTargetSelector(t)).filter(Boolean).slice(0, 6).join(', ')
  }
  return ''
}

function sanitizeVars(vars: unknown, targetEl?: Element | null): Record<string, unknown> {
  if (!vars || typeof vars !== 'object') return {}
  const out: Record<string, unknown> = {}
  for (const [k, v] of Object.entries(vars as Record<string, unknown>)) {
    if (k === 'scrollTrigger' || k === 'onComplete' || k === 'onStart' || k === 'onUpdate' || k === 'onReverseComplete') continue
    if (typeof v === 'function') {
      try {
        out[k] = (v as (i: number, t: unknown) => unknown)(0, targetEl || null)
      } catch {
        out[k] = '[function]'
      }
    } else if (typeof v === 'number' || typeof v === 'string' || typeof v === 'boolean') {
      out[k] = v
    } else if (Array.isArray(v)) {
      out[k] = v.slice(0, 8)
    }
  }
  return out
}

function sanitizeScrollTrigger(st: unknown): Record<string, unknown> | null {
  if (!st) return null
  if (typeof st === 'string') return { trigger: st }
  if (st instanceof Element) return { trigger: stableCssSelector(st) }
  if (typeof st !== 'object') return null
  const obj = st as Record<string, unknown>
  const out: Record<string, unknown> = {}
  const keys = ['start', 'end', 'scrub', 'pin', 'pinSpacing', 'toggleActions', 'snap', 'toggleClass', 'anticipatePin', 'invalidateOnRefresh']
  if (obj.trigger) out.trigger = resolveTargetSelector(obj.trigger)
  if (obj.endTrigger) out.endTrigger = resolveTargetSelector(obj.endTrigger)
  if (obj.pinnedContainer) out.pinnedContainer = resolveTargetSelector(obj.pinnedContainer)
  for (const k of keys) {
    const val = obj[k]
    if (val === undefined || val === null) continue
    if (typeof val === 'function') {
      try {
        out[k] = (val as () => unknown)()
      } catch {
        out[k] = '[function]'
      }
    } else {
      out[k] = val
    }
  }
  out.markers = false
  return out
}

function wrapGsapInstance(gsapObj: Record<string, unknown>, reg: HookRegistry): void {
  if (!gsapObj || gsapObj.__csWrapped) return
  gsapObj.__csWrapped = true
  let seq = 0

  const firstEl = (t: unknown): Element | null => {
    if (t instanceof Element) return t
    if (typeof t === 'string') {
      try {
        return document.querySelector(t)
      } catch {
        return null
      }
    }
    return null
  }

  const wrapTweenMethod = (method: 'to' | 'from' | 'fromTo' | 'set', container: Record<string, unknown>, tlId?: string) => {
    const orig = container[method]
    if (typeof orig !== 'function' || (orig as { __csWrapped?: boolean }).__csWrapped) return
    const wrapped = function (this: unknown, ...args: unknown[]) {
      try {
        const target = args[0]
        const vars = method === 'fromTo' ? args[2] : args[1]
        const pos = tlId ? (method === 'fromTo' ? args[3] : args[2]) : undefined
        const el = firstEl(target)
        const rec: RecordedGsapTween = {
          id: `GSAP-${++seq}`,
          method,
          targetSelector: resolveTargetSelector(target),
          vars: sanitizeVars(vars, el),
          timelineId: tlId,
          position: typeof pos === 'string' || typeof pos === 'number' ? pos : undefined,
          scrollTrigger: vars && typeof vars === 'object' ? sanitizeScrollTrigger((vars as Record<string, unknown>).scrollTrigger) : null,
          timestamp: performance.now(),
        }
        if (method === 'fromTo' && args[1] && typeof args[1] === 'object') {
          rec.vars = { from: sanitizeVars(args[1], el), to: rec.vars }
        }
        reg.gsapTweens.push(rec)
      } catch (e) {
        reg.errors.push(`GSAP hook ${method}: ${String(e)}`)
      }
      return (orig as (...a: unknown[]) => unknown).apply(this, args)
    }
    ;(wrapped as { __csWrapped?: boolean }).__csWrapped = true
    container[method] = wrapped
  }

  wrapTweenMethod('to', gsapObj)
  wrapTweenMethod('from', gsapObj)
  wrapTweenMethod('fromTo', gsapObj)
  wrapTweenMethod('set', gsapObj)

  const origTimeline = gsapObj.timeline
  if (typeof origTimeline === 'function') {
    gsapObj.timeline = function (this: unknown, vars?: unknown) {
      const tl = (origTimeline as (v?: unknown) => Record<string, unknown>).apply(this, [vars])
      const tlId = `TL-${reg.gsapTimelines.length + 1}`
      try {
        const vObj = vars && typeof vars === 'object' ? (vars as Record<string, unknown>) : {}
        const cleanVars = sanitizeVars(vObj)
        if (vObj.scrollTrigger) cleanVars.scrollTrigger = sanitizeScrollTrigger(vObj.scrollTrigger)
        reg.gsapTimelines.push({ id: tlId, vars: cleanVars })
        wrapTweenMethod('to', tl, tlId)
        wrapTweenMethod('from', tl, tlId)
        wrapTweenMethod('fromTo', tl, tlId)
        wrapTweenMethod('set', tl, tlId)
      } catch (e) {
        reg.errors.push(`GSAP timeline hook: ${String(e)}`)
      }
      return tl
    }
  }
}

function wrapScrollTriggerInstance(stObj: Record<string, unknown>, reg: HookRegistry): void {
  if (!stObj || stObj.__csWrapped) return
  stObj.__csWrapped = true
  const origCreate = stObj.create
  if (typeof origCreate === 'function') {
    stObj.create = function (this: unknown, cfg: unknown) {
      try {
        const clean = sanitizeScrollTrigger(cfg)
        if (clean) {
          reg.scrollTriggers.push({
            id: `ST-${reg.scrollTriggers.length + 1}`,
            method: 'create',
            triggerSelector: String(clean.trigger || ''),
            config: clean,
            timestamp: performance.now(),
          })
        }
      } catch (e) {
        reg.errors.push(`ScrollTrigger.create hook: ${String(e)}`)
      }
      return (origCreate as (c: unknown) => unknown).apply(this, [cfg])
    }
  }
  const origBatch = stObj.batch
  if (typeof origBatch === 'function') {
    stObj.batch = function (this: unknown, targets: unknown, cfg: unknown) {
      try {
        reg.scrollTriggers.push({
          id: `ST-BATCH-${reg.scrollTriggers.length + 1}`,
          method: 'batch',
          triggerSelector: resolveTargetSelector(targets),
          config: sanitizeScrollTrigger(cfg) || {},
          timestamp: performance.now(),
        })
      } catch (e) {
        reg.errors.push(`ScrollTrigger.batch hook: ${String(e)}`)
      }
      return (origBatch as (t: unknown, c: unknown) => unknown).apply(this, [targets, cfg])
    }
  }
}

function installGlobalPropertyTrap(win: Window, prop: 'gsap' | 'ScrollTrigger', onSet: (val: Record<string, unknown>) => void): void {
  const w = win as unknown as Record<string, unknown>
  if (w[prop] && typeof w[prop] === 'object') {
    onSet(w[prop] as Record<string, unknown>)
    return
  }
  let internalVal: unknown = undefined
  try {
    const desc = Object.getOwnPropertyDescriptor(w, prop)
    if (desc && !desc.configurable) return
    Object.defineProperty(w, prop, {
      configurable: true,
      enumerable: true,
      get() {
        return internalVal
      },
      set(v: unknown) {
        internalVal = v
        if (v && typeof v === 'object') onSet(v as Record<string, unknown>)
      },
    })
  } catch {
    // non-configurable global
  }
}

/**
 * Installs document-start hooks for WebGL preserveDrawingBuffer, GSAP,
 * ScrollTrigger, IntersectionObserver, and CSS transition events.
 */
export function installDocumentStartHooks(): HookRegistry {
  const pageWin = typeof unsafeWindow !== 'undefined' && unsafeWindow ? unsafeWindow : window
  const sharedHost = pageWin as unknown as Record<string, unknown>
  if (sharedHost[HOOK_KEY]) return sharedHost[HOOK_KEY] as HookRegistry

  const reg: HookRegistry = {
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
      shopify: false,
    },
    errors: [],
  }
  sharedHost[HOOK_KEY] = reg

  // 1. WebGL preserveDrawingBuffer hook
  for (const w of new Set([window, pageWin])) {
    try {
      const proto = (w as unknown as { HTMLCanvasElement?: typeof HTMLCanvasElement }).HTMLCanvasElement?.prototype
      if (proto && !(proto as unknown as { __csPatched?: boolean }).__csPatched) {
        const origGetCtx = proto.getContext
        proto.getContext = function (this: HTMLCanvasElement, type: string, attrs?: Record<string, unknown>) {
          if (type === 'webgl' || type === 'webgl2' || type === 'experimental-webgl') {
            attrs = Object.assign({}, attrs || {}, { preserveDrawingBuffer: true })
          }
          return origGetCtx.call(this, type as '2d', attrs as CanvasRenderingContext2DSettings)
        } as typeof proto.getContext
        ;(proto as unknown as { __csPatched?: boolean }).__csPatched = true
      }
    } catch {
      // ignore sandboxed prototype
    }
  }

  // 2. GSAP & ScrollTrigger traps
  for (const w of new Set([window, pageWin])) {
    installGlobalPropertyTrap(w, 'gsap', (g) => {
      wrapGsapInstance(g, reg)
      if (typeof g.version === 'string') reg.libraries.gsapVersion = g.version
    })
    installGlobalPropertyTrap(w, 'ScrollTrigger', (st) => {
      reg.libraries.scrollTrigger = true
      wrapScrollTriggerInstance(st, reg)
    })
  }

  // 3. IntersectionObserver wrapper to record scroll-reveal patterns
  try {
    const OrigIO = (pageWin as unknown as { IntersectionObserver?: typeof IntersectionObserver }).IntersectionObserver
    if (OrigIO && !(OrigIO as unknown as { __csWrapped?: boolean }).__csWrapped) {
      const wrappedIO = function (
        this: IntersectionObserver,
        callback: IntersectionObserverCallback,
        options?: IntersectionObserverInit
      ) {
        const snapMap = new WeakMap<Element, RecordedIntersectionReveal>()
        const wrappedCb: IntersectionObserverCallback = (entries, obs) => {
          for (const entry of entries) {
            if (entry.isIntersecting && entry.target instanceof Element) {
              const rec = snapMap.get(entry.target)
              if (rec && !rec.after) {
                const captureAfter = () => {
                  try {
                    const cs = getComputedStyle(entry.target)
                    rec.after = {
                      className: typeof (entry.target as HTMLElement).className === 'string' ? (entry.target as HTMLElement).className : '',
                      style: entry.target.getAttribute('style') || '',
                      opacity: cs.opacity,
                      transform: cs.transform,
                    }
                  } catch {
                    // ignore disconnected element
                  }
                }
                requestAnimationFrame(() => {
                  captureAfter()
                  setTimeout(captureAfter, 450)
                })
              }
            }
          }
          return callback(entries, obs)
        }
        const instance = new OrigIO(wrappedCb, options)
        const origObserve = instance.observe.bind(instance)
        instance.observe = (target: Element) => {
          try {
            if (target && target.nodeType === 1 && target.id !== 'cs-host' && reg.intersectionReveals.length < 300) {
              const cs = getComputedStyle(target)
              const rec: RecordedIntersectionReveal = {
                id: `IO-${reg.intersectionReveals.length + 1}`,
                targetSelector: stableCssSelector(target),
                threshold: options?.threshold ?? 0,
                rootMargin: options?.rootMargin ?? '0px',
                before: {
                  className: typeof (target as HTMLElement).className === 'string' ? (target as HTMLElement).className : '',
                  style: target.getAttribute('style') || '',
                  opacity: cs.opacity,
                  transform: cs.transform,
                },
              }
              snapMap.set(target, rec)
              reg.intersectionReveals.push(rec)
            }
          } catch {
            // ignore
          }
          return origObserve(target)
        }
        return instance
      }
      wrappedIO.prototype = OrigIO.prototype
      ;(wrappedIO as unknown as { __csWrapped?: boolean }).__csWrapped = true
      ;(pageWin as unknown as { IntersectionObserver: unknown }).IntersectionObserver = wrappedIO
    }
  } catch {
    // ignore non-writable IO
  }

  // 4. CSS Transition listeners
  try {
    const startValues = new WeakMap<Element, Map<string, string>>()
    pageWin.addEventListener(
      'transitionrun',
      (ev: Event) => {
        const tev = ev as TransitionEvent
        const tgt = tev.target
        if (!(tgt instanceof Element) || tgt.id === 'cs-host' || tgt.closest('#cs-host')) return
        let m = startValues.get(tgt)
        if (!m) {
          m = new Map()
          startValues.set(tgt, m)
        }
        try {
          m.set(tev.propertyName, getComputedStyle(tgt).getPropertyValue(tev.propertyName))
        } catch {
          // ignore
        }
      },
      true
    )
    pageWin.addEventListener(
      'transitionend',
      (ev: Event) => {
        const tev = ev as TransitionEvent
        const tgt = tev.target
        if (!(tgt instanceof Element) || tgt.id === 'cs-host' || tgt.closest('#cs-host')) return
        if (reg.transitions.length >= 250) return
        try {
          const cs = getComputedStyle(tgt)
          const fromValue = startValues.get(tgt)?.get(tev.propertyName) || ''
          const toValue = cs.getPropertyValue(tev.propertyName)
          reg.transitions.push({
            id: `TR-${reg.transitions.length + 1}`,
            targetSelector: stableCssSelector(tgt),
            property: tev.propertyName,
            duration: cs.transitionDuration,
            timingFunction: cs.transitionTimingFunction,
            delay: cs.transitionDelay,
            fromValue,
            toValue,
          })
        } catch {
          // ignore
        }
      },
      true
    )
  } catch {
    // ignore
  }

  return reg
}

/** Refreshes detected runtime libraries & frameworks once DOM has rendered */
export function detectRuntimeLibraries(reg: HookRegistry): DetectedLibraries {
  const w = (typeof unsafeWindow !== 'undefined' && unsafeWindow ? unsafeWindow : window) as unknown as Record<string, unknown>
  const lib = reg.libraries
  const gsapObj = w.gsap as Record<string, unknown> | undefined
  if (gsapObj) {
    wrapGsapInstance(gsapObj, reg)
    if (typeof gsapObj.version === 'string') lib.gsapVersion = gsapObj.version
    const plugins = gsapObj.plugins as Record<string, unknown> | undefined
    if (plugins && typeof plugins === 'object') {
      lib.gsapPlugins = Object.keys(plugins).filter((k) => Boolean(plugins[k]))
    }
  }
  const stObj = w.ScrollTrigger as Record<string, unknown> | undefined
  if (stObj) {
    lib.scrollTrigger = true
    wrapScrollTriggerInstance(stObj, reg)
  }
  lib.lenis = Boolean(w.Lenis || document.documentElement.classList.contains('lenis') || document.querySelector('.lenis'))
  lib.locomotive = Boolean(w.LocomotiveScroll || document.querySelector('[data-scroll-container]'))
  lib.framerMotion = Boolean(document.querySelector('[data-framer-appear-id],[data-framer-component-type]') || w.Motion)
  lib.framer = Boolean(document.querySelector('[data-framer-hydrate-v2],[data-framer-name],meta[name="generator"][content*="Framer"]'))
  lib.webflow = Boolean(w.Webflow || document.documentElement.hasAttribute('data-wf-domain') || document.documentElement.hasAttribute('data-wf-page'))
  lib.webflowIx2 = Boolean(w.Webflow && typeof (w.Webflow as { require?: (s: string) => unknown }).require === 'function')
  lib.reactSpring = Boolean(w.ReactSpring)
  lib.animeJs = Boolean(w.anime)
  lib.threeJs = Boolean(w.THREE)
  lib.lottie = Boolean(w.lottie || w.bodymovin || document.querySelector('lottie-player,dotlottie-player'))
  lib.swiper = Boolean(w.Swiper || document.querySelector('.swiper,.swiper-container'))
  lib.splide = Boolean(w.Splide || document.querySelector('.splide'))
  lib.slick = Boolean(document.querySelector('.slick-slider'))
  lib.embla = Boolean(document.querySelector('[class*="embla"]'))
  lib.nextjs = Boolean(w.__NEXT_DATA__ || document.getElementById('__next'))
  lib.react = lib.nextjs || Boolean(document.querySelector('[data-reactroot]') || Object.keys(document.body || {}).some((k) => k.startsWith('__react')))
  lib.nuxt = Boolean(w.__NUXT__ || document.getElementById('__nuxt'))
  lib.vue = lib.nuxt || Boolean(w.__VUE__ || document.querySelector('[data-v-app]') || Array.from(document.querySelectorAll('*')).slice(0, 80).some((el) => Array.from(el.attributes).some((a) => a.name.startsWith('data-v-'))))
  lib.svelte = Boolean(document.querySelector('[class*="svelte-"]'))
  lib.astro = Boolean(document.querySelector('astro-island,[data-astro-cid-]') || document.querySelector('meta[name="generator"][content*="Astro"]'))
  lib.angular = Boolean(w.ng || document.querySelector('[ng-version]'))
  lib.wordpress = Boolean(document.querySelector('link[href*="wp-content"],script[src*="wp-content"],meta[name="generator"][content*="WordPress"]'))
  lib.shopify = Boolean(w.Shopify || document.querySelector('script[src*="cdn.shopify.com"],link[href*="cdn.shopify.com"]'))
  return lib
}
