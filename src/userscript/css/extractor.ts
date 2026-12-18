import { AssetRegistry } from '../assets/registry'
import { AssetMode, CssExtractionResult, LogCollector } from '../types'
import { gmFetchBlob, resolveUrl, stableCssSelector } from '../utils'

function rewriteCssUrls(cssText: string, baseUrl: string, assets: AssetRegistry, assetMode: AssetMode, isFontBlock = false): string {
  return cssText.replace(/url\(\s*(['"]?)(.*?)\1\s*\)/gi, (full, _q, raw) => {
    const trimmed = String(raw || '').trim()
    if (!trimmed || trimmed.startsWith('#') || trimmed.startsWith('data:')) return full
    const abs = resolveUrl(trimmed, baseUrl)
    if (!abs) return full
    assets.register(abs, isFontBlock ? 'font-face' : 'css-url', undefined, baseUrl)
    const rewritten = assets.rewriteUrl(abs, assetMode, baseUrl)
    return `url("${rewritten}")`
  })
}

function minifyCssSafe(css: string): string {
  return css
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/\s*([{};:,])\s*/g, '$1')
    .replace(/;}/g, '}')
    .replace(/\s{2,}/g, ' ')
    .trim()
}

async function resolveImports(
  cssText: string,
  baseUrl: string,
  visited: Set<string>,
  depth: number,
  log: LogCollector
): Promise<string> {
  if (depth > 4) return cssText
  const importRe = /@import\s+(?:url\(\s*(['"]?)(.*?)\1\s*\)|(['"])(.*?)\3)([^;]*);/gi
  const matches = [...cssText.matchAll(importRe)]
  if (!matches.length) return cssText

  let out = cssText
  for (const m of matches) {
    const rawHref = (m[2] || m[4] || '').trim()
    const media = (m[5] || '').trim()
    const abs = resolveUrl(rawHref, baseUrl)
    if (!abs || visited.has(abs)) {
      out = out.replace(m[0], '')
      continue
    }
    visited.add(abs)
    try {
      const { blob } = await gmFetchBlob(abs, { timeoutMs: 12000, retries: 1 })
      let importedCss = await blob.text()
      importedCss = await resolveImports(importedCss, abs, visited, depth + 1, log)
      const wrapped = media ? `@media ${media} {\n${importedCss}\n}` : importedCss
      out = out.replace(m[0], wrapped)
    } catch (e) {
      log.warn(`@import fetch failed (${abs}): ${e instanceof Error ? e.message : String(e)}`)
    }
  }
  return out
}

function collectShadowCss(root: Document | ShadowRoot, sheetsOut: CSSStyleSheet[]): void {
  if ('adoptedStyleSheets' in root && Array.isArray((root as Document & { adoptedStyleSheets?: CSSStyleSheet[] }).adoptedStyleSheets)) {
    for (const sh of (root as Document & { adoptedStyleSheets: CSSStyleSheet[] }).adoptedStyleSheets) {
      sheetsOut.push(sh)
    }
  }
  for (const el of root.querySelectorAll('*')) {
    if ((el as HTMLElement).id === 'cs-host') continue
    const sr = (el as HTMLElement).shadowRoot
    if (sr) {
      for (const s of sr.styleSheets || []) sheetsOut.push(s)
      collectShadowCss(sr, sheetsOut)
    }
  }
}

/**
 * Part 3.2: Extracts real CSS in cascade order from <link>, <style>, CSSOM rules
 * (styled-components/emotion/Framer), adoptedStyleSheets, and shadow roots.
 * Falls back to computed style emission ONLY for elements impacted by blocked sheets.
 */
export async function extractAllCss(
  assets: AssetRegistry,
  opts: {
    assetMode: AssetMode
    includeFonts: boolean
    keepRemoteGoogleFonts: boolean
    minify: boolean
    log: LogCollector
  }
): Promise<CssExtractionResult> {
  const chunks: string[] = []
  const fonts: CssExtractionResult['fonts'] = []
  const googleFontLinks: string[] = []
  const blockedSheets: string[] = []
  const warnings: string[] = []
  const visitedImports = new Set<string>()

  let totalSheets = 0
  let recoveredSheets = 0

  const allSheets: CSSStyleSheet[] = [...document.styleSheets]
  collectShadowCss(document, allSheets)
  const seenSheetObj = new Set<CSSStyleSheet>()

  for (const sheet of allSheets) {
    if (seenSheetObj.has(sheet)) continue
    seenSheetObj.add(sheet)
    totalSheets++
    const href = sheet.href || ''
    const baseUrl = href || document.baseURI

    if (opts.keepRemoteGoogleFonts && /fonts\.googleapis\.com|use\.typekit\.net/i.test(href)) {
      googleFontLinks.push(href)
      recoveredSheets++
      continue
    }

    let cssText = ''
    try {
      const rules = sheet.cssRules
      cssText = Array.from(rules)
        .map((r) => r.cssText)
        .join('\n')
      recoveredSheets++
    } catch {
      if (href) {
        try {
          const { blob } = await gmFetchBlob(href, { timeoutMs: 15000, retries: 1 })
          cssText = await blob.text()
          recoveredSheets++
        } catch (err) {
          blockedSheets.push(href)
          const msg = `Blocked stylesheet fallback (${href}): ${err instanceof Error ? err.message : String(err)}`
          warnings.push(msg)
          opts.log.warn(msg)
        }
      } else {
        blockedSheets.push('(inline/protected stylesheet)')
      }
    }

    if (!cssText) continue
    cssText = await resolveImports(cssText, baseUrl, visitedImports, 0, opts.log)

    // Record @font-face declarations
    for (const ffMatch of cssText.matchAll(/@font-face\s*\{([^}]+)\}/gi)) {
      const body = ffMatch[1]
      const famM = body.match(/font-family\s*:\s*(['"]?)([^'";]+)\1/i)
      const weightM = body.match(/font-weight\s*:\s*([^;]+)/i)
      const styleM = body.match(/font-style\s*:\s*([^;]+)/i)
      const urM = body.match(/unicode-range\s*:\s*([^;]+)/i)
      const fdM = body.match(/font-display\s*:\s*([^;]+)/i)
      const srcUrls = [...body.matchAll(/url\(\s*(['"]?)(.*?)\1\s*\)/gi)]
        .map((m) => resolveUrl(m[2], baseUrl))
        .filter(Boolean)
      if (opts.includeFonts) {
        srcUrls.forEach((u) => assets.register(u, 'font-face', undefined, baseUrl))
      }
      if (famM) {
        fonts.push({
          family: famM[2].trim(),
          srcUrls,
          weight: weightM ? weightM[1].trim() : '400',
          style: styleM ? styleM[1].trim() : 'normal',
          unicodeRange: urM ? urM[1].trim() : undefined,
          fontDisplay: fdM ? fdM[1].trim() : undefined,
        })
      }
    }

    // Rewrite @font-face and generic url() references
    cssText = cssText.replace(/@font-face\s*\{[^}]+\}/gi, (block) => {
      if (!opts.includeFonts && opts.assetMode === 'local') return ''
      return rewriteCssUrls(block, baseUrl, assets, opts.assetMode, true)
    })
    cssText = rewriteCssUrls(cssText, baseUrl, assets, opts.assetMode, false)

    const mediaAttr = (sheet.ownerNode as HTMLLinkElement | null)?.getAttribute?.('media')
    if (mediaAttr && mediaAttr !== 'all') {
      cssText = `@media ${mediaAttr} {\n${cssText}\n}`
    }
    chunks.push(`/* Source: ${href || 'inline/CSSOM'} */\n${cssText}`)
  }

  // Fallback computed styles ONLY if at least one stylesheet could not be recovered
  let fallbackInlinedCount = 0
  if (blockedSheets.length > 0) {
    const fbRules: string[] = ['/* Fallback computed styles for elements affected by blocked stylesheets */']
    const fallbackProps = [
      'display', 'position', 'width', 'height', 'padding', 'margin', 'font-family',
      'font-size', 'font-weight', 'line-height', 'color', 'background-color',
      'border', 'border-radius', 'gap', 'flex-direction', 'justify-content', 'align-items',
    ]
    for (const el of document.querySelectorAll('body,header,nav,main,section,footer,h1,h2,h3,p,a,button')) {
      if (el.id === 'cs-host' || el.closest('#cs-host')) continue
      const sel = stableCssSelector(el)
      if (!sel) continue
      const cs = getComputedStyle(el)
      const decls = fallbackProps
        .map((p) => `${p}: ${cs.getPropertyValue(p)}`)
        .filter((d) => !d.endsWith(': none') && !d.endsWith(': auto') && !d.endsWith(': normal'))
      if (decls.length && fbRules.length < 350) {
        fbRules.push(`${sel} { ${decls.join('; ')}; }`)
        fallbackInlinedCount++
      }
    }
    chunks.push(fbRules.join('\n'))
  }

  // Pseudo-element fallback ONLY when element has computed ::before/::after content not present in extracted CSS
  let pseudoFallbackCount = 0
  const joinedSoFar = chunks.join('\n')
  const pseudoRules: string[] = []
  for (const el of document.querySelectorAll('*')) {
    if (el.id === 'cs-host' || el.closest('#cs-host')) continue
    for (const pseudo of ['::before', '::after'] as const) {
      let pcs: CSSStyleDeclaration
      try {
        pcs = getComputedStyle(el, pseudo)
      } catch {
        continue
      }
      if (!pcs.content || pcs.content === 'none' || pcs.content === 'normal') continue
      const sel = stableCssSelector(el)
      if (!sel) continue
      // Check if an extracted CSS rule already defines this pseudo for this class/id
      const idOrCls = el.id ? `#${el.id}${pseudo}` : (typeof (el as HTMLElement).className === 'string' && (el as HTMLElement).className.trim() ? `.${(el as HTMLElement).className.trim().split(/\s+/)[0]}${pseudo}` : '')
      if (idOrCls && joinedSoFar.includes(idOrCls)) continue
      if (pseudoRules.length < 120) {
        const decls = [
          `content: ${pcs.content}`,
          `display: ${pcs.display}`,
          `color: ${pcs.color}`,
          pcs.position !== 'static' ? `position: ${pcs.position}` : '',
          pcs.width && pcs.width !== 'auto' ? `width: ${pcs.width}` : '',
          pcs.height && pcs.height !== 'auto' ? `height: ${pcs.height}` : '',
          pcs.backgroundColor && pcs.backgroundColor !== 'rgba(0, 0, 0, 0)' ? `background-color: ${pcs.backgroundColor}` : '',
          pcs.transform && pcs.transform !== 'none' ? `transform: ${pcs.transform}` : '',
        ].filter(Boolean)
        pseudoRules.push(`${sel}${pseudo} { ${decls.join('; ')}; }`)
        pseudoFallbackCount++
      }
    }
  }
  if (pseudoRules.length) {
    chunks.push(`/* Pseudo-element fallbacks */\n${pseudoRules.join('\n')}`)
  }

  let finalCss = chunks.join('\n\n')
  if (opts.minify) finalCss = minifyCssSafe(finalCss)
  const usedDataVAttrs = /\[data-v-[a-z0-9]+/i.test(finalCss)

  return {
    cssText: finalCss,
    fonts,
    googleFontLinks,
    recoveredSheets,
    totalSheets,
    blockedSheets,
    fallbackInlinedCount,
    pseudoFallbackCount,
    usedDataVAttrs,
    warnings,
  }
}
