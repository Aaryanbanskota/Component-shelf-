import { parseCssColor } from './styleMappers'
import { CaptureNode, SiteCapturePayload } from './types'

function rgbToHex(r: number, g: number, b: number): string {
  const toHex = (v: number) => Math.max(0, Math.min(255, Math.round(v * 255))).toString(16).padStart(2, '0')
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`
}

function normalizeToHexOrCss(raw?: string | null): string | null {
  if (!raw || typeof raw !== 'string') return null
  const c = parseCssColor(raw)
  if (!c || c.a <= 0.01) return null
  if (c.a >= 0.99) return rgbToHex(c.r, c.g, c.b)
  return `rgba(${Math.round(c.r * 255)}, ${Math.round(c.g * 255)}, ${Math.round(c.b * 255)}, ${Number(c.a.toFixed(2))})`
}

function addCount(map: Map<string, number>, key: string | null | undefined, weight = 1): void {
  if (!key) return
  const clean = key.trim()
  if (!clean) return
  map.set(clean, (map.get(clean) || 0) + weight)
}

function topEntries(map: Map<string, number>, limit = 10): Array<{ value: string; count: number }> {
  return [...map.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, limit)
    .map(([value, count]) => ({ value, count }))
}

function sanitizeAssetRef(url?: string | null, alt?: string, w?: number, h?: number): string {
  if (!url) return `[media ${Math.round(w || 0)}x${Math.round(h || 0)}]`
  if (url.startsWith('data:')) {
    const label = alt ? ` "${alt.slice(0, 40)}"` : ''
    return `[embedded data URI${label}, ${Math.round(w || 0)}×${Math.round(h || 0)}px]`
  }
  return url
}

function collectText(n: CaptureNode): string {
  if (n.type === 'text' && n.text) return n.text.trim()
  return (n.children || []).map(collectText).filter(Boolean).join(' ')
}

function findLegacySections(doc: CaptureNode): CaptureNode[] {
  const body = (doc.children || []).find((c) => c.tag === 'body') || doc
  const out: CaptureNode[] = []
  for (const child of body.children || []) {
    if (child.tag === 'main') {
      for (const mc of child.children || []) out.push(mc)
    } else {
      out.push(child)
    }
  }
  if (!out.length) return [doc]
  // Order sticky/top header first, footer last, others by y ascending
  return [...out].sort((a, b) => {
    const aHead = a.tag === 'header' || a.tag === 'nav' || a.attrs?.role === 'banner'
    const bHead = b.tag === 'header' || b.tag === 'nav' || b.attrs?.role === 'banner'
    if (aHead !== bHead) return aHead ? -1 : 1
    const aFoot = a.tag === 'footer' || a.attrs?.role === 'contentinfo'
    const bFoot = b.tag === 'footer' || b.attrs?.role === 'contentinfo'
    if (aFoot !== bFoot) return aFoot ? 1 : -1
    return (a.bounds?.y || 0) - (b.bounds?.y || 0)
  })
}

/**
 * Generates a comprehensive Part A–J Design & Behavioral Specification in Markdown
 * from any Website Capture JSON (using live `analysis` telemetry when available,
 * or reconstructing structured section/asset/token blueprints from `document`).
 */
export function generateAgentDesignSpec(payload: SiteCapturePayload): string {
  const rawDpr = payload.canvas.devicePixelRatio ?? 1
  const dpr = payload.version >= 2 && rawDpr > 1 ? rawDpr : 1
  const px = (n?: number | null) => Math.round((n || 0) / dpr)

  const bgColors = new Map<string, number>()
  const textColors = new Map<string, number>()
  const borderColors = new Map<string, number>()
  const gradients = new Map<string, number>()
  const shadows = new Map<string, number>()
  const radii = new Map<string, number>()
  const fontFamilies = new Map<string, number>()
  const typeScale = new Map<string, number>()
  const containerWidths = new Map<string, number>()
  const legacyInteractions: Array<{ tag: string; label: string; href?: string; x: number; y: number; w: number; h: number }> = []
  const legacyMedia: Array<{ kind: string; src: string; alt: string; size: string; x: number; y: number }> = []

  function walk(node: CaptureNode, depth: number): void {
    const st = node.style || {}
    const w = px(node.bounds.width)
    const h = px(node.bounds.height)

    addCount(bgColors, normalizeToHexOrCss(st.backgroundColor))
    addCount(textColors, normalizeToHexOrCss(st.fill || st.color))
    addCount(borderColors, normalizeToHexOrCss(st.borderColor))
    if (st.outline?.color) addCount(borderColors, normalizeToHexOrCss(st.outline.color))

    if (Array.isArray(st.backgroundLayers)) {
      for (const layer of st.backgroundLayers) {
        if (layer.kind === 'gradient' && layer.value) addCount(gradients, layer.value)
      }
    }
    if (st.boxShadow) addCount(shadows, st.boxShadow)
    if (Array.isArray(st.radii) && st.radii.some((r) => r > 0)) {
      const rPx = st.radii.map((r) => `${px(r)}px`)
      const allSame = rPx.every((x) => x === rPx[0])
      addCount(radii, allSame ? rPx[0] : rPx.join(' '))
    } else if (st.borderRadius) {
      const n = parseFloat(String(st.borderRadius))
      if (Number.isFinite(n) && n > 0) addCount(radii, `${px(n)}px`)
    }

    if (node.type === 'text' && node.text?.trim()) {
      const fam = (st.fontFamily || 'sans-serif').trim()
      addCount(fontFamilies, fam)
      const fs = Math.round((parseFloat(String(st.fontSize || 14)) || 14) / dpr)
      const fw = String(st.fontWeight || '400')
      const lh = st.lineHeight ? `${Math.round((parseFloat(String(st.lineHeight)) || fs * 1.4) / dpr)}px` : 'normal'
      addCount(typeScale, `${fam} · ${fs}px / ${lh} · w${fw}`)
    }

    if (depth <= 4 && node.type === 'container' && w >= 480 && w < px(payload.canvas.width) - 40 && h >= 40) {
      addCount(containerWidths, `${w}px`)
    }

    if (node.tag === 'a' || node.tag === 'button' || node.attrs?.role === 'button') {
      const label = collectText(node).slice(0, 70) || node.name || node.tag || 'button'
      legacyInteractions.push({
        tag: node.tag || 'a',
        label,
        href: node.attrs?.href,
        x: px(node.bounds.x),
        y: px(node.bounds.y),
        w,
        h,
      })
    }

    const imgAsset = node.asset && node.asset.kind === 'image' ? node.asset : null
    if ((node.type === 'image' || node.type === 'video') && imgAsset?.url) {
      legacyMedia.push({
        kind: node.type,
        src: sanitizeAssetRef(imgAsset.url, imgAsset.alt, w, h),
        alt: (imgAsset.alt || node.name || '').slice(0, 60),
        size: `${w}×${h}px`,
        x: px(node.bounds.x),
        y: px(node.bounds.y),
      })
    }

    for (const c of node.children || []) walk(c, depth + 1)
  }

  walk(payload.document, 0)

  const pageW = px(payload.canvas.width)
  const pageH = px(payload.canvas.height)
  const vp = payload.source.viewport || { width: pageW, height: 900 }
  const rootBg = normalizeToHexOrCss(payload.document.style?.backgroundColor) || '#ffffff'
  const a = payload.analysis

  const lines: string[] = [
    `# Website Design & Behavioral Specification — ${payload.source.title || 'Captured Site'}`,
    '',
    '> Complete reverse-engineered specification (layout, spatial composition, assets, typography, animations, scroll mechanics, interactions, and responsive rules) for AI coding agents.',
    '> **Coordinate Convention:** All measurements are in **1× CSS pixels**. Document coordinates `(docX, docY)` originate at the top-left of the document at `scrollY = 0`. Parent-relative coordinates `rel:(x,y)` originate at the element\'s parent top-left.',
    '',
    '## Part A — Website Overview',
    `- **URL:** ${payload.source.url} \`[Observed]\``,
    `- **Title:** ${payload.source.title || 'Untitled'} \`[Observed]\``,
    `- **Capture Timestamp:** ${payload.source.capturedAt || 'Unknown'} \`[Observed]\``,
    `- **Viewport:** ${vp.width}px × ${vp.height}px · **Device Pixel Ratio:** ${dpr} \`[Observed]\``,
    `- **Full Document Dimensions (1× CSS):** ${pageW}px × ${pageH}px \`[Observed]\``,
    `- **Root Background:** \`${rootBg}\` \`[Observed]\``,
    `- **Detected Stack / Libraries:** ${a ? a.frameworks.join(', ') : 'Unknown (capture JSON has no live analysis block)'} \`[${a ? 'Inspected' : 'Unknown'}]\``,
    `- **Totals:** ${a ? a.sections.length : findLegacySections(payload.document).length} sections · ${payload.metadata?.elementCount || 0} DOM nodes · ${a ? a.assets.length : legacyMedia.length} assets · ${a ? a.animations.length : 0} animations · ${a ? a.interactions.length : legacyInteractions.length} interactive controls \`[Observed]\``,
  ]

  if (a) {
    lines.push(
      `- **Inspection Coverage:** ${a.coverage.accessibleStylesheets}/${a.coverage.totalStylesheets} stylesheets inspected · ${a.coverage.scrollCheckpointsSampled} scroll checkpoints sampled · ${a.coverage.probedInteractions} safe interactive controls probed \`[Observed]\``,
      '- **Known Limitations:**'
    )
    a.coverage.limitations.forEach((lim) => lines.push(`  - ${lim} \`[Unavailable/Untested]\``))
  } else {
    lines.push(
      '- **Known Limitations:** Legacy/minimal capture JSON without `analysis` telemetry; scroll-driven animations, hover states, and CSSOM `@media` breakpoints are `Unknown`.'
    )
  }

  lines.push(
    '',
    '## Part B — Global Design System',
    '### Colors & Surfaces',
    `- **Surfaces / Backgrounds:** ${topEntries(bgColors, 10).map((e) => `\`${e.value}\` (×${e.count})`).join(', ') || `\`${rootBg}\``}`,
    `- **Text / Ink:** ${topEntries(textColors, 10).map((e) => `\`${e.value}\` (×${e.count})`).join(', ') || 'default'}`,
    `- **Borders / Outlines:** ${topEntries(borderColors, 8).map((e) => `\`${e.value}\` (×${e.count})`).join(', ') || 'none'}`
  )
  if (gradients.size > 0) {
    lines.push('- **Gradients:**')
    topEntries(gradients, 8).forEach((g) => lines.push(`  - \`${g.value}\``))
  }
  if (a && Object.keys(a.cssVariables).length > 0) {
    lines.push('- **CSS Custom Properties (`:root`):**')
    Object.entries(a.cssVariables).slice(0, 30).forEach(([k, v]) => lines.push(`  - \`${k}: ${v}\``))
  }

  lines.push('', '### Typography & Font Loading')
  lines.push(`- **Font Families:** ${topEntries(fontFamilies, 6).map((f) => `\`${f.value}\` (×${f.count})`).join(', ') || 'Inter'}`)
  topEntries(typeScale, 12).forEach((t) => lines.push(`- \`${t.value}\` (×${t.count})`))
  if (a && a.fonts.length > 0) {
    lines.push(`- **Font Loading Status (\`document.fonts\`):** ${a.fonts.slice(0, 12).map((f) => `\`${f.family}\` w${f.weight} (${f.status})`).join(', ')}`)
  }

  lines.push('', '### Containers, Radii & Elevation')
  lines.push(`- **Container Max-Widths:** ${topEntries(containerWidths, 6).map((c) => `\`${c.value}\``).join(', ') || `\`${pageW}px\``}`)
  lines.push(`- **Border Radii:** ${topEntries(radii, 8).map((r) => `\`${r.value}\``).join(', ') || '`0px`'}`)
  if (shadows.size > 0) {
    lines.push('- **Shadows / Elevation:**')
    topEntries(shadows, 6).forEach((s) => lines.push(`  - \`${s.value}\``))
  }

  if (a) {
    lines.push('', '## Part C — Complete Page Structure (Visual Top-to-Bottom Order)')
    lines.push('| # | Section ID | Semantic Role | Title | Doc Y..End (1× px) | Size (W×H) | Sticky / Track |')
    lines.push('|---|---|---|---|---|---|---|')
    for (const s of a.sections) {
      const yEnd = Math.round(s.docBounds.y + s.docBounds.height)
      const stInfo = s.sticky
        ? `${s.sticky.position} top:${s.sticky.topPx}px (${s.sticky.trackViewportMultiple}× vh${s.horizontalTrack ? `, H-rail ${s.horizontalTrack.panelCount} panels` : ''})`
        : 'normal flow'
      lines.push(`| ${s.order} | \`${s.sectionId}\` | ${s.semanticRole} | ${s.title.replace(/\|/g, '/')} | ${Math.round(s.docBounds.y)}–${yEnd}px | ${Math.round(s.docBounds.width)}×${Math.round(s.docBounds.height)}px | ${stInfo} |`)
    }

    lines.push('', '## Part D — Detailed Section Specifications')
    for (const s of a.sections) {
      lines.push('', `### D.${s.order} ${s.title} (\`${s.sectionId}\`)`)
      lines.push(`1. **Identity:** \`<${s.tag}>\`${s.domId ? ` \`#${s.domId}\`` : ''}${s.className ? ` \`.${s.className.split(/\s+/).slice(0, 3).join('.')}\`` : ''} · Role: \`${s.semanticRole}\` \`[Observed]\``)
      lines.push(`2. **Document Bounds (scrollY=0, 1× CSS):** \`x=${s.docBounds.x}px, y=${s.docBounds.y}px, width=${s.docBounds.width}px, height=${s.docBounds.height}px\`${s.marginTopPx ? ` (margin-top: \`${s.marginTopPx}px\`)` : ''} · \`z-index: ${s.zIndex}\` · \`overflow: ${s.overflow}\` \`[Observed]\``)
      if (s.sticky) {
        lines.push(`3. **Sticky / Scroll Track:** \`${s.sticky.selector}\` is \`position: ${s.sticky.position}; top: ${s.sticky.topPx}px\`, viewport box \`${s.sticky.viewportBounds.width}×${s.sticky.viewportBounds.height}px\`, outer track \`${s.sticky.outerTrackHeightPx}px\` (${s.sticky.trackViewportMultiple}× vh, scroll travel \`${s.sticky.scrollTravelPx}px\`), pinning verified during scroll: \`${s.sticky.pinnedObserved}\` \`[Observed]\``)
      }
      lines.push(`4. **Background & Effects:** bg=\`${s.background.color || 'transparent'}\`${s.background.layers.length ? `, layers=[${s.background.layers.join('; ')}]` : ''}${s.background.borderRadius ? `, radius=\`${s.background.borderRadius}\`` : ''}${s.background.border ? `, border=\`${s.background.border}\`` : ''}${s.background.backdropFilter ? `, backdrop-filter=\`${s.background.backdropFilter}\`` : ''}${s.background.boxShadow ? `, shadow=\`${s.background.boxShadow}\`` : ''} \`[Observed]\``)
      if (s.internalContainer) {
        lines.push(`5. **Internal Container:** \`${s.internalContainer.selector}\` @ rel(${s.internalContainer.bounds.x},${s.internalContainer.bounds.y}) \`${s.internalContainer.bounds.width}×${s.internalContainer.bounds.height}px\`${s.internalContainer.maxWidth ? `, max-width: \`${s.internalContainer.maxWidth}\`` : ''}, padding: \`${s.internalContainer.padding}\`, layout: \`${s.internalContainer.layoutModel}\` \`[Observed]\``)
      }
      if (s.compositionNotes.length || s.layeringNotes.length) {
        lines.push('6. **Visual Composition & Layering:**')
        for (const n of [...s.layeringNotes, ...s.compositionNotes]) lines.push(`   - ${n} \`[Observed]\``)
      }
      if (s.horizontalTrack) {
        const ht = s.horizontalTrack
        lines.push(`7. **Horizontal Scroll Behavior (\`${ht.trackSelector}\`):**`)
        lines.push(`   - Mode: \`${ht.direction}\` · Track width: \`${ht.trackTotalWidth}px\` · Clipped viewport: \`${ht.viewportWidth}px\` · Panels: ${ht.panelCount} (\`${ht.panelWidth}×${ht.panelHeight}px\` each) · Total X shift: \`${ht.totalTranslateXPx}px\` over \`${ht.scrollTravelPx}px\` vertical scroll \`[${ht.confidence}]\``)
        if (ht.dwellPlateaus.length) lines.push(`   - Dwell plateaus: ${ht.dwellPlateaus.join('; ')} \`[Observed]\``)
        for (const p of ht.panels) {
          lines.push(`   - **Panel ${String(p.index).padStart(2, '0')} — ${p.title}:** (${p.bounds.width}×${p.bounds.height}px) Copy: ${p.texts.map((t) => `"${t}"`).join(' | ')}${p.assets.length ? ` · Assets: ${p.assets.join(', ')}` : ''}${p.buttons.length ? ` · Controls: ${p.buttons.join(', ')}` : ''}`)
        }
      }
      if (s.typographyRoles.length) {
        lines.push('8. **Typography Hierarchy:**')
        for (const tr of s.typographyRoles) {
          lines.push(`   - \`${tr.role}\`: ${tr.font} ${tr.sizePx}px w${tr.weight} lh:${tr.lineHeight} ls:${tr.letterSpacing} color:\`${tr.color}\` align:${tr.align} — e.g. \`${JSON.stringify(tr.sample)}\``)
        }
      }
      lines.push('9. **Element Hierarchy (parent-relative 1× CSS px):**')
      lines.push('```yaml')
      lines.push(...s.elementTree)
      lines.push('```')
      if (s.assetIds.length) lines.push(`10. **Assets in Section:** ${s.assetIds.join(', ')} (see Part H)`)
      if (s.animationIds.length) lines.push(`11. **Animations in Section:** ${s.animationIds.join(', ')} (see Part E)`)
      if (s.interactionIds.length) lines.push(`12. **Interactions in Section:** ${s.interactionIds.join(', ')} (see Part F)`)
      lines.push(`13. **Confidence & Missing Info:** ${s.confidenceNotes.join(' · ')}`)
    }

    lines.push('', '## Part E — Animation Timeline')
    if (a.animations.length) {
      lines.push('| ID | Section | Target | Kind | Trigger | Initial -> Peak -> Final | Scroll Window / Duration | Reversible | Confidence |')
      lines.push('|---|---|---|---|---|---|---|---|---|')
      for (const an of a.animations) {
        lines.push(`| ${an.id} | \`${an.sectionId}\` | \`${an.target.replace(/\|/g, '/')}\` | ${an.kind} | ${an.trigger} | \`${an.initialState}\` -> \`${an.peakState}\` -> \`${an.finalState}\` | ${an.scrollWindow ? `${an.scrollWindow} · ` : ''}${an.duration} (${an.easing}) | ${an.reversible || 'Unknown'} | ${an.confidence} |`)
      }
    } else {
      lines.push('- No animations observed during capture. `[Observed]`')
    }
    if (a.keyframes.length) {
      lines.push('', '### CSS `@keyframes` Inspected')
      for (const kf of a.keyframes) lines.push(`- \`@keyframes ${kf.name}\`: ${kf.summary} \`[Inspected]\``)
    }

    lines.push('', '## Part F — Interaction Inventory')
    if (a.interactions.length) {
      for (const it of a.interactions) {
        lines.push(`- **${it.id} [${it.sectionId}]** \`<${it.tag}>\` **${JSON.stringify(it.label)}** @ doc(${it.docBounds.x},${it.docBounds.y}) ${it.docBounds.width}×${it.docBounds.height}px · Default: \`${it.defaultStyle}\`${it.hoverCss ? ` · Hover: \`${it.hoverCss}\`` : ''}${it.focusCss ? ` · Focus: \`${it.focusCss}\`` : ''} · Behavior: ${it.probedOutcome} \`[${it.probeStatus}]\``)
      }
    } else {
      lines.push('- No interactive controls detected.')
    }

    lines.push('', '## Part G — Responsive Specification')
    lines.push(`- **Live Tested Viewport:** ${vp.width}×${vp.height}px (DPR ${dpr}) \`[Observed]\``)
    lines.push('- **Untested Live Viewports:** Standard Tablet (~768px) and Mobile (~375px–390px) were NOT live-rendered in this single-viewport pass; breakpoint rules below are `[Inspected]` from CSSOM `@media` rules.')
    if (a.breakpoints.length) {
      for (const bp of a.breakpoints) {
        lines.push(`- **\`@media ${bp.condition}\`** (${bp.ruleCount} CSS rules) \`[Inspected]\`:`)
        for (const ch of bp.changes.slice(0, 16)) {
          const propsStr = Object.entries(ch.properties).map(([k, v]) => `${k}: ${v}`).join('; ')
          lines.push(`  - \`${ch.selector}\`: \`${propsStr}\``)
        }
      }
    } else {
      lines.push('- No accessible `@media` rules found.')
    }

    lines.push('', '## Part H — Asset Registry')
    if (a.assets.length) {
      for (const as of a.assets) {
        const ref = as.url && as.url.startsWith('data:') ? `[embedded data URI, ${as.intrinsicSize}]` : as.url
        const extras = [
          as.objectFit ? `object-fit:${as.objectFit}` : '',
          as.objectPosition ? `object-pos:${as.objectPosition}` : '',
          as.backgroundSize ? `bg-size:${as.backgroundSize}` : '',
          as.maskImage ? `mask:${as.maskImage}` : '',
          as.mixBlendMode ? `blend:${as.mixBlendMode}` : '',
          as.croppedByParent ? 'CROPPED_BY_PARENT' : '',
          as.svgSummary ? `svg(${as.svgSummary.viewBox || 'no-vb'}, shapes:${JSON.stringify(as.svgSummary.shapes)}${as.svgSummary.elements ? `, elements:[${as.svgSummary.elements.join('; ')}]` : ''})` : '',
        ].filter(Boolean).join(' · ')
        lines.push(`- **${as.assetId}** [${as.sectionId}] \`${as.kind}\` (${as.role}) · Intrinsic: ${as.intrinsicSize} · Rendered: ${as.renderedSize} @ doc(${as.docBounds.x},${as.docBounds.y}) / rel(${as.parentRelBounds.x},${as.parentRelBounds.y}) · Status: \`${as.loadingStatus}\`${extras ? ` · ${extras}` : ''} · Ref: ${ref} \`[${as.confidence}]\``)
      }
    } else {
      lines.push('- No assets recorded.')
    }
  } else {
    // Legacy v1/v2 fallback from document tree without truncation
    const sections = findLegacySections(payload.document)
    lines.push('', '## Part C — Complete Page Structure (Visual Order)')
    sections.forEach((sec, idx) => {
      lines.push(`${idx + 1}. \`${sec.tag || sec.type}\` **${sec.name || `Section ${idx + 1}`}** — pos:(${px(sec.bounds.x)},${px(sec.bounds.y)}) size:${px(sec.bounds.width)}×${px(sec.bounds.height)}px`)
    })

    lines.push('', '## Part D — Detailed Section Specifications')
    sections.forEach((sec, idx) => {
      lines.push('', `### D.${idx + 1} ${sec.name || `Section ${idx + 1}`}`)
      lines.push(`- **Bounds (1× CSS):** pos(${px(sec.bounds.x)},${px(sec.bounds.y)}), size ${px(sec.bounds.width)}×${px(sec.bounds.height)}px \`[Observed]\``)
      lines.push('```yaml')
      const emitLegacy = (node: CaptureNode, depth: number, counter: { n: number }): void => {
        if (counter.n >= 120 || depth > 12) return
        const st = node.style || {}
        const x = px(node.bounds.x), y = px(node.bounds.y), w = px(node.bounds.width), h = px(node.bounds.height)
        const indent = '  '.repeat(depth)
        if (node.type === 'text' && node.text) {
          lines.push(`${indent}- text: ${JSON.stringify(node.text.replace(/\s+/g, ' ').trim().slice(0, 120))} # ${px(Number(st.fontSize || 14))}px ${normalizeToHexOrCss(st.fill || st.color) || ''} @ rel(${x},${y}) ${w}x${h}`)
          counter.n++
          return
        }
        if (node.type === 'image' || node.type === 'video') {
          const imgAsset = node.asset && node.asset.kind === 'image' ? node.asset : null
          lines.push(`${indent}- ${node.type}: "${sanitizeAssetRef(imgAsset?.url, imgAsset?.alt, w, h)}" # @ rel(${x},${y}) ${w}x${h}`)
          counter.n++
          return
        }
        if (node.type === 'svg') {
          lines.push(`${indent}- svg: "${node.name || 'vector'}" # @ rel(${x},${y}) ${w}x${h}`)
          counter.n++
          return
        }
        const bg = normalizeToHexOrCss(st.backgroundColor)
        const details = [`rel:(${x},${y})`, `size:${w}x${h}`]
        if (st.display && st.display !== 'block') details.push(`display:${st.display}`)
        if (bg) details.push(`bg:"${bg}"`)
        if (node.attrs?.href) details.push(`href:"${node.attrs.href}"`)
        lines.push(`${indent}- ${node.tag || node.type}: { ${details.join(', ')} }`)
        counter.n++
        for (const c of node.children || []) emitLegacy(c, depth + 1, counter)
      }
      emitLegacy(sec, 0, { n: 0 })
      lines.push('```')
    })

    lines.push('', '## Part E — Animation Timeline', '- `Unknown`: Capture JSON does not include runtime scroll/animation telemetry.')
    lines.push('', '## Part F — Interaction Inventory')
    legacyInteractions.forEach((it, i) => {
      lines.push(`- **INT-${String(i + 1).padStart(2, '0')}** \`<${it.tag}>\` **${JSON.stringify(it.label)}** @ (${it.x},${it.y}) ${it.w}×${it.h}px${it.href ? ` -> \`${it.href}\`` : ''} \`[Observed]\``)
    })
    lines.push('', '## Part G — Responsive Specification', `- **Live Tested Viewport:** ${vp.width}×${vp.height}px \`[Observed]\` · Breakpoint CSS rules: \`Unknown\``)
    lines.push('', '## Part H — Asset Registry')
    legacyMedia.forEach((m, i) => {
      lines.push(`- **ASSET-${String(i + 1).padStart(2, '0')}** \`${m.kind}\` (${m.size}) @ (${m.x},${m.y}) ${m.alt ? `**${m.alt}** ` : ''}— ${m.src} \`[Observed]\``)
    })
  }

  lines.push(
    '',
    '## Part I — Reconstruction Instructions',
    '1. Preserve exact section order from **Part C** (do not merge distinct sticky/horizontal sections even if visually similar).',
    '2. Use exact original asset URLs / inline SVG geometry from **Part H**; never substitute placeholder photos.',
    '3. Recreate sticky tracks, horizontal scroll rails, layered absolute backgrounds, and scroll-triggered animations documented in **Part D** & **Part E**.',
    '4. Implement every interactive state and responsive breakpoint documented in **Part F** & **Part G**.',
    '',
    '## Part J — Verification Checklist',
    `- [ ] Total page dimensions (~${pageW}×${pageH}px) and section order match **Part C**.`,
    '- [ ] All assets, typography scales, animations, and interactions match **Parts B–H**.'
  )

  return lines.join('\n')
}
