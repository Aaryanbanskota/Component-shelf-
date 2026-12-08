export const CAPTURE_FORMAT = 'component-shelf-site-capture'
export const CAPTURE_SUPPORTED_VERSIONS = [1, 2] as const
export const MAX_CAPTURE_NODES = 60000
export const MAX_CAPTURE_DEPTH = 150
export const MAX_CAPTURE_BYTES = 100 * 1024 * 1024

export type CaptureNodeType =
  | 'container'
  | 'text'
  | 'image'
  | 'svg'
  | 'video'
  | 'canvas'
  | 'iframe'
  | 'input'

export interface CaptureBounds {
  x: number
  y: number
  width: number
  height: number
}

export interface CaptureImageAsset {
  kind: 'image'
  url: string | null
  alt?: string
  naturalWidth?: number
  naturalHeight?: number
}

export interface CaptureSvgAsset {
  kind: 'svg'
  markup: string | null
}

export type CaptureAsset = CaptureImageAsset | CaptureSvgAsset | null

export interface CaptureBorderSide {
  width: number
  style: string
  color: string | null
}

export interface CaptureBorders {
  top?: CaptureBorderSide | null
  right?: CaptureBorderSide | null
  bottom?: CaptureBorderSide | null
  left?: CaptureBorderSide | null
}

export interface CaptureBackgroundLayer {
  kind: 'image' | 'gradient'
  url?: string
  value?: string
  size?: string
  position?: string
  repeat?: string
}

export interface CaptureTextDecoration {
  line?: string
  style?: string
  color?: string | null
}

export interface CaptureTransform {
  matrix?: string
  rotation?: number
  scaleX?: number
  scaleY?: number
  translateX?: number
  translateY?: number
}

export interface CaptureControlInfo {
  kind: 'checkbox' | 'radio' | 'range'
  checked?: boolean
  accent?: string | null
  value?: string
  min?: string
  max?: string
}

export interface CaptureStyle {
  display?: string
  position?: string
  zIndex?: number | null
  flexDirection?: string
  flexWrap?: string
  justifyContent?: string
  alignItems?: string
  alignContent?: string
  gap?: string | number
  rowGap?: string | number
  columnGap?: string | number
  padding?: [number, number, number, number] | number[] | string
  backgroundColor?: string | null
  backgroundLayers?: CaptureBackgroundLayer[]
  backgroundClip?: string
  color?: string | null
  fill?: string | null
  fontFamily?: string
  fontFamilyStack?: string
  fontSize?: string | number
  fontWeight?: string | number
  fontStyle?: string
  lineHeight?: string | number | null
  textAlign?: string
  letterSpacing?: string | number
  wordSpacing?: string | number
  textTransform?: string
  textDecoration?: CaptureTextDecoration | null
  textShadow?: string | null
  whiteSpace?: string
  textOverflow?: string
  iconFont?: boolean
  borders?: CaptureBorders
  borderColor?: string | null
  borderWidth?: string | number
  radii?: number[]
  borderRadius?: string | number
  boxShadow?: string | null
  filter?: string | null
  backdropFilter?: string | null
  mixBlendMode?: string | null
  overflow?: string
  overflowX?: string
  overflowY?: string
  clip?: boolean
  opacity?: string | number
  objectFit?: string
  objectPosition?: string
  outline?: { width: number; style: string; color: string | null; offset?: number } | null
}

export interface CaptureLineBox {
  text: string
  bounds: CaptureBounds
}

export interface CaptureNode {
  id: string
  type: CaptureNodeType
  tag?: string
  idAttribute?: string
  className?: string
  name?: string
  pseudo?: string
  marker?: boolean
  control?: CaptureControlInfo
  crossOrigin?: boolean
  bounds: CaptureBounds
  text?: string
  lines?: CaptureLineBox[]
  asset?: CaptureAsset
  style?: CaptureStyle
  transform?: CaptureTransform | null
  attrs?: Record<string, string>
  children?: CaptureNode[]
}

export interface CaptureSourceInfo {
  url: string
  origin?: string
  title: string
  language?: string | null
  capturedAt?: string
  viewport?: { width: number; height: number }
}

export interface CaptureCanvasInfo {
  width: number
  height: number
  devicePixelRatio?: number
  unit?: string
}

export interface CaptureMetadataInfo {
  captureMode?: string
  elementCount?: number
  textCount?: number
  imageCount?: number
  svgCount?: number
  scrollAreas?: number
  virtualRowsRecovered?: number
  nodeLimitReached?: boolean
  imagesEmbedded?: boolean
  imageFailures?: number
  scannerVersion?: string
  notes?: string
}

export interface CaptureEmbeddedAsset {
  dataUri?: string
  mime?: string
  bytes?: number
  error?: string
}

export interface CaptureFontStatus {
  family: string
  weight: string
  style: string
  status: string
}

export interface CaptureCssBreakpoint {
  condition: string
  ruleCount: number
  changes: Array<{ selector: string; properties: Record<string, string> }>
}

export interface CaptureAnimationItem {
  id: string
  target: string
  sectionId: string
  kind: 'scroll-scrubbed' | 'scroll-triggered' | 'css-keyframe' | 'css-transition' | 'svg-stroke' | 'canvas-raf' | 'waapi'
  trigger: string
  initialState: string
  peakState: string
  finalState: string
  duration: string
  delay: string
  easing: string
  scrollWindow?: string
  reversible?: string
  repeats?: string
  confidence: 'Observed' | 'Inspected' | 'Inferred' | 'Unknown'
}

export interface CaptureHorizontalPanel {
  index: number
  title: string
  summary: string
  bounds: CaptureBounds
  texts: string[]
  assets: string[]
  buttons: string[]
}

export interface CaptureHorizontalTrack {
  sectionId: string
  trackSelector: string
  viewportWidth: number
  trackTotalWidth: number
  panelCount: number
  panelWidth: number
  panelHeight: number
  scrollTravelPx: number
  totalTranslateXPx: number
  direction: string
  dwellPlateaus: string[]
  panels: CaptureHorizontalPanel[]
  confidence: 'Observed' | 'Inspected'
}

export interface CaptureInteractionItem {
  id: string
  sectionId: string
  tag: string
  role?: string
  type?: string
  label: string
  href?: string
  target?: string
  docBounds: CaptureBounds
  defaultStyle: string
  hoverCss?: string
  focusCss?: string
  activeCss?: string
  probedOutcome: string
  probeStatus: 'Observed (probed)' | 'Inspected (CSS/DOM)' | 'Skipped (side-effect guarded)' | 'Unknown'
}

export interface CaptureAssetRecord {
  assetId: string
  kind: 'img' | 'css-bg' | 'css-mask' | 'inline-svg' | 'video' | 'canvas'
  url: string
  alt?: string
  sectionId: string
  elementLabel: string
  role: string
  intrinsicSize: string
  renderedSize: string
  docBounds: CaptureBounds
  parentRelBounds: CaptureBounds
  objectFit?: string
  objectPosition?: string
  backgroundSize?: string
  backgroundPosition?: string
  backgroundRepeat?: string
  maskImage?: string
  mixBlendMode?: string
  clipPath?: string
  borderRadius?: string
  opacity?: number
  filter?: string
  transform?: string
  croppedByParent?: boolean
  svgSummary?: { viewBox?: string; shapes: Record<string, number>; colors: string[]; elements?: string[] }
  loadingStatus: string
  confidence: 'Observed' | 'Inspected' | 'Unavailable'
}

export interface CaptureSectionAnalysis {
  sectionId: string
  order: number
  tag: string
  domId?: string
  className?: string
  role?: string
  title: string
  semanticRole: string
  docBounds: CaptureBounds
  marginTopPx: number
  marginBottomPx: number
  zIndex: string
  overflow: string
  background: {
    color?: string | null
    layers: string[]
    borderRadius?: string
    boxShadow?: string
    border?: string
    backdropFilter?: string
  }
  sticky?: {
    selector: string
    position: string
    topPx: number
    viewportBounds: CaptureBounds
    outerTrackHeightPx: number
    trackViewportMultiple: number
    pinnedObserved: boolean
    scrollTravelPx: number
  } | null
  internalContainer?: {
    selector: string
    bounds: CaptureBounds
    maxWidth?: string
    padding?: string
    layoutModel: string
  } | null
  horizontalTrack?: CaptureHorizontalTrack | null
  compositionNotes: string[]
  layeringNotes: string[]
  typographyRoles: Array<{ role: string; sample: string; font: string; sizePx: number; weight: string; lineHeight: string; letterSpacing: string; color: string; align: string }>
  elementTree: string[]
  assetIds: string[]
  animationIds: string[]
  interactionIds: string[]
  confidenceNotes: string[]
}

export interface CaptureSiteAnalysis {
  scannerVersion: string
  capturedAt: string
  viewport: { width: number; height: number; devicePixelRatio: number }
  documentSize: { width: number; height: number }
  frameworks: string[]
  fonts: CaptureFontStatus[]
  cssVariables: Record<string, string>
  keyframes: Array<{ name: string; summary: string }>
  breakpoints: CaptureCssBreakpoint[]
  coverage: {
    totalStylesheets: number
    accessibleStylesheets: number
    blockedStylesheets: string[]
    scrollCheckpointsSampled: number
    probedInteractions: number
    visualScreenshotsAvailable: boolean
    limitations: string[]
  }
  sections: CaptureSectionAnalysis[]
  animations: CaptureAnimationItem[]
  interactions: CaptureInteractionItem[]
  assets: CaptureAssetRecord[]
}

export interface SiteCapturePayload {
  format: typeof CAPTURE_FORMAT
  version: number
  source: CaptureSourceInfo
  canvas: CaptureCanvasInfo
  metadata?: CaptureMetadataInfo
  assets?: Record<string, CaptureEmbeddedAsset>
  analysis?: CaptureSiteAnalysis
  document: CaptureNode
}

export interface CaptureOutlineItem {
  id: string
  type: CaptureNodeType
  name: string
  depth: number
  dimensions: string
}

export interface CaptureStats {
  nodeCount: number
  maxDepth: number
  containerCount: number
  textCount: number
  imageCount: number
  svgCount: number
  embeddedAssetCount: number
}

export interface CaptureValidationResult {
  valid: boolean
  errors: string[]
  warnings: string[]
  stats: CaptureStats
  outline: CaptureOutlineItem[]
}

export interface CaptureImportProgress {
  phase: 'assets' | 'fonts' | 'nodes' | 'finalize'
  processed: number
  total: number
  percent: number
  detail: string
}

export interface CaptureImportOptions {
  normalizeDpr?: boolean
}

export interface CaptureImportReport {
  rootId: string
  rootName: string
  importedLayers: number
  importedImages: number
  importedSvgs: number
  skippedNodes: number
  warnings: string[]
  sourceTitle: string
  sourceUrl: string
}
