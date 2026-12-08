import { generateAgentDesignSpec } from '../../websiteCapture/agentSpec'
import { CaptureSectionAnalysis, CaptureSiteAnalysis, SiteCapturePayload } from '../../websiteCapture/types'
import { HookRegistry, StabilizeResult } from '../types'
import { isFullscreenOverlay, normColor, normColorsInCss, num, r2, SKIP_TAGS, stableCssSelector, tidy } from '../utils'

/**
 * Enriches a stabilized capture payload with deep Part A–J analysis
 * and delegates Markdown rendering to src/websiteCapture/agentSpec.ts
 * so both the Tampermonkey script and Figma plugin generate identical specs.
 */
export function buildSiteAnalysisAndSpec(
  payload: SiteCapturePayload,
  hooks: HookRegistry,
  stab: StabilizeResult
): string {
  const analysis = collectDeepSiteAnalysis(payload, hooks, stab)
  payload.analysis = analysis
  return generateAgentDesignSpec(payload)
}

function collectDeepSiteAnalysis(
  payload: SiteCapturePayload,
  hooks: HookRegistry,
  stab: StabilizeResult
): CaptureSiteAnalysis {
  const sx = window.scrollX
  const sy = window.scrollY

  // Frameworks
  const frameworks: string[] = []
  const lib = hooks.libraries
  if (lib.nextjs) frameworks.push('Next.js')
  else if (lib.react) frameworks.push('React')
  if (lib.nuxt) frameworks.push('Nuxt')
  else if (lib.vue) frameworks.push('Vue')
  if (lib.svelte) frameworks.push('Svelte')
  if (lib.astro) frameworks.push('Astro')
  if (lib.angular) frameworks.push('Angular')
  if (lib.webflow) frameworks.push('Webflow')
  if (lib.framer) frameworks.push('Framer')
  if (lib.wordpress) frameworks.push('WordPress')
  if (lib.shopify) frameworks.push('Shopify')
  if (lib.gsapVersion) frameworks.push(`GSAP ${lib.gsapVersion}`)
  if (lib.scrollTrigger) frameworks.push('ScrollTrigger')
  if (lib.lenis) frameworks.push('Lenis')
  if (document.querySelector('canvas')) frameworks.push('HTML5 Canvas')
  if (document.querySelector('svg')) frameworks.push('Inline SVG')
  if (!frameworks.length) frameworks.push('Vanilla HTML/CSS/JS')

  // CSSOM inspection for :root vars, @keyframes, :hover/:focus, @media
  const cssVariables: Record<string, string> = {}
  const keyframes: Array<{ name: string; summary: string }> = []
  const breakpoints: CaptureSiteAnalysis['breakpoints'] = []
  const pseudoRules: Array<{ base: string; pseudo: string; props: Record<string, string> }> = []
  const blockedStylesheets: string[] = []
  const bpMap = new Map<string, { condition: string; ruleCount: number; changes: Array<{ selector: string; properties: Record<string, string> }> }>()
  let totalStylesheets = 0
  let accessibleStylesheets = 0

  const walkCssRule = (rule: CSSRule, mediaCond: string | null) => {
    if (rule.type === 1) {
      const sr = rule as CSSStyleRule
      const sel = sr.selectorText || ''
      if (!mediaCond && /^(:root|html|body)\b/.test(sel)) {
        for (let i = 0; i < sr.style.length; i++) {
          const p = sr.style[i]
          if (p.startsWith('--') && Object.keys(cssVariables).length < 60) {
            cssVariables[p] = sr.style.getPropertyValue(p).trim().slice(0, 120)
          }
        }
      }
      if (/:(hover|focus|focus-visible|active)\b/.test(sel) && pseudoRules.length < 180) {
        const props: Record<string, string> = {}
        for (const p of ['color', 'background-color', 'opacity', 'transform', 'border-color', 'box-shadow']) {
          const v = sr.style.getPropertyValue(p)
          if (v) props[p] = v.trim()
        }
        if (Object.keys(props).length) {
          for (const sub of sel.split(',')) {
            const m = sub.trim().match(/^(.*?):+(hover|focus-visible|focus|active)(.*)$/)
            if (m) pseudoRules.push({ base: m[1].trim() || '*', pseudo: m[2], props })
          }
        }
      }
      if (mediaCond) {
        if (!bpMap.has(mediaCond)) bpMap.set(mediaCond, { condition: mediaCond, ruleCount: 0, changes: [] })
        const bp = bpMap.get(mediaCond)!
        bp.ruleCount++
        const props: Record<string, string> = {}
        for (const p of ['display', 'grid-template-columns', 'flex-direction', 'height', 'font-size', 'padding', 'gap', 'left', 'right']) {
          const v = sr.style.getPropertyValue(p)
          if (v) props[p] = v.trim()
        }
        if (Object.keys(props).length && bp.changes.length < 24) {
          bp.changes.push({ selector: sel.slice(0, 80), properties: props })
        }
      }
    } else if (rule.type === 7) {
      const kf = rule as CSSKeyframesRule
      if (keyframes.length < 40) {
        const steps = Array.from(kf.cssRules).slice(0, 5).map((r) => `${(r as CSSKeyframeRule).keyText}: ${(r as CSSKeyframeRule).style.cssText.slice(0, 80)}`)
        keyframes.push({ name: kf.name, summary: steps.join(' | ') })
      }
    } else if ('cssRules' in rule) {
      const mr = rule as CSSMediaRule
      const nextCond = mr.conditionText ? (mediaCond ? `${mediaCond} and ${mr.conditionText}` : mr.conditionText) : mediaCond
      for (const sub of Array.from(mr.cssRules)) walkCssRule(sub, nextCond)
    }
  }

  for (const sheet of document.styleSheets) {
    totalStylesheets++
    try {
      const rules = sheet.cssRules
      accessibleStylesheets++
      for (const r of Array.from(rules)) walkCssRule(r, null)
    } catch {
      blockedStylesheets.push(sheet.href || '(inline/blocked)')
    }
  }
  breakpoints.push(...bpMap.values())

  // Fonts status
  const fonts: CaptureSiteAnalysis['fonts'] = []
  try {
    for (const f of document.fonts) {
      fonts.push({ family: String(f.family).replace(/["']/g, ''), weight: String(f.weight), style: String(f.style), status: f.status })
    }
  } catch {
    // ignore
  }

  // Discover top-level visual sections in true top-to-bottom order
  const rawSecs: Element[] = []
  const seenSec = new Set<Element>()
  const addSec = (el: Element | null) => {
    if (!el || seenSec.has(el) || el.id === 'cs-host' || SKIP_TAGS.has(el.tagName.toUpperCase()) || isFullscreenOverlay(el)) return
    const cs = getComputedStyle(el)
    if (cs.display === 'none' || cs.visibility === 'hidden') return
    const r = el.getBoundingClientRect()
    if (r.height < 24 || r.width < 100) return
    seenSec.add(el)
    rawSecs.push(el)
  }
  const mainEl = document.body.querySelector(':scope > main') || document.body.querySelector('main')
  for (const ch of Array.from(document.body.children)) {
    if (ch === mainEl) Array.from(ch.children).forEach(addSec)
    else addSec(ch)
  }

  const orderedSecs = rawSecs
    .map((el) => {
      const r = el.getBoundingClientRect()
      const tag = el.tagName.toLowerCase()
      const isTopNav = (tag === 'header' || tag === 'nav' || el.getAttribute('role') === 'banner') && r.top + sy <= 80
      const isFooter = tag === 'footer' || el.getAttribute('role') === 'contentinfo'
      return { el, tag, docY: r2(r.top + sy), isTopNav, isFooter }
    })
    .sort((a, b) => {
      if (a.isTopNav !== b.isTopNav) return a.isTopNav ? -1 : 1
      if (a.isFooter !== b.isFooter) return a.isFooter ? 1 : -1
      return a.docY - b.docY
    })

  const assets: CaptureSiteAnalysis['assets'] = []
  const interactions: CaptureSiteAnalysis['interactions'] = []
  const animations: CaptureSiteAnalysis['animations'] = []

  const sections: CaptureSectionAnalysis[] = orderedSecs.map((item, idx) => {
    const { el, tag } = item
    const cs = getComputedStyle(el)
    const r = el.getBoundingClientRect()
    const docBounds = { x: r2(r.left + sx), y: r2(r.top + sy), width: r2(r.width), height: r2(r.height) }
    const heading = el.querySelector('h1,h2,h3') as HTMLElement | null
    const title = el.getAttribute('aria-label') || (heading ? tidy(heading.innerText || heading.textContent).slice(0, 70) : '') || (item.isTopNav ? 'Top Navigation Bar' : item.isFooter ? 'Footer' : el.id || `Section ${idx + 1}`)
    const slug = (el.id || title).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 28) || `sec-${idx + 1}`
    const sectionId = `sec-${String(idx + 1).padStart(2, '0')}-${slug}`

    // Section assets
    const secAssetIds: string[] = []
    for (const img of el.querySelectorAll('img')) {
      const ir = img.getBoundingClientRect()
      const ics = getComputedStyle(img)
      const aid = `ASSET-${String(assets.length + 1).padStart(2, '0')}`
      secAssetIds.push(aid)
      assets.push({
        assetId: aid,
        kind: 'img',
        url: img.currentSrc || img.getAttribute('src') || '',
        alt: img.alt || '',
        sectionId,
        elementLabel: stableCssSelector(img),
        role: ics.position === 'absolute' && ir.width > 120 ? 'background-visual' : 'foreground-content-image',
        intrinsicSize: img.naturalWidth > 0 ? `${img.naturalWidth}×${img.naturalHeight}px` : 'unknown',
        renderedSize: `${r2(ir.width)}×${r2(ir.height)}px`,
        docBounds: { x: r2(ir.left + sx), y: r2(ir.top + sy), width: r2(ir.width), height: r2(ir.height) },
        parentRelBounds: { x: r2(ir.left - r.left), y: r2(ir.top - r.top), width: r2(ir.width), height: r2(ir.height) },
        objectFit: ics.objectFit,
        objectPosition: ics.objectPosition,
        maskImage: (ics.maskImage || ics.webkitMaskImage || 'none') !== 'none' ? ics.maskImage || ics.webkitMaskImage : undefined,
        mixBlendMode: ics.mixBlendMode !== 'normal' ? ics.mixBlendMode : undefined,
        loadingStatus: img.complete && img.naturalWidth > 0 ? 'loaded' : 'broken',
        confidence: img.complete && img.naturalWidth > 0 ? 'Observed' : 'Unavailable',
      })
    }

    // Section interactions
    const secIntIds: string[] = []
    for (const ctrl of el.querySelectorAll('a,button,[role="button"],[role="tab"],input,select,textarea')) {
      if (ctrl.closest('#cs-host')) continue
      const ccs = getComputedStyle(ctrl)
      if (ccs.display === 'none' || ccs.visibility === 'hidden') continue
      const cr = ctrl.getBoundingClientRect()
      if (cr.width < 2 || cr.height < 2) continue
      const iid = `INT-${String(interactions.length + 1).padStart(2, '0')}`
      secIntIds.push(iid)
      const href = ctrl.getAttribute('href') || undefined
      const hoverHit = pseudoRules
        .filter((pr) => pr.pseudo === 'hover' && (() => { try { return ctrl.matches(pr.base) } catch { return false } })())
        .slice(0, 2)
        .map((pr) => `${pr.base}:hover { ${Object.entries(pr.props).map(([k, v]) => `${k}:${v}`).join('; ')} }`)
        .join(' | ')
      interactions.push({
        id: iid,
        sectionId,
        tag: ctrl.tagName.toLowerCase(),
        role: ctrl.getAttribute('role') || undefined,
        label: (tidy(ctrl.textContent) || ctrl.getAttribute('aria-label') || ctrl.tagName.toLowerCase()).slice(0, 70),
        href,
        docBounds: { x: r2(cr.left + sx), y: r2(cr.top + sy), width: r2(cr.width), height: r2(cr.height) },
        defaultStyle: `bg:${normColor(ccs.backgroundColor) || 'transparent'}, color:${normColor(ccs.color) || 'inherit'}`,
        hoverCss: hoverHit || undefined,
        probedOutcome: href ? `Links to ${href}` : 'Interactive button/control',
        probeStatus: 'Inspected (CSS/DOM)',
      })
    }

    // Element tree summary
    const elementTree: string[] = []
    const emitNode = (nodeEl: Element, parEl: Element, depth: number) => {
      if (elementTree.length >= 110 || depth > 12 || nodeEl.id === 'cs-host' || SKIP_TAGS.has(nodeEl.tagName.toUpperCase())) return
      const ncs = getComputedStyle(nodeEl)
      if (ncs.display === 'none' || ncs.visibility === 'hidden') return
      const nr = nodeEl.getBoundingClientRect()
      const pr = parEl.getBoundingClientRect()
      const pad = '  '.repeat(depth)
      const ownTxt = Array.from(nodeEl.childNodes)
        .filter((n) => n.nodeType === 3 && n.textContent?.trim())
        .map((n) => tidy(n.textContent))
        .join(' ')
      const parts = [`rel:(${r2(nr.left - pr.left)},${r2(nr.top - pr.top)})`, `size:${r2(nr.width)}x${r2(nr.height)}`]
      if (ncs.position !== 'static') parts.push(`pos:${ncs.position}`)
      if (ncs.display !== 'block') parts.push(`display:${ncs.display}`)
      const bg = normColor(ncs.backgroundColor)
      if (bg) parts.push(`bg:${bg}`)
      if (ownTxt) parts.push(`text:${JSON.stringify(ownTxt.slice(0, 100))}`)
      elementTree.push(`${pad}- ${nodeEl.tagName.toLowerCase()}${nodeEl.id ? '#' + nodeEl.id : ''}: { ${parts.join(', ')} }`)
      for (const ch of Array.from(nodeEl.children)) emitNode(ch, nodeEl, depth + 1)
    }
    emitNode(el, el.parentElement || document.body, 0)

    return {
      sectionId,
      order: idx + 1,
      tag,
      domId: el.id || undefined,
      className: (typeof (el as HTMLElement).className === 'string' ? (el as HTMLElement).className : '').slice(0, 140) || undefined,
      title,
      semanticRole: item.isTopNav ? 'navbar' : item.isFooter ? 'footer' : 'content-section',
      docBounds,
      marginTopPx: r2(num(cs.marginTop)),
      marginBottomPx: r2(num(cs.marginBottom)),
      zIndex: cs.zIndex,
      overflow: `${cs.overflowX} / ${cs.overflowY}`,
      background: {
        color: normColor(cs.backgroundColor),
        layers: cs.backgroundImage && cs.backgroundImage !== 'none' ? [normColorsInCss(cs.backgroundImage, cs.color)] : [],
        borderRadius: cs.borderRadius !== '0px' ? cs.borderRadius : undefined,
        boxShadow: cs.boxShadow !== 'none' ? normColorsInCss(cs.boxShadow) : undefined,
      },
      sticky: cs.position === 'sticky' ? {
        selector: stableCssSelector(el),
        position: cs.position,
        topPx: r2(num(cs.top)),
        viewportBounds: { x: r2(r.left), y: r2(r.top), width: r2(r.width), height: r2(r.height) },
        outerTrackHeightPx: docBounds.height,
        trackViewportMultiple: r2(docBounds.height / Math.max(1, stab.viewportHeight)),
        pinnedObserved: true,
        scrollTravelPx: Math.max(0, r2(docBounds.height - stab.viewportHeight)),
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
      confidenceNotes: ['Geometry & styles [Observed]', 'CSSOM rules [Inspected]'],
    }
  })

  // Animations summary from recorded hooks & WAAPI
  for (const tw of hooks.gsapTweens.slice(0, 60)) {
    animations.push({
      id: tw.id,
      target: tw.targetSelector || 'target',
      sectionId: 'document',
      kind: tw.scrollTrigger ? 'scroll-scrubbed' : 'waapi',
      trigger: tw.scrollTrigger ? 'GSAP ScrollTrigger' : 'GSAP Tween',
      initialState: tw.method === 'from' ? JSON.stringify(tw.vars).slice(0, 80) : 'default',
      peakState: JSON.stringify(tw.vars).slice(0, 80),
      finalState: tw.method === 'from' ? 'default' : JSON.stringify(tw.vars).slice(0, 80),
      duration: String(tw.vars.duration ?? '0.5s'),
      delay: String(tw.vars.delay ?? '0s'),
      easing: String(tw.vars.ease ?? 'power1.out'),
      confidence: 'Observed',
    })
  }
  for (const w of stab.waapiSnapshot.slice(0, 40)) {
    animations.push({
      id: w.id,
      target: w.targetSelector,
      sectionId: 'document',
      kind: w.kind === 'css-animation' ? 'css-keyframe' : 'waapi',
      trigger: w.kind,
      initialState: JSON.stringify(w.keyframes[0] || {}).slice(0, 60),
      peakState: `iterations: ${w.timing.iterations}`,
      finalState: JSON.stringify(w.keyframes[w.keyframes.length - 1] || {}).slice(0, 60),
      duration: `${w.timing.duration}ms`,
      delay: `${w.timing.delay}ms`,
      easing: w.timing.easing,
      confidence: 'Observed',
    })
  }

  return {
    scannerVersion: payload.metadata?.scannerVersion || '2.0.0',
    capturedAt: new Date().toISOString(),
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
        'Raster PNG screenshots require external Playwright harness or browser extension captureVisibleTab.',
        ...(blockedStylesheets.length ? [`${blockedStylesheets.length} cross-origin stylesheet(s) blocked CSSOM inspection.`] : []),
      ],
    },
    sections,
    animations,
    interactions,
    assets,
  }
}
