import { AssetRegistry } from '../assets/registry'
import { AssetMode, ExportMode, HtmlSerializeResult, LogCollector } from '../types'
import { resolveUrl } from '../utils'

const FRAMEWORK_ATTR_RE = /^(?:data-reactroot|data-reactid|data-nextjs-[\w-]+|ng-[\w-]+|_ngcontent-[\w-]+|_nghost-[\w-]+|data-svelte-h)$/i
const TRACKER_SCRIPT_RE = /(?:googletagmanager|google-analytics|gtag|facebook\.net|connect\.facebook|hotjar|intercom|crisp\.chat|drift\.com|hubspot|segment\.com|mixpanel|amplitude|clarity\.ms|plausible|posthog)/i
const FRAMEWORK_SCRIPT_RE = /(?:_next\/static|__NEXT_DATA__|_nuxt\/|webpack|chunk-|react(?:\.production|\.dom)?|vue(?:\.runtime)?|svelte|angular|__NUXT__)/i
const BANNER_SELECTOR = '[id*="cookie" i],[class*="cookie" i],[id*="consent" i],[class*="consent" i],[aria-label*="cookie" i],[id*="intercom" i],[class*="intercom" i],[id*="crisp" i],[class*="promo-bar" i],[class*="announcement-bar" i]'

function isBannerOrWidget(el: Element): boolean {
  if (el.id === 'cs-host') return false
  try {
    if (el.matches(BANNER_SELECTOR)) {
      const cs = getComputedStyle(el)
      if (cs.position === 'fixed' || cs.position === 'sticky' || /cookie|consent|gdpr|chat/i.test(`${el.id} ${el.className}`)) {
        return true
      }
    }
  } catch {
    // ignore invalid selector
  }
  return false
}

function inlineSvgUses(svgClone: SVGSVGElement, sourceDoc: Document): void {
  const uses = Array.from(svgClone.querySelectorAll('use'))
  for (const u of uses) {
    const href = u.getAttribute('href') || u.getAttribute('xlink:href') || ''
    if (!href.startsWith('#')) continue
    const id = href.slice(1)
    let sym: Element | null = null
    try {
      sym = svgClone.querySelector(`[id="${CSS.escape(id)}"]`) || sourceDoc.getElementById(id)
    } catch {
      sym = null
    }
    if (!sym) continue
    const g = sourceDoc.createElementNS('http://www.w3.org/2000/svg', 'g')
    for (const child of Array.from(sym.children)) {
      g.appendChild(child.cloneNode(true))
    }
    u.replaceWith(g)
  }
}

/**
 * Part 3.3: Serializes a non-destructive clone of the stabilized DOM into index.html.
 */
export function serializeStabilizedHtml(
  assets: AssetRegistry,
  opts: {
    mode: ExportMode
    assetMode: AssetMode
    usedDataVAttrs: boolean
    googleFontLinks: string[]
    removeTrackersAndBanners: boolean
    inlineCssText?: string
    inlineJsText?: string
    log: LogCollector
  }
): HtmlSerializeResult {
  const warnings: string[] = []
  let canvasCount = 0
  let closedShadowRoots = 0
  let crossOriginIframes = 0
  let removedBannersCount = 0

  const clonedRoot = document.documentElement.cloneNode(true) as HTMLElement

  // Flatten open shadow roots via Declarative Shadow DOM (<template shadowrootmode="open">)
  // BEFORE removing #cs-host so liveAll & cloneAll indices stay 1:1 aligned.
  const liveAll = Array.from(document.documentElement.querySelectorAll('*'))
  const cloneAll = Array.from(clonedRoot.querySelectorAll('*'))
  const len = Math.min(liveAll.length, cloneAll.length)

  for (let i = 0; i < len; i++) {
    const liveEl = liveAll[i]
    const cloneEl = cloneAll[i]
    if (!liveEl || !cloneEl || liveEl.id === 'cs-host') continue

    if (liveEl.tagName === 'CANVAS') {
      canvasCount++
      try {
        const dataUrl = (liveEl as HTMLCanvasElement).toDataURL('image/png')
        if (dataUrl && dataUrl.length > 100) {
          const img = document.createElement('img')
          img.src = dataUrl
          img.alt = liveEl.getAttribute('aria-label') || 'Canvas visual snapshot'
          img.setAttribute('data-cs-canvas-poster', 'true')
          if (liveEl.className) img.className = liveEl.className
          const cs = getComputedStyle(liveEl)
          img.style.cssText = cloneEl.getAttribute('style') || ''
          img.style.width = cs.width
          img.style.height = cs.height
          cloneEl.replaceWith(img)
          continue
        }
      } catch {
        warnings.push('Tainted WebGL/2D canvas could not be rasterized to PNG poster.')
      }
    }

    if (liveEl.tagName === 'IFRAME') {
      try {
        const doc = (liveEl as HTMLIFrameElement).contentDocument
        if (doc && doc.body) {
          cloneEl.setAttribute('srcdoc', `<!doctype html>${doc.documentElement.outerHTML}`)
          cloneEl.removeAttribute('src')
        }
      } catch {
        crossOriginIframes++
        const src = (liveEl as HTMLIFrameElement).src
        if (src) cloneEl.setAttribute('src', resolveUrl(src))
      }
    }

    const sr = (liveEl as HTMLElement).shadowRoot
    if (sr && sr.mode === 'open') {
      const tpl = document.createElement('template')
      tpl.setAttribute('shadowrootmode', 'open')
      tpl.innerHTML = sr.innerHTML
      cloneEl.prepend(tpl)
    } else if (liveEl.tagName.includes('-') && !sr) {
      closedShadowRoots++
    }
  }

  // Remove our own userscript host from clone
  clonedRoot.querySelectorAll('#cs-host').forEach((n) => n.remove())

  // Clean head
  const head = clonedRoot.querySelector('head') || clonedRoot.insertBefore(document.createElement('head'), clonedRoot.firstChild)
  // Remove existing stylesheets & inline <style> across whole document (replaced by single styles.css)
  clonedRoot.querySelectorAll('link[rel="stylesheet"], style').forEach((n) => n.remove())
  if (opts.removeTrackersAndBanners) {
    clonedRoot.querySelectorAll('noscript').forEach((n) => n.remove())
  }

  // Rewrite icons, OG images, preloads across whole document, and strip integrity/crossorigin on rewritten assets
  clonedRoot.querySelectorAll('link[href]').forEach((link) => {
    const rel = (link.getAttribute('rel') || '').toLowerCase()
    const href = link.getAttribute('href')
    if (!href) return
    if (/\b(icon|apple-touch-icon|mask-icon|preload|prefetch)\b/.test(rel)) {
      link.setAttribute('href', assets.rewriteUrl(href, opts.assetMode))
      link.removeAttribute('integrity')
      link.removeAttribute('crossorigin')
    } else {
      link.setAttribute('href', resolveUrl(href))
    }
  })
  head.querySelectorAll('meta[property="og:image"], meta[name="twitter:image"]').forEach((m) => {
    const c = m.getAttribute('content')
    if (c) m.setAttribute('content', assets.rewriteUrl(c, opts.assetMode))
  })

  // Keep Google/Adobe remote font links if configured
  for (const gf of opts.googleFontLinks) {
    const l = document.createElement('link')
    l.rel = 'stylesheet'
    l.href = gf
    head.appendChild(l)
  }

  // Inject styles.css link (or inline for blob preview)
  if (opts.inlineCssText !== undefined) {
    const st = document.createElement('style')
    st.textContent = opts.inlineCssText
    head.appendChild(st)
  } else {
    const cssLink = document.createElement('link')
    cssLink.rel = 'stylesheet'
    cssLink.href = 'styles.css'
    head.appendChild(cssLink)
  }

  // Handle scripts based on Static vs Live mode
  clonedRoot.querySelectorAll('script').forEach((s) => {
    const src = s.getAttribute('src') || ''
    const txt = s.textContent || ''
    if (opts.mode === 'static') {
      s.remove()
      return
    }
    // Live mode: remove trackers, service workers, and __NEXT_DATA__ hydration traps if requested
    if (opts.removeTrackersAndBanners && TRACKER_SCRIPT_RE.test(src + ' ' + txt)) {
      s.remove()
      return
    }
    if (s.id === '__NEXT_DATA__' || FRAMEWORK_SCRIPT_RE.test(src)) {
      // Keep in Live mode only with resolved src, remove serviceWorker registrations
      if (txt.includes('serviceWorker')) {
        s.textContent = txt.replace(/navigator\.serviceWorker\.register\([^)]*\)/g, 'Promise.resolve()')
      }
    }
    if (src) {
      s.setAttribute('src', resolveUrl(src))
      s.removeAttribute('integrity')
      s.removeAttribute('crossorigin')
    }
  })

  // Clean body elements, lazy attributes, URLs, trackers/banners, and inline SVGs
  for (const el of Array.from(clonedRoot.querySelectorAll('*'))) {
    if (opts.removeTrackersAndBanners) {
      if (isBannerOrWidget(el)) {
        el.remove()
        removedBannersCount++
        continue
      }
      if (el.tagName === 'IMG') {
        const r = (el as HTMLImageElement).getBoundingClientRect()
        const src = el.getAttribute('src') || ''
        if ((r.width <= 2 && r.height <= 2) && TRACKER_SCRIPT_RE.test(src)) {
          el.remove()
          continue
        }
      }
    }

    // Strip framework noise attrs (and inline on* handlers in Static mode) while preserving Vue data-v-* if CSS uses them
    for (const attr of Array.from(el.attributes)) {
      if (FRAMEWORK_ATTR_RE.test(attr.name)) {
        el.removeAttribute(attr.name)
      } else if (opts.mode === 'static' && /^on[a-z]+$/i.test(attr.name)) {
        el.removeAttribute(attr.name)
      } else if (!opts.usedDataVAttrs && /^data-v-/i.test(attr.name)) {
        el.removeAttribute(attr.name)
      }
    }

    if (el.tagName === 'IMG') {
      const rawSrc = el.getAttribute('src') || ''
      const isTinyPlaceholder = /^data:image\/(?:gif|png);base64,R0lGOD|AAAA/i.test(rawSrc)
      const lazySrc =
        el.getAttribute('data-src') ||
        el.getAttribute('data-lazy-src') ||
        el.getAttribute('data-original') ||
        el.getAttribute('data-url') ||
        (isTinyPlaceholder ? '' : rawSrc)
      if (lazySrc) el.setAttribute('src', assets.rewriteUrl(lazySrc, opts.assetMode))
      el.removeAttribute('loading')
      el.removeAttribute('data-src')
      el.removeAttribute('data-lazy-src')
      el.removeAttribute('data-original')
      el.removeAttribute('data-url')
      el.removeAttribute('decoding')
      const ss = el.getAttribute('srcset') || el.getAttribute('data-srcset')
      if (ss) {
        const rewrittenSs = ss
          .split(',')
          .map((part) => {
            const p = part.trim().split(/\s+/)
            if (!p[0]) return ''
            return [assets.rewriteUrl(p[0], opts.assetMode), p[1]].filter(Boolean).join(' ')
          })
          .filter(Boolean)
          .join(', ')
        el.setAttribute('srcset', rewrittenSs)
        el.removeAttribute('data-srcset')
      }
    } else if (el.tagName === 'SOURCE') {
      const ss = el.getAttribute('srcset') || el.getAttribute('data-srcset')
      if (ss) {
        const rewrittenSs = ss
          .split(',')
          .map((part) => {
            const p = part.trim().split(/\s+/)
            if (!p[0]) return ''
            return [assets.rewriteUrl(p[0], opts.assetMode), p[1]].filter(Boolean).join(' ')
          })
          .filter(Boolean)
          .join(', ')
        el.setAttribute('srcset', rewrittenSs)
        el.removeAttribute('data-srcset')
      }
      const src = el.getAttribute('src')
      if (src) el.setAttribute('src', assets.rewriteUrl(src, opts.assetMode))
    } else if (el.tagName === 'VIDEO') {
      const poster = el.getAttribute('poster')
      if (poster) el.setAttribute('poster', assets.rewriteUrl(poster, opts.assetMode))
      const src = el.getAttribute('src')
      if (src) el.setAttribute('src', assets.rewriteUrl(src, opts.assetMode))
    } else if (el.tagName === 'A') {
      const href = el.getAttribute('href')
      if (href && !href.startsWith('#') && !/^(?:mailto|tel|javascript):/i.test(href)) {
        el.setAttribute('href', resolveUrl(href))
      }
    } else if (el.tagName.toLowerCase() === 'svg') {
      inlineSvgUses(el as unknown as SVGSVGElement, document)
      for (const svgImg of el.querySelectorAll('image')) {
        const href = svgImg.getAttribute('href') || svgImg.getAttribute('xlink:href')
        if (href && !href.startsWith('#') && !href.startsWith('data:')) {
          const rewritten = assets.rewriteUrl(href, opts.assetMode)
          if (svgImg.hasAttribute('href')) svgImg.setAttribute('href', rewritten)
          if (svgImg.hasAttribute('xlink:href')) svgImg.setAttribute('xlink:href', rewritten)
        }
      }
    }

    // Rewrite inline style="background-image: url(...)"
    const stAttr = el.getAttribute('style')
    if (stAttr && stAttr.includes('url(')) {
      el.setAttribute(
        'style',
        stAttr.replace(/url\(\s*(['"]?)(.*?)\1\s*\)/gi, (full, _q, u) => {
          if (!u || u.startsWith('#') || u.startsWith('data:')) return full
          return `url("${assets.rewriteUrl(u, opts.assetMode)}")`
        })
      )
    }
  }

  // Append script.js at end of body
  const body = clonedRoot.querySelector('body') || clonedRoot.appendChild(document.createElement('body'))
  if (opts.inlineJsText !== undefined) {
    const sc = document.createElement('script')
    sc.textContent = opts.inlineJsText
    body.appendChild(sc)
  } else {
    const sc = document.createElement('script')
    sc.defer = true
    sc.src = 'script.js'
    body.appendChild(sc)
  }

  // Ensure <meta charset> & <meta viewport> exist
  if (!head.querySelector('meta[charset]')) {
    const mc = document.createElement('meta')
    mc.setAttribute('charset', 'utf-8')
    head.prepend(mc)
  }
  if (!head.querySelector('meta[name="viewport"]')) {
    const mv = document.createElement('meta')
    mv.setAttribute('name', 'viewport')
    mv.setAttribute('content', 'width=device-width, initial-scale=1')
    head.appendChild(mv)
  }

  return {
    html: `<!doctype html>\n${clonedRoot.outerHTML}`,
    canvasCount,
    closedShadowRoots,
    crossOriginIframes,
    removedBannersCount,
    warnings,
  }
}
