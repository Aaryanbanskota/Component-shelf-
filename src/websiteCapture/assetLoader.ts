import { CaptureEmbeddedAsset } from './types'

export interface SanitizedSvgResult {
  ok: boolean
  svg?: string
  reason?: string
}

export interface LoadedImageResult {
  ok: boolean
  kind?: 'image' | 'svg'
  imageHash?: string
  svgMarkup?: string
  reason?: string
}

const MAX_SVG_CHARS = 512 * 1024

export function sanitizeSvgMarkup(rawMarkup?: string | null): SanitizedSvgResult {
  if (typeof rawMarkup !== 'string' || !rawMarkup.trim()) {
    return { ok: false, reason: 'Empty SVG markup.' }
  }
  if (rawMarkup.length > MAX_SVG_CHARS) {
    return { ok: false, reason: `SVG markup exceeds ${(MAX_SVG_CHARS / 1024).toFixed(0)} KB limit.` }
  }

  let clean = rawMarkup.trim()

  // Strip XML prolog / DOCTYPE / comments that may contain entities
  clean = clean.replace(/<\?xml[\s\S]*?\?>/gi, '')
  clean = clean.replace(/<!DOCTYPE[\s\S]*?>/gi, '')
  clean = clean.replace(/<!--[\s\S]*?-->/g, '')

  // Reject or strip active/dangerous SVG elements
  if (/<script\b/i.test(clean) || /<foreignObject\b/i.test(clean)) {
    clean = clean
      .replace(/<script\b[\s\S]*?<\/script>/gi, '')
      .replace(/<script\b[^>]*\/>/gi, '')
      .replace(/<foreignObject\b[\s\S]*?<\/foreignObject>/gi, '')
  }

  clean = clean
    .replace(/<(iframe|object|embed|meta)\b[\s\S]*?<\/\1>/gi, '')
    .replace(/<(iframe|object|embed|meta)\b[^>]*\/?>/gi, '')

  // Strip inline event handlers and javascript: URIs
  clean = clean.replace(/\s+on[a-z]+\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, '')
  clean = clean.replace(/(?:xlink:)?href\s*=\s*("javascript:[^"]*"|'javascript:[^']*')/gi, '')
  clean = clean.replace(/(?:xlink:)?href\s*=\s*("https?:[^"]*"|'https?:[^']*')/gi, '')
  clean = clean.replace(/url\(\s*['"]?\s*https?:[^)]*\)/gi, 'none')

  const openIdx = clean.search(/<svg\b/i)
  const closeIdx = clean.toLowerCase().lastIndexOf('</svg>')
  if (openIdx === -1 || closeIdx === -1 || closeIdx < openIdx) {
    return { ok: false, reason: 'Markup does not contain a valid <svg>...</svg> element.' }
  }

  return { ok: true, svg: clean.slice(openIdx, closeIdx + 6) }
}

const B64_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/'

function decodeBase64Bytes(b64: string): Uint8Array {
  const clean = b64.replace(/[^A-Za-z0-9+/=]/g, '')
  const pad = clean.endsWith('==') ? 2 : clean.endsWith('=') ? 1 : 0
  const len = (clean.length * 3) / 4 - pad
  const out = new Uint8Array(Math.max(0, Math.floor(len)))
  let p = 0
  for (let i = 0; i < clean.length; i += 4) {
    const c1 = B64_CHARS.indexOf(clean[i])
    const c2 = B64_CHARS.indexOf(clean[i + 1])
    const c3 = B64_CHARS.indexOf(clean[i + 2])
    const c4 = B64_CHARS.indexOf(clean[i + 3])
    if (c1 < 0 || c2 < 0) break
    out[p++] = (c1 << 2) | (c2 >> 4)
    if (c3 >= 0 && p < out.length) out[p++] = ((c2 & 15) << 4) | (c3 >> 2)
    if (c4 >= 0 && p < out.length) out[p++] = ((c3 & 3) << 6) | c4
  }
  return out
}

function decodeUtf8(bytes: Uint8Array): string {
  let raw = ''
  for (let i = 0; i < bytes.length; i++) {
    raw += `%${bytes[i].toString(16).padStart(2, '0')}`
  }
  try {
    return decodeURIComponent(raw)
  } catch {
    let fallback = ''
    for (let i = 0; i < bytes.length; i++) fallback += String.fromCharCode(bytes[i])
    return fallback
  }
}

function parseSvgDataUri(dataUri: string): SanitizedSvgResult {
  const commaIdx = dataUri.indexOf(',')
  if (commaIdx === -1) return { ok: false, reason: 'Malformed SVG data URI.' }
  const header = dataUri.slice(0, commaIdx).toLowerCase()
  const payload = dataUri.slice(commaIdx + 1)
  try {
    const rawSvg = header.includes(';base64')
      ? decodeUtf8(decodeBase64Bytes(payload))
      : decodeURIComponent(payload)
    return sanitizeSvgMarkup(rawSvg)
  } catch {
    return { ok: false, reason: 'Failed to decode SVG data URI.' }
  }
}

function isAllowedImageUrl(url: string): { allowed: boolean; isDataUrl: boolean; isSvgData: boolean; reason?: string } {
  const trimmed = url.trim()
  if (/^data:image\/svg\+xml/i.test(trimmed)) {
    return { allowed: true, isDataUrl: true, isSvgData: true }
  }
  if (/^data:image\/(png|jpeg|jpg|webp|gif|bmp|x-icon|avif)/i.test(trimmed)) {
    return { allowed: true, isDataUrl: true, isSvgData: false }
  }
  if (/^blob:/i.test(trimmed) || /\.(?:mp4|webm|mov|m4v|m3u8|mpd|ts|avi|mkv)(?:[?#]|$)/i.test(trimmed)) {
    return {
      allowed: false,
      isDataUrl: false,
      isSvgData: false,
      reason: 'Video/stream URL skipped (not a static image).',
    }
  }
  if (/^https:\/\//i.test(trimmed)) {
    return { allowed: true, isDataUrl: false, isSvgData: false }
  }
  if (/^http:\/\/(localhost|127\.0\.0\.1)[:/]/i.test(trimmed)) {
    return { allowed: true, isDataUrl: false, isSvgData: false }
  }
  if (/^http:\/\//i.test(trimmed)) {
    return {
      allowed: false,
      isDataUrl: false,
      isSvgData: false,
      reason: 'Insecure http:// image URLs require embedded capture assets or HTTPS.',
    }
  }
  return { allowed: false, isDataUrl: false, isSvgData: false, reason: 'Unsupported or unsafe image URI scheme.' }
}

export interface AssetLoader {
  loadImage(url: string): Promise<LoadedImageResult>
  getCachedCount(): number
}

export function createAssetLoader(assetsMap?: Record<string, CaptureEmbeddedAsset>): AssetLoader {
  const cache = new Map<string, Promise<LoadedImageResult>>()

  async function resolveFromDataUri(dataUri: string): Promise<LoadedImageResult> {
    if (/^data:image\/svg\+xml/i.test(dataUri)) {
      const san = parseSvgDataUri(dataUri)
      if (!san.ok || !san.svg) return { ok: false, reason: san.reason || 'Invalid embedded SVG' }
      return { ok: true, kind: 'svg', svgMarkup: san.svg }
    }
    const commaIdx = dataUri.indexOf(',')
    if (commaIdx === -1) return { ok: false, reason: 'Malformed image data URI.' }
    const bytes = decodeBase64Bytes(dataUri.slice(commaIdx + 1))
    if (bytes.length === 0) return { ok: false, reason: 'Empty base64 image payload.' }
    try {
      const img = figma.createImage(bytes)
      return { ok: true, kind: 'image', imageHash: img.hash }
    } catch (err) {
      return {
        ok: false,
        reason: err instanceof Error ? err.message : 'Unsupported image format in Figma',
      }
    }
  }

  async function fetchSingle(url: string): Promise<LoadedImageResult> {
    // Prefer pre-embedded v2 asset map when present
    if (assetsMap && Object.prototype.hasOwnProperty.call(assetsMap, url)) {
      const embedded = assetsMap[url]
      if (embedded && typeof embedded.dataUri === 'string' && embedded.dataUri.startsWith('data:')) {
        return resolveFromDataUri(embedded.dataUri)
      }
      if (embedded && embedded.error && !/^https:\/\//i.test(url)) {
        return { ok: false, reason: `Capture embed failed (${embedded.error})` }
      }
      // If embed failed cleanly on HTTPS url, fall through to try Figma's native HTTPS fetch!
    }

    const check = isAllowedImageUrl(url)
    if (!check.allowed) {
      return { ok: false, reason: check.reason || 'Disallowed image URL.' }
    }

    try {
      if (check.isDataUrl) {
        return resolveFromDataUri(url)
      }

      if (typeof figma.createImageAsync === 'function') {
        try {
          const img = await figma.createImageAsync(url)
          if (img && img.hash) return { ok: true, kind: 'image', imageHash: img.hash }
        } catch {
          // Fall back to fetch() below for detailed status/error reporting
        }
      }

      if (typeof fetch === 'function') {
        const res = await Promise.race([
          fetch(url),
          new Promise<never>((_, rej) => setTimeout(() => rej(new Error('Image fetch timed out (4s)')), 4000)),
        ])
        if (!res || (typeof res.ok === 'boolean' && !res.ok)) {
          return { ok: false, reason: `HTTP ${res ? res.status : 'error'} loading image` }
        }
        const buf = await res.arrayBuffer()
        const bytes = new Uint8Array(buf)
        if (bytes.length === 0) return { ok: false, reason: 'Empty image response' }
        const img = figma.createImage(bytes)
        return { ok: true, kind: 'image', imageHash: img.hash }
      }

      return { ok: false, reason: 'No Figma network image loader available.' }
    } catch (err) {
      return {
        ok: false,
        reason: err instanceof Error ? err.message : 'Network/CORS failure fetching image',
      }
    }
  }

  return {
    loadImage(url: string): Promise<LoadedImageResult> {
      const key = url.trim()
      if (!key) return Promise.resolve({ ok: false, reason: 'Empty image URL.' })
      let pending = cache.get(key)
      if (!pending) {
        pending = fetchSingle(key)
        cache.set(key, pending)
      }
      return pending
    },
    getCachedCount(): number {
      return cache.size
    },
  }
}
