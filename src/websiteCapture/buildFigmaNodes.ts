import { createAssetLoader, sanitizeSvgMarkup } from './assetLoader'
import {
  cssColorToSolidPaint,
  inferAutoLayout,
  parseBlendMode,
  parseBlurEffect,
  parseBorders,
  parseBoxShadow,
  parseCssGradient,
  parseFontWeightStyleCandidates,
  parsePrimaryFontFamilies,
  parsePx,
  parseRadii,
  shouldApplyAutoLayout,
} from './styleMappers'
import {
  CaptureControlInfo,
  CaptureImportOptions,
  CaptureImportProgress,
  CaptureImportReport,
  CaptureNode,
  MAX_CAPTURE_DEPTH,
  MAX_CAPTURE_NODES,
  SiteCapturePayload,
} from './types'
import { deriveNodeDisplayName } from './validateCapture'

type Host = FrameNode | PageNode

function generateUniqueFrameName(page: PageNode, title: string): string {
  const base = `Capture: ${title.trim() || 'Website'}`.slice(0, 72)
  const existing = new Set(page.children.map((n) => n.name))
  if (!existing.has(base)) return base
  let suffix = 2
  while (existing.has(`${base} (${suffix})`)) suffix += 1
  return `${base} (${suffix})`
}

function countTotalNodes(node: CaptureNode, depth = 0): number {
  if (depth > MAX_CAPTURE_DEPTH) return 0
  let total = 1
  for (const child of node.children || []) {
    total += countTotalNodes(child, depth + 1)
    if (total >= MAX_CAPTURE_NODES) return MAX_CAPTURE_NODES
  }
  return total
}

function applyRadiiToNode(node: FrameNode | RectangleNode, radii: [number, number, number, number]): void {
  const [tl, tr, br, bl] = radii
  if (tl === tr && tr === br && br === bl) {
    node.cornerRadius = tl
  } else {
    node.topLeftRadius = tl
    node.topRightRadius = tr
    node.bottomRightRadius = br
    node.bottomLeftRadius = bl
  }
}

function applyBordersToNode(node: FrameNode | RectangleNode, border: ReturnType<typeof parseBorders>): void {
  if (!border || !border.paint) return
  node.strokes = [border.paint]
  try { node.strokeAlign = border.strokeAlign || 'INSIDE' } catch {}
  if (border.dashPattern && 'dashPattern' in node) {
    try { node.dashPattern = border.dashPattern } catch {}
  }
  const { top, right, bottom, left } = border
  if (top === right && right === bottom && bottom === left) {
    node.strokeWeight = top
  } else {
    try {
      node.strokeTopWeight = top
      node.strokeRightWeight = right
      node.strokeBottomWeight = bottom
      node.strokeLeftWeight = left
    } catch {
      node.strokeWeight = Math.max(top, right, bottom, left)
    }
  }
}

/**
 * Figma rotates around a node's top-left (0, 0), whereas CSS rotates around center (cx, cy).
 * Keep node.rotation = -cssRotDeg and shift (x, y) so the visual center matches CSS (cx, cy).
 */
function applyCenterRotation(
  node: SceneNode & { x: number; y: number; rotation?: number },
  x: number,
  y: number,
  w: number,
  h: number,
  cssRotDeg?: number | null
): void {
  if (typeof cssRotDeg !== 'number' || !Number.isFinite(cssRotDeg) || Math.abs(cssRotDeg) < 0.5) {
    node.x = x
    node.y = y
    return
  }
  const figmaDeg = -cssRotDeg
  try {
    node.rotation = figmaDeg
    const rad = (figmaDeg * Math.PI) / 180
    const cos = Math.cos(rad)
    const sin = Math.sin(rad)
    const cx = x + w / 2
    const cy = y + h / 2
    const dx = (w / 2) * cos + (h / 2) * sin
    const dy = -(w / 2) * sin + (h / 2) * cos
    node.x = Math.round(cx - dx)
    node.y = Math.round(cy - dy)
  } catch {
    node.x = x
    node.y = y
  }
}

function createPlaceholderFrame(
  node: CaptureNode,
  label: string,
  fillRgb: { r: number; g: number; b: number },
  scale: number
): FrameNode {
  const frame = figma.createFrame()
  frame.name = deriveNodeDisplayName(node)
  frame.layoutMode = 'VERTICAL'
  frame.primaryAxisSizingMode = 'FIXED'
  frame.counterAxisSizingMode = 'FIXED'
  frame.primaryAxisAlignItems = 'CENTER'
  frame.counterAxisAlignItems = 'CENTER'
  frame.paddingTop = 4
  frame.paddingBottom = 4
  frame.paddingLeft = 6
  frame.paddingRight = 6
  const w = Math.max(12, Math.round((node.bounds.width || 120) * scale))
  const h = Math.max(12, Math.round((node.bounds.height || 64) * scale))
  frame.resize(w, h)
  applyRadiiToNode(frame, parseRadii(node.style, scale))
  frame.fills = [{ type: 'SOLID', color: fillRgb, opacity: 0.7 }]
  frame.strokes = [{ type: 'SOLID', color: { r: 0.72, g: 0.74, b: 0.78 }, opacity: 1 }]
  frame.strokeWeight = 1

  const msg = figma.createText()
  frame.appendChild(msg)
  msg.fontName = { family: 'Inter', style: 'Regular' }
  msg.fontSize = 10
  msg.characters = label.slice(0, 80)
  msg.fills = [{ type: 'SOLID', color: { r: 0.35, g: 0.38, b: 0.42 }, opacity: 1 }]
  msg.textAlignHorizontal = 'CENTER'
  msg.resize(Math.max(8, frame.width - 12), 14)
  msg.textAutoResize = 'HEIGHT'
  return frame
}

function appendControlDecoration(frame: FrameNode, control: CaptureControlInfo, w: number, h: number): void {
  const accent = cssColorToSolidPaint(control.accent) || {
    type: 'SOLID' as const,
    color: { r: 0.05, g: 0.5, b: 0.98 },
    opacity: 1,
  }
  if (control.kind === 'checkbox' || control.kind === 'radio') {
    frame.cornerRadius = control.kind === 'radio' ? Math.max(99, h) : 4
    if (control.checked) {
      frame.fills = [accent]
      const dot = figma.createFrame()
      frame.appendChild(dot)
      dot.name = control.kind === 'radio' ? 'Selected Dot' : 'Check Mark'
      const sz = Math.max(4, Math.round(Math.min(w, h) * 0.45))
      dot.resize(sz, sz)
      dot.cornerRadius = control.kind === 'radio' ? 99 : 2
      dot.fills = [{ type: 'SOLID', color: { r: 1, g: 1, b: 1 }, opacity: 1 }]
      dot.x = Math.round((w - sz) / 2)
      dot.y = Math.round((h - sz) / 2)
    }
  } else if (control.kind === 'range') {
    const min = Number(control.min || 0)
    const max = Number(control.max || 100)
    const val = Number(control.value ?? (min + max) / 2)
    const pct = max > min ? Math.max(0, Math.min(1, (val - min) / (max - min))) : 0.5
    const track = figma.createRectangle()
    frame.appendChild(track)
    track.name = 'Slider Track'
    track.resize(w, 4)
    track.cornerRadius = 99
    track.fills = [{ type: 'SOLID', color: { r: 0.85, g: 0.86, b: 0.89 }, opacity: 1 }]
    track.x = 0
    track.y = Math.round((h - 4) / 2)

    const thumb = figma.createEllipse()
    frame.appendChild(thumb)
    thumb.name = 'Slider Thumb'
    thumb.resize(14, 14)
    thumb.fills = [accent]
    thumb.x = Math.round(Math.max(0, w - 14) * pct)
    thumb.y = Math.round((h - 14) / 2)
  }
}

export async function importWebsiteCapture(
  payload: SiteCapturePayload,
  onProgress?: (progress: CaptureImportProgress) => void,
  options: CaptureImportOptions = {}
): Promise<CaptureImportReport> {
  const warnings: string[] = []
  const dpr =
    payload.version >= 2 && options.normalizeDpr !== false && payload.canvas.devicePixelRatio && payload.canvas.devicePixelRatio > 0
      ? payload.canvas.devicePixelRatio
      : 1
  const scale = 1 / dpr

  const assetLoader = createAssetLoader(payload.assets)
  const loadedFonts = new Map<string, Promise<FontName | null>>()

  async function resolveFont(fontFamily?: string, fontWeight?: string | number, fontStyle?: string): Promise<FontName> {
    const families = parsePrimaryFontFamilies(fontFamily)
    const styles = parseFontWeightStyleCandidates(fontWeight, fontStyle)

    const tryLoad = (family: string, style: string): Promise<FontName | null> => {
      const key = `${family}::${style}`
      let p = loadedFonts.get(key)
      if (!p) {
        p = figma
          .loadFontAsync({ family, style })
          .then(() => ({ family, style }))
          .catch(() => null)
        loadedFonts.set(key, p)
      }
      return p
    }

    for (const fam of families) {
      for (const st of styles) {
        const ok = await tryLoad(fam, st)
        if (ok) return ok
      }
      const reg = await tryLoad(fam, 'Regular')
      if (reg) return reg
    }

    for (const st of styles) {
      const interWeighted = await tryLoad('Inter', st)
      if (interWeighted) return interWeighted
    }

    await tryLoad('Inter', 'Regular')
    return { family: 'Inter', style: 'Regular' }
  }

  await resolveFont('Inter', 'Regular')

  const totalNodes = Math.max(1, countTotalNodes(payload.document))
  let processed = 0
  let importedLayers = 0
  let importedImages = 0
  let importedSvgs = 0
  let skippedNodes = 0
  let createdRoot: FrameNode | null = null

  const emitProgress = (phase: CaptureImportProgress['phase'], detail: string) => {
    if (!onProgress) return
    const percent = Math.min(99, Math.round((processed / totalNodes) * 100))
    onProgress({ phase, processed, total: totalNodes, percent, detail })
  }

  // Pre-warm unique image/background URLs in parallel (concurrency 8) so node building never stalls sequentially
  const uniqueUrls = new Set<string>()
  const collectUrls = (n: CaptureNode, depth = 0) => {
    if (depth > MAX_CAPTURE_DEPTH) return
    if (n.asset?.kind === 'image' && n.asset.url && !n.asset.url.startsWith('data:')) {
      uniqueUrls.add(n.asset.url)
    }
    if (Array.isArray(n.style?.backgroundLayers)) {
      for (const l of n.style.backgroundLayers) {
        if (l.kind === 'image' && l.url && !l.url.startsWith('data:')) uniqueUrls.add(l.url)
      }
    }
    for (const c of n.children || []) collectUrls(c, depth + 1)
  }
  collectUrls(payload.document)
  if (uniqueUrls.size > 0) {
    const urlQueue = [...uniqueUrls].slice(0, 180)
    let loadedAssets = 0
    emitProgress('assets', `Pre-loading ${urlQueue.length} unique asset(s)…`)
    const workers = Array.from({ length: Math.min(8, urlQueue.length) }, async () => {
      while (urlQueue.length > 0) {
        const u = urlQueue.shift()
        if (!u) break
        await assetLoader.loadImage(u)
        loadedAssets++
        if (loadedAssets % 8 === 0 || loadedAssets === uniqueUrls.size) {
          emitProgress('assets', `Loaded ${loadedAssets} asset(s)…`)
        }
      }
    })
    await Promise.all(workers)
  }

  async function buildNode(node: CaptureNode, parent: Host, isRoot = false): Promise<SceneNode | null> {
    processed += 1
    if (processed > MAX_CAPTURE_NODES) {
      skippedNodes += 1
      return null
    }

    if (processed % 35 === 0) {
      emitProgress('nodes', `Importing ${deriveNodeDisplayName(node)}`)
      await new Promise<void>((r) => setTimeout(r, 0))
    }

    const st = node.style || {}
    const w = Math.max(1, Math.round((node.bounds.width || (isRoot ? payload.canvas.width : 1)) * scale))
    const h = Math.max(1, Math.round((node.bounds.height || (isRoot ? payload.canvas.height : 1)) * scale))
    const x = Math.round((node.bounds.x || 0) * scale)
    const y = Math.round((node.bounds.y || 0) * scale)
    const opacityVal = parsePx(st.opacity, 1)
    const opacity = opacityVal !== undefined ? Math.max(0, Math.min(1, opacityVal)) : 1
    const blend = parseBlendMode(st.mixBlendMode)

    if (node.type === 'text') {
      const content = (node.text ?? '').trim()
      if (!content) {
        skippedNodes += 1
        return null
      }
      const textNode = figma.createText()
      parent.appendChild(textNode)
      textNode.name = deriveNodeDisplayName(node)
      const resolvedFont = await resolveFont(st.fontFamilyStack || st.fontFamily, st.fontWeight, st.fontStyle)
      textNode.fontName = resolvedFont
      const reqPrimary = parsePrimaryFontFamilies(st.fontFamilyStack || st.fontFamily)[0]
      if (reqPrimary && resolvedFont.family.toLowerCase() !== reqPrimary.toLowerCase()) {
        const msg = `Font "${reqPrimary}" unavailable in Figma; substituted "${resolvedFont.family} ${resolvedFont.style}".`
        if (!warnings.includes(msg)) warnings.push(msg)
      }

      const fontSize = Math.max(8, Math.min(200, Math.round((parsePx(st.fontSize, 14) ?? 14) * scale)))
      textNode.fontSize = fontSize
      textNode.characters = node.text ?? content

      // Support background-clip: text gradient headlines before falling back to solid text fill
      const textFills: Paint[] = []
      if (st.backgroundClip === 'text' && Array.isArray(st.backgroundLayers)) {
        for (const layer of [...st.backgroundLayers].reverse()) {
          if (layer.kind === 'gradient' && layer.value) {
            const grad = parseCssGradient(layer.value)
            if (grad) textFills.push(grad)
          } else if (layer.kind === 'image' && layer.url) {
            const bgImg = await assetLoader.loadImage(layer.url)
            if (bgImg.ok && bgImg.kind === 'image' && bgImg.imageHash) {
              textFills.push({
                type: 'IMAGE',
                scaleMode: layer.size === 'contain' ? 'FIT' : 'FILL',
                imageHash: bgImg.imageHash,
              })
              importedImages += 1
            }
          }
        }
      }
      if (textFills.length > 0) {
        textNode.fills = textFills
      } else {
        const textPaint = cssColorToSolidPaint(st.fill) || cssColorToSolidPaint(st.color)
        textNode.fills = textPaint ? [textPaint] : [{ type: 'SOLID', color: { r: 0.08, g: 0.08, b: 0.1 }, opacity: 1 }]
      }

      const align = String(st.textAlign || 'left').toLowerCase()
      textNode.textAlignHorizontal = align === 'center' ? 'CENTER' : align === 'right' ? 'RIGHT' : 'LEFT'
      try { textNode.textAlignVertical = 'TOP' } catch {}

      if (st.textDecoration?.line) {
        const lineStr = st.textDecoration.line.toLowerCase()
        if (lineStr.includes('underline')) textNode.textDecoration = 'UNDERLINE'
        else if (lineStr.includes('line-through')) textNode.textDecoration = 'STRIKETHROUGH'
      }

      const singleLine = (node.lines && node.lines.length <= 1) || st.whiteSpace === 'nowrap'
      const lh = parsePx(st.lineHeight, undefined)
      if (!singleLine && lh && lh > 0) {
        textNode.lineHeight = { unit: 'PIXELS', value: Math.max(8, Math.round(lh * scale)) }
      }
      const ls = parsePx(st.letterSpacing, undefined)
      if (ls !== undefined && ls !== 0) {
        textNode.letterSpacing = { unit: 'PIXELS', value: Number((ls * scale).toFixed(2)) }
      }

      const textShadows = parseBoxShadow(st.textShadow, scale)
      if (textShadows.length > 0 && 'effects' in textNode) {
        try {
          textNode.effects = textShadows
        } catch {
          // ignore
        }
      }

      textNode.opacity = opacity
      if (blend && 'blendMode' in textNode) {
        try { textNode.blendMode = blend } catch {}
      }
      const inAutoLayout = 'layoutMode' in parent && parent.layoutMode !== 'NONE'
      const padWidth = Math.max(4, Math.ceil(fontSize * 0.25))
      if (!inAutoLayout && singleLine && align !== 'center' && align !== 'right') {
        textNode.resize(w + padWidth, Math.max(h, fontSize))
        textNode.textAutoResize = 'WIDTH_AND_HEIGHT'
      } else {
        const multiPad = align === 'left' || align === 'start' ? 2 : 0
        textNode.resize(Math.max(1, w + multiPad), Math.max(h, fontSize))
        textNode.textAutoResize = 'HEIGHT'
      }
      applyCenterRotation(textNode, x, y, w, h, node.transform?.rotation)
      importedLayers += 1
      return textNode
    }

    if (node.type === 'image' || node.type === 'video' || node.type === 'canvas') {
      const imgAsset = node.asset && node.asset.kind === 'image' ? node.asset : null
      if (!imgAsset || !imgAsset.url) {
        warnings.push(`Placeholder inserted for "${deriveNodeDisplayName(node)}" (missing media URL).`)
        const placeholder = createPlaceholderFrame(node, `[${node.type}: ${deriveNodeDisplayName(node)}]`, {
          r: 0.93,
          g: 0.94,
          b: 0.96,
        }, scale)
        parent.appendChild(placeholder)
        placeholder.x = x
        placeholder.y = y
        importedLayers += 1
        return placeholder
      }

      emitProgress('assets', `Loading ${imgAsset.alt || imgAsset.url.slice(0, 48)}`)
      const loaded = await assetLoader.loadImage(imgAsset.url)

      // Handle embedded SVG image sources cleanly as vector nodes!
      if (loaded.ok && loaded.kind === 'svg' && loaded.svgMarkup) {
        try {
          const svgFrame = figma.createNodeFromSvg(loaded.svgMarkup)
          parent.appendChild(svgFrame)
          svgFrame.name = deriveNodeDisplayName(node)
          svgFrame.resize(w, h)
          svgFrame.opacity = opacity
          svgFrame.x = x
          svgFrame.y = y
          importedLayers += 1
          importedSvgs += 1
          return svgFrame
        } catch {
          // fall through to placeholder below
        }
      }

      if (!loaded.ok || !loaded.imageHash) {
        warnings.push(`Image failed (${loaded.reason || 'fetch error'}): ${imgAsset.url.slice(0, 96)}`)
        const placeholder = createPlaceholderFrame(
          node,
          `[Image unavailable${imgAsset.alt ? `: ${imgAsset.alt}` : ''}]`,
          { r: 0.96, g: 0.94, b: 0.94 },
          scale
        )
        parent.appendChild(placeholder)
        placeholder.x = x
        placeholder.y = y
        importedLayers += 1
        return placeholder
      }

      const rect = figma.createRectangle()
      parent.appendChild(rect)
      rect.name = deriveNodeDisplayName(node)
      rect.resize(w, h)
      applyRadiiToNode(rect, parseRadii(st, scale))
      rect.opacity = opacity
      rect.fills = [
        {
          type: 'IMAGE',
          scaleMode: String(st.objectFit || '').toLowerCase() === 'contain' ? 'FIT' : 'FILL',
          imageHash: loaded.imageHash,
        },
      ]
      applyBordersToNode(rect, parseBorders(st, scale))
      const imgEffects: Effect[] = [...parseBoxShadow(st.boxShadow, scale)]
      if (imgEffects.length > 0 && 'effects' in rect) {
        try { rect.effects = imgEffects } catch {}
      }
      if (blend && 'blendMode' in rect) {
        try { rect.blendMode = blend } catch {}
      }
      applyCenterRotation(rect, x, y, w, h, node.transform?.rotation)
      importedLayers += 1
      importedImages += 1
      return rect
    }

    if (node.type === 'svg') {
      const svgAsset = node.asset && node.asset.kind === 'svg' ? node.asset : null
      const sanitized = sanitizeSvgMarkup(svgAsset?.markup)
      if (!sanitized.ok || !sanitized.svg) {
        warnings.push(`SVG fallback placeholder used for "${deriveNodeDisplayName(node)}" (${sanitized.reason || 'invalid SVG'}).`)
        const placeholder = createPlaceholderFrame(node, `[SVG: ${deriveNodeDisplayName(node)}]`, {
          r: 0.94,
          g: 0.95,
          b: 0.98,
        }, scale)
        parent.appendChild(placeholder)
        placeholder.x = x
        placeholder.y = y
        importedLayers += 1
        return placeholder
      }

      try {
        const svgFrame = figma.createNodeFromSvg(sanitized.svg)
        parent.appendChild(svgFrame)
        svgFrame.name = deriveNodeDisplayName(node)
        svgFrame.resize(w, h)
        svgFrame.opacity = opacity
        if (blend && 'blendMode' in svgFrame) {
          try { svgFrame.blendMode = blend } catch {}
        }
        applyCenterRotation(svgFrame, x, y, w, h, node.transform?.rotation)
        importedLayers += 1
        importedSvgs += 1
        return svgFrame
      } catch (err) {
        warnings.push(
          `SVG vector import failed for "${deriveNodeDisplayName(node)}": ${err instanceof Error ? err.message : 'parse error'}`
        )
        const placeholder = createPlaceholderFrame(node, `[SVG fallback: ${deriveNodeDisplayName(node)}]`, {
          r: 0.95,
          g: 0.95,
          b: 0.97,
        }, scale)
        parent.appendChild(placeholder)
        placeholder.x = x
        placeholder.y = y
        importedLayers += 1
        return placeholder
      }
    }

    // container, iframe, or input -> figma.createFrame()
    if (node.type === 'iframe' && node.crossOrigin) {
      warnings.push(`Cross-origin iframe placeholder created for "${deriveNodeDisplayName(node)}".`)
      const placeholder = createPlaceholderFrame(node, `[${deriveNodeDisplayName(node)}]`, {
        r: 0.95,
        g: 0.96,
        b: 0.98,
      }, scale)
      parent.appendChild(placeholder)
      placeholder.x = x
      placeholder.y = y
      importedLayers += 1
      return placeholder
    }

    const frame = figma.createFrame()
    if (isRoot) {
      createdRoot = frame
      frame.name = generateUniqueFrameName(figma.currentPage, payload.source.title)
    } else {
      frame.name = deriveNodeDisplayName(node)
    }
    parent.appendChild(frame)

    frame.resize(
      isRoot ? Math.max(w, Math.round(payload.canvas.width * scale)) : w,
      isRoot ? Math.max(h, Math.round(payload.canvas.height * scale)) : h
    )
    frame.opacity = opacity
    frame.clipsContent = Boolean(st.clip) || String(st.overflow || '').toLowerCase() === 'hidden' || isRoot
    applyRadiiToNode(frame, parseRadii(st, scale))

    // Assemble fills stack: backgroundColor -> backgroundLayers (gradients & images)
    const fills: Paint[] = []
    const bgPaint = cssColorToSolidPaint(st.backgroundColor)
    if (bgPaint) {
      fills.push(bgPaint)
    } else if (isRoot) {
      fills.push({ type: 'SOLID', color: { r: 1, g: 1, b: 1 }, opacity: 1 })
    }

    // CSS background-image stacks layer[0] on top of layer[n-1]; Figma fills[] stacks [0] bottom -> [last] top
    if (Array.isArray(st.backgroundLayers)) {
      for (const layer of [...st.backgroundLayers].reverse()) {
        if (layer.kind === 'gradient' && layer.value) {
          const grad = parseCssGradient(layer.value)
          if (grad) fills.push(grad)
        } else if (layer.kind === 'image' && layer.url) {
          const bgImg = await assetLoader.loadImage(layer.url)
          if (bgImg.ok && bgImg.kind === 'image' && bgImg.imageHash) {
            fills.push({
              type: 'IMAGE',
              scaleMode: layer.size === 'contain' ? 'FIT' : 'FILL',
              imageHash: bgImg.imageHash,
            })
            importedImages += 1
          }
        }
      }
    }
    frame.fills = fills

    applyBordersToNode(frame, parseBorders(st, scale))

    const effects: Effect[] = [...parseBoxShadow(st.boxShadow, scale)]
    const hasTranslucentFill = fills.some((f) => f.type === 'SOLID' && (f.opacity ?? 1) < 0.99)
    const bgBlur = hasTranslucentFill ? parseBlurEffect(st.backdropFilter, 'BACKGROUND_BLUR', scale) : null
    if (bgBlur) effects.push(bgBlur)
    const isLeafVisual = !(node.children && node.children.length > 0)
    const layerBlur = isLeafVisual ? parseBlurEffect(st.filter, 'LAYER_BLUR', scale) : null
    if (layerBlur) effects.push(layerBlur)
    if (effects.length > 0 && 'effects' in frame) {
      try { frame.effects = effects } catch {}
    }

    if (blend && 'blendMode' in frame) {
      try { frame.blendMode = blend } catch {}
    }

    // Safe Auto Layout inference vs exact relative x/y positioning (Fixed overlays frame never uses Auto Layout)
    const isFixedFrame = Boolean((node as { isFixedOverlayFrame?: boolean }).isFixedOverlayFrame) || st.position === 'fixed'
    const rawAuto = !isRoot && !isFixedFrame && node.type === 'container' ? inferAutoLayout(node, scale) : null
    const auto = rawAuto && shouldApplyAutoLayout(node, rawAuto, scale) ? rawAuto : null
    if (auto) {
      frame.layoutMode = auto.layoutMode
      frame.primaryAxisSizingMode = 'FIXED'
      frame.counterAxisSizingMode = 'FIXED'
      frame.primaryAxisAlignItems = auto.primaryAxisAlignItems
      frame.counterAxisAlignItems = auto.counterAxisAlignItems
      frame.itemSpacing = auto.gap
      frame.paddingTop = auto.padding[0]
      frame.paddingRight = auto.padding[1]
      frame.paddingBottom = auto.padding[2]
      frame.paddingLeft = auto.padding[3]
      if (auto.wrap) {
        frame.layoutWrap = 'WRAP'
        frame.counterAxisSpacing = auto.gap
      }
    } else {
      frame.layoutMode = 'NONE'
    }

    if (!isRoot) {
      applyCenterRotation(frame, x, y, w, h, node.transform?.rotation)
    }

    if (node.type === 'input' && node.control) {
      appendControlDecoration(frame, node.control, w, h)
    }

    importedLayers += 1

    for (const child of node.children || []) {
      await buildNode(child, frame, false)
    }

    return frame
  }

  try {
    emitProgress('nodes', 'Creating root capture frame…')
    const rootNode = (await buildNode(payload.document, figma.currentPage, true)) as FrameNode | null
    if (!rootNode) {
      throw new Error('Failed to create root frame from document.')
    }

    emitProgress('finalize', 'Finalizing selection and viewport…')

    let maxRight = figma.viewport.center.x - rootNode.width / 2
    let hasOther = false
    for (const sibling of figma.currentPage.children) {
      if (sibling === rootNode) continue
      hasOther = true
      const right = sibling.x + sibling.width + 64
      if (right > maxRight) maxRight = right
    }
    rootNode.x = hasOther ? Math.round(maxRight) : Math.round(figma.viewport.center.x - rootNode.width / 2)
    rootNode.y = Math.round(figma.viewport.center.y - rootNode.height / 2)

    figma.currentPage.selection = [rootNode]
    figma.viewport.scrollAndZoomIntoView([rootNode])

    return {
      rootId: rootNode.id,
      rootName: rootNode.name,
      importedLayers,
      importedImages,
      importedSvgs,
      skippedNodes,
      warnings,
      sourceTitle: payload.source.title,
      sourceUrl: payload.source.url,
    }
  } catch (err) {
    if (createdRoot && typeof (createdRoot as { remove?: () => void }).remove === 'function') {
      try {
        ;(createdRoot as { remove: () => void }).remove()
      } catch {
        // ignore cleanup errors
      }
    }
    throw err
  }
}
