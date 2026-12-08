import { AssetRegistry } from '../assets/registry'
import {
  AnimationExportResult,
  AssetEntry,
  CssExtractionResult,
  FidelityReport,
  HtmlSerializeResult,
  LogCollector,
  ProgressReporter,
} from '../types'
import { gmFetchBlob, resolveUrl } from '../utils'

declare const unsafeWindow: Window | undefined
declare const JSZip:
  | (new () => {
      file(path: string, data: string | Uint8Array): void
      folder(name: string): { file(path: string, data: string | Uint8Array): void }
      generateAsync(
        opts: { type: 'blob'; compression: 'DEFLATE'; compressionOptions: { level: number } },
        onUpdate?: (meta: { percent: number }) => void
      ): Promise<Blob>
    })
  | undefined

type JSZipCtor = NonNullable<typeof JSZip>

function getJSZipCtor(): JSZipCtor | null {
  if (typeof JSZip === 'function') return JSZip
  const g = globalThis as unknown as Record<string, unknown>
  if (typeof g.JSZip === 'function') return g.JSZip as JSZipCtor
  if (typeof window !== 'undefined' && typeof (window as unknown as Record<string, unknown>).JSZip === 'function') {
    return (window as unknown as Record<string, unknown>).JSZip as JSZipCtor
  }
  try {
    if (typeof unsafeWindow !== 'undefined' && unsafeWindow && typeof (unsafeWindow as unknown as Record<string, unknown>).JSZip === 'function') {
      return (unsafeWindow as unknown as Record<string, unknown>).JSZip as JSZipCtor
    }
  } catch {
    // ignore cross-realm read error
  }
  return null
}

const CRC32_TABLE = (() => {
  const t = new Uint32Array(256)
  for (let i = 0; i < 256; i++) {
    let c = i
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1
    t[i] = c >>> 0
  }
  return t
})()

function crc32(bytes: Uint8Array): number {
  let c = 0xffffffff
  for (let i = 0; i < bytes.length; i++) c = CRC32_TABLE[(c ^ bytes[i]) & 0xff] ^ (c >>> 8)
  return (c ^ 0xffffffff) >>> 0
}

const BINARY_EXT_RE = /\.(?:png|jpe?g|webp|avif|gif|ico|bmp|woff2?|ttf|otf|eot|mp4|webm|mov|ogg|mp3|zip|gz|pdf)$/i

function formatSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}

function yieldUi(): Promise<void> {
  return new Promise((r) => setTimeout(r, 0))
}

/** Zero-dependency chunked PKZIP (method 0 STORE) builder that yields for live UI updates. */
async function buildStoredZipBlobAsync(
  files: Array<{ path: string; data: string | Uint8Array }>,
  onFileProgress?: (done: number, total: number, currentPath: string) => void,
  checkCancel?: () => void
): Promise<Blob> {
  const enc = new TextEncoder()
  const localParts: Uint8Array[] = []
  const centralParts: Uint8Array[] = []
  let offset = 0
  const total = Math.max(1, files.length)

  for (let idx = 0; idx < files.length; idx++) {
    checkCancel?.()
    const f = files[idx]
    const cleanPath = f.path.replace(/^\/+/, '')
    const nameBytes = enc.encode(cleanPath)
    const dataBytes = typeof f.data === 'string' ? enc.encode(f.data) : f.data
    const crc = crc32(dataBytes)

    const lh = new Uint8Array(30 + nameBytes.length)
    const lv = new DataView(lh.buffer)
    lv.setUint32(0, 0x04034b50, true)
    lv.setUint16(4, 20, true)
    lv.setUint16(6, 0x0800, true)
    lv.setUint16(8, 0, true)
    lv.setUint32(14, crc, true)
    lv.setUint32(18, dataBytes.length, true)
    lv.setUint32(22, dataBytes.length, true)
    lv.setUint16(26, nameBytes.length, true)
    lh.set(nameBytes, 30)
    localParts.push(lh, dataBytes)

    const ch = new Uint8Array(46 + nameBytes.length)
    const cv = new DataView(ch.buffer)
    cv.setUint32(0, 0x02014b50, true)
    cv.setUint16(4, 20, true)
    cv.setUint16(6, 20, true)
    cv.setUint16(8, 0x0800, true)
    cv.setUint16(10, 0, true)
    cv.setUint32(16, crc, true)
    cv.setUint32(20, dataBytes.length, true)
    cv.setUint32(24, dataBytes.length, true)
    cv.setUint16(28, nameBytes.length, true)
    cv.setUint32(42, offset, true)
    ch.set(nameBytes, 46)
    centralParts.push(ch)

    offset += lh.length + dataBytes.length
    onFileProgress?.(idx + 1, total, cleanPath)
    if (idx % 4 === 3 || idx === files.length - 1) {
      await yieldUi()
    }
  }

  let centralSize = 0
  for (const c of centralParts) centralSize += c.length
  const eocd = new Uint8Array(22)
  const ev = new DataView(eocd.buffer)
  ev.setUint32(0, 0x06054b50, true)
  ev.setUint16(8, files.length, true)
  ev.setUint16(10, files.length, true)
  ev.setUint32(12, centralSize, true)
  ev.setUint32(16, offset, true)

  return new Blob([...localParts, ...centralParts, eocd] as BlobPart[], { type: 'application/zip' })
}

export async function createZipBlobFromEntries(
  files: Array<{ path: string; data: string | Uint8Array }>,
  progress?: ProgressReporter,
  log?: LogCollector,
  checkCancel?: () => void
): Promise<Blob> {
  const total = Math.max(1, files.length)
  const reportZip = (pct: number, detail: string) => {
    progress?.(Math.min(99, Math.max(90, pct)), 'Bundling ZIP', detail)
  }

  // Always show file-by-file progress cleanly and yield so UI repaints
  const Ctor = getJSZipCtor()
  let totalRawBytes = 0
  for (const f of files) {
    totalRawBytes += typeof f.data === 'string' ? f.data.length : f.data.byteLength
  }

  if (Ctor) {
    try {
      const zip = new Ctor() as unknown as {
        file(path: string, data: string | Uint8Array, opts?: { compression?: 'STORE' | 'DEFLATE'; compressionOptions?: { level: number } }): void
        generateAsync(
          opts: { type: 'blob'; compression: 'DEFLATE' | 'STORE'; compressionOptions?: { level: number } },
          onUpdate?: (meta: { percent: number; currentFile?: string | null }) => void
        ): Promise<Blob>
      }

      for (let i = 0; i < files.length; i++) {
        checkCancel?.()
        const f = files[i]
        const useStore = BINARY_EXT_RE.test(f.path) || (typeof f.data !== 'string' && f.data.byteLength > 1.5 * 1024 * 1024)
        zip.file(
          f.path,
          f.data,
          useStore ? { compression: 'STORE' } : { compression: 'DEFLATE', compressionOptions: { level: 1 } }
        )
        const left = files.length - (i + 1)
        const shortName = f.path.split('/').pop() || f.path
        const stagePct = 90 + ((i + 1) / total) * 2
        reportZip(
          stagePct,
          left > 0
            ? `Processing ${shortName} (${i + 1}/${files.length}) · ${left} left…`
            : `Compressing ${files.length} file(s) (${formatSize(totalRawBytes)})…`
        )
        if (i % 6 === 5) await yieldUi()
      }

      // Race JSZip generation against a hard timeout + animated heartbeat so it can NEVER freeze at 90%
      let timedOut = false
      let heartbeatTimer: ReturnType<typeof setInterval> | null = null
      let fakeTick = 0
      const startMs = Date.now()
      heartbeatTimer = setInterval(() => {
        fakeTick++
        const elapsed = ((Date.now() - startMs) / 1000).toFixed(1)
        const pulsePct = Math.min(97, 92 + fakeTick * 0.5)
        reportZip(pulsePct, `Compressing ZIP archive (${elapsed}s) · Almost there…`)
      }, 400)

      try {
        const timeoutMs = totalRawBytes > 12 * 1024 * 1024 ? 6500 : 4000
        const genPromise = zip.generateAsync(
          { type: 'blob', compression: 'DEFLATE', compressionOptions: { level: 1 } },
          (meta) => {
            if (timedOut) return
            const p = Math.max(0, Math.min(100, Number(meta.percent || 0)))
            const cur = meta.currentFile ? meta.currentFile.split('/').pop() : ''
            const remainingFiles = Math.max(0, Math.round(((100 - p) / 100) * files.length))
            const overallPct = 92 + (p / 100) * 7
            const msg =
              p >= 75
                ? `Almost there! Finalizing ZIP (${Math.round(p)}%${remainingFiles ? ` · ${remainingFiles} left` : ''})…`
                : `Packing ${cur || 'archive'} (${Math.round(p)}% · ${remainingFiles} left)…`
            reportZip(overallPct, msg)
          }
        )

        const blob = await Promise.race<Blob>([
          genPromise,
          new Promise<Blob>((_res, rej) =>
            setTimeout(() => {
              timedOut = true
              rej(new Error('JSZip generation timed out; switching to fast STORE ZIP'))
            }, timeoutMs)
          ),
        ])
        return blob
      } finally {
        if (heartbeatTimer) clearInterval(heartbeatTimer)
      }
    } catch (e) {
      checkCancel?.()
      log?.warn(`Fast ZIP fallback engaged: ${e instanceof Error ? e.message : String(e)}`)
    }
  } else {
    log?.warn('JSZip @require unavailable; using built-in fast ZIP builder.')
  }

  reportZip(94, `Fast-packing ${files.length} file(s)…`)
  return buildStoredZipBlobAsync(
    files,
    (done, tot, currentPath) => {
      const left = tot - done
      const shortName = currentPath.split('/').pop() || currentPath
      const overallPct = 94 + (done / tot) * 5
      reportZip(
        overallPct,
        left <= Math.max(1, Math.floor(tot * 0.25))
          ? `Almost there! Packing ${shortName} (${left} left)…`
          : `Processing ${shortName} (${done}/${tot} · ${left} left)…`
      )
    },
    checkCancel
  )
}

export async function buildAssetsOnlyZipBlob(
  assets: AssetEntry[],
  log?: LogCollector,
  progress?: ProgressReporter,
  checkCancel?: () => void
): Promise<Blob> {
  const files: Array<{ path: string; data: string | Uint8Array }> = []
  for (const a of assets) {
    if (!a.selected) continue
    if (a.bytes && a.localPath) {
      files.push({ path: a.localPath, data: a.bytes })
    } else if (a.dataUri) {
      const idx = a.dataUri.indexOf(',')
      if (idx > 0) {
        const binStr = atob(a.dataUri.slice(idx + 1))
        const bytes = new Uint8Array(binStr.length)
        for (let i = 0; i < binStr.length; i++) bytes[i] = binStr.charCodeAt(i)
        files.push({ path: a.localPath || `assets/${a.category}/${a.id}.${a.ext}`, data: bytes })
      }
    }
  }
  return createZipBlobFromEntries(files, progress, log, checkCancel)
}

export interface PackagedExportResult {
  indexHtml: string
  stylesCss: string
  scriptJs: string
  animationsJson: string
  fidelityReportMd: string
  previewHtml: string
  assets: AssetEntry[]
  extraPages: Array<{ filename: string; html: string }>
  zipBlob: Blob | null
  zipSizeMb: number
  sizeWarning: string | null
}

/**
 * Crawls up to maxPages same-origin links (depth N) when crawlDepth > 0
 * and produces clean standalone HTML files sharing the extracted assets.
 */
async function crawlSameOriginPages(
  maxDepth: number,
  assets: AssetRegistry,
  checkCancel: () => void,
  log: LogCollector
): Promise<Array<{ filename: string; html: string }>> {
  if (maxDepth <= 0) return []
  const visited = new Set<string>([location.href.split('#')[0]])
  const queue: Array<{ url: string; depth: number }> = []
  const pages: Array<{ filename: string; html: string }> = []

  for (const a of document.querySelectorAll('a[href]')) {
    const abs = resolveUrl(a.getAttribute('href'))
    if (!abs) continue
    try {
      const u = new URL(abs)
      const clean = `${u.origin}${u.pathname}${u.search}`
      if (u.origin === location.origin && !visited.has(clean) && !/\.(pdf|zip|png|jpe?g|svg|webp)$/i.test(u.pathname)) {
        visited.add(clean)
        queue.push({ url: clean, depth: 1 })
      }
    } catch {
      // ignore invalid URL
    }
  }

  let idx = 0
  while (queue.length && pages.length < 10) {
    checkCancel()
    const item = queue.shift()!
    if (item.depth > maxDepth) continue
    try {
      const { blob } = await gmFetchBlob(item.url, { timeoutMs: 12000, retries: 1 })
      const htmlText = await blob.text()
      const u = new URL(item.url)
      const slug = u.pathname.replace(/^\/|\/$/g, '').replace(/[^a-zA-Z0-9_-]+/g, '-') || `page-${++idx}`
      const rewritten = htmlText.replace(/(src|href)="([^"]+)"/gi, (m, attr, raw) => {
        if (/^(#|mailto:|tel:|javascript:)/i.test(raw)) return m
        return `${attr}="${assets.rewriteUrl(raw, 'local', item.url)}"`
      })
      pages.push({ filename: `${slug}.html`, html: rewritten })
    } catch (e) {
      log.warn(`Crawl failed for ${item.url}: ${e instanceof Error ? e.message : String(e)}`)
    }
  }
  return pages
}

export async function packageSiteZip(opts: {
  htmlRes: HtmlSerializeResult
  cssRes: CssExtractionResult
  animRes: AnimationExportResult
  fidelity: FidelityReport
  assets: AssetRegistry
  selectedAssetIds?: Set<string>
  assetsOnly: boolean
  includeAssetsInZip: boolean
  crawlDepth: number
  previewHtml: string
  checkCancel: () => void
  progress: ProgressReporter
  log: LogCollector
}): Promise<PackagedExportResult> {
  const { htmlRes, cssRes, animRes, fidelity, assets, selectedAssetIds, assetsOnly, includeAssetsInZip, crawlDepth, previewHtml, checkCancel, progress, log } = opts

  const extraPages = assetsOnly ? [] : await crawlSameOriginPages(crawlDepth, assets, checkCancel, log)
  const allEntries = assets.getAllEntries()

  const zipEntries: Array<{ path: string; data: string | Uint8Array }> = []
  if (assetsOnly) {
    const chosen = allEntries.filter((e) => !selectedAssetIds || selectedAssetIds.has(e.id))
    for (const e of chosen) {
      if (e.bytes && e.localPath) {
        zipEntries.push({ path: e.localPath, data: e.bytes })
      } else if (e.dataUri) {
        const idx = e.dataUri.indexOf(',')
        if (idx > 0) {
          const binStr = atob(e.dataUri.slice(idx + 1))
          const bytes = new Uint8Array(binStr.length)
          for (let i = 0; i < binStr.length; i++) bytes[i] = binStr.charCodeAt(i)
          zipEntries.push({ path: e.localPath || `assets/${e.category}/${e.id}.${e.ext}`, data: bytes })
        }
      }
    }
  } else {
    zipEntries.push(
      { path: 'site/index.html', data: htmlRes.html },
      { path: 'site/styles.css', data: cssRes.cssText },
      { path: 'site/script.js', data: animRes.scriptJs },
      { path: 'site/animations.json', data: animRes.animationsJson },
      { path: 'site/fidelity-report.md', data: fidelity.markdown }
    )
    for (const ep of extraPages) zipEntries.push({ path: `site/${ep.filename}`, data: ep.html })
    if (includeAssetsInZip) {
      for (const e of allEntries) {
        if (e.bytes && e.localPath && e.status === 'downloaded') {
          zipEntries.push({ path: `site/${e.localPath}`, data: e.bytes })
        }
      }
    }
  }

  progress(90, 'Bundling ZIP', `Preparing ${zipEntries.length} file(s) for ZIP…`)
  const zipBlob = await createZipBlobFromEntries(zipEntries, progress, log, checkCancel)
  const zipSizeMb = Number((zipBlob.size / (1024 * 1024)).toFixed(2))
  let sizeWarning: string | null = null
  if (zipSizeMb > 25) {
    sizeWarning = `Large ZIP archive (${zipSizeMb} MB). Consider switching to "Code only (Remote URLs)" or deselecting large media.`
    log.warn(sizeWarning)
  }

  return {
    indexHtml: htmlRes.html,
    stylesCss: cssRes.cssText,
    scriptJs: animRes.scriptJs,
    animationsJson: animRes.animationsJson,
    fidelityReportMd: fidelity.markdown,
    previewHtml,
    assets: allEntries,
    extraPages,
    zipBlob,
    zipSizeMb,
    sizeWarning,
  }
}
