import { CategoryInfo, ComponentEntry, SourceId, SourceInfo } from './types'
import { EXISTING_23 } from './existing'
import { SHADCN_IMPORTED } from './shadcn'
import { REUI_IMPORTED } from './reui'
import { CHANDAI_IMPORTED } from './chanhdai'
import { DESIGN_KITS_IMPORTED } from './design-kits'
import { FRAMER_IMPORTED } from './framer'
import { DEV_CODE_PACK } from './packs/dev-code'
import { ACTIONS_BUTTONS_PACK } from './packs/actions-buttons'
import { FORMS_PICKERS_PACK } from './packs/forms-pickers'
import { NAVIGATION_CHROME_PACK } from './packs/navigation-chrome'
import { OVERLAYS_FEEDBACK_PACK } from './packs/overlays-feedback'
import { DATA_DASHBOARDS_PACK } from './packs/data-dashboards'
import { AI_MEDIA_BLOCKS_PACK } from './packs/ai-media-blocks'
import { AUTH_IDENTITY_FAMILY } from './families/auth-identity'
import { ECOMMERCE_FAMILY } from './families/ecommerce'
import { CHAT_MESSAGING_FAMILY } from './families/chat-messaging'
import { FILE_MANAGEMENT_FAMILY } from './families/file-management'
import { TABLES_DATA_FAMILY } from './families/tables-data'
import { EDITORS_CREATIVE_FAMILY } from './families/editors-creative'
import { CALENDAR_MAPS_FAMILY } from './families/calendar-maps'
import { DASHBOARD_CHARTS_MORE_FAMILY } from './families/dashboard-charts-more'
import { MOBILE_DESIGN_SYSTEM_FAMILY } from './families/mobile-design-system'
import { INDUSTRY_VERTICALS_FAMILY } from './families/industry-verticals'
import { DESIGN_STYLES, INTERACTIONS_NICHE_STYLES_FAMILY } from './families/interactions-niche-styles'
import { WEBSITE_SOCIAL_MEDIA_FAMILY } from './families/website-social-media'
import { DEVTOOLS_BUSINESS_FAMILY } from './families/devtools-business'
import { ASSETS_DIAGRAMS_ELEMENTS_FAMILY } from './families/assets-diagrams-elements'
import { UNSUPPORTED_ITEMS } from './unsupported'

export * from './types'
export * from './search'
export {
  EXISTING_23,
  SHADCN_IMPORTED,
  REUI_IMPORTED,
  CHANDAI_IMPORTED,
  DESIGN_KITS_IMPORTED,
  FRAMER_IMPORTED,
  DEV_CODE_PACK,
  ACTIONS_BUTTONS_PACK,
  FORMS_PICKERS_PACK,
  NAVIGATION_CHROME_PACK,
  OVERLAYS_FEEDBACK_PACK,
  DATA_DASHBOARDS_PACK,
  AI_MEDIA_BLOCKS_PACK,
  AUTH_IDENTITY_FAMILY,
  ECOMMERCE_FAMILY,
  CHAT_MESSAGING_FAMILY,
  FILE_MANAGEMENT_FAMILY,
  TABLES_DATA_FAMILY,
  EDITORS_CREATIVE_FAMILY,
  CALENDAR_MAPS_FAMILY,
  DASHBOARD_CHARTS_MORE_FAMILY,
  MOBILE_DESIGN_SYSTEM_FAMILY,
  INDUSTRY_VERTICALS_FAMILY,
  INTERACTIONS_NICHE_STYLES_FAMILY,
  WEBSITE_SOCIAL_MEDIA_FAMILY,
  DEVTOOLS_BUSINESS_FAMILY,
  ASSETS_DIAGRAMS_ELEMENTS_FAMILY,
  DESIGN_STYLES,
  UNSUPPORTED_ITEMS,
}

export const SOURCES: Record<SourceId, SourceInfo> = {
  core: {
    id: 'core',
    label: 'Original',
    url: 'https://ui.shadcn.com/',
    license: 'MIT',
    attribution: 'Local editable Figma recreations',
  },
  shadcn: {
    id: 'shadcn',
    label: 'shadcn/ui',
    url: 'https://ui.shadcn.com/',
    license: 'MIT License (© shadcn)',
    attribution: 'Editable Figma design recreations inspired by ui.shadcn.com',
  },
  reui: {
    id: 'reui',
    label: 'ReUI',
    url: 'https://reui.io/components',
    license: 'MIT License (© Keenthemes Inc)',
    attribution: 'Editable Figma design recreations inspired by github.com/keenthemes/reui',
  },
  chanhdai: {
    id: 'chanhdai',
    label: 'Chanh Dai',
    url: 'https://chanhdai.com/components',
    license: 'MIT License (© Chánh Đại)',
    attribution: 'Editable Figma design recreations inspired by chanhdai.com/components (personal branding omitted per license policy)',
  },
  figcomponents: {
    id: 'figcomponents',
    label: 'Figcomponents',
    url: 'https://www.figcomponents.com/components/free',
    license: 'CC BY 4.0 (© Figcomponents)',
    attribution: 'Editable Figma design recreations inspired by figcomponents.com/components/free',
  },
  figmapaste: {
    id: 'figmapaste',
    label: 'Figmapaste',
    url: 'https://figmapaste.com/',
    license: 'Free Community UI Resource',
    attribution: 'Editable Figma design recreations inspired by figmapaste.com',
  },
  tilebit: {
    id: 'tilebit',
    label: 'Tilebit',
    url: 'https://www.tilebit.io/figma-components',
    license: 'Free Figma UI Components',
    attribution: 'Editable Figma design recreations inspired by tilebit.io/figma-components',
  },
  framer: {
    id: 'framer',
    label: 'Framer Free',
    url: 'https://www.framer.com/marketplace/templates',
    license: 'Free Marketplace Templates / UI Recreations',
    attribution: 'Editable Figma website & UI recreations inspired by free Framer Marketplace templates',
  },
}

export const CATEGORIES: CategoryInfo[] = [
  { id: 'actions', label: 'Actions & Buttons' },
  { id: 'forms', label: 'Forms & Inputs' },
  { id: 'layout', label: 'Layout & Surfaces' },
  { id: 'navigation', label: 'Navigation' },
  { id: 'overlays', label: 'Overlays & Menus' },
  { id: 'feedback', label: 'Feedback' },
  { id: 'display', label: 'Display & Media' },
  { id: 'data', label: 'Data & Charts' },
  { id: 'templates', label: 'Templates & Sites' },
]

export const CATALOG: ComponentEntry[] = [
  ...EXISTING_23,
  ...SHADCN_IMPORTED,
  ...REUI_IMPORTED,
  ...CHANDAI_IMPORTED,
  ...DESIGN_KITS_IMPORTED,
  ...FRAMER_IMPORTED,
  ...DEV_CODE_PACK,
  ...ACTIONS_BUTTONS_PACK,
  ...FORMS_PICKERS_PACK,
  ...NAVIGATION_CHROME_PACK,
  ...OVERLAYS_FEEDBACK_PACK,
  ...DATA_DASHBOARDS_PACK,
  ...AI_MEDIA_BLOCKS_PACK,
  ...AUTH_IDENTITY_FAMILY,
  ...ECOMMERCE_FAMILY,
  ...CHAT_MESSAGING_FAMILY,
  ...FILE_MANAGEMENT_FAMILY,
  ...TABLES_DATA_FAMILY,
  ...EDITORS_CREATIVE_FAMILY,
  ...CALENDAR_MAPS_FAMILY,
  ...DASHBOARD_CHARTS_MORE_FAMILY,
  ...MOBILE_DESIGN_SYSTEM_FAMILY,
  ...INDUSTRY_VERTICALS_FAMILY,
  ...INTERACTIONS_NICHE_STYLES_FAMILY,
  ...WEBSITE_SOCIAL_MEDIA_FAMILY,
  ...DEVTOOLS_BUSINESS_FAMILY,
  ...ASSETS_DIAGRAMS_ELEMENTS_FAMILY,
]

export const CATALOG_MAP: Map<string, ComponentEntry> = new Map(
  CATALOG.map((entry) => [entry.id, entry])
)

export function getEntryById(id: string): ComponentEntry | undefined {
  return CATALOG_MAP.get(id)
}
