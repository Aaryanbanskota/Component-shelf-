import { DesignStyle } from '../catalog/types'

export type Host = FrameNode | ComponentNode

export interface ThemeTokens {
  dark: boolean
  fg: string
  bg: string
  bgOpacity?: number
  muted: string
  surface: string
  surfaceHover: string
  border: string
  inverse: string
  destructive: string
  destructiveFg: string
  success: string
  successBg: string
  blue: string
  blueBg: string
  radiusSm?: number
  radiusCard?: number
  strokeWeight?: number
  stylePreset?: DesignStyle
}

const STYLE_MAP: Record<string, DesignStyle> = {
  'style-minimal-kit': 'minimal',
  'style-neumorphism-kit': 'neumorphism',
  'style-glassmorphism-card': 'glassmorphism',
  'style-brutalist-panel': 'brutalist',
  'style-neobrutalist-card': 'neobrutalism',
  'style-retro-pixel-ui': 'pixel',
  'style-claymorphism-card': 'claymorphism',
  'style-swiss-poster': 'swiss',
  'style-editorial-card': 'editorial',
  'style-material-surface': 'material',
  'style-fluent-acrylic': 'fluent',
  'style-ios-sheet': 'ios',
  'style-android-material3': 'android',
  'style-skeuomorphic-ctrl': 'skeuomorphism',
  'style-y2k-chrome': 'y2k',
  'style-cyberpunk-hud': 'cyberpunk',
  'style-retro-terminal-ui': 'retro-terminal',
  'style-aurora-glass': 'aurora',
  'style-bento-showcase': 'bento',
  'style-monochrome-grid': 'monochrome',
}

export function resolveStyleForItem(itemId: string, requested?: DesignStyle): DesignStyle {
  if (requested && requested !== 'default') return requested
  return STYLE_MAP[itemId] || 'default'
}

export function getTokens(theme: 'Light' | 'Dark', stylePreset: DesignStyle = 'default'): ThemeTokens {
  const dark = theme === 'Dark'
  const base: ThemeTokens = {
    dark,
    fg: dark ? '#fafafa' : '#09090b',
    bg: dark ? '#09090b' : '#ffffff',
    bgOpacity: 1,
    muted: dark ? '#a1a1aa' : '#71717a',
    surface: dark ? '#27272a' : '#f4f4f5',
    surfaceHover: dark ? '#18181b' : '#fafafa',
    border: dark ? '#3f3f46' : '#e4e4e7',
    inverse: dark ? '#09090b' : '#fafafa',
    destructive: dark ? '#ef4444' : '#dc2626',
    destructiveFg: '#fafafa',
    success: dark ? '#22c55e' : '#16a34a',
    successBg: dark ? '#14532d' : '#dcfce7',
    blue: dark ? '#38bdf8' : '#0284c7',
    blueBg: dark ? '#0c4a6e' : '#e0f2fe',
    radiusSm: 6,
    radiusCard: 12,
    strokeWeight: 1,
    stylePreset,
  }

  switch (stylePreset) {
    case 'minimal':
      return { ...base, surface: dark ? '#141416' : '#fafafa', border: dark ? '#26262a' : '#ececee', radiusSm: 4, radiusCard: 6 }
    case 'neumorphism':
      return { ...base, bg: dark ? '#1e2028' : '#e8ecf2', surface: dark ? '#262933' : '#dfe4ec', border: dark ? '#323643' : '#cfd6e2', radiusSm: 14, radiusCard: 20 }
    case 'glassmorphism':
      return { ...base, bg: dark ? '#181822' : '#f8fafc', bgOpacity: 0.78, surface: dark ? '#27273a' : '#e2e8f0', border: dark ? '#52527a' : '#cbd5e1', radiusSm: 12, radiusCard: 18 }
    case 'brutalist':
      return { ...base, bg: dark ? '#000000' : '#ffffff', fg: dark ? '#ffffff' : '#000000', border: dark ? '#ffffff' : '#000000', radiusSm: 0, radiusCard: 0, strokeWeight: 2 }
    case 'neobrutalism':
      return { ...base, bg: dark ? '#1c1917' : '#fef08a', surface: dark ? '#292524' : '#ffffff', border: '#09090b', fg: dark ? '#fef08a' : '#09090b', inverse: '#fef08a', radiusSm: 4, radiusCard: 6, strokeWeight: 2 }
    case 'pixel':
      return { ...base, bg: dark ? '#0f172a' : '#ecfccb', surface: dark ? '#1e293b' : '#d9f99d', border: dark ? '#4ade80' : '#14532d', blue: '#22c55e', radiusSm: 0, radiusCard: 0, strokeWeight: 2 }
    case 'claymorphism':
      return { ...base, bg: dark ? '#2e2640' : '#eef2ff', surface: dark ? '#3b3252' : '#ffffff', border: dark ? '#5b4f78' : '#c7d2fe', radiusSm: 18, radiusCard: 26, strokeWeight: 2 }
    case 'swiss':
      return { ...base, bg: dark ? '#111111' : '#fafaf9', border: '#dc2626', blue: '#dc2626', radiusSm: 0, radiusCard: 0, strokeWeight: 1.5 }
    case 'editorial':
      return { ...base, bg: dark ? '#1c1917' : '#fcfaf5', surface: dark ? '#292524' : '#f5f0e6', border: dark ? '#44403c' : '#d6d3c9', radiusSm: 2, radiusCard: 4 }
    case 'material':
      return { ...base, bg: dark ? '#141218' : '#fef7ff', surface: dark ? '#2b2930' : '#ece6f0', border: dark ? '#49454f' : '#cac4d0', blue: '#6750a4', radiusSm: 99, radiusCard: 16 }
    case 'fluent':
      return { ...base, bg: dark ? '#202020' : '#f3f3f3', surface: dark ? '#2b2b2b' : '#ffffff', border: dark ? '#3d3d3d' : '#e0e0e0', blue: '#0078d4', radiusSm: 4, radiusCard: 8 }
    case 'ios':
      return { ...base, bg: dark ? '#000000' : '#f2f2f7', surface: dark ? '#1c1c1e' : '#ffffff', border: dark ? '#38383a' : '#d1d1d6', blue: '#007aff', radiusSm: 10, radiusCard: 14 }
    case 'android':
      return { ...base, bg: dark ? '#121316' : '#f8f9fa', surface: dark ? '#1e2025' : '#e9eef6', border: dark ? '#44474e' : '#c4c7c5', blue: '#0b57d0', radiusSm: 99, radiusCard: 20 }
    case 'skeuomorphism':
      return { ...base, bg: dark ? '#1f2329' : '#e5e7eb', surface: dark ? '#2c313a' : '#f9fafb', border: dark ? '#4b5563' : '#9ca3af', radiusSm: 8, radiusCard: 12, strokeWeight: 1.5 }
    case 'y2k':
      return { ...base, bg: dark ? '#121a2f' : '#e0f2fe', surface: dark ? '#1e2b4d' : '#f0f9ff', border: '#38bdf8', blue: '#ec4899', radiusSm: 99, radiusCard: 20, strokeWeight: 1.5 }
    case 'cyberpunk':
      return { ...base, dark: true, bg: '#090a14', fg: '#22d3ee', muted: '#a5f3fc', surface: '#14162b', surfaceHover: '#1d203e', border: '#f43f5e', inverse: '#090a14', blue: '#f43f5e', radiusSm: 2, radiusCard: 4, strokeWeight: 1.5 }
    case 'retro-terminal':
      return { ...base, dark: true, bg: '#031206', fg: '#22c55e', muted: '#4ade80', surface: '#07220d', surfaceHover: '#0c3314', border: '#16a34a', inverse: '#031206', blue: '#22c55e', radiusSm: 0, radiusCard: 0, strokeWeight: 1.5 }
    case 'aurora':
      return { ...base, bg: dark ? '#0f1024' : '#f5f3ff', surface: dark ? '#1e1b4b' : '#ede9fe', border: dark ? '#6366f1' : '#c4b5fd', blue: '#7c3aed', radiusSm: 12, radiusCard: 18 }
    case 'bento':
      return { ...base, bg: dark ? '#0a0a0c' : '#f4f4f6', surface: dark ? '#18181c' : '#ffffff', border: dark ? '#27272e' : '#e4e4e7', radiusSm: 10, radiusCard: 20 }
    case 'monochrome':
      return { ...base, bg: dark ? '#000000' : '#ffffff', fg: dark ? '#ffffff' : '#000000', muted: dark ? '#a3a3a3' : '#525252', surface: dark ? '#171717' : '#f5f5f5', border: dark ? '#404040' : '#d4d4d4', blue: dark ? '#ffffff' : '#000000', blueBg: dark ? '#262626' : '#e5e5e5', success: dark ? '#e5e5e5' : '#171717', radiusSm: 4, radiusCard: 8 }
    default:
      return base
  }
}

export function paint(hex: string, opacity = 1): SolidPaint {
  const clean = hex.startsWith('#') ? hex.slice(1) : hex
  return {
    type: 'SOLID',
    color: {
      r: parseInt(clean.slice(0, 2), 16) / 255,
      g: parseInt(clean.slice(2, 4), 16) / 255,
      b: parseInt(clean.slice(4, 6), 16) / 255,
    },
    opacity,
  }
}

export function outline(node: GeometryMixin & MinimalStrokesMixin, color: string, weight = 1): void {
  node.strokes = [paint(color)]
  node.strokeWeight = weight
}

export interface BoxOpts {
  name: string
  mode?: 'VERTICAL' | 'HORIZONTAL'
  w?: number
  h?: number
  fillWidth?: boolean
  hugWidth?: boolean
  padding?: number | [number, number] | [number, number, number, number]
  gap?: number
  fill?: string
  fillOpacity?: number
  stroke?: string
  radius?: number
  align?: 'MIN' | 'CENTER' | 'MAX' | 'SPACE_BETWEEN'
  counterAlign?: 'MIN' | 'CENTER' | 'MAX'
  wrap?: boolean
  clips?: boolean
}

export function box(parent: Host, opts: BoxOpts): FrameNode
export function box(parent: Host, name: string, opts: Omit<BoxOpts, 'name'>): FrameNode
export function box(parent: Host, nameOrOpts: string | BoxOpts, maybeOpts?: Omit<BoxOpts, 'name'>): FrameNode {
  const opts: BoxOpts =
    typeof nameOrOpts === 'string' ? { name: nameOrOpts, ...(maybeOpts || {}) } : nameOrOpts
  const f = figma.createFrame()
  parent.appendChild(f)
  f.name = opts.name
  const mode = opts.mode || 'VERTICAL'
  f.layoutMode = mode

  const pad = opts.padding ?? 0
  if (typeof pad === 'number') {
    f.paddingTop = pad
    f.paddingBottom = pad
    f.paddingLeft = pad
    f.paddingRight = pad
  } else if (pad.length === 2) {
    f.paddingTop = pad[0]
    f.paddingBottom = pad[0]
    f.paddingLeft = pad[1]
    f.paddingRight = pad[1]
  } else {
    f.paddingTop = pad[0]
    f.paddingRight = pad[1]
    f.paddingBottom = pad[2]
    f.paddingLeft = pad[3]
  }

  f.itemSpacing = opts.gap ?? 12
  f.fills = opts.fill ? [paint(opts.fill, opts.fillOpacity ?? 1)] : []
  if (opts.stroke) outline(f, opts.stroke)
  f.cornerRadius = opts.radius ?? 0
  f.clipsContent = opts.clips ?? false

  if (mode === 'VERTICAL') {
    f.primaryAxisSizingMode = opts.h ? 'FIXED' : 'AUTO'
    f.counterAxisSizingMode = opts.hugWidth ? 'AUTO' : 'FIXED'
    f.primaryAxisAlignItems = opts.align || 'MIN'
    f.counterAxisAlignItems = opts.counterAlign || 'MIN'
  } else {
    f.primaryAxisSizingMode = opts.hugWidth ? 'AUTO' : 'FIXED'
    f.counterAxisSizingMode = opts.h ? 'FIXED' : 'AUTO'
    f.primaryAxisAlignItems = opts.align || 'MIN'
    f.counterAxisAlignItems = opts.counterAlign || 'CENTER'
    if (opts.wrap) {
      f.layoutWrap = 'WRAP'
      f.counterAxisSpacing = opts.gap ?? 8
    }
  }

  f.resize(Math.max(1, opts.w ?? 200), Math.max(1, opts.h ?? 1))

  if (opts.fillWidth && parent.layoutMode !== 'NONE') {
    f.layoutSizingHorizontal = 'FILL'
  } else if (opts.hugWidth && parent.layoutMode !== 'NONE') {
    f.layoutSizingHorizontal = 'HUG'
  }

  if (opts.h !== undefined) {
    f.layoutSizingVertical = 'FIXED'
  } else if (parent.layoutMode !== 'NONE') {
    f.layoutSizingVertical = 'HUG'
  }

  return f
}

export interface TextOpts {
  value: string
  size?: number
  color: string
  weight?: 'Regular' | 'Medium' | 'Semi Bold'
  width?: number
  fillWidth?: boolean
  align?: 'LEFT' | 'CENTER' | 'RIGHT'
  lineHeightPct?: number
}

export function text(parent: Host, opts: TextOpts): TextNode {
  const t = figma.createText()
  parent.appendChild(t)
  t.fontName = { family: 'Inter', style: opts.weight || 'Regular' }
  t.fontSize = opts.size ?? 14
  t.lineHeight = { unit: 'PERCENT', value: opts.lineHeightPct ?? 145 }
  t.fills = [paint(opts.color)]
  t.characters = opts.value
  t.name = opts.value.slice(0, 45) || 'Text'
  if (opts.align) t.textAlignHorizontal = opts.align

  if (opts.fillWidth && parent.layoutMode !== 'NONE') {
    t.resize(Math.max(1, opts.width ?? 100), 1)
    t.textAutoResize = 'HEIGHT'
    t.layoutSizingHorizontal = 'FILL'
  } else if (opts.width !== undefined) {
    t.resize(Math.max(1, opts.width), 1)
    t.textAutoResize = 'HEIGHT'
  } else {
    t.textAutoResize = 'WIDTH_AND_HEIGHT'
  }

  return t
}

export function line(parent: Host, color: string, width = 200, vertical = false): RectangleNode {
  const r = figma.createRectangle()
  parent.appendChild(r)
  r.name = vertical ? 'Vertical divider' : 'Divider'
  r.fills = [paint(color)]
  if (vertical) {
    r.resize(1, Math.max(1, width))
  } else {
    r.resize(Math.max(1, width), 1)
    if (parent.layoutMode !== 'NONE') {
      r.layoutSizingHorizontal = 'FILL'
    }
  }
  return r
}

export function buttonNode(
  parent: Host,
  tokens: ThemeTokens,
  title: string,
  opts: {
    style?: 'primary' | 'secondary' | 'outline' | 'destructive' | 'ghost'
    fillWidth?: boolean
    hugWidth?: boolean
    w?: number
    size?: 'sm' | 'md' | 'lg'
  } = {}
): FrameNode {
  const style = opts.style || 'primary'
  const fillBg =
    style === 'primary'
      ? tokens.fg
      : style === 'destructive'
        ? tokens.destructive
        : style === 'secondary'
          ? tokens.surface
          : style === 'outline'
            ? tokens.bg
            : undefined
  const textColor =
    style === 'primary'
      ? tokens.inverse
      : style === 'destructive'
        ? tokens.destructiveFg
        : tokens.fg
  const padV = opts.size === 'sm' ? 6 : opts.size === 'lg' ? 12 : 9
  const padH = opts.size === 'sm' ? 12 : opts.size === 'lg' ? 20 : 16

  const f = box(parent, {
    name: `Button / ${title}`,
    mode: 'HORIZONTAL',
    w: opts.w ?? 160,
    fillWidth: opts.fillWidth,
    hugWidth: opts.hugWidth,
    padding: [padV, padH],
    gap: 8,
    fill: fillBg,
    stroke: style === 'outline' ? tokens.border : undefined,
    radius: tokens.radiusSm ?? 6,
    align: 'CENTER',
    counterAlign: 'CENTER',
  })

  text(f, {
    value: title,
    size: opts.size === 'sm' ? 12 : 14,
    color: textColor,
    weight: 'Medium',
    align: 'CENTER',
    fillWidth: Boolean(opts.fillWidth && !opts.hugWidth),
  })

  return f
}

export function fieldNode(
  parent: Host,
  tokens: ThemeTokens,
  title: string,
  value: string,
  opts: {
    w?: number
    multi?: boolean
    helper?: string
    error?: string
    disabled?: boolean
  } = {}
): FrameNode {
  const group = box(parent, {
    name: `Field / ${title}`,
    mode: 'VERTICAL',
    w: opts.w ?? 300,
    fillWidth: true,
    gap: 6,
  })
  text(group, {
    value: title,
    size: 13,
    color: opts.error ? tokens.destructive : tokens.fg,
    weight: 'Medium',
    fillWidth: true,
  })
  const inputBox = box(group, {
    name: `${title} input`,
    mode: 'VERTICAL',
    w: opts.w ?? 300,
    fillWidth: true,
    padding: [10, 12],
    gap: 8,
    fill: opts.disabled ? tokens.surface : tokens.bg,
    stroke: opts.error ? tokens.destructive : tokens.border,
    radius: 6,
  })
  text(inputBox, {
    value,
    size: 14,
    color: tokens.muted,
    weight: 'Regular',
    fillWidth: true,
  })
  if (opts.multi) {
    const spacer = box(inputBox, {
      name: 'Writing space',
      mode: 'VERTICAL',
      w: 100,
      h: 48,
      fillWidth: true,
      gap: 0,
    })
    spacer.resize(100, 48)
  }
  if (opts.error || opts.helper) {
    text(group, {
      value: opts.error || opts.helper || '',
      size: 12,
      color: opts.error ? tokens.destructive : tokens.muted,
      weight: 'Regular',
      fillWidth: true,
    })
  }
  return group
}

export function headingNode(parent: Host, tokens: ThemeTokens, title: string, subtitle?: string, size = 22): void {
  const wrap = box(parent, {
    name: 'Header',
    mode: 'VERTICAL',
    fillWidth: true,
    gap: 4,
  })
  text(wrap, { value: title, size, color: tokens.fg, weight: 'Semi Bold', fillWidth: true })
  if (subtitle) {
    text(wrap, { value: subtitle, size: 14, color: tokens.muted, weight: 'Regular', fillWidth: true })
  }
}

export function toggleRow(
  parent: Host,
  tokens: ThemeTokens,
  title: string,
  enabled = true,
  subtitle?: string
): FrameNode {
  const row = box(parent, {
    name: `Switch / ${title}`,
    mode: 'HORIZONTAL',
    fillWidth: true,
    gap: 12,
    align: 'SPACE_BETWEEN',
    counterAlign: 'CENTER',
  })
  const copy = box(row, {
    name: 'Label',
    mode: 'VERTICAL',
    fillWidth: true,
    gap: 2,
  })
  text(copy, { value: title, size: 14, color: tokens.fg, weight: 'Medium', fillWidth: true })
  if (subtitle) {
    text(copy, { value: subtitle, size: 12, color: tokens.muted, weight: 'Regular', fillWidth: true })
  }
  const track = box(row, {
    name: `Track / ${enabled ? 'On' : 'Off'}`,
    mode: 'HORIZONTAL',
    w: 40,
    h: 24,
    padding: 3,
    gap: 0,
    fill: enabled ? tokens.fg : tokens.border,
    radius: 99,
    align: enabled ? 'MAX' : 'MIN',
    counterAlign: 'CENTER',
  })
  const knob = figma.createEllipse()
  track.appendChild(knob)
  knob.name = 'Thumb'
  knob.resize(18, 18)
  knob.fills = [paint(enabled ? tokens.inverse : tokens.bg)]
  return row
}

export function checkRow(
  parent: Host,
  tokens: ThemeTokens,
  title: string,
  opts: { checked?: boolean; radio?: boolean; subtitle?: string } = {}
): FrameNode {
  const checked = opts.checked ?? true
  const radio = opts.radio ?? false
  const row = box(parent, {
    name: title,
    mode: 'HORIZONTAL',
    fillWidth: true,
    gap: 10,
    counterAlign: opts.subtitle ? 'MIN' : 'CENTER',
  })
  const mark = box(row, {
    name: radio ? (checked ? 'Radio / Selected' : 'Radio / Unselected') : checked ? 'Checkbox / Checked' : 'Checkbox / Unchecked',
    mode: 'HORIZONTAL',
    w: 18,
    h: 18,
    gap: 0,
    fill: checked ? tokens.fg : tokens.bg,
    stroke: checked ? undefined : tokens.border,
    radius: radio ? 99 : 4,
    align: 'CENTER',
    counterAlign: 'CENTER',
  })
  if (checked) {
    if (radio) {
      const dot = figma.createEllipse()
      mark.appendChild(dot)
      dot.name = 'Dot'
      dot.resize(8, 8)
      dot.fills = [paint(tokens.inverse)]
    } else {
      text(mark, { value: '✓', size: 11, color: tokens.inverse, weight: 'Semi Bold' })
    }
  }
  const copy = box(row, {
    name: 'Copy',
    mode: 'VERTICAL',
    fillWidth: true,
    gap: 2,
  })
  text(copy, { value: title, size: 14, color: tokens.fg, weight: opts.subtitle ? 'Medium' : 'Regular', fillWidth: true })
  if (opts.subtitle) {
    text(copy, { value: opts.subtitle, size: 12, color: tokens.muted, weight: 'Regular', fillWidth: true })
  }
  return row
}

export function badgeNode(
  parent: Host,
  tokens: ThemeTokens,
  label: string,
  variant: 'Default' | 'Secondary' | 'Outline' | 'Destructive' = 'Default'
): FrameNode {
  const fill =
    variant === 'Default'
      ? tokens.fg
      : variant === 'Destructive'
        ? tokens.destructive
        : variant === 'Secondary'
          ? tokens.surface
          : tokens.bg
  const fg =
    variant === 'Default'
      ? tokens.inverse
      : variant === 'Destructive'
        ? tokens.destructiveFg
        : tokens.fg
  const b = box(parent, {
    name: `Badge / ${label}`,
    mode: 'HORIZONTAL',
    hugWidth: true,
    padding: [4, 10],
    gap: 4,
    fill,
    stroke: variant === 'Outline' ? tokens.border : undefined,
    radius: 99,
    align: 'CENTER',
    counterAlign: 'CENTER',
  })
  text(b, { value: label, size: 12, color: fg, weight: 'Medium' })
  return b
}

export function tableNode(parent: Host, tokens: ThemeTokens, rows?: string[][]): void {
  const data = rows || [
    ['Invoice', 'Status', 'Amount'],
    ['INV-001', 'Paid', '$250.00'],
    ['INV-002', 'Pending', '$150.00'],
    ['INV-003', 'Paid', '$350.00'],
  ]
  const tbl = box(parent, {
    name: 'Table',
    mode: 'VERTICAL',
    fillWidth: true,
    gap: 0,
    stroke: tokens.border,
    radius: 8,
    clips: true,
  })
  data.forEach((values, i) => {
    const row = box(tbl, {
      name: i === 0 ? 'Header row' : `Row ${i}`,
      mode: 'HORIZONTAL',
      fillWidth: true,
      padding: [10, 12],
      gap: 8,
      fill: i === 0 ? tokens.surface : tokens.bg,
      counterAlign: 'CENTER',
    })
    values.forEach((v, cIdx) => {
      text(row, {
        value: v,
        size: 12,
        color: i === 0 ? tokens.muted : tokens.fg,
        weight: i === 0 ? 'Medium' : 'Regular',
        fillWidth: true,
        align: cIdx === values.length - 1 ? 'RIGHT' : 'LEFT',
      })
    })
    if (i < data.length - 1) line(tbl, tokens.border)
  })
}
