export type SourceId =
  | 'core'
  | 'shadcn'
  | 'reui'
  | 'chanhdai'
  | 'figcomponents'
  | 'figmapaste'
  | 'tilebit'
  | 'framer'

export type CategoryId =
  | 'actions'
  | 'forms'
  | 'layout'
  | 'navigation'
  | 'overlays'
  | 'feedback'
  | 'display'
  | 'data'
  | 'templates'

export interface SourceInfo {
  id: SourceId
  label: string
  url: string
  license: string
  attribution: string
}

export interface CategoryInfo {
  id: CategoryId
  label: string
}

export type ComponentLevel = 'primitive' | 'composition' | 'template'

export interface ComponentEntry {
  id: string
  name: string
  category: CategoryId
  source: SourceId
  level?: ComponentLevel
  isOriginal23?: boolean
  isAtom?: boolean
  defaultWidth?: number
  description: string
  referenceUrl: string
  variants: string[]
  defaultVariant: string
  supportsStateToggle?: boolean
  interactiveFeatures: string[]
  responsiveNotes: string
  figmaLimitation?: string
  tags: string[]
  keywords?: string[]
  related?: string[]
}

export interface UnsupportedItem {
  name: string
  source: Exclude<SourceId, 'core'>
  referenceUrl: string
  reason: string
}

export type DesignStyle =
  | 'default'
  | 'minimal'
  | 'neumorphism'
  | 'glassmorphism'
  | 'brutalist'
  | 'neobrutalism'
  | 'pixel'
  | 'claymorphism'
  | 'swiss'
  | 'editorial'
  | 'material'
  | 'fluent'
  | 'ios'
  | 'android'
  | 'skeuomorphism'
  | 'y2k'
  | 'cyberpunk'
  | 'retro-terminal'
  | 'aurora'
  | 'bento'
  | 'monochrome'

export interface DesignStyleInfo {
  id: DesignStyle
  label: string
}

export interface InsertParams {
  item: string
  theme: 'Light' | 'Dark'
  width: number
  label: string
  state: 'Expanded' | 'Collapsed'
  variant: string
  stylePreset?: DesignStyle
  asVariantSet?: boolean
  importedSite?: unknown
}
