import {
  FigmaDeviationItem,
  FigmaExportReport,
  LogCollector,
  StabilizeResult,
} from '../types'
import {
  isFullscreenOverlay,
  normColor,
  normColorsInCss,
  num,
  parseMatrix,
  r2,
  SKIP_TAGS,
  REPLACED_TAGS,
  splitTopLevel,
  SVG_NS,
  tidy,
} from '../utils'

export interface CaptureBuildResult {
  documentNode: Record<string, unknown>
  assetUrls: Set<string>
  fonts: Array<{ family: string; weight: string; style: string }>
  stats: { elements: number; text: number; images: number; svg: number }
  report: FigmaExportReport
}

function resolveRadiusPx(raw: string, bw: number, bh: number): number {
  const s = String(raw || '').trim().split(/\s+/)[0] || '0'
  if (s.endsWith('%')) {
    const pct = parseFloat(s)
    const ref = Math.min(bw || 0, bh || 0)
    return Number.isFinite(pct) && ref > 0 ? Math.max(0, (pct / 100) * ref) : 0
  }
  return Math.max(0, num(s))
}

function applyTextTransform(s: string, tt: string): string {
  if (tt === 'uppercase') return s.toUpperCase()
  if (tt === 'lowercase') return s.toLowerCase()
  if (tt === 'capitalize') return s.replace(/(^|[\s\-_(])(\p{L})/gu, (_, p, c) => p + c.toUpperCase())
  return s
}

function bgLayersOf(cs: CSSStyleDeclaration, urlsOut: Set<string>): Array<Record<string, unknown>> {
  const img = cs.backgroundImage
  if (!img || img === 'none') return []
  const imgs = splitTopLevel(img)
  const sizes = splitTopLevel(cs.backgroundSize)
  const pos = splitTopLevel(cs.backgroundPosition)
  const rep = splitTopLevel(cs.backgroundRepeat)
  return imgs.map((v, i) => {
    const L: Record<string, unknown> = {
      size: sizes[i % sizes.length] || 'auto',
      position: pos[i % pos.length] || '0% 0%',
      repeat: rep[i % rep.length] || 'repeat',
    }
    const urls = [...v.matchAll(/url\(\s*(['"]?)(.*?)\1\s*\)/g)]
    if (urls.length && !/gradient/.test(v)) {
      const picked = urls[urls.length - 1][2]
      L.kind = 'image'
      L.url = picked
      if (!/^data:/.test(picked)) urlsOut.add(picked)
    } else {
      L.kind = 'gradient'
      L.value = normColorsInCss(v, cs.color)
    }
    return L
  })
}

function stackingContextSort<T extends { el: Element | null; node: Record<string, unknown> }>(items: T[]): T[] {
  return items
    .map((item, idx) => {
      if (!item.el) return { item, idx, rank: 0 }
      const cs = getComputedStyle(item.el)
      const positioned = cs.position !== 'static'
      const z = cs.zIndex === 'auto' ? 0 : parseInt(cs.zIndex, 10) || 0
      const hasStacking = positioned || z !== 0 || parseFloat(cs.opacity) < 1 || cs.transform !== 'none'
      const rank = hasStacking ? (z < 0 ? -10000 + z : positioned || z > 0 ? 1000 + z : 1) : 0
      return { item, idx, rank }
    })
    .sort((a, b) => a.rank - b.rank || a.idx - b.idx)
    .map((x) => x.item)
}

function svgOverflowUnion(svg: SVGSVGElement, cs: CSSStyleDeclaration, r: DOMRect): DOMRect | null {
  const ovVisible =
    /visible/i.test(cs.overflowX) ||
    /visible/i.test(cs.overflowY) ||
    /visible/i.test(svg.getAttribute('overflow') || '')
  if (!ovVisible || r.width < 1 || r.height < 1) return null
  let L = r.left
  let T = r.top
  let R = r.right
  let B = r.bottom
  for (const kid of svg.querySelectorAll('path,rect,circle,ellipse,line,polyline,polygon,text,tspan,use,g')) {
    const kr = kid.getBoundingClientRect()
    if (kr.width <= 0 && kr.height <= 0) continue
    L = Math.min(L, kr.left)
    T = Math.min(T, kr.top)
    R = Math.max(R, kr.right)
    B = Math.max(B, kr.bottom)
  }
  if (L >= r.left - 1 && T >= r.top - 1 && R <= r.right + 1 && B <= r.bottom + 1) return null
  L = Math.max(L - 2, r.left - 600)
  T = Math.max(T - 2, r.top - 600)
  R = Math.min(R + 2, r.right + 600)
  B = Math.min(B + 2, r.bottom + 600)
  return new DOMRect(L, T, R - L, B - T)
}

function serializeSvgElement(svg: SVGSVGElement, view: Window, unionRect: DOMRect | null): string {
  const clone = svg.cloneNode(true) as SVGSVGElement
  clone.setAttribute('xmlns', SVG_NS)
  clone.setAttribute('xmlns:xlink', 'http://www.w3.org/1999/xlink')
  const r = svg.getBoundingClientRect()
  let vb = [0, 0, Math.max(1, r.width), Math.max(1, r.height)]
  const rawVb = clone.getAttribute('viewBox')
  if (rawVb) {
    const parts = rawVb.trim().split(/[\s,]+/).map(Number)
    if (parts.length === 4 && parts.every(Number.isFinite) && parts[2] > 0 && parts[3] > 0) vb = parts
  } else {
    try {
      const b = svg.getBBox()
      if (b.width > 0 && b.height > 0) vb = [b.x, b.y, b.width, b.height]
    } catch {
      // ignore
    }
    clone.setAttribute('viewBox', `${vb[0]} ${vb[1]} ${vb[2]} ${vb[3]}`)
  }
  if (unionRect && r.width > 0 && r.height > 0) {
    const sx = vb[2] / r.width
    const sy = vb[3] / r.height
    clone.setAttribute(
      'viewBox',
      `${r2(vb[0] + (unionRect.left - r.left) * sx)} ${r2(vb[1] + (unionRect.top - r.top) * sy)} ${r2(unionRect.width * sx)} ${r2(unionRect.height * sy)}`
    )
    clone.setAttribute('width', String(r2(unionRect.width)))
    clone.setAttribute('height', String(r2(unionRect.height)))
  } else {
    if (!clone.getAttribute('width') || /%/.test(clone.getAttribute('width') || '')) clone.setAttribute('width', String(r2(r.width)))
    if (!clone.getAttribute('height') || /%/.test(clone.getAttribute('height') || '')) clone.setAttribute('height', String(r2(r.height)))
  }
  const rootColor = normColor(view.getComputedStyle(svg).color) || '#000000'
  clone.querySelectorAll('script').forEach((n) => n.remove())
  clone.querySelectorAll('*').forEach((k) => {
    if (k.getAttribute('fill') === 'currentColor') k.setAttribute('fill', rootColor)
    if (k.getAttribute('stroke') === 'currentColor') k.setAttribute('stroke', rootColor)
    for (const a of Array.from(k.attributes)) if (/^on/i.test(a.name)) k.removeAttribute(a.name)
  })
  return new XMLSerializer().serializeToString(clone)
}

/**
 * Part 2: High-accuracy Snapshot & Figma Capture Tree Builder.
 * - Text placed via Range.getClientRects() per line with fixed px line-height/letter-spacing
 * - Fixed/sticky bars extracted into a separate "Fixed overlays" frame
 * - Stacking-context sorted, display:contents & paint-less wrappers flattened
 * - Post-export verification against live DOM rects -> figma-export-report.json
 */
export function buildFigmaCaptureTree(
  stab: StabilizeResult,
  opts: { viewOnly: boolean; log: LogCollector; onProgress?: (pct: number, detail: string) => void }
): CaptureBuildResult {
  const S = stab.dpr || 1
  const P = (v: number) => r2(v * S)
  const assetUrls = new Set<string>()
  const fontKeys = new Set<string>()
  const fixedOverlays: Array<{ el: Element; node: Record<string, unknown> }> = []
  const nodeRectChecks: Array<{ el: Element; docX: number; docY: number; w: number; h: number; nodeIdRef: { id: string }; name: string }> = []
  const warnings: string[] = []
  let closedShadowRoots = 0
  let crossOriginIframes = 0
  let seen = 0
  const MAX_NODES = 60000
  const MAX_DEPTH = 150
  const estTotal = Math.min(MAX_NODES, Math.max(20, document.querySelectorAll('*').length))
  let lastReportedSeen = 0
  const reportDomProgress = () => {
    if (!opts.onProgress || seen - lastReportedSeen < 120) return
    lastReportedSeen = seen
    const ratio = Math.min(1, seen / estTotal)
    opts.onProgress(48 + ratio * 22, `Capturing DOM nodes (${seen.toLocaleString()}/${estTotal.toLocaleString()})…`)
  }

  const bside = (cs: CSSStyleDeclaration, side: string) => {
    const w = num((cs as unknown as Record<string, string>)[`border${side}Width`])
    const st = (cs as unknown as Record<string, string>)[`border${side}Style`]
    return w > 0 && st !== 'none' && st !== 'hidden'
      ? { width: P(w), style: st, color: normColor((cs as unknown as Record<string, string>)[`border${side}Color`]) }
      : null
  }

  const styleOf = (cs: CSSStyleDeclaration, bw: number, bh: number, vScale = 1) => {
    const VS = (v: unknown) => P(num(v) * vScale)
    const fam = cs.fontFamily || 'Inter'
    const z = cs.zIndex === 'auto' ? null : parseInt(cs.zIndex, 10)
    const borders = { top: bside(cs, 'Top'), right: bside(cs, 'Right'), bottom: bside(cs, 'Bottom'), left: bside(cs, 'Left') }
    const bmax = Math.max(0, ...Object.values(borders).map((b) => (b ? b.width : 0)))
    const ow = num(cs.outlineWidth)
    const bgClip = cs.backgroundClip === 'text' || cs.webkitBackgroundClip === 'text' ? 'text' : cs.backgroundClip
    const radii = ['TopLeft', 'TopRight', 'BottomRight', 'BottomLeft'].map((c) =>
      P(resolveRadiusPx((cs as unknown as Record<string, string>)[`border${c}Radius`], bw, bh))
    )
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
      backgroundLayers: bgClip === 'text' ? [] : bgLayersOf(cs, assetUrls),
      backgroundClip: bgClip,
      color: normColor(cs.color),
      fontFamily: fam.split(',')[0].replace(/["']/g, '').trim(),
      fontFamilyStack: fam,
      fontSize: VS(cs.fontSize),
      fontWeight: cs.fontWeight,
      fontStyle: cs.fontStyle,
      lineHeight: cs.lineHeight === 'normal' ? P(num(cs.fontSize) * 1.25 * vScale) : VS(cs.lineHeight),
      textAlign: cs.textAlign,
      letterSpacing: cs.letterSpacing === 'normal' ? 0 : P(num(cs.letterSpacing)),
      borders,
      borderColor: normColor(cs.borderTopColor),
      borderWidth: bmax,
      radii,
      borderRadius: radii[0],
      boxShadow: cs.boxShadow === 'none' ? null : normColorsInCss(cs.boxShadow),
      filter: cs.filter === 'none' ? null : cs.filter,
      backdropFilter:
        (cs.backdropFilter || (cs as unknown as { webkitBackdropFilter?: string }).webkitBackdropFilter || 'none') === 'none'
          ? null
          : cs.backdropFilter || (cs as unknown as { webkitBackdropFilter?: string }).webkitBackdropFilter || null,
      mixBlendMode: cs.mixBlendMode === 'normal' ? null : cs.mixBlendMode,
      clipPath: cs.clipPath === 'none' ? null : cs.clipPath,
      maskImage: (cs.maskImage || cs.webkitMaskImage || 'none') === 'none' ? null : cs.maskImage || cs.webkitMaskImage,
      overflowX: cs.overflowX,
      overflowY: cs.overflowY,
      clip: /hidden|clip|auto|scroll|overlay/.test(cs.overflowX) || /hidden|clip|auto|scroll|overlay/.test(cs.overflowY),
      objectFit: cs.objectFit,
      objectPosition: cs.objectPosition,
      outline: ow > 0 && cs.outlineStyle !== 'none' ? { width: P(ow), style: cs.outlineStyle, color: normColor(cs.outlineColor), offset: P(num(cs.outlineOffset)) } : null,
      opacity: Number(cs.opacity),
    }
  }

  const textStyleOf = (cs: CSSStyleDeclaration) => {
    const fam = cs.fontFamily || 'Inter'
    const tdl = cs.textDecorationLine
    const isClipText = cs.backgroundClip === 'text' || cs.webkitBackgroundClip === 'text'
    const fsPx = num(cs.fontSize)
    return {
      fontFamily: fam.split(',')[0].replace(/["']/g, '').trim(),
      fontFamilyStack: fam,
      fontSize: P(fsPx),
      fontWeight: cs.fontWeight,
      fontStyle: cs.fontStyle,
      lineHeight: cs.lineHeight === 'normal' ? P(fsPx * 1.25) : P(num(cs.lineHeight)),
      letterSpacing: cs.letterSpacing === 'normal' ? 0 : P(num(cs.letterSpacing)),
      wordSpacing: cs.wordSpacing === 'normal' ? 0 : P(num(cs.wordSpacing)),
      textAlign: cs.textAlign,
      textTransform: cs.textTransform,
      verticalAlign: 'top',
      color: normColor(cs.color),
      fill: normColor(cs.webkitTextFillColor),
      backgroundClip: isClipText ? 'text' : cs.backgroundClip,
      backgroundLayers: isClipText ? bgLayersOf(cs, assetUrls) : [],
      textDecoration: tdl && tdl !== 'none' ? { line: tdl, style: cs.textDecorationStyle, color: normColor(cs.textDecorationColor) || normColor(cs.color) } : null,
      textShadow: cs.textShadow === 'none' ? null : normColorsInCss(cs.textShadow),
      whiteSpace: cs.whiteSpace,
      textOverflow: cs.textOverflow,
    }
  }

  function buildTextNode(tn: Text, el: Element, ecs: CSSStyleDeclaration, org: { x: number; y: number }, view: Window): Record<string, unknown>[] {
    const raw = tn.data
    const preserve = /pre/.test(ecs.whiteSpace)
    if (!(preserve ? raw.replace(/\s/g, '') : raw.trim())) return []
    const rg = el.ownerDocument.createRange()
    rg.selectNodeContents(tn)
    const clientRects = rg.getClientRects()
    if (!clientRects.length) return []
    const bb = rg.getBoundingClientRect()
    if (bb.width < 0.1 && bb.height < 0.1) return []

    // Place per line using Range.getClientRects() across word tokens
    const lines: Array<{ text: string; left: number; right: number; top: number; bottom: number; h: number }> = []
    if (raw.length > 6000) {
      lines.push({ text: raw, left: bb.left, right: bb.right, top: bb.top, bottom: bb.bottom, h: bb.height })
    } else {
      const re = /\S+\s*/g
      let m: RegExpExecArray | null
      let cur: { text: string; left: number; right: number; top: number; bottom: number; h: number } | null = null
      while ((m = re.exec(raw))) {
        const core = m[0].replace(/\s+$/, '')
        rg.setStart(tn, m.index)
        rg.setEnd(tn, m.index + core.length)
        const rects = rg.getClientRects()
        const b = rects[0] || rg.getBoundingClientRect()
        if (b.width < 0.01 && b.height < 0.01) continue
        if (cur && Math.abs(b.top - cur.top) < Math.max(2, cur.h * 0.5)) {
          cur.text += m[0]
          cur.right = Math.max(cur.right, b.right)
          cur.left = Math.min(cur.left, b.left)
          cur.top = Math.min(cur.top, b.top)
          cur.bottom = Math.max(cur.bottom, b.bottom)
        } else {
          cur = { text: m[0], left: b.left, right: b.right, top: b.top, bottom: b.bottom, h: b.height }
          lines.push(cur)
        }
      }
    }
    if (!lines.length) return []

    const sx = view.scrollX
    const sy = view.scrollY
    const tt = ecs.textTransform
    const outLines = lines
      .map((l) => ({
        text: applyTextTransform(preserve ? l.text.replace(/\s+$/, '') : tidy(l.text), tt),
        bounds: { x: P(l.left + sx - org.x), y: P(l.top + sy - org.y), width: P(l.right - l.left), height: P(l.bottom - l.top) },
      }))
      .filter((l) => l.text)
    if (!outLines.length) return []

    const st = textStyleOf(ecs)
    fontKeys.add(`${st.fontFamily}|${st.fontWeight}|${st.fontStyle}`)
    const L = Math.min(...lines.map((l) => l.left))
    const T = Math.min(...lines.map((l) => l.top))
    const R = Math.max(...lines.map((l) => l.right))
    const B = Math.max(...lines.map((l) => l.bottom))

    const staggered = outLines.length > 1 && (ecs.display === 'inline' || outLines.some((l) => Math.abs(l.bounds.x - outLines[0].bounds.x) > 4))
    if (staggered) {
      return outLines.map((l) => {
        seen++
    reportDomProgress()
        return {
          id: '',
          type: 'text',
          tag: '#text',
          name: l.text.slice(0, 40),
          bounds: l.bounds,
          text: l.text,
          lines: [l],
          asset: null,
          style: st,
          children: [],
        }
      })
    }
    seen++
    reportDomProgress()
    const full = outLines.map((l) => l.text).join(preserve ? '\n' : ' ')
    return [
      {
        id: '',
        type: 'text',
        tag: '#text',
        name: full.slice(0, 40),
        bounds: { x: P(L + sx - org.x), y: P(T + sy - org.y), width: P(R - L), height: P(B - T) },
        text: full,
        lines: outLines,
        asset: null,
        style: st,
        children: [],
      },
    ]
  }

  function childNodesOf(el: Element): Node[] {
    if (el.tagName === 'SLOT' && (el as HTMLSlotElement).assignedNodes) {
      const a = (el as HTMLSlotElement).assignedNodes({ flatten: true })
      if (a.length) return a
    }
    const sr = (el as HTMLElement).shadowRoot
    if (sr) return Array.from(sr.childNodes)
    if (el.tagName.includes('-') && !sr) closedShadowRoots++
    return Array.from(el.childNodes)
  }

  function isPaintlessWrapper(el: Element, cs: CSSStyleDeclaration, childrenNodes: Array<{ el: Element | null; node: Record<string, unknown> }>): boolean {
    const tag = el.tagName.toLowerCase()
    if (/^(header|nav|section|main|footer|article|aside|button|a|form|input|select|textarea)$/.test(tag)) return false
    if (cs.display === 'contents') return true
    if (childrenNodes.length !== 1) return false
    const hasBg = Boolean(normColor(cs.backgroundColor)) || cs.backgroundImage !== 'none'
    const hasBd = num(cs.borderTopWidth) > 0 || num(cs.borderRightWidth) > 0 || num(cs.borderBottomWidth) > 0 || num(cs.borderLeftWidth) > 0
    return (
      !hasBg &&
      !hasBd &&
      cs.boxShadow === 'none' &&
      cs.position === 'static' &&
      cs.transform === 'none' &&
      cs.filter === 'none' &&
      cs.clipPath === 'none' &&
      cs.overflowX === 'visible' &&
      cs.overflowY === 'visible' &&
      cs.zIndex === 'auto' &&
      parseFloat(cs.opacity) >= 0.999 &&
      !el.id
    )
  }

  function buildEl(el: Element, org: { x: number; y: number }, depth: number, insideFixed: boolean): Array<{ el: Element | null; node: Record<string, unknown> }> {
    if (!el || el.nodeType !== 1) return []
    const tU = el.tagName.toUpperCase()
    if (SKIP_TAGS.has(tU) || el.id === 'cs-host' || isFullscreenOverlay(el)) return []
    if (seen >= MAX_NODES || depth > MAX_DEPTH) return []
    const view = el.ownerDocument.defaultView || window
    const cs = view.getComputedStyle(el)

    // Hidden / opacity:0 / visibility:hidden / display:none -> skipped (unless revealed during scroll warm-up)
    const rawOpacity = parseFloat(cs.opacity) || 0
    const peakOp = stab.peakOpacity.get(el) || 0
    const effectiveOpacity = Math.max(rawOpacity, peakOp)
    if (cs.display === 'none' || cs.visibility !== 'visible' || effectiveOpacity <= 0.005) return []
    if (el.classList && el.classList.contains('sr-only')) return []

    if (cs.display === 'contents' || tU === 'PICTURE') {
      const out: Array<{ el: Element | null; node: Record<string, unknown> }> = []
      for (const n of childNodesOf(el)) {
        if (n.nodeType === 3) {
          for (const tNode of buildTextNode(n as Text, el, cs, org, view)) out.push({ el: null, node: tNode })
        } else if (n.nodeType === 1) {
          out.push(...buildEl(n as Element, org, depth + 1, insideFixed))
        }
      }
      return out
    }

    const tag = el.tagName.toLowerCase()
    const isSvgRoot = el.namespaceURI === SVG_NS && tag === 'svg'
    if (el.namespaceURI === SVG_NS && !isSvgRoot) return []

    const r = el.getBoundingClientRect()
    const isSvgOv = isSvgRoot ? svgOverflowUnion(el as SVGSVGElement, cs, r) : null
    const visRect = isSvgOv || r
    if (opts.viewOnly && (visRect.bottom < -40 || visRect.top > innerHeight + 40 || visRect.right < -40 || visRect.left > stab.layoutWidth + 40)) {
      if (el !== document.body && el !== document.documentElement) return []
    }
    if (visRect.width < 0.5 && visRect.height < 0.5 && !isSvgRoot && !REPLACED_TAGS.has(tag)) return []

    const sx = view.scrollX
    const sy = view.scrollY
    const absX = visRect.left + sx
    const absY = visRect.top + sy
    let bx = absX
    let by = absY
    let bw = visRect.width
    let bh = visRect.height
    let transform: Record<string, unknown> | null = null
    let elScale = 1

    // Bake CSS transform matrix (including rotate(180deg) icons!) into unrotated geometry + rotation
    const m = parseMatrix(cs.transform)
    if (m) {
      const rot = (Math.atan2(m.b, m.a) * 180) / Math.PI
      const msx = Math.hypot(m.a, m.b)
      const msy = Math.hypot(m.c, m.d)
      if (Math.abs(msx - 1) > 0.02 && Math.abs(rot) < 0.5) elScale = msx
      if (Math.abs(rot) >= 0.5) {
        transform = { matrix: cs.transform, rotation: r2(rot), scaleX: r2(msx), scaleY: r2(msy), translateX: P(m.e), translateY: P(m.f) }
        const hEl = el as HTMLElement
        if (typeof hEl.offsetWidth === 'number' && hEl.offsetWidth > 0 && !isSvgOv) {
          bw = hEl.offsetWidth * elScale
          bh = hEl.offsetHeight * elScale
          bx = absX + visRect.width / 2 - bw / 2
          by = absY + visRect.height / 2 - bh / 2
        }
      }
    }

    const isFixedOrSticky = cs.position === 'fixed' && el !== document.body && !insideFixed
    const targetOrg = isFixedOrSticky ? { x: sx, y: sy } : org

    let type = 'container'
    if (isSvgRoot) type = 'svg'
    else if (tag === 'img') type = 'image'
    else if (tag === 'video') type = 'video'
    else if (tag === 'canvas') type = 'canvas'
    else if (tag === 'iframe') type = 'iframe'
    else if (tag === 'input' || tag === 'textarea' || tag === 'select') type = 'input'

    const attrs: Record<string, string> = {}
    for (const a of ['href', 'role', 'type', 'placeholder', 'target', 'title']) {
      const v = el.getAttribute(a)
      if (v) attrs[a] = v.slice(0, 300)
    }

    const nodeStyle = styleOf(cs, bw, bh, elScale)
    nodeStyle.opacity = effectiveOpacity
    if (stab.unblurredEls.has(el)) nodeStyle.filter = null
    const node: Record<string, unknown> = {
      id: '',
      type,
      tag,
      idAttribute: el.id || '',
      className: (typeof (el as HTMLElement).className === 'string' ? (el as HTMLElement).className : '').slice(0, 200),
      name: el.getAttribute('aria-label') || el.getAttribute('alt') || el.getAttribute('title') || el.id || tag,
      bounds: { x: P(bx - targetOrg.x), y: P(by - targetOrg.y), width: P(bw), height: P(bh) },
      text: '',
      asset: null,
      style: nodeStyle,
      transform,
      children: [],
    }
    if (Object.keys(attrs).length) node.attrs = attrs
    if (type === 'input') {
      const inp = el as HTMLInputElement
      const itype = (inp.type || tag).toLowerCase()
      if (itype === 'checkbox' || itype === 'radio' || itype === 'range') {
        node.control = {
          kind: itype,
          checked: Boolean(inp.checked),
          value: inp.value,
          min: inp.min ? Number(inp.min) : 0,
          max: inp.max ? Number(inp.max) : 100,
          accent: normColor(cs.accentColor) || normColor(cs.color) || undefined,
        }
      }
    }
    seen++
    reportDomProgress()

    nodeRectChecks.push({
      el,
      docX: bx,
      docY: by,
      w: bw,
      h: bh,
      nodeIdRef: node as { id: string },
      name: String(node.name),
    })

    const finish = () => {
      if (isFixedOrSticky) {
        fixedOverlays.push({ el, node })
        return []
      }
      return [{ el, node }]
    }

    if (isSvgRoot) {
      try {
        node.asset = { kind: 'svg', markup: serializeSvgElement(el as SVGSVGElement, view, isSvgOv) }
      } catch {
        node.asset = { kind: 'svg', markup: null }
      }
      return finish()
    }
    if (tag === 'img') {
      const img = el as HTMLImageElement
      const src = img.currentSrc || img.src || ''
      node.asset = { kind: 'image', url: src || null, alt: img.alt || '', naturalWidth: img.naturalWidth || 0, naturalHeight: img.naturalHeight || 0 }
      if (src && !/^data:/.test(src)) assetUrls.add(src)
      return finish()
    }
    if (tag === 'canvas') {
      const cv = el as HTMLCanvasElement
      let url: string | null = null
      try {
        url = cv.toDataURL('image/png')
      } catch {
        warnings.push(`Canvas "${node.name}" is tainted and could not be rasterized.`)
      }
      node.asset = { kind: 'image', url, alt: url ? '' : 'canvas (tainted)', naturalWidth: cv.width, naturalHeight: cv.height }
      return finish()
    }
    if (tag === 'video') {
      const v = el as HTMLVideoElement
      let url: string | null = v.poster || null
      if (url) {
        assetUrls.add(url)
      } else if (v.readyState >= 2 && v.videoWidth > 0 && v.videoHeight > 0) {
        try {
          const vc = document.createElement('canvas')
          vc.width = Math.min(1280, v.videoWidth)
          vc.height = Math.min(720, Math.round((vc.width / v.videoWidth) * v.videoHeight))
          const vx = vc.getContext('2d')
          if (vx) {
            vx.drawImage(v, 0, 0, vc.width, vc.height)
            url = vc.toDataURL('image/jpeg', 0.85)
          }
        } catch {
          // cross-origin video tainted canvas; keep null poster
        }
      }
      node.asset = { kind: 'image', url, alt: 'video', naturalWidth: v.videoWidth || 0, naturalHeight: v.videoHeight || 0 }
      return finish()
    }
    if (tag === 'iframe') {
      try {
        const doc = (el as HTMLIFrameElement).contentDocument
        if (doc && doc.body) {
          nodeStyle.clip = true
          node.children = buildEl(doc.body, { x: 0, y: 0 }, depth + 1, isFixedOrSticky || insideFixed).map((x) => x.node)
        }
      } catch {
        crossOriginIframes++
        node.crossOrigin = true
        node.name = `iframe: ${(el as HTMLIFrameElement).src || '(cross-origin)'}`
      }
      return finish()
    }

    const childOrg = { x: bx, y: by }
    const childWrapped: Array<{ el: Element | null; node: Record<string, unknown> }> = []

    // Capture ::before text content when rendered visibly
    const pushPseudoText = (pseudo: '::before' | '::after') => {
      try {
        const pcs = view.getComputedStyle(el, pseudo)
        const rawC = pcs.content || ''
        if (!rawC || rawC === 'none' || rawC === 'normal' || rawC === '""' || rawC === "''" || /^url\(/i.test(rawC)) return
        const unquoted = rawC.replace(/^["']|["']$/g, '').trim()
        if (!unquoted || pcs.display === 'none' || pcs.visibility !== 'visible' || parseFloat(pcs.opacity) <= 0.005) return
        const pst = textStyleOf(pcs)
        const padL = num(cs.paddingLeft)
        const padT = num(cs.paddingTop)
        const pw = Math.max(8, Math.min(bw, num(pcs.width) || unquoted.length * num(pcs.fontSize) * 0.7))
        const ph = Math.max(8, Math.min(bh, num(pcs.height) || num(pcs.fontSize) * 1.3))
        const px = pseudo === '::after' ? Math.max(0, bw - num(cs.paddingRight) - pw) : padL
        seen++
    reportDomProgress()
        childWrapped.push({
          el: null,
          node: {
            id: '',
            type: 'text',
            tag: pseudo,
            name: unquoted.slice(0, 40),
            bounds: { x: P(px), y: P(padT), width: P(pw), height: P(ph) },
            text: applyTextTransform(unquoted, pcs.textTransform),
            lines: [{ text: unquoted, bounds: { x: P(px), y: P(padT), width: P(pw), height: P(ph) } }],
            asset: null,
            style: pst,
            children: [],
          },
        })
      } catch {
        // ignore pseudo-element read error
      }
    }

    pushPseudoText('::before')

    // Capture visible value/placeholder text on <input>/<textarea>/<select>
    if (type === 'input') {
      const inp = el as HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
      let displayTxt = ''
      let isPlaceholder = false
      if (tag === 'select') {
        const sel = el as HTMLSelectElement
        displayTxt = sel.options?.[sel.selectedIndex]?.text || ''
      } else {
        const val = (inp as HTMLInputElement).value || ''
        const ph = inp.getAttribute('placeholder') || ''
        if (val && (inp as HTMLInputElement).type !== 'checkbox' && (inp as HTMLInputElement).type !== 'radio' && (inp as HTMLInputElement).type !== 'range') {
          displayTxt = (inp as HTMLInputElement).type === 'password' ? '•'.repeat(Math.min(12, val.length)) : val
        } else if (ph) {
          displayTxt = ph
          isPlaceholder = true
        }
      }
      if (displayTxt.trim()) {
        const st = textStyleOf(cs)
        if (isPlaceholder) st.color = normColor(cs.color) || '#94a3b8'
        const padL = num(cs.paddingLeft)
        const padT = num(cs.paddingTop)
        const tw = Math.max(8, bw - padL - num(cs.paddingRight))
        const th = Math.max(8, bh - padT - num(cs.paddingBottom))
        seen++
    reportDomProgress()
        childWrapped.push({
          el: null,
          node: {
            id: '',
            type: 'text',
            tag: '#input-text',
            name: displayTxt.slice(0, 40),
            bounds: { x: P(padL), y: P(padT), width: P(tw), height: P(th) },
            text: displayTxt,
            lines: [{ text: displayTxt, bounds: { x: P(padL), y: P(padT), width: P(tw), height: P(th) } }],
            asset: null,
            style: { ...st, ...(isPlaceholder ? { opacity: 0.6 } : {}) },
            children: [],
          },
        })
      }
    }

    for (const n of childNodesOf(el)) {
      if (seen >= MAX_NODES) break
      if (n.nodeType === 3) {
        for (const tNode of buildTextNode(n as Text, el, cs, childOrg, view)) {
          childWrapped.push({ el: null, node: tNode })
        }
      } else if (n.nodeType === 1) {
        childWrapped.push(...buildEl(n as Element, childOrg, depth + 1, isFixedOrSticky || insideFixed))
      }
    }

    pushPseudoText('::after')

    // Flatten paint-less wrappers (when not root & not inside fixed overlay check)
    if (depth > 1 && !isFixedOrSticky && isPaintlessWrapper(el, cs, childWrapped)) {
      // Re-anchor single child to parent's origin
      const only = childWrapped[0]
      const cb = only.node.bounds as { x: number; y: number }
      cb.x = r2(cb.x + P(bx - org.x))
      cb.y = r2(cb.y + P(by - org.y))
      return [only]
    }

    const sortedKids = stackingContextSort(childWrapped)
    node.children = sortedKids.map((x) => x.node)
    return finish()
  }

  const body = document.body
  const bodyChildren = buildEl(body, { x: 0, y: 0 }, 1, false).map((x) => x.node)
  if (fixedOverlays.length > 0) {
    const sortedFixed = stackingContextSort(fixedOverlays)
    bodyChildren.push({
      id: 'fixed-overlays-frame',
      type: 'container',
      tag: 'div',
      name: 'Fixed overlays',
      isFixedOverlayFrame: true,
      bounds: { x: 0, y: 0, width: P(stab.layoutWidth), height: P(stab.viewportHeight) },
      text: '',
      asset: null,
      style: { display: 'block', position: 'fixed', backgroundColor: null, opacity: 1, clip: false },
      children: sortedFixed.map((f) => f.node),
    })
  }

  const bcs = getComputedStyle(body)
  const hcs = getComputedStyle(document.documentElement)
  const rootBgLayers = bgLayersOf(bcs, assetUrls)
  const htmlBgLayers = rootBgLayers.length ? rootBgLayers : bgLayersOf(hcs, assetUrls)
  const documentNode: Record<string, unknown> = {
    id: 'document-root',
    type: 'container',
    tag: 'html',
    name: document.title || 'Website page',
    bounds: { x: 0, y: 0, width: P(stab.layoutWidth), height: P(stab.layoutHeight) },
    text: '',
    asset: null,
    style: {
      display: 'block',
      position: 'static',
      backgroundColor: normColor(bcs.backgroundColor) || normColor(hcs.backgroundColor) || 'rgb(255, 255, 255)',
      backgroundLayers: htmlBgLayers,
      opacity: 1,
      clip: true,
    },
    children: bodyChildren,
  }

  // Assign stable IDs & compute stats
  let seq = 0
  const stats = { elements: 0, text: 0, images: 0, svg: 0 }
  ;(function walkAssign(n: Record<string, unknown>) {
    if (!n.id) n.id = n === documentNode ? 'document-root' : `node-${++seq}`
    stats.elements++
    if (n.type === 'text') stats.text++
    if (n.type === 'image' || n.type === 'video' || n.type === 'canvas') stats.images++
    if (n.type === 'svg') stats.svg++
    for (const c of (n.children as Array<Record<string, unknown>>) || []) walkAssign(c)
  })(documentNode)

  // Post-export verification: compare every captured node rect against live DOM rect
  const deviationsOver1Px: FigmaDeviationItem[] = []
  for (const chk of nodeRectChecks) {
    if (!chk.el.isConnected) continue
    const liveR = chk.el.getBoundingClientRect()
    const liveDocX = liveR.left + window.scrollX
    const liveDocY = liveR.top + window.scrollY
    const dx = r2(chk.docX - liveDocX)
    const dy = r2(chk.docY - liveDocY)
    const dw = r2(chk.w - liveR.width)
    const dh = r2(chk.h - liveR.height)
    if (Math.abs(dx) > 1 || Math.abs(dy) > 1) {
      deviationsOver1Px.push({ nodeId: chk.nodeIdRef.id, name: chk.name, dx, dy, dw, dh })
    }
  }

  // Missing/unloaded font check
  const missingFonts: FigmaExportReport['missingFonts'] = []
  try {
    for (const f of document.fonts) {
      if (f.status !== 'loaded') {
        missingFonts.push({ family: String(f.family).replace(/["']/g, ''), weight: String(f.weight), style: String(f.style), status: f.status })
      }
    }
  } catch {
    // ignore
  }

  const fonts = [...fontKeys].map((s) => {
    const [family, weight, style] = s.split('|')
    return { family, weight, style }
  })

  return {
    documentNode,
    assetUrls,
    fonts,
    stats,
    report: {
      generatedAt: new Date().toISOString(),
      url: location.href,
      layoutWidth: stab.layoutWidth,
      dpr: S,
      scrollbarWidth: stab.scrollbarWidth,
      totalNodes: stats.elements,
      missingFonts: missingFonts.slice(0, 30),
      closedShadowRoots,
      crossOriginIframes,
      deviationsOver1Px: deviationsOver1Px.slice(0, 100),
      warnings,
    },
  }
}
