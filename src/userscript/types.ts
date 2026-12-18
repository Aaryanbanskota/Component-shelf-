export type ExportMode = 'static' | 'live'
export type AssetMode = 'remote' | 'local' | 'assets-only'
export type WarmupSpeed = 'fast' | 'normal' | 'thorough'

export interface ExportOptions {
  mode: ExportMode
  assetMode: AssetMode
  includeFonts: boolean
  keepRemoteGoogleFonts: boolean
  convertModernImages: boolean
  removeTrackersAndBanners: boolean
  minify: boolean
  crawlDepth: number
  warmupSpeed: WarmupSpeed
  captureMode: 'full' | 'viewport'
  embedImages: boolean
  allowGmProxy: boolean
}

export interface RecordedGsapTween {
  id: string
  method: string
  targetSelector: string
  vars: Record<string, unknown>
  timelineId?: string
  position?: unknown
  scrollTrigger?: Record<string, unknown> | null
  timestamp: number
}

export interface RecordedScrollTrigger {
  id: string
  method: 'create' | 'batch'
  triggerSelector: string
  config: Record<string, unknown>
  timestamp: number
}

export interface RecordedIntersectionReveal {
  id: string
  targetSelector: string
  threshold: number | number[]
  rootMargin: string
  before: { className: string; style: string; opacity: string; transform: string }
  after?: { className: string; style: string; opacity: string; transform: string }
}

export interface RecordedTransition {
  id: string
  targetSelector: string
  property: string
  duration: string
  timingFunction: string
  delay: string
  fromValue: string
  toValue: string
}

export interface RecordedWaapiAnimation {
  id: string
  targetSelector: string
  animationName: string
  kind: 'css-animation' | 'waapi'
  keyframes: Array<Record<string, unknown>>
  timing: {
    duration: number | string
    delay: number
    easing: string
    iterations: number | string
    fill: string
    direction: string
  }
}

export interface SampledScrollTrack {
  targetSelector: string
  kind: 'scroll' | 'time'
  approximated: true
  points: Array<{
    t: number // scrollY or ms
    opacity?: number
    transform?: string
    clipPath?: string
    filter?: string
    width?: string
    height?: string
    borderRadius?: string
    backgroundColor?: string
    color?: string
    cssVars?: Record<string, string>
  }>
}

export interface RecordedInteractionEffect {
  id: string
  triggerSelector: string
  eventType: 'click' | 'hover'
  targetSelector: string
  classAdded: string[]
  classRemoved: string[]
  attrChanges: Array<{ name: string; from: string | null; to: string | null }>
  revealedAssetUrls?: string[]
}

export interface DetectedLibraries {
  gsapVersion: string | null
  gsapPlugins: string[]
  scrollTrigger: boolean
  lenis: boolean
  lenisOptions: Record<string, unknown> | null
  locomotive: boolean
  framerMotion: boolean
  reactSpring: boolean
  animeJs: boolean
  threeJs: boolean
  lottie: boolean
  swiper: boolean
  splide: boolean
  slick: boolean
  embla: boolean
  webflowIx2: boolean
  react: boolean
  nextjs: boolean
  vue: boolean
  nuxt: boolean
  svelte: boolean
  astro: boolean
  angular: boolean
  webflow: boolean
  framer: boolean
  wordpress: boolean
  shopify: boolean
}

export interface HookRegistry {
  installedAt: number
  gsapTweens: RecordedGsapTween[]
  gsapTimelines: Array<{ id: string; vars: Record<string, unknown> }>
  scrollTriggers: RecordedScrollTrigger[]
  intersectionReveals: RecordedIntersectionReveal[]
  transitions: RecordedTransition[]
  libraries: DetectedLibraries
  errors: string[]
}

export interface StabilizeResult {
  scrollbarWidth: number
  layoutWidth: number
  layoutHeight: number
  viewportHeight: number
  dpr: number
  origScrollX: number
  origScrollY: number
  waapiSnapshot: RecordedWaapiAnimation[]
  sampledTracks: SampledScrollTrack[]
  revealedEls: WeakSet<Element>
  unblurredEls: WeakSet<Element>
  peakOpacity: WeakMap<Element, number>
  hoveredCleared: number
  restore: () => void
}

export interface AssetEntry {
  id: string
  originalUrl: string
  resolvedUrl: string
  bestQualityUrl: string
  category: 'images' | 'fonts' | 'media' | 'svg'
  localPath: string
  mime: string
  ext: string
  bytes: Uint8Array | null
  dataUri: string | null
  hash: string | null
  status: 'downloaded' | 'remote-fallback' | 'failed' | 'inlined'
  error?: string
  width?: number
  height?: number
  sourceKinds: string[]
  selected: boolean
}

export interface CssExtractionResult {
  cssText: string
  fonts: Array<{ family: string; srcUrls: string[]; weight: string; style: string; unicodeRange?: string; fontDisplay?: string }>
  googleFontLinks: string[]
  recoveredSheets: number
  totalSheets: number
  blockedSheets: string[]
  fallbackInlinedCount: number
  pseudoFallbackCount: number
  usedDataVAttrs: boolean
  warnings: string[]
}

export interface HtmlSerializeResult {
  html: string
  canvasCount: number
  closedShadowRoots: number
  crossOriginIframes: number
  removedBannersCount: number
  warnings: string[]
}

export interface AnimationExportResult {
  animationsJson: string
  scriptJs: string
  counts: {
    gsapTweens: number
    scrollTriggers: number
    waapi: number
    transitions: number
    intersectionReveals: number
    interactions: number
    approximated: number
    canvases: number
  }
}

export interface FigmaDeviationItem {
  nodeId: string
  name: string
  dx: number
  dy: number
  dw: number
  dh: number
}

export interface FigmaExportReport {
  generatedAt: string
  url: string
  layoutWidth: number
  dpr: number
  scrollbarWidth: number
  totalNodes: number
  missingFonts: Array<{ family: string; weight: string; style: string; status: string }>
  closedShadowRoots: number
  crossOriginIframes: number
  deviationsOver1Px: FigmaDeviationItem[]
  warnings: string[]
}

export interface FidelityReport {
  url: string
  generatedAt: string
  mode: ExportMode
  assetMode: AssetMode
  scores: {
    layout: number
    typography: number
    assets: number
    interactions: number
    animations: number
    overall: number
  }
  counts: {
    imagesFound: number
    imagesDownloaded: number
    imagesFailed: number
    fontsFound: number
    fontsDownloaded: number
    stylesheetsFound: number
    stylesheetsRecovered: number
    stylesheetsFallback: number
    cloneConsoleErrors: number
  }
  exact: string[]
  approximated: string[]
  impossible: string[]
  warnings: string[]
  markdown: string
}

export interface ProgressReporter {
  (pct: number, state: string, detail?: string): void
}

export interface LogCollector {
  info(msg: string): void
  warn(msg: string): void
  error(msg: string): void
  getEntries(): Array<{ level: 'info' | 'warn' | 'error'; time: string; message: string }>
}
