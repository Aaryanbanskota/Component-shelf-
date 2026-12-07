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
    return `[embedded image${label}, ${Math.round(w || 0)}×${Math.round(h || 0)}px]`
  }
  return url
}

/**
 * Generates a compact, token-efficient Markdown Design Specification from any Website Capture JSON.
 * Strips megabytes of inline base64 images while preserving exact colors, typography, radii,
 * shadows, layout geometry, copy, links, and media references so an AI coding agent
 * (React, Next.js, Tailwind, HTML/CSS, etc.) can replicate the site accurately.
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
  const interactions: Array<{ tag: string; label: string; href?: string; role?: string }> = []
  const mediaList: Array<{ kind: string; src: string; alt: string; size: string }> = []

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

    if ((node.tag === 'a' || node.tag === 'button' || node.attrs?.role === 'button') && interactions.length < 40) {
      const label = collectText(node).slice(0, 60) || node.name || node.tag || 'button'
      interactions.push({
        tag: node.tag || 'a',
        label,
        href: node.attrs?.href,
        role: node.attrs?.role,
      })
    }

    const imgAsset = node.asset && node.asset.kind === 'image' ? node.asset : null
    if ((node.type === 'image' || node.type === 'video') && imgAsset?.url && mediaList.length < 30) {
      mediaList.push({
        kind: node.type,
        src: sanitizeAssetRef(imgAsset.url, imgAsset.alt, w, h),
        alt: (imgAsset.alt || node.name || '').slice(0, 60),
        size: `${w}×${h}px`,
      })
    }

    for (const c of node.children || []) walk(c, depth + 1)
  }

  function collectText(n: CaptureNode): string {
    if (n.type === 'text' && n.text) return n.text.trim()
    return (n.children || []).map(collectText).filter(Boolean).join(' ')
  }

  walk(payload.document, 0)

  const pageW = px(payload.canvas.width)
  const pageH = px(payload.canvas.height)
  const rootBg = normalizeToHexOrCss(payload.document.style?.backgroundColor) || '#ffffff'

  const lines: string[] = []
  lines.push(`# Website Design Specification — ${payload.source.title || 'Captured Site'}`)
  lines.push('')
  lines.push('> Feed this specification to your AI coding agent (Antigravity, Cursor, Claude, v0) and ask it to build the site in **React + Next.js + Tailwind CSS** (or your chosen framework) matching these exact visual tokens, structure, and copy.')
  lines.push('')
  lines.push('## 1. Page Metadata & Viewport')
  lines.push(`- **Source URL:** ${payload.source.url}`)
  lines.push(`- **Canvas Dimensions (1× CSS):** ${pageW}px × ${pageH}px`)
  lines.push(`- **Root Background:** \`${rootBg}\``)
  lines.push(`- **Stats:** ${payload.metadata?.elementCount || 0} elements · ${payload.metadata?.textCount || 0} text nodes · ${payload.metadata?.imageCount || 0} media · ${payload.metadata?.svgCount || 0} vector SVGs`)
  lines.push('')

  lines.push('## 2. Extracted Design Tokens')
  lines.push('### Colors')
  lines.push(`- **Surfaces / Backgrounds:** ${topEntries(bgColors, 8).map((e) => `\`${e.value}\` (${e.count})`).join(', ') || `\`${rootBg}\``}`)
  lines.push(`- **Text / Ink:** ${topEntries(textColors, 8).map((e) => `\`${e.value}\` (${e.count})`).join(', ') || 'default'}`)
  lines.push(`- **Borders / Outlines:** ${topEntries(borderColors, 6).map((e) => `\`${e.value}\` (${e.count})`).join(', ') || 'none'}`)
  if (gradients.size > 0) {
    lines.push(`- **Gradients:**`)
    topEntries(gradients, 5).forEach((g) => lines.push(`  - \`${g.value}\``))
  }

  lines.push('')
  lines.push('### Typography')
  lines.push(`- **Font Families:** ${topEntries(fontFamilies, 6).map((f) => `\`${f.value}\` (${f.count})`).join(', ') || 'Inter'}`)
  topEntries(typeScale, 10).forEach((t) => lines.push(`- \`${t.value}\` (×${t.count})`))

  lines.push('')
  lines.push('### Radii, Shadows & Container Widths')
  lines.push(`- **Container Max-Widths:** ${topEntries(containerWidths, 5).map((c) => `\`${c.value}\``).join(', ') || `\`${pageW}px\``}`)
  lines.push(`- **Border Radii:** ${topEntries(radii, 6).map((r) => `\`${r.value}\``).join(', ') || '`0px`'}`)
  if (shadows.size > 0) {
    lines.push('- **Shadows / Elevation:**')
    topEntries(shadows, 4).forEach((s) => lines.push(`  - \`${s.value}\``))
  }

  lines.push('')
  lines.push('## 3. Structural Layout Blueprint (DOM Hierarchy & Copy)')
  lines.push('```yaml')

  let emittedLines = 0
  const MAX_BLUEPRINT_LINES = 260

  function emitNode(node: CaptureNode, depth: number): void {
    if (emittedLines >= MAX_BLUEPRINT_LINES || depth > 7) return
    const indent = '  '.repeat(depth)
    const st = node.style || {}
    const x = px(node.bounds.x)
    const y = px(node.bounds.y)
    const w = px(node.bounds.width)
    const h = px(node.bounds.height)
    const roleTag = node.tag || node.type
    const details: string[] = [`pos: (${x},${y})`, `size: ${w}x${h}`]

    if (st.display && st.display !== 'block') details.push(`display: ${st.display}`)
    if (st.flexDirection && st.flexDirection !== 'row') details.push(`dir: ${st.flexDirection}`)
    if (st.gap) details.push(`gap: ${px(Number(st.gap))}px`)
    const bg = normalizeToHexOrCss(st.backgroundColor)
    if (bg) details.push(`bg: "${bg}"`)
    if (node.transform?.rotation) details.push(`rot: ${node.transform.rotation}deg`)

    if (node.type === 'text' && node.text) {
      const fs = st.fontSize ? `${px(Number(st.fontSize))}px` : ''
      const col = normalizeToHexOrCss(st.fill || st.color) || ''
      const txt = node.text.replace(/\s+/g, ' ').trim().slice(0, 120)
      lines.push(`${indent}- text: ${JSON.stringify(txt)} # ${fs} ${col} @ (${x},${y} ${w}x${h})`)
      emittedLines++
      return
    }

    if (node.type === 'image' || node.type === 'video') {
      const imgAsset = node.asset && node.asset.kind === 'image' ? node.asset : null
      const ref = sanitizeAssetRef(imgAsset?.url, imgAsset?.alt, w, h)
      lines.push(`${indent}- ${node.type}: "${ref}" # ${w}x${h} @ (${x},${y})`)
      emittedLines++
      return
    }

    if (node.type === 'svg') {
      lines.push(`${indent}- svg_icon: "${node.name || 'vector'}" # ${w}x${h} @ (${x},${y})`)
      emittedLines++
      return
    }

    // Skip empty wrapper layers with only 1 child and no styling
    const children = node.children || []
    if (
      depth > 0 &&
      children.length === 1 &&
      !bg &&
      !st.borderWidth &&
      !st.boxShadow &&
      !node.attrs?.href &&
      roleTag !== 'header' &&
      roleTag !== 'nav' &&
      roleTag !== 'section' &&
      roleTag !== 'main' &&
      roleTag !== 'footer' &&
      roleTag !== 'button' &&
      roleTag !== 'a'
    ) {
      emitNode(children[0], depth)
      return
    }

    const label = node.name && node.name !== roleTag ? ` (${node.name.slice(0, 32)})` : ''
    const hrefPart = node.attrs?.href ? `, href: "${node.attrs.href}"` : ''
    lines.push(`${indent}- ${roleTag}${label}: { ${details.join(', ')}${hrefPart} }`)
    emittedLines++

    for (const c of children) {
      if (emittedLines >= MAX_BLUEPRINT_LINES) {
        lines.push(`${indent}  # ... remaining nodes truncated for concise context ...`)
        break
      }
      emitNode(c, depth + 1)
    }
  }

  for (const child of payload.document.children || []) {
    emitNode(child, 0)
  }
  lines.push('```')

  if (interactions.length > 0) {
    lines.push('')
    lines.push('## 4. Buttons & Navigation Links')
    interactions.forEach((it) => {
      lines.push(`- **${it.label}** (\`<${it.tag}>\`) ${it.href ? `→ \`${it.href}\`` : ''}`)
    })
  }

  if (mediaList.length > 0) {
    lines.push('')
    lines.push('## 5. Media Inventory')
    mediaList.forEach((m, i) => {
      lines.push(`${i + 1}. \`${m.kind}\` (${m.size}) ${m.alt ? `**${m.alt}** ` : ''}— ${m.src}`)
    })
  }

  lines.push('')
  lines.push('## 6. Agent Implementation Guide')
  lines.push('1. Configure your Tailwind/CSS theme variables with the exact Surface, Text, Accent, and Border tokens in Section 2.')
  lines.push('2. Load the primary font families listed in Section 2 (via Google Fonts / `next/font`).')
  lines.push('3. Replicate each section from top (`y=0`) downward matching the container max-widths, flex/grid alignments, gaps, and exact copy from Section 3.')
  lines.push('4. Use semantic `<button>`, `<a href>`, `<header>`, `<main>`, `<section>`, and `<footer>` elements while preserving hover states and responsive breakpoints.')

  return lines.join('\n')
}
