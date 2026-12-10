import { CATALOG_MAP, SOURCES, getEntryById } from '../catalog'
import { InsertParams } from '../catalog/types'
import { buildChanhDai } from './builders/chanhdai'
import { buildCreativeDevtoolsAssets } from './builders/creative-devtools-assets'
import { buildDesignKits } from './builders/design-kits'
import { buildExisting23 } from './builders/existing'
import { buildExtendedFamilies } from './builders/extended-families'
import { buildFamilyComponent } from './builders/families'
import { buildFramer } from './builders/framer'
import { buildPackComponent } from './builders/pack-builder'
import { buildReui } from './builders/reui'
import { buildShadcn } from './builders/shadcn'
import { ImportedSiteSpec, buildFullSites, buildImportedMakeSite } from './builders/sites'
import { getTokens, resolveStyleForItem } from './figma-helpers'
import { applyRootContainerStyle } from './root-style'
import { importWebsiteCapture } from '../websiteCapture/buildFigmaNodes'
import { validateCapture } from '../websiteCapture/validateCapture'
import { CaptureImportOptions, SiteCapturePayload } from '../websiteCapture/types'

const TOOL_ID = '45facbb0-e289-4766-80f9-73f8ac3df71c'
const DISPLAY_NAME = 'Component shelf'
const KEY = TOOL_ID + ':params'

const DEFAULTS: InsertParams = {
  item: 'button',
  theme: 'Light',
  width: 400,
  label: '',
  state: 'Expanded',
  variant: 'Primary + Secondary',
  asVariantSet: false,
}

let busy = false

function safeParseParams(raw: string): InsertParams | null {
  try {
    const parsed = JSON.parse(raw) as Partial<InsertParams>
    if (!parsed || typeof parsed.item !== 'string') return null
    const entry = CATALOG_MAP.get(parsed.item)
    const importedSite = parsed.importedSite as ImportedSiteSpec | undefined
    if (!entry && !(importedSite && importedSite.id === parsed.item)) return null

    const theme = parsed.theme === 'Dark' ? 'Dark' : parsed.theme === 'Light' ? 'Light' : null
    if (!theme) return null
    if (!Number.isFinite(parsed.width) || (parsed.width as number) < 320 || (parsed.width as number) > 1920) {
      return null
    }
    const label = typeof parsed.label === 'string' ? parsed.label.slice(0, 80) : ''
    const state = parsed.state === 'Collapsed' ? 'Collapsed' : 'Expanded'
    const variant =
      entry && typeof parsed.variant === 'string' && entry.variants.includes(parsed.variant)
        ? parsed.variant
        : entry?.defaultVariant || 'Full Page'

    return {
      item: entry ? entry.id : parsed.item,
      theme,
      width: Math.round(parsed.width as number),
      label,
      state,
      variant,
      stylePreset: parsed.stylePreset || 'default',
      asVariantSet: Boolean(parsed.asVariantSet),
      importedSite,
    }
  } catch {
    return null
  }
}

function buildComponentNode(p: InsertParams, nameOverride?: string): ComponentNode {
  const entry = getEntryById(p.item)
  const importedSite = p.importedSite as ImportedSiteSpec | undefined
  if (!entry && !importedSite) throw new Error(`Unknown component id: ${p.item}`)

  const tokens = getTokens(p.theme, resolveStyleForItem(p.item, p.stylePreset))
  const root = figma.createComponent()
  const displayName = entry ? entry.name : importedSite!.name
  root.name = nameOverride || `${displayName} / ${p.theme} / ${p.variant}`
  applyRootContainerStyle(root, entry ? p.item : 'framer-saas-kit', p.width, tokens)

  if (entry) {
    const src = SOURCES[entry.source]
    root.description = [
      entry.description,
      `Source: ${src.label} (${src.license}) — ${entry.referenceUrl}`,
      `Responsive Auto Layout: ${entry.responsiveNotes}`,
      entry.figmaLimitation ? `Note: ${entry.figmaLimitation}` : '',
    ]
      .filter(Boolean)
      .join('\n')
  } else if (importedSite) {
    root.description = `Imported full site from .make archive (${importedSite.name}). Editable Auto Layout nodes.`
  }

  let built = false
  if (importedSite && !entry) {
    buildImportedMakeSite(root, importedSite, p, tokens)
    built = true
  } else {
    built =
      buildExisting23(root, p, tokens) ||
      buildShadcn(root, p, tokens) ||
      buildChanhDai(root, p, tokens) ||
      buildDesignKits(root, p, tokens) ||
      buildFramer(root, p, tokens) ||
      buildFullSites(root, p, tokens) ||
      buildPackComponent(root, p, tokens) ||
      buildReui(root, p, tokens) ||
      buildFamilyComponent(root, p, tokens) ||
      buildExtendedFamilies(root, p, tokens) ||
      buildCreativeDevtoolsAssets(root, p, tokens)
  }

  if (!built) {
    throw new Error(`No Figma builder registered for "${p.item}"`)
  }

  return root
}

async function insert(p: InsertParams): Promise<void> {
  await Promise.all([
    figma.loadFontAsync({ family: 'Inter', style: 'Regular' }),
    figma.loadFontAsync({ family: 'Inter', style: 'Medium' }),
    figma.loadFontAsync({ family: 'Inter', style: 'Semi Bold' }),
  ])

  const entry = getEntryById(p.item)
  const importedSite = p.importedSite as ImportedSiteSpec | undefined
  if (!entry && !importedSite) return
  const displayName = entry ? entry.name : importedSite!.name
  const variants = entry ? entry.variants : ['Full Page']

  let createdNode: ComponentNode | ComponentSetNode

  if (p.asVariantSet && variants.length > 1) {
    const components = variants.map((variantName) =>
      buildComponentNode({ ...p, variant: variantName }, `Variant=${variantName}`)
    )
    const set = figma.combineAsVariants(components, figma.currentPage)
    set.name = `${displayName} / ${p.theme}`
    set.layoutMode = 'VERTICAL'
    set.primaryAxisSizingMode = 'AUTO'
    set.counterAxisSizingMode = 'AUTO'
    set.paddingTop = 20
    set.paddingBottom = 20
    set.paddingLeft = 20
    set.paddingRight = 20
    set.itemSpacing = 20
    set.clipsContent = false
    createdNode = set
  } else {
    createdNode = buildComponentNode(p)
  }

  createdNode.x = figma.viewport.center.x - createdNode.width / 2
  createdNode.y = figma.viewport.center.y - createdNode.height / 2
  createdNode.setPluginData(KEY, JSON.stringify({ ...p, importedSite: undefined }))
  createdNode.setRelaunchData({ [TOOL_ID]: DISPLAY_NAME })
  figma.currentPage.selection = [createdNode]
  figma.viewport.scrollAndZoomIntoView([createdNode])
  figma.notify(
    p.asVariantSet && variants.length > 1
      ? `${displayName} inserted as a ${variants.length}-variant ComponentSet`
      : `${displayName} (${p.variant}) inserted as a responsive component`
  )
}

const sel = figma.currentPage.selection
const saved = sel.length === 1 ? safeParseParams(sel[0].getPluginData(KEY)) : null
const initial: InsertParams & { fromSelection?: boolean } = {
  ...(saved || DEFAULTS),
  fromSelection: Boolean(saved),
}

let html = __html__
const bootScript = `<script>window.__INITIAL_PARAMS__=${JSON.stringify(initial).replace(/</g, '\\u003c')};</script>`
html = html.includes('</head>') ? html.replace('</head>', () => `${bootScript}</head>`) : bootScript + html

figma.root.setRelaunchData({ [TOOL_ID]: DISPLAY_NAME })
figma.showUI(html, { width: 380, height: 600, themeColors: true })

const REGISTRY_STORAGE_KEY = TOOL_ID + ':github-registry-cache-v2'

figma.ui.onmessage = async (msg: {
  type: string
  width?: number
  height?: number
  params?: InsertParams
  payload?: SiteCapturePayload
  options?: CaptureImportOptions
  chunkKey?: string | number
  chunkIndex?: number
  items?: unknown[]
  config?: { repo?: string; branch?: string; batchSize?: number; remoteEnabled?: boolean }
}) => {
  if (msg.type === 'resize') {
    const w = Number.isFinite(msg.width) ? Math.min(600, Math.max(320, Math.round(msg.width!))) : 380
    const h = Number.isFinite(msg.height) ? Math.min(820, Math.max(420, Math.round(msg.height!))) : 600
    figma.ui.resize(w, h)
    return
  }

  if (msg.type === 'ready') {
    let registryState: unknown = null
    try {
      registryState = (await figma.clientStorage?.getAsync(REGISTRY_STORAGE_KEY)) || null
    } catch {
      registryState = null
    }
    figma.ui.postMessage({ type: 'init', initial, registryState })
    return
  }

  const saveKey = msg.chunkKey !== undefined ? String(msg.chunkKey) : msg.chunkIndex !== undefined ? String(msg.chunkIndex) : null
  if (msg.type === 'registry-save-chunk' && saveKey && Array.isArray(msg.items)) {
    try {
      const prev = ((await figma.clientStorage?.getAsync(REGISTRY_STORAGE_KEY)) as Record<string, unknown>) || {}
      const chunks = (prev.chunks as Record<string, unknown>) || {}
      chunks[saveKey] = msg.items
      const cachedChunkKeys = Object.keys(chunks)
      await figma.clientStorage?.setAsync(REGISTRY_STORAGE_KEY, {
        ...prev,
        cachedChunkKeys,
        chunks,
      })
    } catch {
      // ignore storage quota errors cleanly
    }
    return
  }

  if (msg.type === 'registry-save-config' && msg.config) {
    try {
      const prev = ((await figma.clientStorage?.getAsync(REGISTRY_STORAGE_KEY)) as Record<string, unknown>) || {}
      await figma.clientStorage?.setAsync(REGISTRY_STORAGE_KEY, {
        ...prev,
        config: msg.config,
      })
    } catch {
      // ignore
    }
    return
  }

  if (msg.type === 'registry-clear') {
    try {
      const prev = ((await figma.clientStorage?.getAsync(REGISTRY_STORAGE_KEY)) as Record<string, unknown>) || {}
      await figma.clientStorage?.setAsync(REGISTRY_STORAGE_KEY, {
        config: prev.config || undefined,
        cachedChunkIds: [],
        chunks: {},
      })
    } catch {
      // ignore
    }
    return
  }

  if (msg.type === 'import-website-capture') {
    if (busy) {
      figma.ui.postMessage({ type: 'capture-done', error: true, message: 'Another import is currently running.' })
      return
    }
    const validation = validateCapture(msg.payload)
    if (!validation.valid || !msg.payload) {
      figma.ui.postMessage({
        type: 'capture-done',
        error: true,
        message: validation.errors[0] || 'Invalid website capture payload.',
      })
      return
    }
    busy = true
    try {
      const report = await importWebsiteCapture(
        msg.payload,
        (progress) => {
          figma.ui.postMessage({ type: 'capture-progress', progress })
        },
        msg.options || {}
      )
      figma.notify(`Imported "${report.rootName}" (${report.importedLayers} layers)`)
      figma.ui.postMessage({ type: 'capture-done', report })
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Website capture import failed.'
      figma.notify(message, { error: true })
      figma.ui.postMessage({ type: 'capture-done', error: true, message })
    } finally {
      busy = false
    }
    return
  }

  if (msg.type !== 'insert' || busy) return

  const raw = msg.params
  if (!raw) return
  const normalized: Partial<InsertParams> = {
    ...raw,
    width: Number.isFinite(raw.width) ? Math.min(1920, Math.max(320, Number(raw.width))) : 400,
    label: typeof raw.label === 'string' ? raw.label.slice(0, 80) : '',
  }
  const p = safeParseParams(JSON.stringify(normalized))
  if (!p) {
    figma.notify('Choose a component and valid settings.', { error: true })
    figma.ui.postMessage({ type: 'done', error: true, message: 'Invalid component parameters' })
    return
  }

  busy = true
  try {
    await insert(p)
    figma.ui.postMessage({ type: 'done', item: p.item, variant: p.variant })
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Could not insert the component.'
    figma.ui.postMessage({ type: 'done', error: true, message })
    figma.notify('Could not insert the component.', { error: true })
  } finally {
    busy = false
  }
}
