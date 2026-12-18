import { AssetEntry, AssetMode, LogCollector, ProgressReporter } from '../types'
import { gmFetchBlob, resolveUrl, splitTopLevel } from '../utils'

const MIME_EXT: Record<string, string> = {
  'image/png': 'png',
  'image/jpeg': 'jpg',
  'image/jpg': 'jpg',
  'image/gif': 'gif',
  'image/webp': 'webp',
  'image/avif': 'avif',
  'image/svg+xml': 'svg',
  'image/x-icon': 'ico',
  'image/vnd.microsoft.icon': 'ico',
  'font/woff2': 'woff2',
  'font/woff': 'woff',
  'application/font-woff': 'woff',
  'application/font-woff2': 'woff2',
  'font/ttf': 'ttf',
  'application/x-font-ttf': 'ttf',
  'font/otf': 'otf',
  'video/mp4': 'mp4',
  'video/webm': 'webm',
}

const TRACKING_PARAMS = new Set([
  'utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content',
  'fbclid', 'gclid', 'mc_cid', 'mc_eid', '_ga',
])

function stripTrackingParams(urlStr: string): string {
  if (/^(?:data|blob):/i.test(urlStr)) return urlStr
  try {
    const u = new URL(urlStr)
    for (const k of [...u.searchParams.keys()]) {
      if (TRACKING_PARAMS.has(k.toLowerCase())) u.searchParams.delete(k)
    }
    return u.href
  } catch {
    return urlStr
  }
}

/**
 * Decodes /_next/image?url=...&w=... and upgrades common CDN resize params
 * (Framer, Cloudinary, imgix, Shopify) to best-quality source variants.
 */
export function upgradeBestQualityUrl(rawUrl: string): string {
  if (!rawUrl || /^(?:data|blob):/i.test(rawUrl)) return rawUrl
  try {
    const u = new URL(rawUrl, document.baseURI)
    if (u.pathname.includes('/_next/image') && u.searchParams.get('url')) {
      const inner = decodeURIComponent(u.searchParams.get('url') || '')
      return new URL(inner, u.origin).href
    }
    // Framer CDN: preserve full image if width query exists, bump w/q if requested
    if (u.hostname.endsWith('framerusercontent.com')) {
      if (u.searchParams.has('scale-down-to')) u.searchParams.delete('scale-down-to')
      return u.href
    }
    // Shopify CDN: remove _300x300 suffix or bump width param
    if (u.hostname.includes('cdn.shopify.com')) {
      if (u.searchParams.has('width')) u.searchParams.set('width', '2048')
      return u.href
    }
    // imgix / Cloudinary width params: keep aspect params, allow high-res
    if (u.searchParams.has('auto') && u.searchParams.has('w')) {
      const curW = parseInt(u.searchParams.get('w') || '0', 10)
      if (curW > 0 && curW < 1600) u.searchParams.set('w', '1920')
      return u.href
    }
    return u.href
  } catch {
    return rawUrl
  }
}

function detectExtFromBytes(bytes: Uint8Array, contentType: string, url: string): { ext: string; mime: string } {
  if (bytes.length >= 12) {
    if (bytes[0] === 0x89 && bytes[1] === 0x50 && bytes[2] === 0x4e && bytes[3] === 0x47) return { ext: 'png', mime: 'image/png' }
    if (bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) return { ext: 'jpg', mime: 'image/jpeg' }
    if (bytes[0] === 0x47 && bytes[1] === 0x49 && bytes[2] === 0x46) return { ext: 'gif', mime: 'image/gif' }
    if (bytes[0] === 0x52 && bytes[1] === 0x49 && bytes[2] === 0x46 && bytes[3] === 0x46 && bytes[8] === 0x57 && bytes[9] === 0x45) {
      return { ext: 'webp', mime: 'image/webp' }
    }
    if (bytes[0] === 0x77 && bytes[1] === 0x4f && bytes[2] === 0x46 && bytes[3] === 0x32) return { ext: 'woff2', mime: 'font/woff2' }
    if (bytes[0] === 0x77 && bytes[1] === 0x4f && bytes[2] === 0x46 && bytes[3] === 0x46) return { ext: 'woff', mime: 'font/woff' }
    const headStr = new TextDecoder().decode(bytes.slice(0, Math.min(256, bytes.length))).trim().toLowerCase()
    if (headStr.includes('<svg')) return { ext: 'svg', mime: 'image/svg+xml' }
    if (headStr.includes('ftypavif') || headStr.includes('ftypavis')) return { ext: 'avif', mime: 'image/avif' }
    if (headStr.includes('ftypmp4') || headStr.includes('ftypisom')) return { ext: 'mp4', mime: 'video/mp4' }
  }
  const cleanCt = (contentType || '').split(';')[0].trim().toLowerCase()
  if (MIME_EXT[cleanCt]) return { ext: MIME_EXT[cleanCt], mime: cleanCt }
  const urlExt = (url.split('?')[0].split('#')[0].split('.').pop() || '').toLowerCase()
  if (/^(png|jpe?g|gif|webp|avif|svg|ico|woff2?|ttf|otf|mp4|webm)$/.test(urlExt)) {
    const ext = urlExt === 'jpeg' ? 'jpg' : urlExt
    return { ext, mime: cleanCt || 'application/octet-stream' }
  }
  return { ext: 'bin', mime: cleanCt || 'application/octet-stream' }
}

function categoryForExt(ext: string, sourceKinds: string[]): AssetEntry['category'] {
  if (/^(woff2?|ttf|otf|eot)$/.test(ext) || sourceKinds.includes('font-face')) return 'fonts'
  if (ext === 'svg' || sourceKinds.includes('svg')) return 'svg'
  if (/^(mp4|webm|ogg|mov)$/.test(ext) || sourceKinds.includes('video')) return 'media'
  return 'images'
}

function pickLargestFromSrcset(srcset: string): string {
  let bestUrl = ''
  let bestScore = -1
  for (const cand of splitTopLevel(srcset)) {
    const parts = cand.trim().split(/\s+/)
    if (!parts[0]) continue
    const desc = parts[1] || ''
    let score = 1
    if (desc.endsWith('w')) score = parseFloat(desc) || 1
    else if (desc.endsWith('x')) score = (parseFloat(desc) || 1) * 1000
    if (score >= bestScore) {
      bestScore = score
      bestUrl = parts[0]
    }
  }
  return bestUrl
}

async function sha256Hex(bytes: Uint8Array): Promise<string> {
  try {
    const digest = await crypto.subtle.digest('SHA-256', bytes as unknown as BufferSource)
    return Array.from(new Uint8Array(digest))
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('')
  } catch {
    return `${bytes.length}-${bytes[0] || 0}-${bytes[bytes.length - 1] || 0}`
  }
}

async function transcodeToPng(blob: Blob): Promise<{ bytes: Uint8Array; dataUri: string } | null> {
  try {
    const bmp = await createImageBitmap(blob)
    const w = Math.max(1, Math.min(2048, bmp.width))
    const h = Math.max(1, Math.min(2048, bmp.height))
    const c = document.createElement('canvas')
    c.width = w
    c.height = h
    const cx = c.getContext('2d')
    if (!cx) return null
    cx.drawImage(bmp, 0, 0, w, h)
    bmp.close()
    const outBlob = await new Promise<Blob | null>((res) => c.toBlob((b) => res(b), 'image/png'))
    if (!outBlob) return null
    const buf = new Uint8Array(await outBlob.arrayBuffer())
    const dataUri = c.toDataURL('image/png')
    return { bytes: buf, dataUri }
  } catch {
    return null
  }
}

function blobToDataUri(blob: Blob): Promise<string> {
  return new Promise((res, rej) => {
    const r = new FileReader()
    r.onload = () => res(String(r.result || ''))
    r.onerror = () => rej(r.error)
    r.readAsDataURL(blob)
  })
}

export class AssetRegistry {
  private entriesByUrl = new Map<string, AssetEntry>()
  private usedFilenames = new Set<string>()
  private hashToLocalPath = new Map<string, string>()

  register(rawUrl: string, sourceKind: string, dims?: { w?: number; h?: number }, base = document.baseURI): string {
    const resolved = resolveUrl(rawUrl, base)
    if (!resolved) return ''
    const key = stripTrackingParams(resolved)
    const existing = this.entriesByUrl.get(key)
    if (existing) {
      if (!existing.sourceKinds.includes(sourceKind)) existing.sourceKinds.push(sourceKind)
      if (dims?.w && (!existing.width || dims.w > existing.width)) existing.width = Math.round(dims.w)
      if (dims?.h && (!existing.height || dims.h > existing.height)) existing.height = Math.round(dims.h)
      return key
    }

    const bestUrl = upgradeBestQualityUrl(resolved)
    const id = `A-${String(this.entriesByUrl.size + 1).padStart(3, '0')}`
    const guessExt = (bestUrl.split('?')[0].split('#')[0].split('.').pop() || '').toLowerCase()
    const ext = /^(png|jpe?g|gif|webp|avif|svg|ico|woff2?|ttf|otf|mp4|webm)$/.test(guessExt)
      ? guessExt === 'jpeg' ? 'jpg' : guessExt
      : sourceKind === 'font-face' ? 'woff2' : 'png'
    const category = categoryForExt(ext, [sourceKind])
    const entry: AssetEntry = {
      id,
      originalUrl: rawUrl,
      resolvedUrl: resolved,
      bestQualityUrl: bestUrl,
      category,
      localPath: '',
      mime: '',
      ext,
      bytes: null,
      dataUri: null,
      hash: null,
      status: 'remote-fallback',
      width: dims?.w ? Math.round(dims.w) : undefined,
      height: dims?.h ? Math.round(dims.h) : undefined,
      sourceKinds: [sourceKind],
      selected: true,
    }
    this.entriesByUrl.set(key, entry)
    return key
  }

  private allocateLocalPath(entry: AssetEntry): string {
    if (entry.localPath) return entry.localPath
    let rawName = 'asset'
    if (entry.resolvedUrl.startsWith('data:')) {
      rawName = `${entry.category}-${entry.id.toLowerCase()}`
    } else if (entry.resolvedUrl.startsWith('blob:')) {
      rawName = `blob-${entry.id.toLowerCase()}`
    } else {
      try {
        const u = new URL(entry.bestQualityUrl)
        const seg = u.pathname.split('/').filter(Boolean).pop() || 'asset'
        rawName = seg.replace(/\.[a-z0-9]{2,5}$/i, '').replace(/[^a-zA-Z0-9._-]+/g, '-').slice(0, 48) || 'asset'
      } catch {
        rawName = `asset-${entry.id.toLowerCase()}`
      }
    }
    let candidate = `assets/${entry.category}/${rawName}.${entry.ext}`
    let n = 2
    while (this.usedFilenames.has(candidate)) {
      candidate = `assets/${entry.category}/${rawName}-${n++}.${entry.ext}`
    }
    this.usedFilenames.add(candidate)
    entry.localPath = candidate
    return candidate
  }

  /** Exhaustive DOM + PerformanceResourceTiming discovery */
  discoverFromDocument(includeFonts: boolean): void {
    // 1. <img>, <picture><source>
    for (const img of document.querySelectorAll('img')) {
      if (img.closest('#cs-host')) continue
      const r = img.getBoundingClientRect()
      const dims = { w: img.naturalWidth || r.width, h: img.naturalHeight || r.height }
      if (img.currentSrc) this.register(img.currentSrc, 'img', dims)
      if (img.getAttribute('src')) this.register(img.getAttribute('src')!, 'img', dims)
      const srcset = img.getAttribute('srcset') || img.dataset.srcset
      if (srcset) {
        const best = pickLargestFromSrcset(srcset)
        if (best) this.register(best, 'srcset', dims)
      }
      if (img.dataset.src) this.register(img.dataset.src, 'lazy-img', dims)
      if (img.dataset.lazySrc) this.register(img.dataset.lazySrc, 'lazy-img', dims)
      if (img.dataset.original) this.register(img.dataset.original, 'lazy-img', dims)
      if (img.dataset.url) this.register(img.dataset.url, 'lazy-img', dims)
    }
    for (const s of document.querySelectorAll('picture source, video source')) {
      if (s.closest('#cs-host')) continue
      const ss = s.getAttribute('srcset') || (s as HTMLElement).dataset.srcset
      if (ss) {
        const best = pickLargestFromSrcset(ss)
        if (best) this.register(best, 'picture')
      }
      const src = s.getAttribute('src')
      if (src) this.register(src, 'video')
    }

    // 2. <video poster/src>
    for (const v of document.querySelectorAll('video')) {
      if (v.closest('#cs-host')) continue
      if (v.poster) this.register(v.poster, 'video-poster', { w: v.videoWidth, h: v.videoHeight })
      if (v.currentSrc || v.src) this.register(v.currentSrc || v.src, 'video', { w: v.videoWidth, h: v.videoHeight })
    }

    // 3. <svg> <image> & external <use>
    for (const si of document.querySelectorAll('svg image, svg use')) {
      if (si.closest('#cs-host')) continue
      const href = si.getAttribute('href') || si.getAttribute('xlink:href')
      if (href && !href.startsWith('#')) this.register(href, 'svg')
    }

    // 4. Favicons, manifest icons, meta images, preloads
    for (const link of document.querySelectorAll('link[rel]')) {
      const rel = (link.getAttribute('rel') || '').toLowerCase()
      const href = link.getAttribute('href')
      if (!href) continue
      if (/\b(icon|apple-touch-icon|mask-icon)\b/.test(rel)) this.register(href, 'favicon')
      else if (rel === 'preload' || rel === 'prefetch') {
        const asAttr = (link.getAttribute('as') || '').toLowerCase()
        if (asAttr === 'image') this.register(href, 'preload')
        else if (asAttr === 'font' && includeFonts) this.register(href, 'font-face')
      }
    }
    for (const meta of document.querySelectorAll('meta[property="og:image"], meta[name="twitter:image"], meta[property="og:image:url"]')) {
      const content = meta.getAttribute('content')
      if (content) this.register(content, 'meta-og')
    }

    // 5. Computed CSS url() across visible/all elements (bg, mask, border-image, list-style, cursor, content)
    for (const el of document.querySelectorAll('*')) {
      if (el.id === 'cs-host' || el.closest('#cs-host')) continue
      const cs = getComputedStyle(el)
      const props = [
        ['css-bg', cs.backgroundImage],
        ['css-mask', cs.maskImage || cs.webkitMaskImage],
        ['css-border', cs.borderImageSource],
        ['css-list', cs.listStyleImage],
        ['css-cursor', cs.cursor],
      ] as const
      for (const [kind, val] of props) {
        if (!val || val === 'none' || val === 'auto') continue
        for (const m of val.matchAll(/url\(\s*(['"]?)(.*?)\1\s*\)/g)) {
          if (m[2] && !/gradient/.test(m[2])) this.register(m[2], kind)
        }
      }
    }

    // 6. Ground truth loaded resources via PerformanceResourceTiming
    try {
      for (const perf of performance.getEntriesByType('resource') as PerformanceResourceTiming[]) {
        if (!perf.name) continue
        if (perf.initiatorType === 'img' || /\.(png|jpe?g|gif|webp|avif|svg|ico)(\?|$)/i.test(perf.name)) {
          this.register(perf.name, 'perf-resource')
        } else if (includeFonts && /\.(woff2?|ttf|otf)(\?|$)/i.test(perf.name)) {
          this.register(perf.name, 'font-face')
        }
      }
    } catch {
      // ignore Performance API restrictions
    }
  }

  /** Concurrency-6 downloader with SHA-256 content dedupe & magic-byte extension repair */
  async downloadAll(
    opts: {
      assetMode: AssetMode
      includeFonts: boolean
      convertModernImages: boolean
      checkCancel: () => void
      progress: ProgressReporter
      log: LogCollector
    }
  ): Promise<void> {
    const entries = [...this.entriesByUrl.values()].filter((e) => opts.includeFonts || e.category !== 'fonts')
    if (!entries.length) return
    if (opts.assetMode === 'remote') {
      entries.forEach((e) => {
        e.status = 'remote-fallback'
      })
      return
    }

    let cursor = 0
    let done = 0
    const CONCURRENCY = 6

    const worker = async () => {
      while (cursor < entries.length) {
        opts.checkCancel()
        const entry = entries[cursor++]
        try {
          let blob: Blob
          let ct = ''
          if (entry.resolvedUrl.startsWith('data:')) {
            const resp = await fetch(entry.resolvedUrl)
            blob = await resp.blob()
            ct = blob.type
          } else {
            const fetched = await gmFetchBlob(entry.bestQualityUrl, { timeoutMs: 20000, retries: 2 })
            blob = fetched.blob
            ct = fetched.contentType
          }
          let bytes: Uint8Array = new Uint8Array(await blob.arrayBuffer())
          let detected = detectExtFromBytes(bytes, ct, entry.bestQualityUrl)

          if (opts.convertModernImages && (detected.ext === 'webp' || detected.ext === 'avif')) {
            const png = await transcodeToPng(blob)
            if (png) {
              bytes = png.bytes
              detected = { ext: 'png', mime: 'image/png' }
              entry.dataUri = png.dataUri
            }
          }

          entry.ext = detected.ext
          entry.mime = detected.mime
          entry.category = categoryForExt(entry.ext, entry.sourceKinds)
          entry.bytes = bytes
          if (!entry.dataUri && bytes.length <= 2 * 1024 * 1024) {
            entry.dataUri = await blobToDataUri(new Blob([bytes as unknown as BlobPart], { type: entry.mime }))
          }

          const hash = await sha256Hex(bytes)
          entry.hash = hash
          const dupPath = this.hashToLocalPath.get(hash)
          if (dupPath) {
            entry.localPath = dupPath
            entry.bytes = null // deduped byte payload
          } else {
            const lp = this.allocateLocalPath(entry)
            this.hashToLocalPath.set(hash, lp)
          }
          entry.status = 'downloaded'
        } catch (err) {
          entry.status = 'remote-fallback'
          entry.error = err instanceof Error ? err.message : String(err)
          opts.log.warn(`Asset fetch fallback to remote (${entry.error}): ${entry.bestQualityUrl}`)
        }
        done++
        opts.progress(62 + Math.round((done / entries.length) * 20), 'Downloading assets', `${done}/${entries.length} assets…`)
      }
    }

    await Promise.all(Array.from({ length: Math.min(CONCURRENCY, entries.length) }, worker))
  }

  rewriteUrl(rawUrl: string, mode: AssetMode, base = document.baseURI): string {
    const resolved = resolveUrl(rawUrl, base)
    if (!resolved) return rawUrl
    const key = stripTrackingParams(resolved)
    const entry = this.entriesByUrl.get(key)
    if (!entry) return resolved
    if (mode === 'local' && entry.status === 'downloaded' && entry.localPath) {
      return entry.localPath
    }
    return entry.bestQualityUrl || entry.resolvedUrl
  }

  getAllEntries(): AssetEntry[] {
    return [...this.entriesByUrl.values()]
  }
}
