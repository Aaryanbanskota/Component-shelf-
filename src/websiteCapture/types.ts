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

export interface SiteCapturePayload {
  format: typeof CAPTURE_FORMAT
  version: number
  source: CaptureSourceInfo
  canvas: CaptureCanvasInfo
  metadata?: CaptureMetadataInfo
  assets?: Record<string, CaptureEmbeddedAsset>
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
