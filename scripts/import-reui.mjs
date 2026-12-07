import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import * as esbuild from 'esbuild'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const rootDir = path.resolve(__dirname, '..')
const reuiMetaDir = '/tmp/reui-inspect/registry-reui/_meta/components/bases/radix'
const reuiSrcRoot = '/tmp/reui-inspect/registry-reui/bases/radix'

const REUI_CATEGORY_MAP = {
  // Actions & Buttons
  button: 'actions',
  'button-group': 'actions',
  toggle: 'actions',
  'toggle-group': 'actions',

  // Forms & Inputs
  attachment: 'forms',
  autocomplete: 'forms',
  cascader: 'forms',
  checkbox: 'forms',
  'color-picker': 'forms',
  combobox: 'forms',
  'date-selector': 'forms',
  'emoji-picker': 'forms',
  field: 'forms',
  'file-upload': 'forms',
  filters: 'forms',
  input: 'forms',
  'input-group': 'forms',
  'input-otp': 'forms',
  label: 'forms',
  message: 'forms',
  'native-select': 'forms',
  'number-field': 'forms',
  'phone-input': 'forms',
  questionnaire: 'forms',
  'radio-group': 'forms',
  select: 'forms',
  'signature-pad': 'forms',
  slider: 'forms',
  switch: 'forms',
  textarea: 'forms',
  'time-picker': 'forms',

  // Layout & Surfaces
  accordion: 'layout',
  'aspect-ratio': 'layout',
  card: 'layout',
  collapsible: 'layout',
  frame: 'layout',
  resizable: 'layout',
  'scroll-area': 'layout',
  separator: 'layout',

  // Navigation
  breadcrumb: 'navigation',
  command: 'navigation',
  menubar: 'navigation',
  'navigation-menu': 'navigation',
  pagination: 'navigation',
  scrollspy: 'navigation',
  sidebar: 'navigation',
  stepper: 'navigation',
  tabs: 'navigation',

  // Overlays & Menus
  'alert-dialog': 'overlays',
  'context-menu': 'overlays',
  dialog: 'overlays',
  drawer: 'overlays',
  'dropdown-menu': 'overlays',
  'hover-card': 'overlays',
  popover: 'overlays',
  sheet: 'overlays',
  tooltip: 'overlays',

  // Feedback
  alert: 'feedback',
  empty: 'feedback',
  marker: 'feedback',
  progress: 'feedback',
  skeleton: 'feedback',
  sonner: 'feedback',
  spinner: 'feedback',

  // Display & Media
  avatar: 'display',
  badge: 'display',
  bubble: 'display',
  carousel: 'display',
  'code-block': 'display',
  'file-type': 'display',
  'icon-stack': 'display',
  'icon-tile': 'display',
  item: 'display',
  kbd: 'display',
  'message-scroller': 'display',
  rating: 'display',
  sortable: 'display',

  // Data & Charts
  calendar: 'data',
  chart: 'data',
  'data-grid': 'data',
  'event-calendar': 'data',
  gantt: 'data',
  kanban: 'data',
  table: 'data',
  timeline: 'data',
  trace: 'data',
  tree: 'data',
}

const ATOM_FAMILIES = new Set([
  'avatar', 'badge', 'button', 'button-group', 'checkbox', 'icon-stack', 'icon-tile',
  'kbd', 'label', 'marker', 'progress', 'rating', 'separator', 'spinner', 'switch',
  'toggle', 'toggle-group', 'tooltip',
])

const FAMILY_WIDTHS = {
  button: 260, 'button-group': 320, badge: 240, avatar: 240, kbd: 220, spinner: 220,
  marker: 260, rating: 260, toggle: 220, 'toggle-group': 320, checkbox: 360, switch: 360,
  'radio-group': 380, slider: 380, input: 380, 'input-group': 400, 'input-otp': 360,
  'native-select': 360, 'number-field': 340, 'phone-input': 380, select: 380, combobox: 400,
  autocomplete: 400, cascader: 420, 'color-picker': 380, 'date-selector': 420, 'time-picker': 360,
  'signature-pad': 420, 'file-upload': 460, attachment: 460, filters: 640, accordion: 480,
  card: 440, frame: 520, resizable: 580, 'data-grid': 780, table: 700, gantt: 820,
  kanban: 820, 'event-calendar': 780, calendar: 420, chart: 560, sidebar: 560,
  stepper: 580, timeline: 480, trace: 500, tree: 420, 'code-block': 560, carousel: 540,
  questionnaire: 520, message: 480, 'message-scroller': 460,
}

const STOPWORDS = new Set([
  'a', 'an', 'the', 'with', 'and', 'or', 'in', 'on', 'for', 'of', 'to', 'by', 'from',
  'example', 'examples', 'component', 'shadcn', 'pattern', 'layout', 'basic', 'default',
])

// Explicit semantic duplicates where Component shelf's existing 792 components already cover the exact design
const EXPLICIT_DUPLICATES = new Set([
  'c-accordion-1',    // accordion (Single Open)
  'c-aspect-ratio-1', // aspect-ratio (16:9 Widescreen)
  'c-button-group-1', // button-group (Segmented Two Buttons)
  'c-chart-1',        // chart (Bar Chart)
  'c-file-upload-1',  // file-dropzone (Basic upload)
  'c-kbd-1',          // kbd (Shortcut Bar | Keycaps)
  'c-marker-1',       // marker (Basic Status List)
  'c-resizable-1',    // resizable (Horizontal Split)
  'c-separator-1',    // separator (Horizontal Only)
  'c-skeleton-1',     // skeleton (Profile Row / Avatar Info)
  'c-item-1',         // item (Outline | Muted variants)
  'c-sheet-1',        // sheet (Right Drawer)
  'c-drawer-1',       // drawer (Scrollable content)
  'c-timeline-1',     // timeline (Activity timeline)
  'c-autocomplete-1', // input / combobox search basic
  'c-color-picker-1', // color-picker (Swatches + Hex inline)
  'c-phone-input-1',  // phone-input (US +1 basic)
  'c-rating-1',       // rating (5-Star basic)
  'c-signature-pad-1',// signature-pad (Pinned actions)
  'c-stepper-2',      // stepper (Completed state already represented)
  'c-tabs-2',         // tabs line / variant already in line-nav/tabs
])

function normTokens(str) {
  return String(str || '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .split(/\s+/)
    .filter((w) => w && !STOPWORDS.has(w))
}

function titleCase(str) {
  return String(str || '')
    .split(/[\s-]+/)
    .filter(Boolean)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ')
}

function cleanText(raw, maxLen = 40) {
  let s = String(raw || '').replace(/\{[^}]*\}/g, '').replace(/\s+/g, ' ').trim()
  if (!s || s.length < 2 || s.length > maxLen) return ''
  if (/^(https?:|\/|#|@|\.|className|var\(|rgb\(|true|false|null|undefined|\d+px$)/i.test(s)) return ''
  if (/[=<>{};$`\\]|^[a-z]+-[a-z0-9-]+$/i.test(s)) return ''
  return s
}

function extractTsxSpec(tsx, family, itemTitle, itemLabel) {
  const buttons = []
  const badges = []
  const inputs = []
  const labels = []

  for (const m of tsx.matchAll(/<Button\b[^>]*>([^<]{2,34})<\/Button>/g)) {
    const t = cleanText(m[1], 26)
    if (t && !buttons.includes(t)) buttons.push(t)
  }
  for (const m of tsx.matchAll(/<Badge\b[^>]*>([^<]{2,26})<\/Badge>/g)) {
    const t = cleanText(m[1], 20)
    if (t && !badges.includes(t)) badges.push(t)
  }
  for (const m of tsx.matchAll(/placeholder=["']([^"']{2,40})["']/g)) {
    const t = cleanText(m[1], 32)
    if (t && !inputs.includes(t)) inputs.push(t)
  }
  for (const m of tsx.matchAll(/(?:title|label|header|name|heading)\s*:\s*["']([^"']{2,42})["']/g)) {
    const t = cleanText(m[1], 36)
    if (t && !labels.includes(t)) labels.push(t)
  }
  for (const m of tsx.matchAll(/>([A-Z][A-Za-z0-9\s,&/+.:!?'-]{2,38})</g)) {
    const t = cleanText(m[1], 36)
    if (t && !labels.includes(t) && !buttons.includes(t) && !badges.includes(t)) labels.push(t)
  }

  let tone = 'default'
  if (/variant=["']destructive["']|\btext-destructive\b|\bbg-destructive\b|\bbg-red-/.test(tsx)) tone = 'destructive'
  else if (/\bbg-emerald-|\btext-emerald-|\bbg-green-|\btext-green-|\bvariant=["']success["']/.test(tsx)) tone = 'success'
  else if (/\bbg-amber-|\btext-amber-|\bbg-yellow-|\bvariant=["']warning["']/.test(tsx)) tone = 'warning'
  else if (/\bbg-blue-|\btext-blue-|\bbg-sky-|\bvariant=["']info["']/.test(tsx)) tone = 'info'
  else if (/\bbg-violet-|\btext-violet-|\bbg-purple-/.test(tsx)) tone = 'violet'

  const parts = []
  const partChecks = [
    ['btn', /<Button\b/],
    ['badge', /<Badge\b/],
    ['avatar', /<Avatar\b/],
    ['input', /<Input\b|<Textarea\b/],
    ['select', /<Select\b|<Combobox\b|<Cascader\b/],
    ['check', /<Checkbox\b|<Switch\b|<RadioGroup\b/],
    ['progress', /<Progress\b|<Slider\b/],
    ['table', /<Table\b|<DataGrid\b/],
    ['chart', /<Chart|BarChart|AreaChart|LineChart|PieChart|RadarChart/],
    ['calendar', /<Calendar\b|<EventCalendar\b/],
    ['accordion', /<Accordion\b|<Collapsible\b/],
    ['tabs', /<Tabs\b/],
    ['stepper', /<Stepper\b/],
    ['timeline', /<Timeline\b/],
    ['trace', /<Trace\b/],
    ['kanban', /<Kanban\b/],
    ['gantt', /<Gantt\b/],
    ['code', /<CodeBlock\b|<pre\b/],
    ['kbd', /<Kbd\b/],
    ['spinner', /<Spinner\b|animate-spin/],
    ['icon', /<IconPlaceholder\b|Icon\b/],
    ['card', /<Card\b|<Frame\b/],
    ['menu', /<DropdownMenu|<ContextMenu|<Popover|<Tooltip|<HoverCard|<Command/],
    ['modal', /<Dialog\b|<AlertDialog\b|<Drawer\b|<Sheet\b/],
    ['dashed', /border-dashed/],
    ['gradient', /bg-gradient-|linear-gradient/],
    ['horizontal', /flex-row|grid-cols-[2-6]|orientation=["']horizontal["']/],
  ]
  for (const [k, rx] of partChecks) {
    if (rx.test(tsx)) parts.push(k)
  }

  return {
    family,
    tone,
    parts,
    title: cleanText(itemLabel || itemTitle, 36) || titleCase(family),
    labels: labels.slice(0, 5),
    buttons: buttons.slice(0, 3),
    badges: badges.slice(0, 3),
    inputs: inputs.slice(0, 2),
  }
}

function basicFamilySimple(family, labelLow) {
  return ['button', 'badge', 'input', 'checkbox', 'switch', 'alert', 'progress', 'slider'].includes(family) &&
    ['secondary', 'outline', 'ghost', 'destructive', 'disabled', 'checked', 'unchecked', 'error', 'success', 'default', 'link', 'extra small', 'small', 'large'].includes(labelLow)
}

function isDuplicateOfExisting(existingEntries, family, item) {
  if (EXPLICIT_DUPLICATES.has(item.name)) return `explicit (${item.name})`

  const familyNorm = family.replace(/-/g, ' ')
  const label = (item.meta?.label || '').trim()
  const title = (item.title || '').trim()
  const labelLow = label.toLowerCase()
  const titleLow = title.toLowerCase()

  const aliasMap = {
    'dropdown-menu': 'dropdown',
    'radio-group': 'radio',
    sonner: 'toast',
  }
  const rootId = aliasMap[family] || family
  const rootExisting = existingEntries.find((e) => e.id === rootId)

  if (rootExisting) {
    const basicWords = new Set(['basic', 'default', 'simple', 'standard'])
    if (basicWords.has(labelLow)) return rootExisting.id
    if (
      titleLow === `basic ${familyNorm}` ||
      titleLow === `basic ${familyNorm}.` ||
      titleLow === `a basic ${familyNorm}` ||
      titleLow === `default ${familyNorm}` ||
      titleLow === `default ${familyNorm}.` ||
      titleLow === `${familyNorm}`
    ) {
      return rootExisting.id
    }
    const variantMatches = (rootExisting.variants || []).some((v) => {
      const vl = v.toLowerCase()
      return vl === labelLow || (labelLow.length >= 4 && vl.includes(labelLow) && basicFamilySimple(family, labelLow))
    })
    if (variantMatches) return `${rootExisting.id} (${label})`
  }

  const rTokens = new Set([...normTokens(family), ...normTokens(label)])
  for (const ex of existingEntries) {
    const exTok = new Set([...normTokens(ex.id), ...normTokens(ex.name)])
    if (rTokens.size === 0 || exTok.size === 0) continue
    let inter = 0
    for (const t of rTokens) if (exTok.has(t)) inter++
    const union = new Set([...rTokens, ...exTok]).size
    if (inter / union >= 0.82 && ex.id !== 'apple') return ex.id
  }
  return null
}

async function main() {
  if (!fs.existsSync(reuiMetaDir)) {
    throw new Error('Missing cloned keenthemes/reui at /tmp/reui-inspect')
  }

  const tmpEntry = `
    import { EXISTING_23 } from './src/catalog/existing'
    import { SHADCN_IMPORTED } from './src/catalog/shadcn'
    import { CHANDAI_IMPORTED } from './src/catalog/chanhdai'
    import { DESIGN_KITS_IMPORTED } from './src/catalog/design-kits'
    import { FRAMER_IMPORTED } from './src/catalog/framer'
    import { DEV_CODE_PACK } from './src/catalog/packs/dev-code'
    import { ACTIONS_BUTTONS_PACK } from './src/catalog/packs/actions-buttons'
    import { FORMS_PICKERS_PACK } from './src/catalog/packs/forms-pickers'
    import { NAVIGATION_CHROME_PACK } from './src/catalog/packs/navigation-chrome'
    import { OVERLAYS_FEEDBACK_PACK } from './src/catalog/packs/overlays-feedback'
    import { DATA_DASHBOARDS_PACK } from './src/catalog/packs/data-dashboards'
    import { AI_MEDIA_BLOCKS_PACK } from './src/catalog/packs/ai-media-blocks'
    import { AUTH_IDENTITY_FAMILY } from './src/catalog/families/auth-identity'
    import { ECOMMERCE_FAMILY } from './src/catalog/families/ecommerce'
    import { CHAT_MESSAGING_FAMILY } from './src/catalog/families/chat-messaging'
    import { FILE_MANAGEMENT_FAMILY } from './src/catalog/families/file-management'
    import { TABLES_DATA_FAMILY } from './src/catalog/families/tables-data'
    import { EDITORS_CREATIVE_FAMILY } from './src/catalog/families/editors-creative'
    import { CALENDAR_MAPS_FAMILY } from './src/catalog/families/calendar-maps'
    import { DASHBOARD_CHARTS_MORE_FAMILY } from './src/catalog/families/dashboard-charts-more'
    import { MOBILE_DESIGN_SYSTEM_FAMILY } from './src/catalog/families/mobile-design-system'
    import { INDUSTRY_VERTICALS_FAMILY } from './src/catalog/families/industry-verticals'
    import { INTERACTIONS_NICHE_STYLES_FAMILY } from './src/catalog/families/interactions-niche-styles'
    import { WEBSITE_SOCIAL_MEDIA_FAMILY } from './src/catalog/families/website-social-media'
    import { DEVTOOLS_BUSINESS_FAMILY } from './src/catalog/families/devtools-business'
    import { ASSETS_DIAGRAMS_ELEMENTS_FAMILY } from './src/catalog/families/assets-diagrams-elements'
    export const EXISTING = [
      ...EXISTING_23, ...SHADCN_IMPORTED, ...CHANDAI_IMPORTED, ...DESIGN_KITS_IMPORTED, ...FRAMER_IMPORTED,
      ...DEV_CODE_PACK, ...ACTIONS_BUTTONS_PACK, ...FORMS_PICKERS_PACK, ...NAVIGATION_CHROME_PACK,
      ...OVERLAYS_FEEDBACK_PACK, ...DATA_DASHBOARDS_PACK, ...AI_MEDIA_BLOCKS_PACK,
      ...AUTH_IDENTITY_FAMILY, ...ECOMMERCE_FAMILY, ...CHAT_MESSAGING_FAMILY, ...FILE_MANAGEMENT_FAMILY,
      ...TABLES_DATA_FAMILY, ...EDITORS_CREATIVE_FAMILY, ...CALENDAR_MAPS_FAMILY, ...DASHBOARD_CHARTS_MORE_FAMILY,
      ...MOBILE_DESIGN_SYSTEM_FAMILY, ...INDUSTRY_VERTICALS_FAMILY, ...INTERACTIONS_NICHE_STYLES_FAMILY,
      ...WEBSITE_SOCIAL_MEDIA_FAMILY, ...DEVTOOLS_BUSINESS_FAMILY, ...ASSETS_DIAGRAMS_ELEMENTS_FAMILY,
    ]
  `
  const built = await esbuild.build({
    stdin: { contents: tmpEntry, resolveDir: rootDir, loader: 'ts' },
    bundle: true,
    write: false,
    platform: 'node',
    format: 'esm',
    target: ['es2020'],
  })
  const mod = await import('data:text/javascript;base64,' + Buffer.from(built.outputFiles[0].text).toString('base64'))
  const existingEntries = mod.EXISTING

  const files = fs.readdirSync(reuiMetaDir).filter((f) => f.endsWith('.json')).sort()
  const rows = []
  const specsMap = {}
  const skippedDuplicates = []

  for (const f of files) {
    const family = f.replace(/\.json$/, '')
    const category = REUI_CATEGORY_MAP[family]
    if (!category) continue

    const meta = JSON.parse(fs.readFileSync(path.join(reuiMetaDir, f), 'utf8'))
    const items = meta.items || []
    const seenLabelsInFamily = new Set()

    for (const item of items) {
      const dupReason = isDuplicateOfExisting(existingEntries, family, item)
      if (dupReason) {
        skippedDuplicates.push({ id: item.name, family, label: item.meta?.label || item.title, reason: dupReason })
        continue
      }

      const relPath = item.files?.[0]?.path || `components/${family}/${item.name}.tsx`
      const fullTsxPath = path.join(reuiSrcRoot, relPath)
      const tsx = fs.existsSync(fullTsxPath) ? fs.readFileSync(fullTsxPath, 'utf8') : ''

      const labelPart = (item.meta?.label || item.title || item.name).replace(/\.$/, '')
      const famLabel = titleCase(family)
      const displayLabel = labelPart.toLowerCase().startsWith(famLabel.toLowerCase())
        ? labelPart
        : `${famLabel} · ${labelPart}`

      const dedupKey = `${family}:${labelPart.toLowerCase()}`
      const finalName = seenLabelsInFamily.has(dedupKey)
        ? `${displayLabel} #${item.meta?.order || rows.length + 1}`
        : displayLabel
      seenLabelsInFamily.add(dedupKey)

      const isAtom = ATOM_FAMILIES.has(family) && !/card|grid|table|form|panel|chart/i.test(labelPart)
      const defaultWidth = FAMILY_WIDTHS[family] || (category === 'data' ? 680 : category === 'layout' ? 520 : 420)
      const level = isAtom ? 'primitive' : 'composition'

      const id = `reui-${item.name}`
      const descClean = (item.description || item.title || `${displayLabel} component pattern`).replace(/\.$/, '')
      const spec = extractTsxSpec(tsx, family, item.title, labelPart)
      specsMap[id] = spec

      // Compact tuple: [id, name, category, levelShort(0=p,1=c), isAtom(0|1), defaultWidth, descClean, family, tags, keywords]
      rows.push([
        id,
        finalName,
        category,
        level === 'primitive' ? 0 : 1,
        isAtom ? 1 : 0,
        defaultWidth,
        descClean,
        family,
        ['reui', family, ...spec.parts.slice(0, 3)],
        [item.name, labelPart.toLowerCase(), ...spec.labels.slice(0, 2).map((x) => x.toLowerCase())],
      ])
    }
  }

  const catalogTs = `// Auto-generated from https://github.com/keenthemes/reui (MIT License © Keenthemes Inc)
// Deduplicated against Component shelf's existing ${existingEntries.length} components (${skippedDuplicates.length} duplicates skipped).
import { CategoryId, ComponentEntry } from './types'

type ReuiRow = [
  id: string,
  name: string,
  category: CategoryId,
  level: 0 | 1,
  isAtom: 0 | 1,
  defaultWidth: number,
  description: string,
  family: string,
  tags: string[],
  keywords: string[],
]

const REUI_ROWS: ReuiRow[] = ${JSON.stringify(rows)}

export const REUI_IMPORTED: ComponentEntry[] = REUI_ROWS.map((r) => ({
  id: r[0],
  name: r[1],
  category: r[2],
  source: 'reui',
  level: r[3] === 0 ? 'primitive' : 'composition',
  ...(r[4] === 1 ? { isAtom: true } : {}),
  defaultWidth: r[5],
  description: \`\${r[6]} (ReUI MIT pattern).\`,
  referenceUrl: \`https://reui.io/components/\${r[7]}\`,
  variants: ['Default', 'Compact'],
  defaultVariant: 'Default',
  interactiveFeatures: ['Inspect ReUI composition', 'Auto Layout responsive resize'],
  responsiveNotes:
    r[4] === 1
      ? 'Hugging Auto Layout primitive with vector strokes.'
      : 'Fixed-width Auto Layout container with Fill children.',
  tags: r[8],
  keywords: r[9],
}))
`

  const specsTs = `// Auto-generated compact TSX layout traits extracted from keenthemes/reui examples.
export interface ReuiTsxSpec {
  family: string
  tone: 'default' | 'destructive' | 'success' | 'warning' | 'info' | 'violet'
  parts: string[]
  title: string
  labels: string[]
  buttons: string[]
  badges: string[]
  inputs: string[]
}

export const REUI_SPECS: Record<string, ReuiTsxSpec> = ${JSON.stringify(specsMap)}
`

  fs.writeFileSync(path.join(rootDir, 'src/catalog/reui.ts'), catalogTs, 'utf8')
  fs.writeFileSync(path.join(rootDir, 'src/plugin/builders/reui-specs.ts'), specsTs, 'utf8')

  const perCat = {}
  for (const r of rows) perCat[r[2]] = (perCat[r[2]] || 0) + 1
  console.log(`[reui-import] Existing base: ${existingEntries.length}`)
  console.log(`[reui-import] Skipped duplicates (already existed in base): ${skippedDuplicates.length}`)
  console.log(`[reui-import] Added unique ReUI components: ${rows.length}`)
  console.log('[reui-import] Category breakdown:', perCat)
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
