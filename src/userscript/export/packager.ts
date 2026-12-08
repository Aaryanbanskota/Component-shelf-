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

declare const JSZip: new () => {
  file(path: string, data: string | Uint8Array): void
  folder(name: string): { file(path: string, data: string | Uint8Array): void }
  generateAsync(
    opts: { type: 'blob'; compression: 'DEFLATE'; compressionOptions: { level: number } },
    onUpdate?: (meta: { percent: number }) => void
  ): Promise<Blob>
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

  let zipBlob: Blob | null = null
  let zipSizeMb = 0
  let sizeWarning: string | null = null

  if (typeof JSZip === 'function') {
    const zip = new JSZip()
    if (assetsOnly) {
      const chosen = allEntries.filter((e) => (!selectedAssetIds || selectedAssetIds.has(e.id)) && e.bytes)
      for (const e of chosen) {
        if (e.bytes && e.localPath) zip.file(e.localPath, e.bytes)
      }
    } else {
      const siteFolder = zip.folder('site')
      siteFolder.file('index.html', htmlRes.html)
      siteFolder.file('styles.css', cssRes.cssText)
      siteFolder.file('script.js', animRes.scriptJs)
      siteFolder.file('animations.json', animRes.animationsJson)
      siteFolder.file('fidelity-report.md', fidelity.markdown)
      for (const ep of extraPages) siteFolder.file(ep.filename, ep.html)
      if (includeAssetsInZip) {
        for (const e of allEntries) {
          if (e.bytes && e.localPath && e.status === 'downloaded') {
            siteFolder.file(e.localPath, e.bytes)
          }
        }
      }
    }

    progress(90, 'Bundling ZIP', 'Compressing files with JSZip…')
    zipBlob = await zip.generateAsync(
      { type: 'blob', compression: 'DEFLATE', compressionOptions: { level: 6 } },
      (meta) => {
        progress(90 + Math.round(meta.percent * 0.09), 'Bundling ZIP', `${Math.round(meta.percent)}% compressed`)
      }
    )
    zipSizeMb = Number((zipBlob.size / (1024 * 1024)).toFixed(2))
    if (zipSizeMb > 25) {
      sizeWarning = `Large ZIP archive (${zipSizeMb} MB). Consider switching to "Code only (Remote URLs)" or deselecting large media.`
      log.warn(sizeWarning)
    }
  } else {
    log.error('JSZip @require failed to load; ZIP download unavailable.')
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
