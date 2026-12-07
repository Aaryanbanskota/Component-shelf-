import {
  CAPTURE_FORMAT,
  CAPTURE_SUPPORTED_VERSIONS,
  CaptureEmbeddedAsset,
  CaptureNode,
  CaptureNodeType,
  CaptureOutlineItem,
  CaptureStats,
  CaptureValidationResult,
  MAX_CAPTURE_DEPTH,
  MAX_CAPTURE_NODES,
} from './types'

const VALID_TYPES = new Set<CaptureNodeType>([
  'container',
  'text',
  'image',
  'svg',
  'video',
  'canvas',
  'iframe',
  'input',
])

function isRecord(v: unknown): v is Record<string, unknown> {
  return Boolean(v) && typeof v === 'object' && !Array.isArray(v)
}

function isFiniteNonNeg(v: unknown): v is number {
  return typeof v === 'number' && Number.isFinite(v) && v >= 0
}

function isFiniteNum(v: unknown): v is number {
  return typeof v === 'number' && Number.isFinite(v)
}

export function deriveNodeDisplayName(node: Partial<CaptureNode>, fallbackIndex = 0): string {
  const explicit = typeof node.name === 'string' ? node.name.trim() : ''
  if (explicit) return explicit.slice(0, 80)

  if (node.type === 'text' && typeof node.text === 'string' && node.text.trim()) {
    return node.text.trim().replace(/\s+/g, ' ').slice(0, 48)
  }

  if (node.type === 'image' && node.asset && node.asset.kind === 'image' && node.asset.alt) {
    return `Image · ${node.asset.alt.slice(0, 40)}`
  }

  const tag = typeof node.tag === 'string' && node.tag ? node.tag : node.type || 'layer'
  const idAttr = typeof node.idAttribute === 'string' && node.idAttribute ? `#${node.idAttribute}` : ''
  const clsAttr =
    !idAttr && typeof node.className === 'string' && node.className.trim()
      ? `.${node.className.trim().split(/\s+/)[0]}`
      : ''
  const id = typeof node.id === 'string' && node.id ? '' : `-${fallbackIndex}`
  return `${tag}${idAttr}${clsAttr}${id}`.slice(0, 80)
}

export function validateCapture(raw: unknown): CaptureValidationResult {
  const errors: string[] = []
  const warnings: string[] = []
  const stats: CaptureStats = {
    nodeCount: 0,
    maxDepth: 0,
    containerCount: 0,
    textCount: 0,
    imageCount: 0,
    svgCount: 0,
    embeddedAssetCount: 0,
  }
  const outline: CaptureOutlineItem[] = []

  if (!isRecord(raw)) {
    return {
      valid: false,
      errors: ['Capture JSON must be an object at the top level.'],
      warnings,
      stats,
      outline,
    }
  }

  if (raw.format !== CAPTURE_FORMAT) {
    errors.push(`Unsupported format "${String(raw.format ?? '')}". Expected "${CAPTURE_FORMAT}".`)
  }

  if (typeof raw.version !== 'number' || !CAPTURE_SUPPORTED_VERSIONS.includes(raw.version as 1 | 2)) {
    errors.push(
      `Unsupported capture version "${String(raw.version ?? '')}". Supported versions: ${CAPTURE_SUPPORTED_VERSIONS.join(', ')}.`
    )
  }

  if (!isRecord(raw.source)) {
    errors.push('Missing required "source" metadata object.')
  } else {
    if (typeof raw.source.url !== 'string' || !raw.source.url.trim()) {
      warnings.push('Capture "source.url" is missing; external asset relative paths may fail.')
    }
    if (typeof raw.source.title !== 'string' || !raw.source.title.trim()) {
      warnings.push('Capture "source.title" is missing; defaulting root frame name.')
    }
  }

  if (
    !isRecord(raw.canvas) ||
    !isFiniteNum(raw.canvas.width) ||
    !isFiniteNum(raw.canvas.height) ||
    raw.canvas.width <= 0 ||
    raw.canvas.height <= 0
  ) {
    errors.push('Invalid "canvas" dimensions: width and height must be positive finite numbers.')
  }

  const assetsMap = isRecord(raw.assets) ? (raw.assets as Record<string, CaptureEmbeddedAsset>) : undefined
  if (assetsMap) {
    for (const entry of Object.values(assetsMap)) {
      if (entry && typeof entry.dataUri === 'string' && entry.dataUri.startsWith('data:')) {
        stats.embeddedAssetCount += 1
      }
    }
  }

  if (!isRecord(raw.document)) {
    errors.push('Missing required "document" root node.')
    return { valid: false, errors, warnings, stats, outline }
  }

  const seenIds = new Set<string>()
  let limitExceeded = false
  let depthExceeded = false

  function walk(node: unknown, path: string, depth: number): void {
    if (errors.length >= 25) return
    if (depth > MAX_CAPTURE_DEPTH) {
      if (!depthExceeded) {
        depthExceeded = true
        errors.push(`Nesting depth exceeds maximum supported limit (${MAX_CAPTURE_DEPTH} levels) at ${path}.`)
      }
      return
    }
    if (!isRecord(node)) {
      errors.push(`Invalid node at ${path}: expected an object.`)
      return
    }

    stats.nodeCount += 1
    if (depth > stats.maxDepth) stats.maxDepth = depth

    if (stats.nodeCount > MAX_CAPTURE_NODES) {
      if (!limitExceeded) {
        limitExceeded = true
        errors.push(`Capture has over ${MAX_CAPTURE_NODES} nodes. Split or capture a section to stay within safe Figma import limits.`)
      }
      return
    }

    const type = node.type as CaptureNodeType
    if (!VALID_TYPES.has(type)) {
      errors.push(
        `Unsupported node type "${String(node.type ?? '')}" at ${path}. Allowed: ${Array.from(VALID_TYPES).join(', ')}.`
      )
    } else {
      if (type === 'container' || type === 'iframe' || type === 'input') stats.containerCount += 1
      else if (type === 'text') stats.textCount += 1
      else if (type === 'image' || type === 'video' || type === 'canvas') stats.imageCount += 1
      else if (type === 'svg') stats.svgCount += 1
    }

    if (typeof node.id !== 'string' || !node.id.trim()) {
      warnings.push(`Node at ${path} is missing a string "id".`)
    } else if (seenIds.has(node.id)) {
      warnings.push(`Duplicate node id "${node.id}" at ${path}.`)
    } else {
      seenIds.add(node.id)
    }

    if (!isRecord(node.bounds)) {
      errors.push(`Missing "bounds" object on node at ${path}.`)
    } else {
      const b = node.bounds
      if (!isFiniteNum(b.x) || !isFiniteNum(b.y) || !isFiniteNonNeg(b.width) || !isFiniteNonNeg(b.height)) {
        errors.push(
          `Invalid bounds at ${path}: x/y must be finite and width/height must be finite non-negative numbers.`
        )
      }
    }

    if (type === 'image' || type === 'video' || type === 'canvas') {
      const url = isRecord(node.asset) && typeof node.asset.url === 'string' ? node.asset.url.trim() : ''
      if (!url) {
        if (warnings.length < 15) {
          warnings.push(`Media node at ${path} has no usable URL; a placeholder frame will be created.`)
        }
      } else {
        const embedded = assetsMap && assetsMap[url]
        const hasEmbeddedData = Boolean(embedded && typeof embedded.dataUri === 'string' && embedded.dataUri.startsWith('data:'))
        if (!hasEmbeddedData && !/^https?:\/\//i.test(url) && !/^data:image\//i.test(url)) {
          if (warnings.length < 15) {
            warnings.push(`Unsupported media URI on node at ${path}; placeholder will be created unless embedded.`)
          }
        }
      }
    }

    if (type === 'svg') {
      if (!isRecord(node.asset) || node.asset.kind !== 'svg' || typeof node.asset.markup !== 'string' || !node.asset.markup.includes('<svg')) {
        if (warnings.length < 15) {
          warnings.push(`SVG node at ${path} is missing valid <svg> markup; a placeholder frame will be created.`)
        }
      }
    }

    if (depth <= 2 && outline.length < 40 && isRecord(node.bounds)) {
      const w = isFiniteNum(node.bounds.width) ? Math.round(node.bounds.width) : 0
      const h = isFiniteNum(node.bounds.height) ? Math.round(node.bounds.height) : 0
      outline.push({
        id: typeof node.id === 'string' ? node.id : path,
        type: VALID_TYPES.has(type) ? type : 'container',
        name: deriveNodeDisplayName(node as Partial<CaptureNode>),
        depth,
        dimensions: `${w}×${h}`,
      })
    }

    if (node.children !== undefined) {
      if (!Array.isArray(node.children)) {
        errors.push(`Invalid "children" on node at ${path}: expected an array.`)
        return
      }
      for (let i = 0; i < node.children.length; i++) {
        walk(node.children[i], `${path}.children[${i}]`, depth + 1)
        if (limitExceeded || errors.length >= 25) break
      }
    }
  }

  walk(raw.document, 'document', 0)

  if (stats.nodeCount > 5000 && errors.length === 0) {
    warnings.push(
      `Deep capture (${stats.nodeCount.toLocaleString()} nodes): import will stream in async batches to keep Figma responsive.`
    )
  }

  return {
    valid: errors.length === 0,
    errors,
    warnings,
    stats,
    outline,
  }
}
