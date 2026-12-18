import { CaptureBorders, CaptureNode, CaptureStyle } from './types'

export interface ParsedColor {
  r: number
  g: number
  b: number
  a: number
}

const NAMED_COLORS: Record<string, ParsedColor> = {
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
  transparent: { r: 0, g: 0, b: 0, a: 0 },
}

function linearToSrgbChannel(c: number): number {
  const clamped = Math.max(0, Math.min(1, c))
  return clamped <= 0.0031308 ? 12.92 * clamped : 1.055 * Math.pow(clamped, 1 / 2.4) - 0.055
}

function oklabToSrgb(L: number, a: number, b: number, alpha: number): ParsedColor {
  const l_ = L + 0.3963377774 * a + 0.2158037573 * b
  const m_ = L - 0.1055613458 * a - 0.0638541728 * b
  const s_ = L - 0.0894841775 * a - 1.291485548 * b
  const l = l_ * l_ * l_
  const m = m_ * m_ * m_
  const s = s_ * s_ * s_
  const lr = +4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s
  const lg = -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s
  const lb = -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s
  return {
    r: linearToSrgbChannel(lr),
    g: linearToSrgbChannel(lg),
    b: linearToSrgbChannel(lb),
    a: alpha,
  }
}

export function parseCssColor(raw?: string | null): ParsedColor | null {
  if (typeof raw !== 'string') return null
  const s = raw.trim().toLowerCase()
  if (!s || s === 'none' || s === 'initial' || s === 'inherit') return null

  if (NAMED_COLORS[s]) return NAMED_COLORS[s]

  // Hex: #RGB, #RGBA, #RRGGBB, #RRGGBBAA
  if (s.startsWith('#')) {
    const hex = s.slice(1)
    if (/^[0-9a-f]{3}$/.test(hex) || /^[0-9a-f]{4}$/.test(hex)) {
      const r = parseInt(hex[0] + hex[0], 16) / 255
      const g = parseInt(hex[1] + hex[1], 16) / 255
      const b = parseInt(hex[2] + hex[2], 16) / 255
      const a = hex.length === 4 ? parseInt(hex[3] + hex[3], 16) / 255 : 1
      return { r, g, b, a }
    }
    if (/^[0-9a-f]{6}$/.test(hex) || /^[0-9a-f]{8}$/.test(hex)) {
      const r = parseInt(hex.slice(0, 2), 16) / 255
      const g = parseInt(hex.slice(2, 4), 16) / 255
      const b = parseInt(hex.slice(4, 6), 16) / 255
      const a = hex.length === 8 ? parseInt(hex.slice(6, 8), 16) / 255 : 1
      return { r, g, b, a }
    }
    return null
  }

  // rgb(r, g, b) / rgba(r, g, b, a) / rgb(r g b / a)
  const rgbMatch = s.match(/^rgba?\(([^)]+)\)$/)
  if (rgbMatch) {
    const body = rgbMatch[1].replace(/\//g, ' ').replace(/,/g, ' ').trim()
    const parts = body.split(/\s+/).filter(Boolean)
    if (parts.length >= 3) {
      const ch = (tok: string) => {
        if (tok.endsWith('%')) return Math.max(0, Math.min(1, parseFloat(tok) / 100))
        return Math.max(0, Math.min(255, parseFloat(tok))) / 255
      }
      const r = ch(parts[0])
      const g = ch(parts[1])
      const b = ch(parts[2])
      let a = 1
      if (parts[3] !== undefined) {
        a = parts[3].endsWith('%') ? parseFloat(parts[3]) / 100 : parseFloat(parts[3])
        if (!Number.isFinite(a)) a = 1
        a = Math.max(0, Math.min(1, a))
      }
      if ([r, g, b].every((n) => Number.isFinite(n))) return { r, g, b, a }
    }
  }

  // hsl(h, s%, l%) / hsla(h, s%, l%, a) / hsl(h s% l% / a)
  const hslMatch = s.match(/^hsla?\(([^)]+)\)$/)
  if (hslMatch) {
    const body = hslMatch[1].replace(/\//g, ' ').replace(/,/g, ' ').trim()
    const parts = body.split(/\s+/).filter(Boolean)
    if (parts.length >= 3) {
      let h = parseFloat(parts[0])
      if (parts[0].endsWith('rad')) h = (h * 180) / Math.PI
      else if (parts[0].endsWith('turn')) h = h * 360
      h = ((h % 360) + 360) % 360
      const sat = Math.max(0, Math.min(1, parseFloat(parts[1]) / 100))
      const lig = Math.max(0, Math.min(1, parseFloat(parts[2]) / 100))
      let a = 1
      if (parts[3] !== undefined) {
        a = parts[3].endsWith('%') ? parseFloat(parts[3]) / 100 : parseFloat(parts[3])
        if (!Number.isFinite(a)) a = 1
        a = Math.max(0, Math.min(1, a))
      }
      if ([h, sat, lig].every((n) => Number.isFinite(n))) {
        const c = (1 - Math.abs(2 * lig - 1)) * sat
        const x = c * (1 - Math.abs(((h / 60) % 2) - 1))
        const m = lig - c / 2
        let r1 = 0, g1 = 0, b1 = 0
        if (h < 60) { r1 = c; g1 = x }
        else if (h < 120) { r1 = x; g1 = c }
        else if (h < 180) { g1 = c; b1 = x }
        else if (h < 240) { g1 = x; b1 = c }
        else if (h < 300) { r1 = x; b1 = c }
        else { r1 = c; b1 = x }
        return { r: r1 + m, g: g1 + m, b: b1 + m, a }
      }
    }
  }

  // color(srgb | srgb-linear | display-p3 r g b / a)
  const colorFnMatch = s.match(/^color\(\s*(srgb|srgb-linear|display-p3)\s+([^)]+)\)$/)
  if (colorFnMatch) {
    const space = colorFnMatch[1]
    const body = colorFnMatch[2].replace(/\//g, ' ').trim()
    const parts = body.split(/\s+/).filter(Boolean)
    if (parts.length >= 3) {
      const ch = (tok: string) =>
        tok.endsWith('%') ? parseFloat(tok) / 100 : parseFloat(tok)
      let r = ch(parts[0])
      let g = ch(parts[1])
      let b = ch(parts[2])
      let a = 1
      if (parts[3] !== undefined) {
        a = parts[3].endsWith('%') ? parseFloat(parts[3]) / 100 : parseFloat(parts[3])
        if (!Number.isFinite(a)) a = 1
        a = Math.max(0, Math.min(1, a))
      }
      if ([r, g, b].every((n) => Number.isFinite(n))) {
        if (space === 'srgb-linear') {
          return { r: linearToSrgbChannel(r), g: linearToSrgbChannel(g), b: linearToSrgbChannel(b), a }
        }
        if (space === 'display-p3') {
          // Convert Display-P3 -> linear P3 -> linear sRGB -> sRGB
          const toLin = (v: number) => (v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4))
          const pr = toLin(r), pg = toLin(g), pb = toLin(b)
          const sr = 1.2249401 * pr - 0.2249401 * pg
          const sg = -0.0420569 * pr + 1.0420569 * pg
          const sb = -0.0196376 * pr - 0.0786361 * pg + 1.0982737 * pb
          return { r: linearToSrgbChannel(sr), g: linearToSrgbChannel(sg), b: linearToSrgbChannel(sb), a }
        }
        return { r: Math.max(0, Math.min(1, r)), g: Math.max(0, Math.min(1, g)), b: Math.max(0, Math.min(1, b)), a }
      }
    }
  }

  // oklab(L a b / alpha) & oklch(L C H / alpha)
  const okMatch = s.match(/^(oklab|oklch)\(([^)]+)\)$/)
  if (okMatch) {
    const mode = okMatch[1]
    const body = okMatch[2].replace(/\//g, ' ').trim()
    const parts = body.split(/\s+/).filter(Boolean)
    if (parts.length >= 3) {
      const parseL = (t: string) => (t.endsWith('%') ? parseFloat(t) / 100 : parseFloat(t))
      const L = parseL(parts[0])
      let a = 1
      if (parts[3] !== undefined) {
        a = parts[3].endsWith('%') ? parseFloat(parts[3]) / 100 : parseFloat(parts[3])
        if (!Number.isFinite(a)) a = 1
        a = Math.max(0, Math.min(1, a))
      }
      if (mode === 'oklab') {
        const oa = parts[1].endsWith('%') ? (parseFloat(parts[1]) / 100) * 0.4 : parseFloat(parts[1])
        const ob = parts[2].endsWith('%') ? (parseFloat(parts[2]) / 100) * 0.4 : parseFloat(parts[2])
        if ([L, oa, ob].every(Number.isFinite)) return oklabToSrgb(L, oa, ob, a)
      } else {
        const C = parts[1].endsWith('%') ? (parseFloat(parts[1]) / 100) * 0.4 : parseFloat(parts[1])
        let H = parseFloat(parts[2])
        if (parts[2].endsWith('rad')) H = (H * 180) / Math.PI
        else if (parts[2].endsWith('turn')) H = H * 360
        const hRad = (H * Math.PI) / 180
        if ([L, C, hRad].every(Number.isFinite)) {
          return oklabToSrgb(L, C * Math.cos(hRad), C * Math.sin(hRad), a)
        }
      }
    }
  }

  return null
}

export function cssColorToSolidPaint(raw?: string | null): SolidPaint | null {
  const c = parseCssColor(raw)
  if (!c || c.a <= 0.001) return null
  return {
    type: 'SOLID',
    color: { r: c.r, g: c.g, b: c.b },
    opacity: c.a,
  }
}

export function parsePx(raw?: string | number | null, fallback?: number): number | undefined {
  if (typeof raw === 'number') return Number.isFinite(raw) ? raw : fallback
  if (typeof raw !== 'string') return fallback
  const s = raw.trim().toLowerCase()
  if (!s || s === 'auto' || s === 'normal' || s === 'none') return fallback
  if (s.endsWith('rem') || s.endsWith('em')) {
    const n = parseFloat(s)
    return Number.isFinite(n) ? n * 16 : fallback
  }
  const n = parseFloat(s)
  return Number.isFinite(n) ? n : fallback
}

export function parseBorderRadius(raw?: string | number | null): number {
  if (typeof raw === 'number') return Number.isFinite(raw) ? Math.max(0, raw) : 0
  if (typeof raw !== 'string') return 0
  const first = raw.trim().split(/\s+/)[0]
  const n = parsePx(first, 0)
  return n !== undefined ? Math.max(0, Math.round(n)) : 0
}

export function parsePadding(raw?: number[] | string): [number, number, number, number] {
  if (Array.isArray(raw)) {
    const nums = raw.map((n) => (Number.isFinite(Number(n)) ? Math.max(0, Number(n)) : 0))
    if (nums.length >= 4) return [nums[0], nums[1], nums[2], nums[3]]
    if (nums.length === 2) return [nums[0], nums[1], nums[0], nums[1]]
    if (nums.length === 1) return [nums[0], nums[0], nums[0], nums[0]]
    return [0, 0, 0, 0]
  }
  if (typeof raw === 'string') {
    const parts = raw
      .trim()
      .split(/\s+/)
      .map((p) => Math.max(0, parsePx(p, 0) ?? 0))
    if (parts.length >= 4) return [parts[0], parts[1], parts[2], parts[3]]
    if (parts.length === 2) return [parts[0], parts[1], parts[0], parts[1]]
    if (parts.length === 1) return [parts[0], parts[0], parts[0], parts[0]]
  }
  return [0, 0, 0, 0]
}

export function parseBoxShadow(
  raw?: string | null,
  scale = 1
): Array<DropShadowEffect | InnerShadowEffect> {
  if (typeof raw !== 'string') return []
  const s = raw.trim()
  if (!s || s === 'none') return []

  // Split top-level shadows outside parentheses (Tailwind often stacks 3-5 ring/drop shadows)
  const segments = s.split(/,(?![^()]*\))/).slice(0, 6)
  const out: Array<DropShadowEffect | InnerShadowEffect> = []

  for (const seg of segments) {
    const clean = seg.trim()
    if (!clean) continue

    const isInset = /\binset\b/i.test(clean)
    const noInset = clean.replace(/\binset\b/gi, '').trim()
    const colorMatch = noInset.match(/(?:rgba?|hsla?|color)\([^)]+\)|#[0-9a-f]{3,8}/i)
    const parsedColor = colorMatch ? parseCssColor(colorMatch[0]) : { r: 0, g: 0, b: 0, a: 0.16 }
    if (parsedColor && parsedColor.a <= 0.001) continue
    const withoutColor = colorMatch ? noInset.replace(colorMatch[0], '').trim() : noInset
    const nums = withoutColor
      .split(/\s+/)
      .map((t) => parsePx(t))
      .filter((n): n is number => typeof n === 'number' && Number.isFinite(n))

    if (nums.length >= 2) {
      out.push({
        type: isInset ? 'INNER_SHADOW' : 'DROP_SHADOW',
        color: parsedColor || { r: 0, g: 0, b: 0, a: 0.16 },
        offset: { x: nums[0] * scale, y: nums[1] * scale },
        radius: Math.max(0, (nums[2] ?? 0) * scale),
        spread: (nums[3] ?? 0) * scale,
        visible: true,
        blendMode: 'NORMAL',
      })
    }
  }

  return out
}

export function parsePrimaryFontFamilies(fontFamily?: string): string[] {
  const generic = new Set([
    'sans-serif',
    'serif',
    'monospace',
    'cursive',
    'fantasy',
    'system-ui',
    'ui-sans-serif',
    'ui-serif',
    'ui-monospace',
    '-apple-system',
    'blinkmacsystemfont',
    'segoe ui',
  ])
  const out: string[] = []
  if (typeof fontFamily === 'string') {
    for (const part of fontFamily.split(',')) {
      const clean = part.replace(/['"]/g, '').trim()
      if (!clean || generic.has(clean.toLowerCase()) || out.includes(clean)) continue
      out.push(clean)
    }
  }
  if (!out.includes('Inter')) out.push('Inter')
  return out
}

export function parseFontWeightStyleCandidates(weight?: string | number, fontStyle?: string): string[] {
  const isItalic = String(fontStyle || '').toLowerCase().includes('italic')
  const wStr = String(weight ?? '').trim().toLowerCase()
  const num = Number(weight)
  let base: string[]
  if (Number.isFinite(num) && num >= 900) {
    base = ['Black', 'Extra Bold', 'Bold', 'Semi Bold', 'Medium', 'Regular']
  } else if (Number.isFinite(num) && num >= 800) {
    base = ['Extra Bold', 'Black', 'Bold', 'Semi Bold', 'Medium', 'Regular']
  } else if (wStr === 'bold' || (Number.isFinite(num) && num >= 700)) {
    base = ['Bold', 'Semi Bold', 'Medium', 'Regular']
  } else if (wStr.includes('semi') || (Number.isFinite(num) && num >= 600)) {
    base = ['Semi Bold', 'Bold', 'Medium', 'Regular']
  } else if (wStr === 'medium' || (Number.isFinite(num) && num >= 500)) {
    base = ['Medium', 'Regular', 'Semi Bold']
  } else if (wStr === 'light' || (Number.isFinite(num) && num > 0 && num <= 350)) {
    base = num <= 150 ? ['Thin', 'Extra Light', 'Light', 'Regular'] : num <= 250 ? ['Extra Light', 'Light', 'Thin', 'Regular'] : ['Light', 'Regular']
  } else {
    base = ['Regular']
  }
  if (!isItalic) return base
  const withItalic: string[] = []
  for (const s of base) {
    withItalic.push(s === 'Regular' ? 'Italic' : `${s} Italic`)
  }
  return [...withItalic, ...base]
}

export function parseRadii(style?: CaptureStyle, scale = 1): [number, number, number, number] {
  if (!style) return [0, 0, 0, 0]
  if (Array.isArray(style.radii) && style.radii.length >= 4) {
    return [
      Math.max(0, Math.round(style.radii[0] * scale)),
      Math.max(0, Math.round(style.radii[1] * scale)),
      Math.max(0, Math.round(style.radii[2] * scale)),
      Math.max(0, Math.round(style.radii[3] * scale)),
    ]
  }
  const r = Math.round(parseBorderRadius(style.borderRadius) * scale)
  return [r, r, r, r]
}

export interface ParsedBorderResult {
  paint: SolidPaint | null
  top: number
  right: number
  bottom: number
  left: number
  dashPattern?: number[]
  strokeAlign?: 'INSIDE' | 'OUTSIDE' | 'CENTER'
}

export function parseBorders(style?: CaptureStyle, scale = 1): ParsedBorderResult | null {
  if (!style) return null
  const b: CaptureBorders | undefined = style.borders
  if (b) {
    const sides = [b.top, b.right, b.bottom, b.left]
    const active = sides.find((s) => s && s.width > 0 && s.color)
    if (active) {
      const paint = cssColorToSolidPaint(active.color)
      if (paint) {
        const stName = String(active.style || 'solid').toLowerCase()
        const dashPattern =
          stName === 'dashed' ? [Math.max(3, Math.round(active.width * 3 * scale)), Math.max(2, Math.round(active.width * 2 * scale))]
          : stName === 'dotted' ? [Math.max(1, Math.round(active.width * scale)), Math.max(2, Math.round(active.width * 2 * scale))]
          : undefined
        return {
          paint,
          top: b.top && b.top.width > 0 ? Math.max(1, Math.round(b.top.width * scale)) : 0,
          right: b.right && b.right.width > 0 ? Math.max(1, Math.round(b.right.width * scale)) : 0,
          bottom: b.bottom && b.bottom.width > 0 ? Math.max(1, Math.round(b.bottom.width * scale)) : 0,
          left: b.left && b.left.width > 0 ? Math.max(1, Math.round(b.left.width * scale)) : 0,
          dashPattern,
          strokeAlign: 'INSIDE',
        }
      }
    }
  }
  const paint = cssColorToSolidPaint(style.borderColor)
  const w = parsePx(style.borderWidth, 0) ?? 0
  if (paint && w > 0) {
    const scaled = Math.max(1, Math.round(w * scale))
    return { paint, top: scaled, right: scaled, bottom: scaled, left: scaled, strokeAlign: 'INSIDE' }
  }
  if (style.outline && style.outline.width > 0 && style.outline.color) {
    const oPaint = cssColorToSolidPaint(style.outline.color)
    if (oPaint) {
      const scaled = Math.max(1, Math.round(style.outline.width * scale))
      const stName = String(style.outline.style || 'solid').toLowerCase()
      return {
        paint: oPaint,
        top: scaled,
        right: scaled,
        bottom: scaled,
        left: scaled,
        dashPattern: stName === 'dashed' ? [scaled * 3, scaled * 2] : stName === 'dotted' ? [scaled, scaled * 2] : undefined,
        strokeAlign: 'OUTSIDE',
      }
    }
  }
  return null
}

function splitCssArgs(body: string): string[] {
  const args: string[] = []
  let depth = 0
  let cur = ''
  for (const ch of body) {
    if (ch === '(') depth++
    if (ch === ')') depth--
    if (ch === ',' && depth === 0) {
      args.push(cur.trim())
      cur = ''
    } else {
      cur += ch
    }
  }
  if (cur.trim()) args.push(cur.trim())
  return args
}

function parseColorStops(rawStops: string[]): ColorStop[] {
  const colorStops: ColorStop[] = []
  rawStops.forEach((tok, idx) => {
    const cMatch = tok.match(/(?:rgba?|hsla?|oklab|oklch|color)\([^)]+\)|#[0-9a-f]{3,8}|\b[a-z]+\b/i)
    const c = cMatch ? parseCssColor(cMatch[0]) : null
    if (!c) return
    const pctMatch = tok.match(/(\d+(?:\.\d+)?)%/)
    const pos = pctMatch
      ? Math.max(0, Math.min(1, parseFloat(pctMatch[1]) / 100))
      : rawStops.length > 1
        ? idx / (rawStops.length - 1)
        : 0
    colorStops.push({ position: pos, color: { r: c.r, g: c.g, b: c.b, a: c.a } })
  })
  return colorStops
}

export function parseCssGradient(raw?: string | null): Paint | null {
  if (typeof raw !== 'string') return null
  const s = raw.trim()

  const radialMatch = s.match(/^(?:repeating-)?radial-gradient\(([\s\S]+)\)$/i)
  if (radialMatch) {
    const args = splitCssArgs(radialMatch[1])
    if (args.length < 2) return null
    let stopStart = 0
    let cx = 0.5
    let cy = 0.5
    const first = args[0].toLowerCase()
    if (!/(?:rgba?|hsla?|color)\(|^#[0-9a-f]{3,8}/i.test(first) && !NAMED_COLORS[first.split(/\s+/)[0]]) {
      stopStart = 1
      const atMatch = first.match(/\bat\s+([^\s]+)(?:\s+([^\s]+))?/i)
      if (atMatch) {
        const mapCoord = (tok: string, axis: 'x' | 'y'): number => {
          if (tok === 'left' || tok === 'top') return 0
          if (tok === 'right' || tok === 'bottom') return 1
          if (tok === 'center') return 0.5
          if (tok.endsWith('%')) return Math.max(0, Math.min(1, parseFloat(tok) / 100))
          return axis === 'x' ? 0.5 : 0.5
        }
        cx = mapCoord(atMatch[1], 'x')
        cy = atMatch[2] ? mapCoord(atMatch[2], 'y') : 0.5
      }
    }
    const stops = parseColorStops(args.slice(stopStart))
    if (stops.length < 2) {
      return stops[0] ? { type: 'SOLID', color: { r: stops[0].color.r, g: stops[0].color.g, b: stops[0].color.b }, opacity: stops[0].color.a } : null
    }
    return {
      type: 'GRADIENT_RADIAL',
      gradientStops: stops,
      gradientTransform: [
        [1, 0, 0.5 - cx],
        [0, 1, 0.5 - cy],
      ],
    }
  }

  const conicMatch = s.match(/^(?:repeating-)?conic-gradient\(([\s\S]+)\)$/i)
  if (conicMatch) {
    const args = splitCssArgs(conicMatch[1])
    const first = args[0]?.toLowerCase() || ''
    const hasPrefix = first.startsWith('from ') || first.includes(' at ')
    const stops = parseColorStops(args.slice(hasPrefix ? 1 : 0))
    if (stops.length >= 2) {
      return {
        type: 'GRADIENT_ANGULAR',
        gradientStops: stops,
        gradientTransform: [
          [1, 0, 0],
          [0, 1, 0],
        ],
      }
    }
  }

  const match = s.match(/^(?:repeating-)?linear-gradient\(([\s\S]+)\)$/i)
  if (!match) {
    const colMatch = s.match(/(?:rgba?|hsla?|color)\([^)]+\)|#[0-9a-f]{3,8}/i)
    return colMatch ? cssColorToSolidPaint(colMatch[0]) : null
  }

  const args = splitCssArgs(match[1])
  if (args.length < 2) return null

  let deg = 180
  let stopStartIdx = 0
  const first = args[0].toLowerCase()
  if (first.endsWith('deg')) {
    const parsedDeg = parseFloat(first)
    if (Number.isFinite(parsedDeg)) deg = parsedDeg
    stopStartIdx = 1
  } else if (first.startsWith('to ')) {
    if (first.includes('right') && first.includes('bottom')) deg = 135
    else if (first.includes('right') && first.includes('top')) deg = 45
    else if (first.includes('left') && first.includes('bottom')) deg = 225
    else if (first.includes('left') && first.includes('top')) deg = 315
    else if (first.includes('right')) deg = 90
    else if (first.includes('left')) deg = 270
    else if (first.includes('top')) deg = 0
    stopStartIdx = 1
  }

  const colorStops = parseColorStops(args.slice(stopStartIdx))
  if (colorStops.length < 2) return colorStops[0] ? { type: 'SOLID', color: { r: colorStops[0].color.r, g: colorStops[0].color.g, b: colorStops[0].color.b }, opacity: colorStops[0].color.a } : null

  // Exact CSS linear-gradient angle transform in normalized [0..1] Figma space:
  // CSS 0deg = bottom->top (dx=0, dy=-1), 90deg = left->right (dx=1, dy=0), 180deg = top->bottom (dx=0, dy=1)
  const rad = (deg * Math.PI) / 180
  const dx = Math.sin(rad)
  const dy = -Math.cos(rad)
  const x0 = 0.5 - 0.5 * dx - 0.5 * dy
  const y0 = 0.5 + 0.5 * dy - 0.5 * dx
  return {
    type: 'GRADIENT_LINEAR',
    gradientStops: colorStops,
    gradientTransform: [
      [dx, dy, x0],
      [-dy, dx, y0],
    ],
  }
}

export function parseBlurEffect(
  raw: string | null | undefined,
  type: 'LAYER_BLUR' | 'BACKGROUND_BLUR',
  scale = 1
): BlurEffect | null {
  if (typeof raw !== 'string') return null
  const m = raw.match(/blur\(\s*([\d.]+)px\s*\)/i)
  if (!m) return null
  const radius = Math.max(0, parseFloat(m[1]) * scale)
  if (!Number.isFinite(radius) || radius <= 0.1) return null
  return {
    type,
    blurType: 'NORMAL',
    radius,
    visible: true,
  }
}

const BLEND_MODE_MAP: Record<string, BlendMode> = {
  multiply: 'MULTIPLY',
  screen: 'SCREEN',
  overlay: 'OVERLAY',
  darken: 'DARKEN',
  lighten: 'LIGHTEN',
  'color-dodge': 'COLOR_DODGE',
  'color-burn': 'COLOR_BURN',
  'hard-light': 'HARD_LIGHT',
  'soft-light': 'SOFT_LIGHT',
  difference: 'DIFFERENCE',
  exclusion: 'EXCLUSION',
  hue: 'HUE',
  saturation: 'SATURATION',
  color: 'COLOR',
  luminosity: 'LUMINOSITY',
}

export function parseBlendMode(raw?: string | null): BlendMode | null {
  if (typeof raw !== 'string') return null
  return BLEND_MODE_MAP[raw.trim().toLowerCase()] || null
}

export interface InferredAutoLayout {
  layoutMode: 'HORIZONTAL' | 'VERTICAL'
  gap: number
  padding: [number, number, number, number]
  primaryAxisAlignItems: 'MIN' | 'CENTER' | 'MAX' | 'SPACE_BETWEEN'
  counterAxisAlignItems: 'MIN' | 'CENTER' | 'MAX'
  wrap: boolean
}

export function inferAutoLayout(node: CaptureNode, scale = 1): InferredAutoLayout | null {
  const st = node.style || {}
  const disp = String(st.display || '').toLowerCase()
  const children = node.children || []
  if (disp !== 'flex' && disp !== 'inline-flex') return null
  if (children.length === 0) return null

  const dir = String(st.flexDirection || 'row').toLowerCase()
  if (dir !== 'row' && dir !== 'column') return null

  // If any child explicitly uses absolute/fixed positioning, pseudo/marker offsets, or zero bounds, keep relative placement
  for (const child of children) {
    const pos = String(child.style?.position || '').toLowerCase()
    if (pos === 'absolute' || pos === 'fixed' || child.pseudo || child.marker || (child.transform && child.transform.rotation)) {
      return null
    }
    if (child.bounds.width <= 0 && child.bounds.height <= 0) return null
  }

  const wrap = String(st.flexWrap || '').toLowerCase() === 'wrap'
  const isRow = dir === 'row'

  // Verify non-overlapping sequential order along main axis when nowrap
  if (!wrap && children.length > 1) {
    for (let i = 1; i < children.length; i++) {
      const prev = children[i - 1].bounds
      const curr = children[i].bounds
      if (isRow) {
        if (curr.x + 2 < prev.x + prev.width) return null
      } else {
        if (curr.y + 2 < prev.y + prev.height) return null
      }
    }
  }

  const rawGap = isRow
    ? parsePx(st.columnGap ?? st.gap, undefined)
    : parsePx(st.rowGap ?? st.gap, undefined)
  let gap = rawGap !== undefined ? Math.max(0, Math.round(rawGap * scale)) : 0

  if (rawGap === undefined && children.length > 1 && !wrap) {
    const diffs: number[] = []
    for (let i = 1; i < children.length; i++) {
      const prev = children[i - 1].bounds
      const curr = children[i].bounds
      const d = isRow ? curr.x - (prev.x + prev.width) : curr.y - (prev.y + prev.height)
      diffs.push(Math.max(0, Math.round(d * scale)))
    }
    gap = diffs[0] ?? 0
  }

  const rawPad = parsePadding(st.padding)
  const scaledPad: [number, number, number, number] = [
    Math.round(rawPad[0] * scale),
    Math.round(rawPad[1] * scale),
    Math.round(rawPad[2] * scale),
    Math.round(rawPad[3] * scale),
  ]

  const jc = String(st.justifyContent || 'flex-start').toLowerCase()
  let primaryAxisAlignItems: InferredAutoLayout['primaryAxisAlignItems'] = 'MIN'
  if (jc === 'center') primaryAxisAlignItems = 'CENTER'
  else if (jc === 'flex-end' || jc === 'end') primaryAxisAlignItems = 'MAX'
  else if (jc === 'space-between') primaryAxisAlignItems = 'SPACE_BETWEEN'

  const ai = String(st.alignItems || 'stretch').toLowerCase()
  let counterAxisAlignItems: InferredAutoLayout['counterAxisAlignItems'] = 'MIN'
  if (ai === 'center') counterAxisAlignItems = 'CENTER'
  else if (ai === 'flex-end' || ai === 'end') counterAxisAlignItems = 'MAX'

  return {
    layoutMode: isRow ? 'HORIZONTAL' : 'VERTICAL',
    gap,
    padding: scaledPad,
    primaryAxisAlignItems,
    counterAxisAlignItems,
    wrap,
  }
}

/**
 * Verifies that applying Figma Auto Layout won't shift any child >3px from its
 * browser-captured (x, y) coordinates (prevents navbars, margin:auto spacers,
 * justify-around/evenly, or asymmetrical cards from sliding to the side).
 */
export function shouldApplyAutoLayout(
  node: CaptureNode,
  auto: InferredAutoLayout,
  scale = 1
): boolean {
  const st = node.style || {}
  const children = node.children || []
  if (children.length === 0) return false
  if (auto.wrap && children.length > 1) return false

  const jc = String(st.justifyContent || 'flex-start').toLowerCase()
  if (jc.includes('around') || jc.includes('evenly')) return false

  const isRow = auto.layoutMode === 'HORIZONTAL'
  const tol = 1.5
  const pw = node.bounds.width * scale
  const ph = node.bounds.height * scale
  const [pt, pr, pb, pl] = auto.padding

  // If any child is a text node with non-left alignment or multi-line wrapping,
  // or if container has borders that shift inner content box, keep exact (x, y) placement.
  if (st.borders && (st.borders.top?.width || st.borders.right?.width || st.borders.bottom?.width || st.borders.left?.width)) {
    return false
  }
  for (const c of children) {
    if (c.type === 'text') {
      const ta = String(c.style?.textAlign || 'left').toLowerCase()
      if (ta !== 'left' && ta !== 'start') return false
      if (c.lines && c.lines.length > 1) return false
    }
  }

  // Verify uniform gap & starting offset for MIN alignment
  if (children.length > 1 && auto.primaryAxisAlignItems === 'MIN') {
    const firstStart = (isRow ? children[0].bounds.x : children[0].bounds.y) * scale
    const expectedStart = isRow ? pl : pt
    if (Math.abs(firstStart - expectedStart) > tol) return false

    for (let i = 1; i < children.length; i++) {
      const prev = children[i - 1].bounds
      const curr = children[i].bounds
      const actualGap = isRow
        ? (curr.x - (prev.x + prev.width)) * scale
        : (curr.y - (prev.y + prev.height)) * scale
      if (Math.abs(actualGap - auto.gap) > tol) return false
    }
  } else if (children.length >= 1 && (auto.primaryAxisAlignItems === 'CENTER' || auto.primaryAxisAlignItems === 'MAX')) {
    // Check total span matches Figma packing within tolerance
    let sum = 0
    for (const c of children) {
      sum += (isRow ? c.bounds.width : c.bounds.height) * scale
    }
    sum += auto.gap * Math.max(0, children.length - 1)
    const avail = (isRow ? pw - pl - pr : ph - pt - pb)
    const expectedFirst =
      auto.primaryAxisAlignItems === 'CENTER'
        ? (isRow ? pl : pt) + (avail - sum) / 2
        : (isRow ? pw - pr : ph - pb) - sum
    const actualFirst = (isRow ? children[0].bounds.x : children[0].bounds.y) * scale
    if (Math.abs(actualFirst - expectedFirst) > tol + 2) return false
  } else if (children.length >= 2 && auto.primaryAxisAlignItems === 'SPACE_BETWEEN') {
    const firstActual = (isRow ? children[0].bounds.x : children[0].bounds.y) * scale
    const expectedFirst = isRow ? pl : pt
    if (Math.abs(firstActual - expectedFirst) > tol + 2) return false
    if (children.length > 2) return false // Multi-item space-between can drift if CSS had margin:auto
  }

  // Verify cross-axis alignment on every child
  for (const c of children) {
    const cCross = (isRow ? c.bounds.y : c.bounds.x) * scale
    const cSize = (isRow ? c.bounds.height : c.bounds.width) * scale
    const pCrossStart = isRow ? pt : pl
    const pCrossEnd = isRow ? pb : pr
    const pSize = isRow ? ph : pw
    let expected = pCrossStart
    if (auto.counterAxisAlignItems === 'CENTER') {
      expected = pCrossStart + (pSize - pCrossStart - pCrossEnd - cSize) / 2
    } else if (auto.counterAxisAlignItems === 'MAX') {
      expected = pSize - pCrossEnd - cSize
    }
    if (Math.abs(cCross - expected) > tol + 2) return false
  }

  return true
}
