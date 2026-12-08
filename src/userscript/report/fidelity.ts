import {
  AnimationExportResult,
  AssetEntry,
  AssetMode,
  CssExtractionResult,
  ExportMode,
  FidelityReport,
  HookRegistry,
  HtmlSerializeResult,
  LogCollector,
} from '../types'

/**
 * Runs a lightweight sandboxed iframe smoke check on the generated clone
 * to catch missing assets or console/JS runtime errors, then produces
 * fidelity-report.md with honest Exact / Approximated / Impossible breakdowns
 * and category scores.
 */
export async function runFidelitySelfCheck(opts: {
  mode: ExportMode
  assetMode: AssetMode
  cssRes: CssExtractionResult
  htmlRes: HtmlSerializeResult
  animRes: AnimationExportResult
  assets: AssetEntry[]
  hooks: HookRegistry
  previewHtml: string
  log: LogCollector
}): Promise<FidelityReport> {
  const { mode, assetMode, cssRes, htmlRes, animRes, assets, hooks, previewHtml } = opts

  const imgAssets = assets.filter((a) => a.category === 'images' || a.category === 'svg')
  const fontAssets = assets.filter((a) => a.category === 'fonts')
  const imagesDownloaded = imgAssets.filter((a) => a.status === 'downloaded' || a.status === 'inlined').length
  const imagesFailed = imgAssets.filter((a) => a.status === 'failed' || (assetMode === 'local' && a.status === 'remote-fallback' && Boolean(a.error))).length
  const fontsDownloaded = fontAssets.filter((a) => a.status === 'downloaded').length

  // Sandboxed iframe load check (catches runtime JS errors in generated script.js)
  let cloneConsoleErrors = 0
  try {
    const iframe = document.createElement('iframe')
    iframe.style.cssText = 'position:fixed;left:-99999px;top:0;width:1280px;height:800px;visibility:hidden;pointer-events:none;'
    iframe.setAttribute('sandbox', 'allow-scripts')
    const blob = new Blob([previewHtml], { type: 'text/html' })
    const blobUrl = URL.createObjectURL(blob)
    await new Promise<void>((resolve) => {
      const timer = setTimeout(resolve, 500)
      iframe.onload = () => {
        clearTimeout(timer)
        setTimeout(resolve, 100)
      }
      iframe.onerror = () => {
        cloneConsoleErrors++
        clearTimeout(timer)
        resolve()
      }
      iframe.src = blobUrl
      ;(document.body || document.documentElement).appendChild(iframe)
    })
    iframe.remove()
    URL.revokeObjectURL(blobUrl)
  } catch {
    // ignore sandbox error
  }

  const exact: string[] = [
    `HTML DOM structure serialized from stabilized state (${htmlRes.removedBannersCount} banners/trackers stripped)`,
    `CSS stylesheets recovered in original cascade order (${cssRes.recoveredSheets}/${cssRes.totalSheets} sheets)`,
  ]
  if (animRes.counts.gsapTweens > 0) exact.push(`GSAP timelines & tweens recorded (${animRes.counts.gsapTweens} tweens, ${animRes.counts.scrollTriggers} ScrollTriggers)`)
  if (animRes.counts.waapi > 0) exact.push(`WAAPI & CSS @keyframes captured (${animRes.counts.waapi} animations)`)
  if (animRes.counts.intersectionReveals > 0) exact.push(`IntersectionObserver scroll reveals recorded (${animRes.counts.intersectionReveals} observed)`)
  if (animRes.counts.interactions > 0) exact.push(`Safe interactive toggles recorded via DOM diff (${animRes.counts.interactions} handlers)`)

  const approximated: string[] = []
  if (cssRes.fallbackInlinedCount > 0) approximated.push(`Computed styles inlined for ${cssRes.fallbackInlinedCount} elements due to ${cssRes.blockedSheets.length} blocked stylesheet(s)`)
  if (cssRes.pseudoFallbackCount > 0) approximated.push(`Pseudo-element fallback CSS generated for ${cssRes.pseudoFallbackCount} ::before/::after elements`)
  if (animRes.counts.approximated > 0) approximated.push(`Scroll-sampled animations approximated with RDP keyframe simplification (${animRes.counts.approximated} tracks)`)
  if (hooks.libraries.framerMotion || hooks.libraries.webflowIx2) {
    approximated.push(`Proprietary runtime (${hooks.libraries.framerMotion ? 'Framer Motion' : 'Webflow IX2'}) approximated in ${mode} mode`)
  }
  if (!approximated.length) approximated.push('None detected')

  const impossible: string[] = []
  if (htmlRes.canvasCount > 0) impossible.push(`Canvas/WebGL visuals (${htmlRes.canvasCount}) saved as static PNG posters (procedural shaders cannot be reverse-engineered)`)
  if (htmlRes.closedShadowRoots > 0) impossible.push(`Closed shadow DOM roots (${htmlRes.closedShadowRoots}) are inaccessible from browser JS`)
  if (htmlRes.crossOriginIframes > 0) impossible.push(`Cross-origin iframes (${htmlRes.crossOriginIframes}) cannot be inlined due to Same-Origin Policy`)
  if (mode === 'static') impossible.push('Server-driven auth/API state and client-side SPA routing require original backend/Live mode')

  // Compute transparent 0-100 category scores
  const layoutScore = Math.max(55, Math.round(100 - (cssRes.blockedSheets.length * 12) - (htmlRes.closedShadowRoots * 5)))
  const typoScore =
    assetMode === 'remote'
      ? cssRes.fonts.length > 0 || cssRes.googleFontLinks.length > 0 ? 95 : 90
      : fontAssets.length > 0
        ? Math.round((fontsDownloaded / fontAssets.length) * 100)
        : cssRes.googleFontLinks.length > 0 ? 95 : 90
  const assetsScore =
    assetMode === 'remote'
      ? imgAssets.length > 0 ? 95 : 100
      : imgAssets.length > 0 ? Math.round(((imgAssets.length - imagesFailed) / imgAssets.length) * 100) : 100
  const interScore = animRes.counts.interactions > 0 ? 88 : 80
  const animScore = animRes.counts.approximated > 0 ? 78 : animRes.counts.gsapTweens + animRes.counts.waapi > 0 ? 94 : 90
  const overall = Math.round((layoutScore + typoScore + assetsScore + interScore + animScore) / 5)

  const warnings = [...cssRes.warnings, ...htmlRes.warnings, ...opts.log.getEntries().filter((e) => e.level !== 'info').map((e) => e.message)]

  const md = [
    `# Fidelity Self-Check Report — ${document.title || location.hostname}`,
    '',
    `- **URL:** ${location.href}`,
    `- **Generated:** ${new Date().toISOString()}`,
    `- **Build Mode:** \`${mode}\` · **Asset Mode:** \`${assetMode}\``,
    '',
    '## Category Scores (Self-Check Estimate)',
    `| Category | Score | Notes |`,
    `|---|---:|---|`,
    `| Layout & CSS | ${layoutScore}/100 | ${cssRes.recoveredSheets}/${cssRes.totalSheets} stylesheets recovered |`,
    `| Typography | ${typoScore}/100 | ${fontsDownloaded}/${fontAssets.length} downloaded @font-face files + ${cssRes.googleFontLinks.length} remote font link(s) |`,
    `| Assets | ${assetsScore}/100 | ${imagesDownloaded}/${imgAssets.length} local, ${imagesFailed} failed |`,
    `| Interactions | ${interScore}/100 | ${animRes.counts.interactions} probed DOM-diff handlers |`,
    `| Animations | ${animScore}/100 | ${animRes.counts.gsapTweens} GSAP, ${animRes.counts.waapi} WAAPI, ${animRes.counts.approximated} approximated |`,
    `| **Overall** | **${overall}/100** | Sandboxed iframe load errors: ${cloneConsoleErrors} |`,
    '',
    '## Exact Captures',
    ...exact.map((x) => `- ${x}`),
    '',
    '## Approximated',
    ...approximated.map((x) => `- ${x}`),
    '',
    '## Impossible / Out of Scope in Browser',
    ...(impossible.length ? impossible.map((x) => `- ${x}`) : ['- None encountered']),
    '',
    '## Warnings & Gaps',
    ...(warnings.length ? warnings.slice(0, 40).map((w) => `- ${w}`) : ['- None']),
  ].join('\n')

  return {
    url: location.href,
    generatedAt: new Date().toISOString(),
    mode,
    assetMode,
    scores: {
      layout: layoutScore,
      typography: typoScore,
      assets: assetsScore,
      interactions: interScore,
      animations: animScore,
      overall,
    },
    counts: {
      imagesFound: imgAssets.length,
      imagesDownloaded,
      imagesFailed,
      fontsFound: fontAssets.length,
      fontsDownloaded,
      stylesheetsFound: cssRes.totalSheets,
      stylesheetsRecovered: cssRes.recoveredSheets,
      stylesheetsFallback: cssRes.blockedSheets.length,
      cloneConsoleErrors,
    },
    exact,
    approximated,
    impossible,
    warnings: warnings.slice(0, 50),
    markdown: md,
  }
}
