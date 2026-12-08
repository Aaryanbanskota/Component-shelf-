import {
  CaptureNode,
  CaptureValidationResult,
  MAX_CAPTURE_BYTES,
  SiteCapturePayload,
} from './types'
import { deriveNodeDisplayName, validateCapture } from './validateCapture'

export interface ParsedCaptureOutcome {
  payload?: SiteCapturePayload
  validation: CaptureValidationResult
}

function normalizeNode(raw: CaptureNode, index: number): CaptureNode {
  const children = Array.isArray(raw.children)
    ? raw.children.map((child, idx) => normalizeNode(child, idx))
    : []

  return {
    ...raw,
    id: typeof raw.id === 'string' && raw.id.trim() ? raw.id.trim() : `node-${index}`,
    type: raw.type,
    tag: typeof raw.tag === 'string' ? raw.tag : undefined,
    idAttribute: typeof raw.idAttribute === 'string' ? raw.idAttribute : undefined,
    className: typeof raw.className === 'string' ? raw.className : undefined,
    name: deriveNodeDisplayName(raw, index),
    bounds: {
      x: Number(raw.bounds.x) || 0,
      y: Number(raw.bounds.y) || 0,
      width: Math.max(0, Number(raw.bounds.width) || 0),
      height: Math.max(0, Number(raw.bounds.height) || 0),
    },
    text: typeof raw.text === 'string' ? raw.text : '',
    asset: raw.asset ?? null,
    style: raw.style && typeof raw.style === 'object' ? raw.style : {},
    children,
  }
}

export function parseWebsiteCapture(rawText: string): ParsedCaptureOutcome {
  const trimmed = rawText.trim()
  if (!trimmed) {
    return {
      validation: {
        valid: false,
        errors: ['Paste capture JSON or select a .json capture file first.'],
        warnings: [],
        stats: {
          nodeCount: 0,
          maxDepth: 0,
          containerCount: 0,
          textCount: 0,
          imageCount: 0,
          svgCount: 0,
          embeddedAssetCount: 0,
        },
        outline: [],
      },
    }
  }

  if (trimmed.length > MAX_CAPTURE_BYTES) {
    return {
      validation: {
        valid: false,
        errors: [
          `Capture JSON exceeds the ${(MAX_CAPTURE_BYTES / (1024 * 1024)).toFixed(0)} MB limit (${(trimmed.length / (1024 * 1024)).toFixed(1)} MB provided). Try disabling embedded images or capturing a smaller view.`,
        ],
        warnings: [],
        stats: {
          nodeCount: 0,
          maxDepth: 0,
          containerCount: 0,
          textCount: 0,
          imageCount: 0,
          svgCount: 0,
          embeddedAssetCount: 0,
        },
        outline: [],
      },
    }
  }

  let parsed: unknown
  try {
    parsed = JSON.parse(trimmed)
  } catch (err) {
    const msg = err instanceof Error ? err.message : 'Invalid JSON syntax'
    return {
      validation: {
        valid: false,
        errors: [`Malformed JSON: ${msg}`],
        warnings: [],
        stats: {
          nodeCount: 0,
          maxDepth: 0,
          containerCount: 0,
          textCount: 0,
          imageCount: 0,
          svgCount: 0,
          embeddedAssetCount: 0,
        },
        outline: [],
      },
    }
  }

  const validation = validateCapture(parsed)
  if (!validation.valid) {
    return { validation }
  }

  const obj = parsed as SiteCapturePayload
  const normalizedPayload: SiteCapturePayload = {
    format: obj.format,
    version: obj.version,
    source: {
      url: typeof obj.source?.url === 'string' ? obj.source.url : '',
      origin: typeof obj.source?.origin === 'string' ? obj.source.origin : undefined,
      title: typeof obj.source?.title === 'string' && obj.source.title.trim() ? obj.source.title.trim() : 'Captured Website',
      language: obj.source?.language ?? null,
      capturedAt: typeof obj.source?.capturedAt === 'string' ? obj.source.capturedAt : undefined,
      viewport: obj.source?.viewport,
    },
    canvas: {
      width: Math.max(1, Number(obj.canvas.width) || 1440),
      height: Math.max(1, Number(obj.canvas.height) || 900),
      devicePixelRatio: Number.isFinite(obj.canvas.devicePixelRatio) && Number(obj.canvas.devicePixelRatio) > 0 ? obj.canvas.devicePixelRatio : 1,
      unit: typeof obj.canvas.unit === 'string' ? obj.canvas.unit : 'px',
    },
    metadata: obj.metadata,
    assets: obj.assets && typeof obj.assets === 'object' ? obj.assets : undefined,
    analysis: obj.analysis && typeof obj.analysis === 'object' && !Array.isArray(obj.analysis) ? obj.analysis : undefined,
    document: normalizeNode(obj.document, 0),
  }

  return {
    payload: normalizedPayload,
    validation,
  }
}
