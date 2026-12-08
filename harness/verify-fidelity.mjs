import http from 'node:http'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { chromium } from 'playwright-core'
import { PNG } from 'pngjs'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT_DIR = path.resolve(__dirname, '..')
const USERSCRIPT_PATH = path.join(ROOT_DIR, 'scripts/component-shelf-capture.user.js')
const JSZIP_PATH = path.join(__dirname, 'node_modules/jszip/dist/jszip.min.js')
const OUT_ROOT = path.join(__dirname, 'output')
const CHROME_PATH = process.env.CHROME_PATH || '/usr/bin/google-chrome'

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.md': 'text/markdown; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.ttf': 'font/ttf',
  '.mp4': 'video/mp4',
}

function serveDirectory(dirPath) {
  const server = http.createServer((req, res) => {
    const cleanPath = decodeURIComponent((req.url || '/').split('?')[0])
    const rel = cleanPath === '/' ? 'index.html' : cleanPath.replace(/^\/+/, '')
    const abs = path.join(dirPath, rel)
    if (!abs.startsWith(dirPath) || !fs.existsSync(abs) || fs.statSync(abs).isDirectory()) {
      res.writeHead(404)
      res.end('Not found')
      return
    }
    const ext = path.extname(abs).toLowerCase()
    res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' })
    fs.createReadStream(abs).pipe(res)
  })
  return new Promise((resolve) => {
    server.listen(0, '127.0.0.1', () => {
      const port = server.address().port
      resolve({ server, baseUrl: `http://127.0.0.1:${port}/` })
    })
  })
}

/**
 * Computes luminance SSIM (0..1) and % pixel difference between two PNG buffers
 * cropped/padded to overlapping dimensions.
 */
function comparePngBuffers(bufA, bufB) {
  const a = PNG.sync.read(bufA)
  const b = PNG.sync.read(bufB)
  const w = Math.min(a.width, b.width)
  const h = Math.min(a.height, b.height)
  if (w < 8 || h < 8) return { ssim: 0, pixelDiffPct: 100, comparedW: w, comparedH: h }

  const lumaA = new Float32Array(w * h)
  const lumaB = new Float32Array(w * h)
  let diffPixels = 0

  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const ia = (y * a.width + x) * 4
      const ib = (y * b.width + x) * 4
      const rA = a.data[ia], gA = a.data[ia + 1], bA = a.data[ia + 2]
      const rB = b.data[ib], gB = b.data[ib + 1], bB = b.data[ib + 2]
      lumaA[y * w + x] = 0.299 * rA + 0.587 * gA + 0.114 * bA
      lumaB[y * w + x] = 0.299 * rB + 0.587 * gB + 0.114 * bB
      if (Math.abs(rA - rB) + Math.abs(gA - gB) + Math.abs(bA - bB) > 24) {
        diffPixels++
      }
    }
  }

  // Blockwise 8x8 SSIM
  const C1 = (0.01 * 255) ** 2
  const C2 = (0.03 * 255) ** 2
  let ssimSum = 0
  let blocks = 0

  for (let y = 0; y + 8 <= h; y += 8) {
    for (let x = 0; x + 8 <= w; x += 8) {
      let meanA = 0, meanB = 0
      for (let dy = 0; dy < 8; dy++) {
        for (let dx = 0; dx < 8; dx++) {
          const idx = (y + dy) * w + (x + dx)
          meanA += lumaA[idx]
          meanB += lumaB[idx]
        }
      }
      meanA /= 64
      meanB /= 64
      let varA = 0, varB = 0, cov = 0
      for (let dy = 0; dy < 8; dy++) {
        for (let dx = 0; dx < 8; dx++) {
          const idx = (y + dy) * w + (x + dx)
          const da = lumaA[idx] - meanA
          const db = lumaB[idx] - meanB
          varA += da * da
          varB += db * db
          cov += da * db
        }
      }
      varA /= 63
      varB /= 63
      cov /= 63
      const ssim = ((2 * meanA * meanB + C1) * (2 * cov + C2)) / ((meanA ** 2 + meanB ** 2 + C1) * (varA + varB + C2))
      ssimSum += ssim
      blocks++
    }
  }

  return {
    ssim: Number((blocks > 0 ? ssimSum / blocks : 0).toFixed(4)),
    pixelDiffPct: Number(((diffPixels / (w * h)) * 100).toFixed(2)),
    comparedW: w,
    comparedH: h,
  }
}

async function extractPageMetrics(page) {
  return page.evaluate(() => {
    const clean = (s) => (s || '').replace(/\s+/g, ' ').trim()
    const text = clean(document.body?.innerText || '')
    const els = Array.from(document.querySelectorAll('header,nav,main,section,footer,h1,h2,h3,p,a,button,img')).filter((e) => !e.closest('#cs-host'))
    const boxes = els.slice(0, 60).map((e) => {
      const r = e.getBoundingClientRect()
      const cs = getComputedStyle(e)
      return {
        tag: e.tagName.toLowerCase(),
        x: Math.round(r.left + window.scrollX),
        y: Math.round(r.top + window.scrollY),
        w: Math.round(r.width),
        h: Math.round(r.height),
        fontSize: cs.fontSize,
        color: cs.color,
        bg: cs.backgroundColor,
      }
    })
    const brokenImages = Array.from(document.images).filter((img) => img.complete && img.naturalWidth === 0).length
    return { text, boxes, brokenImages, totalImages: document.images.length, scrollHeight: document.documentElement.scrollHeight }
  })
}

async function runSingleSite(browser, siteSpec) {
  const { name, category, url, widths = [1920, 1440, 1024, 810, 390] } = siteSpec
  const siteDir = path.join(OUT_ROOT, name)
  fs.mkdirSync(siteDir, { recursive: true })
  const userscript = fs.readFileSync(USERSCRIPT_PATH, 'utf8')

  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 })
  // Expose Node-backed GM_xmlhttpRequest fetch so cross-origin stylesheets/assets work identically to Tampermonkey
  await ctx.exposeFunction('__nodeGmFetch', async (targetUrl) => {
    const res = await fetch(targetUrl, { headers: { 'User-Agent': 'Mozilla/5.0' } })
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    const buf = Buffer.from(await res.arrayBuffer())
    return {
      status: res.status,
      contentType: res.headers.get('content-type') || 'application/octet-stream',
      base64: buf.toString('base64'),
    }
  })

  await ctx.addInitScript(() => {
    window.__csCopied = []
    window.__csDownloads = []
    window.GM_setClipboard = (txt) => window.__csCopied.push(txt)
    window.GM_setValue = () => {}
    window.GM_getValue = (_k, d) => d
    window.GM_download = ({ url, name }) => window.__csDownloads.push({ url, name })
    const origAnchorClick = HTMLAnchorElement.prototype.click
    HTMLAnchorElement.prototype.click = function () {
      if (this.download && this.href) {
        window.__csDownloads.push({ url: this.href, name: this.download })
      }
      return origAnchorClick.apply(this, arguments)
    }
    const origCreateObjectURL = URL.createObjectURL.bind(URL)
    window.__csBlobs = new Map()
    URL.createObjectURL = (blob) => {
      const u = origCreateObjectURL(blob)
      window.__csBlobs.set(u, blob)
      return u
    }
    window.GM_xmlhttpRequest = (opts) => {
      window.__nodeGmFetch(opts.url)
        .then((r) => {
          const bin = Uint8Array.from(atob(r.base64), (c) => c.charCodeAt(0))
          const blob = new Blob([bin], { type: r.contentType })
          opts.onload?.({ status: r.status, response: blob, responseHeaders: `content-type: ${r.contentType}`, finalUrl: opts.url })
        })
        .catch(() => opts.onerror?.())
    }
    const origAttach = Element.prototype.attachShadow
    Element.prototype.attachShadow = function (init) {
      const sr = origAttach.call(this, init)
      if (this.id === 'cs-host') window.__csShadow = sr
      return sr
    }
  })

  const page = await ctx.newPage()
  let exportOutcome
  try {
    await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 25000 })
    await page.waitForLoadState('load', { timeout: 10000 }).catch(() => {})
    await page.waitForTimeout(1800)
    await page.evaluate(fs.readFileSync(JSZIP_PATH, 'utf8'))
    await page.evaluate(userscript)
    await page.waitForTimeout(300)

    // 1. Trigger Export as Code (Static, Remote assets for fast deterministic harness, or Local ZIP)
    await page.evaluate(() => {
      const sr = window.__csShadow
      sr.getElementById('launcher').click()
      sr.getElementById('asset-mode').value = 'remote'
      sr.getElementById('export-code-btn').click()
    })

    await page.waitForFunction(
      () => {
        const sr = window.__csShadow
        const st = sr?.getElementById('state')?.textContent || ''
        return st === 'Code export ready' || st === 'Failed'
      },
      { timeout: 45000 }
    )

    const exportState = await page.evaluate(() => {
      const sr = window.__csShadow
      return {
        state: sr.getElementById('state').textContent,
        detail: sr.getElementById('detail').textContent,
        summary: sr.getElementById('code-summary').innerText,
      }
    })

    // Trigger ZIP download and extract blob bytes inside browser using JSZip or grab previewHtml + generated files
    await page.evaluate(() => {
      const sr = window.__csShadow
      sr.getElementById('dl-zip-btn').click()
    })
    await page.waitForTimeout(400)

    const exportedZipB64 = await page.evaluate(async () => {
      const dl = window.__csDownloads[window.__csDownloads.length - 1]
      if (!dl) return null
      const blob = window.__csBlobs?.get(dl.url)
      const ab = blob ? await blob.arrayBuffer() : await (await fetch(dl.url)).arrayBuffer()
      const bytes = new Uint8Array(ab)
      let bin = ''
      for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i])
      return btoa(bin)
    })

    // Also run Snapshot for Figma deviation check
    await page.evaluate(() => window.__csShadow.getElementById('scan').click())
    await page.waitForFunction(
      () => {
        const sr = window.__csShadow
        const st = sr?.getElementById('state')?.textContent || ''
        return st === 'Snapshot ready' || st === 'Failed'
      },
      { timeout: 45000 }
    )
    const snapshotInfo = await page.evaluate(() => {
      const sr = window.__csShadow
      sr.getElementById('dl-figma-report').click()
      return {
        state: sr.getElementById('state').textContent,
        detail: sr.getElementById('detail').textContent,
      }
    })
    await page.waitForTimeout(250)
    const figmaReportJson = await page.evaluate(async () => {
      const dl = window.__csDownloads[window.__csDownloads.length - 1]
      if (!dl || !dl.name.includes('figma-export-report')) return null
      const blob = window.__csBlobs?.get(dl.url)
      return blob ? await blob.text() : await (await fetch(dl.url)).text()
    })

    if (figmaReportJson) fs.writeFileSync(path.join(siteDir, 'figma-export-report.json'), figmaReportJson)

    // Unpack site/ files from ZIP using JSZip inside Node? We can extract via page JSZip!
    if (exportedZipB64) {
      const unpacked = await page.evaluate(async (b64) => {
        const bin = Uint8Array.from(atob(b64), (c) => c.charCodeAt(0))
        const zip = await window.JSZip.loadAsync(bin)
        const files = {}
        for (const [k, obj] of Object.entries(zip.files)) {
          if (obj.dir) continue
          files[k] = await obj.async('string')
        }
        return files
      }, exportedZipB64)
      for (const [relPath, content] of Object.entries(unpacked)) {
        const dest = path.join(siteDir, relPath)
        fs.mkdirSync(path.dirname(dest), { recursive: true })
        fs.writeFileSync(dest, content)
      }
    }

    // Serve exported site/ directory and compare original vs clone at requested widths!
    const cloneRoot = path.join(siteDir, 'site')
    const hasClone = fs.existsSync(path.join(cloneRoot, 'index.html'))
    const viewportResults = []

    if (hasClone) {
      const { server, baseUrl } = await serveDirectory(cloneRoot)
      try {
        for (const w of widths) {
          const origPage = await browser.newPage({ viewport: { width: w, height: 900 } })
          const clonePage = await browser.newPage({ viewport: { width: w, height: 900 } })
          const cloneErrors = []
          clonePage.on('pageerror', (e) => cloneErrors.push(e.message))
          clonePage.on('console', (msg) => {
            if (msg.type() === 'error') cloneErrors.push(msg.text())
          })

          await origPage.goto(url, { waitUntil: 'domcontentloaded', timeout: 25000 })
          await origPage.waitForTimeout(2000)
          await clonePage.goto(baseUrl, { waitUntil: 'domcontentloaded', timeout: 15000 })
          await clonePage.waitForTimeout(1200)

          const origShot = await origPage.screenshot({ fullPage: true })
          const cloneShot = await clonePage.screenshot({ fullPage: true })
          const visual = comparePngBuffers(origShot, cloneShot)

          const mOrig = await extractPageMetrics(origPage)
          const mClone = await extractPageMetrics(clonePage)

          // Box position deltas across overlapping sampled elements
          let maxDx = 0, maxDy = 0
          const count = Math.min(mOrig.boxes.length, mClone.boxes.length)
          for (let i = 0; i < count; i++) {
            maxDx = Math.max(maxDx, Math.abs(mOrig.boxes[i].x - mClone.boxes[i].x))
            maxDy = Math.max(maxDy, Math.abs(mOrig.boxes[i].y - mClone.boxes[i].y))
          }

          // Scroll end-state comparison at 0/25/50/75/100% (for 1440px)
          let scrollCheck = null
          if (w === 1440) {
            const scrollSsims = []
            for (const pct of [0, 0.25, 0.5, 0.75, 1]) {
              await origPage.evaluate((p) => window.scrollTo(0, (document.documentElement.scrollHeight - window.innerHeight) * p), pct)
              await clonePage.evaluate((p) => window.scrollTo(0, (document.documentElement.scrollHeight - window.innerHeight) * p), pct)
              await origPage.waitForTimeout(250)
              await clonePage.waitForTimeout(250)
              const sA = await origPage.screenshot()
              const sB = await clonePage.screenshot()
              scrollSsims.push({ pct: pct * 100, ...comparePngBuffers(sA, sB) })
            }
            // Hover comparison on first nav link or button
            let hoverDiff = null
            const firstNav = await origPage.$('header a, nav a, button')
            const cloneNav = await clonePage.$('header a, nav a, button')
            if (firstNav && cloneNav) {
              await origPage.evaluate(() => window.scrollTo(0, 0))
              await clonePage.evaluate(() => window.scrollTo(0, 0))
              await firstNav.hover().catch(() => {})
              await cloneNav.hover().catch(() => {})
              await origPage.waitForTimeout(200)
              await clonePage.waitForTimeout(200)
              hoverDiff = comparePngBuffers(await origPage.screenshot(), await clonePage.screenshot())
            }
            scrollCheck = { scrollSsims, hoverDiff }
          }

          viewportResults.push({
            width: w,
            ssim: visual.ssim,
            pixelDiffPct: visual.pixelDiffPct,
            textMatch: mOrig.text === mClone.text,
            textLenOrig: mOrig.text.length,
            textLenClone: mClone.text.length,
            maxDx,
            maxDy,
            brokenImagesOrig: mOrig.brokenImages,
            brokenImagesClone: mClone.brokenImages,
            cloneConsoleErrors: cloneErrors.length,
            scrollCheck,
          })

          await origPage.close()
          await clonePage.close()
        }
      } finally {
        server.close()
      }
    }

    exportOutcome = {
      name,
      category,
      url,
      status: hasClone ? 'verified' : 'export-failed',
      exportState,
      snapshotInfo,
      figmaDeviationsOver1Px: figmaReportJson ? JSON.parse(figmaReportJson).deviationsOver1Px.length : null,
      viewportResults,
    }
  } catch (err) {
    exportOutcome = {
      name,
      category,
      url,
      status: 'blocked-or-error',
      error: err instanceof Error ? err.message : String(err),
      viewportResults: [],
    }
  } finally {
    await ctx.close()
  }
  return exportOutcome
}

async function main() {
  fs.mkdirSync(OUT_ROOT, { recursive: true })
  // Serve local Component Shelf site too for baseline local test
  const localSite = await serveDirectory(ROOT_DIR)

  const TEST_MATRIX = [
    { name: '01-component-shelf-local', category: 'Scroll/Canvas/Horizontal-Rails', url: `${localSite.baseUrl}index.html`, widths: [1920, 1440, 1024, 810, 390] },
    { name: '02-rec-framer-photos', category: 'Framer', url: 'https://rec.framer.photos/', widths: [1440, 390] },
    { name: '03-nextjs-site', category: 'Next.js', url: 'https://nextjs.org/', widths: [1440, 390] },
    { name: '04-webflow-ix2', category: 'Webflow IX2', url: 'https://webflow.com/', widths: [1440, 390] },
    { name: '05-gsap-showcase', category: 'GSAP+ScrollTrigger', url: 'https://gsap.com/', widths: [1440, 390] },
    { name: '06-nuxt-vue', category: 'Vue/Nuxt', url: 'https://nuxt.com/', widths: [1440, 390] },
    { name: '07-wordpress-org', category: 'WordPress', url: 'https://wordpress.org/', widths: [1440, 390] },
    { name: '08-shopify-store', category: 'Shopify', url: 'https://www.allbirds.com/', widths: [1440, 390] },
    { name: '09-styled-components', category: 'CSS-in-JS React', url: 'https://styled-components.com/', widths: [1440, 390] },
    { name: '10-webfonts-lazy', category: 'Lazy Fonts & Images', url: 'https://unsplash.com/', widths: [1440, 390] },
  ]

  const onlyArg = process.argv.find((a) => a.startsWith('--only='))
  const selected = onlyArg ? TEST_MATRIX.filter((s) => s.name.includes(onlyArg.slice(7))) : TEST_MATRIX

  const browser = await chromium.launch({
    executablePath: CHROME_PATH,
    headless: true,
    args: ['--no-sandbox', '--disable-gpu'],
  })

  const newResults = []
  for (const site of selected) {
    console.log(`[harness] Running ${site.name} (${site.url})...`)
    const r = await runSingleSite(browser, site)
    newResults.push(r)
    const v1440Log = r.viewportResults?.find((v) => v.width === 1440) || r.viewportResults?.[0]
    console.log(`[harness] -> ${site.name}: ${r.status}`, v1440Log ? `SSIM@1440=${v1440Log.ssim}` : r.error || '')
  }

  await browser.close()
  localSite.server.close()

  const jsonPath = path.join(__dirname, 'fidelity-matrix-report.json')
  let results = newResults
  if (onlyArg && fs.existsSync(jsonPath)) {
    try {
      const existing = JSON.parse(fs.readFileSync(jsonPath, 'utf8'))
      if (Array.isArray(existing)) {
        const byName = new Map(existing.map((item) => [item.name, item]))
        for (const r of newResults) byName.set(r.name, r)
        results = TEST_MATRIX.map((t) => byName.get(t.name)).filter(Boolean)
      }
    } catch {
      results = newResults
    }
  }

  fs.writeFileSync(jsonPath, JSON.stringify(results, null, 2))
  const mdLines = [
    '# Fidelity Verification Matrix Report',
    '',
    `Generated: ${new Date().toISOString()}`,
    '',
    '| Site | Category | Status | 1440px SSIM | Pixel Diff % | Text Match | Max Box Δ | Broken Clone Imgs | Clone Errors | Figma >1px Devs |',
    '|---|---|---|---:|---:|:---:|---:|---:|---:|---:|',
  ]
  for (const r of results) {
    const v1440 = r.viewportResults?.find((v) => v.width === 1440) || r.viewportResults?.[0]
    if (!v1440) {
      mdLines.push(`| ${r.name} | ${r.category} | ${r.status} (${(r.error || '').slice(0, 40)}) | — | — | — | — | — | — | — |`)
    } else {
      mdLines.push(
        `| ${r.name} | ${r.category} | ${r.status} | ${(v1440.ssim * 100).toFixed(2)}% | ${v1440.pixelDiffPct}% | ${v1440.textMatch ? 'Exact' : `Δ${v1440.textLenOrig - v1440.textLenClone}ch`} | ${Math.max(v1440.maxDx, v1440.maxDy)}px | ${v1440.brokenImagesClone} | ${v1440.cloneConsoleErrors} | ${r.figmaDeviationsOver1Px ?? '—'} |`
      )
    }
  }
  fs.writeFileSync(path.join(__dirname, 'fidelity-matrix-report.md'), mdLines.join('\n'))
  console.log(`[harness] Wrote harness/fidelity-matrix-report.md`)
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
