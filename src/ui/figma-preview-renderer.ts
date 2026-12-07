import { getEntryById } from '../catalog'
import { InsertParams } from '../catalog/types'
import { buildChanhDai } from '../plugin/builders/chanhdai'
import { buildCreativeDevtoolsAssets } from '../plugin/builders/creative-devtools-assets'
import { buildDesignKits } from '../plugin/builders/design-kits'
import { buildExisting23 } from '../plugin/builders/existing'
import { buildExtendedFamilies } from '../plugin/builders/extended-families'
import { buildFamilyComponent } from '../plugin/builders/families'
import { buildFramer } from '../plugin/builders/framer'
import { buildPackComponent } from '../plugin/builders/pack-builder'
import { buildReui } from '../plugin/builders/reui'
import { buildShadcn } from '../plugin/builders/shadcn'
import { ImportedSiteSpec, buildFullSites, buildImportedMakeSite } from '../plugin/builders/sites'
import { getTokens, resolveStyleForItem } from '../plugin/figma-helpers'
import { applyRootContainerStyle } from '../plugin/root-style'

interface VirtualNode {
  type: 'COMPONENT' | 'COMPONENT_SET' | 'FRAME' | 'TEXT' | 'RECTANGLE' | 'ELLIPSE'
  name: string
  description: string
  parent: VirtualNode | null
  children: VirtualNode[]
  x: number
  y: number
  width: number
  height: number
  layoutMode: 'NONE' | 'VERTICAL' | 'HORIZONTAL'
  layoutWrap: 'NO_WRAP' | 'WRAP'
  primaryAxisSizingMode: 'AUTO' | 'FIXED'
  counterAxisSizingMode: 'AUTO' | 'FIXED'
  primaryAxisAlignItems: 'MIN' | 'CENTER' | 'MAX' | 'SPACE_BETWEEN'
  counterAxisAlignItems: 'MIN' | 'CENTER' | 'MAX'
  paddingTop: number
  paddingBottom: number
  paddingLeft: number
  paddingRight: number
  itemSpacing: number
  counterAxisSpacing: number
  layoutSizingHorizontal: 'FIXED' | 'HUG' | 'FILL'
  layoutSizingVertical: 'FIXED' | 'HUG' | 'FILL'
  fills: ReadonlyArray<Paint>
  strokes: ReadonlyArray<Paint>
  strokeWeight: number
  cornerRadius: number
  clipsContent: boolean
  fontName: { family: string; style: string }
  fontSize: number
  lineHeight: { unit: 'AUTO' | 'PERCENT' | 'PIXELS'; value?: number }
  characters: string
  textAutoResize: 'NONE' | 'HEIGHT' | 'WIDTH_AND_HEIGHT'
  textAlignHorizontal: 'LEFT' | 'CENTER' | 'RIGHT'
  appendChild(child: VirtualNode): void
  resize(w: number, h: number): void
}

function makeVirtualNode(type: VirtualNode['type']): VirtualNode {
  return {
    type,
    name: type,
    description: '',
    parent: null,
    children: [],
    x: 0,
    y: 0,
    width: 100,
    height: 100,
    layoutMode: 'NONE',
    layoutWrap: 'NO_WRAP',
    primaryAxisSizingMode: 'AUTO',
    counterAxisSizingMode: 'AUTO',
    primaryAxisAlignItems: 'MIN',
    counterAxisAlignItems: 'MIN',
    paddingTop: 0,
    paddingBottom: 0,
    paddingLeft: 0,
    paddingRight: 0,
    itemSpacing: 0,
    counterAxisSpacing: 0,
    layoutSizingHorizontal: 'FIXED',
    layoutSizingVertical: 'HUG',
    fills: [],
    strokes: [],
    strokeWeight: 1,
    cornerRadius: 0,
    clipsContent: false,
    fontName: { family: 'Inter', style: 'Regular' },
    fontSize: 14,
    lineHeight: { unit: 'AUTO' },
    characters: '',
    textAutoResize: 'NONE',
    textAlignHorizontal: 'LEFT',
    appendChild(child: VirtualNode) {
      if (child.parent && child.parent !== this) {
        const idx = child.parent.children.indexOf(child)
        if (idx >= 0) child.parent.children.splice(idx, 1)
      }
      child.parent = this
      this.children.push(child)
    },
    resize(w: number, h: number) {
      this.width = Math.max(0, Number(w) || 0)
      this.height = Math.max(0, Number(h) || 0)
    },
  }
}

function solidToCss(paints: ReadonlyArray<Paint>): string {
  if (!Array.isArray(paints) || paints.length === 0) return 'transparent'
  const first = paints[0] as SolidPaint
  if (!first || first.type !== 'SOLID' || first.visible === false) return 'transparent'
  const r = Math.round((first.color.r ?? 0) * 255)
  const g = Math.round((first.color.g ?? 0) * 255)
  const b = Math.round((first.color.b ?? 0) * 255)
  const a = first.opacity !== undefined ? first.opacity : 1
  return `rgba(${r}, ${g}, ${b}, ${a})`
}

function fontWeightFromStyle(style?: string): string {
  const s = String(style || 'Regular').toLowerCase()
  if (s.includes('bold') && s.includes('semi')) return '600'
  if (s.includes('bold')) return '700'
  if (s.includes('medium')) return '500'
  if (s.includes('light')) return '300'
  return '400'
}

function applyChildSizing(el: HTMLElement, node: VirtualNode, parent: VirtualNode | null): void {
  if (!parent || parent.layoutMode === 'NONE') return
  if (node.layoutSizingHorizontal === 'FILL') {
    if (parent.layoutMode === 'VERTICAL') {
      el.style.width = '100%'
      el.style.alignSelf = 'stretch'
    } else {
      el.style.flex = '1 1 0%'
      el.style.minWidth = '0'
    }
  } else if (node.layoutSizingHorizontal === 'HUG') {
    el.style.width = 'fit-content'
    el.style.flexShrink = '0'
  }
}

function virtualNodeToDOM(node: VirtualNode, parent: VirtualNode | null = null): HTMLElement {
  const el = document.createElement('div')

  if (node.type === 'TEXT') {
    el.textContent = node.characters
    el.style.fontFamily = `'${node.fontName?.family || 'Inter'}', -apple-system, BlinkMacSystemFont, sans-serif`
    el.style.fontWeight = fontWeightFromStyle(node.fontName?.style)
    el.style.fontSize = `${node.fontSize || 14}px`
    if (node.lineHeight && node.lineHeight.unit === 'PERCENT' && node.lineHeight.value) {
      el.style.lineHeight = `${node.lineHeight.value}%`
    } else if (node.lineHeight && node.lineHeight.unit === 'PIXELS' && node.lineHeight.value) {
      el.style.lineHeight = `${node.lineHeight.value}px`
    } else {
      el.style.lineHeight = '1.4'
    }
    el.style.color = solidToCss(node.fills)
    el.style.textAlign = (node.textAlignHorizontal || 'LEFT').toLowerCase()
    el.style.whiteSpace = node.textAutoResize === 'WIDTH_AND_HEIGHT' ? 'pre' : 'pre-wrap'
    el.style.wordBreak = 'break-word'
    if (node.layoutSizingHorizontal === 'FILL') {
      applyChildSizing(el, node, parent)
    } else if (node.textAutoResize === 'HEIGHT') {
      el.style.width = `${node.width}px`
      el.style.flexShrink = '0'
    } else if (node.textAutoResize === 'NONE') {
      el.style.width = `${node.width}px`
      el.style.height = `${node.height}px`
    }
    return el
  }

  if (node.type === 'RECTANGLE' || node.type === 'ELLIPSE') {
    el.style.width = `${node.width}px`
    el.style.height = `${node.height}px`
    el.style.flexShrink = '0'
    el.style.background = solidToCss(node.fills)
    el.style.borderRadius = node.type === 'ELLIPSE' ? '9999px' : `${node.cornerRadius || 0}px`
    if (Array.isArray(node.strokes) && node.strokes.length) {
      el.style.boxShadow = `inset 0 0 0 ${node.strokeWeight || 1}px ${solidToCss(node.strokes)}`
    }
    applyChildSizing(el, node, parent)
    return el
  }

  el.style.boxSizing = 'border-box'
  el.style.background = solidToCss(node.fills)
  el.style.borderRadius = `${node.cornerRadius || 0}px`
  el.style.overflow = node.clipsContent ? 'hidden' : 'visible'
  if (node.type === 'COMPONENT_SET') {
    el.style.border = '1.5px dashed #9747ff'
    el.style.borderRadius = '10px'
    el.style.background = 'rgba(151, 71, 255, 0.03)'
  } else if (Array.isArray(node.strokes) && node.strokes.length) {
    el.style.boxShadow = `inset 0 0 0 ${node.strokeWeight || 1}px ${solidToCss(node.strokes)}`
  }

  const alignMap: Record<string, string> = {
    MIN: 'flex-start',
    CENTER: 'center',
    MAX: 'flex-end',
    SPACE_BETWEEN: 'space-between',
  }

  if (node.layoutMode === 'VERTICAL' || node.layoutMode === 'HORIZONTAL') {
    el.style.display = 'flex'
    el.style.flexDirection = node.layoutMode === 'VERTICAL' ? 'column' : 'row'
    el.style.gap = `${node.itemSpacing || 0}px`
    el.style.padding = `${node.paddingTop || 0}px ${node.paddingRight || 0}px ${node.paddingBottom || 0}px ${node.paddingLeft || 0}px`
    el.style.justifyContent = alignMap[node.primaryAxisAlignItems] || 'flex-start'
    el.style.alignItems = alignMap[node.counterAxisAlignItems] || 'flex-start'
    if (node.layoutWrap === 'WRAP') {
      el.style.flexWrap = 'wrap'
      if (node.counterAxisSpacing) el.style.rowGap = `${node.counterAxisSpacing}px`
    }

    if (node.layoutSizingHorizontal === 'FILL' && parent && parent.layoutMode !== 'NONE') {
      applyChildSizing(el, node, parent)
    } else if (
      node.layoutSizingHorizontal === 'HUG' ||
      (node.layoutMode === 'VERTICAL' && node.counterAxisSizingMode === 'AUTO') ||
      (node.layoutMode === 'HORIZONTAL' && node.primaryAxisSizingMode === 'AUTO')
    ) {
      el.style.width = 'fit-content'
    } else {
      el.style.width = `${node.width}px`
    }

    if (
      node.layoutSizingVertical === 'FIXED' ||
      (node.layoutMode === 'VERTICAL' && node.primaryAxisSizingMode === 'FIXED') ||
      (node.layoutMode === 'HORIZONTAL' && node.counterAxisSizingMode === 'FIXED')
    ) {
      el.style.height = `${node.height}px`
    }
    el.style.flexShrink = '0'
  }

  for (const child of node.children) {
    el.appendChild(virtualNodeToDOM(child, node))
  }
  return el
}

function buildVirtualVariantNode(params: InsertParams): VirtualNode {
  const tokens = getTokens(params.theme, resolveStyleForItem(params.item, params.stylePreset))
  const root = makeVirtualNode('COMPONENT')
  const importedSite = params.importedSite as ImportedSiteSpec | undefined
  applyRootContainerStyle(root, importedSite ? 'framer-saas-kit' : params.item, params.width, tokens)

  const compNode = root as unknown as ComponentNode
  if (importedSite) {
    buildImportedMakeSite(compNode, importedSite, params, tokens)
  } else {
    buildExisting23(compNode, params, tokens) ||
      buildShadcn(compNode, params, tokens) ||
      buildChanhDai(compNode, params, tokens) ||
      buildDesignKits(compNode, params, tokens) ||
      buildFramer(compNode, params, tokens) ||
      buildFullSites(compNode, params, tokens) ||
      buildPackComponent(compNode, params, tokens) ||
      buildReui(compNode, params, tokens) ||
      buildFamilyComponent(compNode, params, tokens) ||
      buildExtendedFamilies(compNode, params, tokens) ||
      buildCreativeDevtoolsAssets(compNode, params, tokens)
  }
  return root
}

export function renderExactFigmaPreview(params: InsertParams): HTMLElement {
  const g = globalThis as unknown as { figma?: unknown }
  const prevFigma = g.figma
  g.figma = {
    createComponent: () => makeVirtualNode('COMPONENT'),
    createFrame: () => makeVirtualNode('FRAME'),
    createText: () => makeVirtualNode('TEXT'),
    createRectangle: () => makeVirtualNode('RECTANGLE'),
    createEllipse: () => makeVirtualNode('ELLIPSE'),
  }

  try {
    const entry = getEntryById(params.item)
    if (params.asVariantSet && entry && entry.variants.length > 1) {
      const set = makeVirtualNode('COMPONENT_SET')
      set.layoutMode = 'VERTICAL'
      set.primaryAxisSizingMode = 'AUTO'
      set.counterAxisSizingMode = 'AUTO'
      set.layoutSizingHorizontal = 'HUG'
      set.layoutSizingVertical = 'HUG'
      set.paddingTop = 20
      set.paddingBottom = 20
      set.paddingLeft = 20
      set.paddingRight = 20
      set.itemSpacing = 20
      for (const variantName of entry.variants) {
        set.appendChild(buildVirtualVariantNode({ ...params, variant: variantName }))
      }
      return virtualNodeToDOM(set)
    }

    const root = buildVirtualVariantNode(params)
    return virtualNodeToDOM(root)
  } finally {
    g.figma = prevFigma
  }
}
