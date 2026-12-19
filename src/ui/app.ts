import {
  CATALOG,
  CATEGORIES,
  DESIGN_STYLES,
  SOURCES,
  UNSUPPORTED_ITEMS,
  buildSearchText,
  getEntryById,
  getEntryLevel,
  scoreEntryMatch,
} from '../catalog'
import { CategoryId, ComponentEntry, ComponentLevel, DesignStyle, InsertParams, SourceId } from '../catalog/types'
import { ImportedSiteSpec } from '../plugin/builders/sites'
import { GitHubLazyRegistry, PersistedRegistryState } from '../registry/githubCache'
import { renderExactFigmaPreview } from './figma-preview-renderer'
import { parseMakeFile } from './make-importer'
import { renderInteractivePreview } from './preview-engine'
import { initWebsiteCaptureUI } from './website-capture-modal'

declare global {
  interface Window {
    __INITIAL_PARAMS__?: Partial<InsertParams> & { fromSelection?: boolean }
    __FIGMA_SIMULATED_ENV__?: boolean
  }
}

interface AppState {
  query: string
  level: 'all' | ComponentLevel
  source: 'all' | 'original' | SourceId
  category: 'all' | CategoryId
  activeId: string | null
  previewMode: 'figma' | 'interactive'
  theme: 'Light' | 'Dark'
  width: number
  label: string
  accordionState: 'Expanded' | 'Collapsed'
  variant: string
  stylePreset: DesignStyle
  previewFit: boolean
  asVariantSet: boolean
  busy: boolean
  simulated: boolean
  errorMsg: string
  statusText: string
  showUnsupported: boolean
}

const initP = window.__INITIAL_PARAMS__ || {}
const initialEntry = typeof initP.item === 'string' ? getEntryById(initP.item) : undefined

const state: AppState = {
  query: '',
  level: 'all',
  source: 'all',
  category: 'all',
  // Only auto-open Detail View when relaunched from an actual selected Figma component
  activeId: initP.fromSelection && initialEntry ? initialEntry.id : null,
  previewMode: 'figma',
  theme: initP.theme === 'Dark' ? 'Dark' : 'Light',
  width: Number.isFinite(initP.width) ? Math.min(1200, Math.max(320, Number(initP.width))) : 400,
  label: typeof initP.label === 'string' ? initP.label : '',
  accordionState: initP.state === 'Collapsed' ? 'Collapsed' : 'Expanded',
  variant:
    initialEntry && typeof initP.variant === 'string' && initialEntry.variants.includes(initP.variant)
      ? initP.variant
      : initialEntry?.defaultVariant || 'Default',
  stylePreset: (initP.stylePreset as DesignStyle) || 'default',
  previewFit: true,
  asVariantSet: Boolean(initP.asVariantSet),
  busy: false,
  simulated: Boolean(window.__FIGMA_SIMULATED_ENV__),
  errorMsg: '',
  statusText: 'Ready',
  showUnsupported: false,
}

const DYNAMIC_ENTRIES: ComponentEntry[] = []
const IMPORTED_SPECS = new Map<string, ImportedSiteSpec>()

const registry = new GitHubLazyRegistry(CATALOG)
const LOCAL_CACHE_KEY = 'cs:github-registry-cache-fallback-v2'

function getAllEntries(): ComponentEntry[] {
  const remoteOrCached = registry.getEntries()
  const base = remoteOrCached.length > 0 ? remoteOrCached : CATALOG.slice(0, 30)
  return [...DYNAMIC_ENTRIES, ...base]
}

function findEntry(id: string): ComponentEntry | undefined {
  return DYNAMIC_ENTRIES.find((e) => e.id === id) || registry.resolveEntry(id) || getEntryById(id)
}

const SEARCH_INDEX = new Map<string, string>(CATALOG.map((e) => [e.id, buildSearchText(e)]))

const browseView = document.getElementById('browse-view')!
const detailView = document.getElementById('detail-view')!
const searchInput = document.getElementById('search-input') as HTMLInputElement
const clearSearchBtn = document.getElementById('clear-search')!
const sourceSelect = document.getElementById('source-select') as HTMLSelectElement
const categorySelect = document.getElementById('category-select') as HTMLSelectElement
const levelRow = document.getElementById('level-row')!
const cardsGrid = document.getElementById('cards-grid')!
const emptyState = document.getElementById('empty-state')!
const resetFiltersBtn = document.getElementById('reset-filters')!
const countPill = document.getElementById('count-pill')!
const envPill = document.getElementById('env-pill')!
const browseThemeBtn = document.getElementById('browse-theme-btn')!
const registryBtn = document.getElementById('registry-btn')!
const registryView = document.getElementById('registry-view')!
const closeRegistryBtn = document.getElementById('close-registry')!
const registryLatencyPill = document.getElementById('registry-latency-pill')
const registrySourcePill = document.getElementById('registry-source-pill')!
const registryStatusMsg = document.getElementById('registry-status-msg')!
const registryRepoInput = document.getElementById('registry-repo-input') as HTMLInputElement
const registryBranchInput = document.getElementById('registry-branch-input') as HTMLInputElement
const registryFetchBtn = document.getElementById('registry-fetch-btn') as HTMLButtonElement
const registryClearBtn = document.getElementById('registry-clear-btn')!
const registryCategoryList = document.getElementById('registry-category-list')
const registryGlobalCount = document.getElementById('registry-global-count')
const registryGlobalFill = document.getElementById('registry-global-fill')
const registryPullNextBtn = document.getElementById('registry-pull-next-btn') as HTMLButtonElement | null
const registryMoreBar = document.getElementById('registry-more-bar')!
const registryMoreText = document.getElementById('registry-more-text')!
const registryMoreBtn = document.getElementById('registry-more-btn') as HTMLButtonElement
const registryMoreBtnLabel = document.getElementById('registry-more-btn-label')
const moreOpenCloudBtn = document.getElementById('more-open-cloud-btn')
const emptyTitle = document.getElementById('empty-title')
const emptySub = document.getElementById('empty-sub')
const emptyFetchBtn = document.getElementById('empty-fetch-btn') as HTMLButtonElement | null
const mainScroll = document.getElementById('main-scroll')!
const openCaptureBtn = document.getElementById('open-capture-btn')!
const importMakeBtn = document.getElementById('import-make-btn')!
const makeFileInput = document.getElementById('make-file-input') as HTMLInputElement
const errorBanner = document.getElementById('error-banner')!
const errorText = document.getElementById('error-text')!
const errorClose = document.getElementById('error-close')!
const unsupportedBtn = document.getElementById('unsupported-btn')!
const closeUnsupportedBtn = document.getElementById('close-unsupported')!
const unsupportedView = document.getElementById('unsupported-view')!
const unsupportedList = document.getElementById('unsupported-list')!
const unsupportedCountPill = document.getElementById('unsupported-count-pill')

// Detail elements
const backBtn = document.getElementById('back-btn')!
const detailTitle = document.getElementById('detail-title')!
const detailSource = document.getElementById('detail-source')!
const detailCategory = document.getElementById('detail-category')!
const detailRefLink = document.getElementById('detail-ref') as HTMLAnchorElement
const previewModeTabs = document.getElementById('preview-mode-tabs')!
const stageCanvas = document.getElementById('stage-canvas')!
const stageScaleBox = document.getElementById('stage-scale-box')!
const liveControlsBar = document.getElementById('live-controls-bar')!
const stageLog = document.getElementById('stage-log')!
const stageHint = document.getElementById('stage-hint')!
const sizePresets = document.getElementById('size-presets')!
const fitToggleBtn = document.getElementById('fit-toggle-btn')!
const themeBtns = document.getElementById('theme-btns')!
const styleSelect = document.getElementById('style-select') as HTMLSelectElement
const variantSelect = document.getElementById('variant-select') as HTMLSelectElement
const widthInput = document.getElementById('width-input') as HTMLInputElement
const labelInput = document.getElementById('label-input') as HTMLInputElement
const accStateWrap = document.getElementById('acc-state-wrap')!
const accStateSelect = document.getElementById('acc-state-select') as HTMLSelectElement
const variantSetWrap = document.getElementById('variant-set-wrap')!
const variantSetCheck = document.getElementById('variant-set-check') as HTMLInputElement
const metaDesc = document.getElementById('meta-desc')!
const metaResponsive = document.getElementById('meta-responsive')!
const metaSource = document.getElementById('meta-source')!
const metaLimit = document.getElementById('meta-limit')!
const metaRelated = document.getElementById('meta-related')!
const statusLabel = document.getElementById('status-label')!
const insertCta = document.getElementById('insert-cta') as HTMLButtonElement
const insertCtaLabel = document.getElementById('insert-cta-label')!

let renderBatchToken = 0

function getFiltered(): ComponentEntry[] {
  const rawQuery = state.query.trim()
  const base = getAllEntries().filter((e) => {
    if (state.level !== 'all' && getEntryLevel(e) !== state.level) return false
    if (state.source === 'original' && !e.isOriginal23) return false
    if (state.source !== 'all' && state.source !== 'original' && e.source !== state.source) return false
    if (state.category !== 'all' && e.category !== state.category) return false
    return true
  })
  if (!rawQuery) return base

  const scored: Array<{ entry: ComponentEntry; score: number }> = []
  for (const entry of base) {
    const hay = SEARCH_INDEX.get(entry.id) || buildSearchText(entry)
    const score = scoreEntryMatch(entry, hay, rawQuery)
    if (score > 0) scored.push({ entry, score })
  }
  scored.sort((a, b) => b.score - a.score)
  return scored.map((s) => s.entry)
}

function updateEnvironmentBadge(): void {
  if (state.simulated) {
    envPill.textContent = 'Sim'
    envPill.className = 'pill sim'
    insertCtaLabel.textContent = state.busy ? 'Simulating…' : 'Add to Canvas'
  } else {
    envPill.textContent = 'Figma'
    envPill.className = 'pill'
    insertCtaLabel.textContent = state.busy ? 'Adding…' : 'Add to Figma'
  }
}

function setError(msg: string): void {
  state.errorMsg = msg
  if (msg) {
    errorText.textContent = msg
    errorBanner.style.display = 'flex'
  } else {
    errorBanner.style.display = 'none'
  }
}

function renderFilters(): void {
  Array.from(levelRow.querySelectorAll('button')).forEach((b) => {
    b.classList.toggle('active', (b as HTMLButtonElement).dataset.level === state.level)
  })

  const sourceFilters: Array<{ id: AppState['source']; label: string }> = [
    { id: 'all', label: `All sources (${CATALOG.length})` },
    { id: 'original', label: 'Original 23' },
    { id: 'shadcn', label: `shadcn/ui (${CATALOG.filter((e) => e.source === 'shadcn').length})` },
    { id: 'reui', label: `ReUI (${CATALOG.filter((e) => e.source === 'reui').length})` },
    { id: 'chanhdai', label: `Chanh Dai (${CATALOG.filter((e) => e.source === 'chanhdai').length})` },
    { id: 'figcomponents', label: `Figcomponents (${CATALOG.filter((e) => e.source === 'figcomponents').length})` },
    { id: 'figmapaste', label: `Figmapaste (${CATALOG.filter((e) => e.source === 'figmapaste').length})` },
    { id: 'tilebit', label: `Tilebit (${CATALOG.filter((e) => e.source === 'tilebit').length})` },
    { id: 'framer', label: `Framer Free (${CATALOG.filter((e) => e.source === 'framer').length})` },
  ]
  sourceSelect.innerHTML = ''
  sourceFilters.forEach((sf) => {
    const opt = document.createElement('option')
    opt.value = sf.id
    opt.textContent = sf.label
    sourceSelect.appendChild(opt)
  })
  sourceSelect.value = state.source

  const catFilters: Array<{ id: AppState['category']; label: string }> = [
    { id: 'all', label: 'All categories' },
    ...CATEGORIES,
  ]
  categorySelect.innerHTML = ''
  catFilters.forEach((cf) => {
    const opt = document.createElement('option')
    opt.value = cf.id
    opt.textContent = cf.label
    categorySelect.appendChild(opt)
  })
  categorySelect.value = state.category

  styleSelect.innerHTML = ''
  DESIGN_STYLES.forEach((st) => {
    const opt = document.createElement('option')
    opt.value = st.id
    opt.textContent = st.label
    styleSelect.appendChild(opt)
  })
  styleSelect.value = state.stylePreset
}

function mountExactCardThumbnail(thumbHost: HTMLElement, entry: ComponentEntry): void {
  const renderW = entry.defaultWidth || 400
  const dom = renderExactFigmaPreview({
    item: entry.id,
    theme: state.theme,
    width: renderW,
    label: '',
    state: 'Expanded',
    variant: entry.defaultVariant,
    stylePreset: 'default',
    asVariantSet: false,
    importedSite: IMPORTED_SPECS.get(entry.id),
  })
  const scaler = document.createElement('div')
  scaler.className = entry.isAtom
    ? 'card-thumb-scaler atom'
    : 'card-thumb-scaler'
  if (!entry.isAtom) {
    const fitScale = Math.min(0.40, Math.max(0.10, 134 / renderW))
    scaler.style.transform = `scale(${fitScale.toFixed(3)})`
  }
  scaler.appendChild(dom)
  thumbHost.innerHTML = ''
  thumbHost.classList.toggle('dark-well', state.theme === 'Dark')
  thumbHost.classList.toggle('atom-well', Boolean(entry.isAtom))
  thumbHost.appendChild(scaler)
}

function buildCardElement(entry: ComponentEntry, immediateThumb: boolean): HTMLElement {
  const card = document.createElement('div')
  card.className = 'comp-card'
  card.setAttribute('role', 'button')
  card.tabIndex = 0
  card.dataset.componentId = entry.id

  const thumb = document.createElement('div')
  thumb.className = `card-thumb ${state.theme === 'Dark' ? 'dark-well' : ''}`
  if (immediateThumb) {
    mountExactCardThumbnail(thumb, entry)
  }

  const body = document.createElement('div')
  body.className = 'card-body'

  const titleRow = document.createElement('div')
  titleRow.className = 'card-title-row'
  const title = document.createElement('span')
  title.className = 'card-title'
  title.textContent = entry.name

  const src = document.createElement('span')
  src.className = `src-badge ${entry.source}`
  src.textContent = entry.isOriginal23 && entry.source === 'shadcn' ? 'Core · shadcn' : SOURCES[entry.source].label

  titleRow.appendChild(title)
  titleRow.appendChild(src)

  const desc = document.createElement('div')
  desc.className = 'card-desc'
  desc.textContent = entry.description

  const foot = document.createElement('div')
  foot.className = 'card-foot'
  const catLabel = CATEGORIES.find((c) => c.id === entry.category)?.label || entry.category
  const cat = document.createElement('span')
  cat.className = 'card-cat'
  cat.textContent = `${catLabel} · ${entry.variants.length}v`

  const qBtn = document.createElement('button')
  qBtn.type = 'button'
  qBtn.className = 'quick-ins'
  qBtn.textContent = '+ Add'
  qBtn.addEventListener('click', (e) => {
    e.stopPropagation()
    triggerInsert({
      item: entry.id,
      theme: state.theme,
      width: entry.defaultWidth || 400,
      label: '',
      state: 'Expanded',
      variant: entry.defaultVariant,
      stylePreset: 'default',
      asVariantSet: false,
      importedSite: IMPORTED_SPECS.get(entry.id),
    })
  })

  foot.appendChild(cat)
  foot.appendChild(qBtn)

  body.appendChild(titleRow)
  body.appendChild(desc)
  body.appendChild(foot)
  card.appendChild(thumb)
  card.appendChild(body)

  const openDetail = () => openComponentDetail(entry.id)
  card.addEventListener('click', openDetail)
  card.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      openDetail()
    }
  })

  return card
}

function renderGrid(): void {
  const token = ++renderBatchToken
  const all = getAllEntries()
  const matches = getFiltered()
  const st = registry.getStatus()
  countPill.textContent = `${matches.length}/${st.totalCount}`
  clearSearchBtn.classList.toggle('visible', state.query.length > 0)
  browseThemeBtn.classList.toggle('active', state.theme === 'Dark')
  browseThemeBtn.title = state.theme === 'Dark' ? 'Theme: Dark (click for Light)' : 'Theme: Light (click for Dark)'
  updateRegistryUI()

  cardsGrid.innerHTML = ''
  if (!matches.length) {
    emptyState.style.display = 'block'
    const hasMore = registry.hasRemainingBatches(state.category)
    if (emptyTitle) {
      emptyTitle.textContent = hasMore ? "Haven't found what you're looking for?" : 'No matching components'
    }
    if (emptySub) {
      emptySub.textContent = hasMore
        ? `No matches in the ${st.cachedCount} loaded component(s) yet — fetch more from the ${st.totalCount} library.`
        : 'Try another keyword or clear your active filters.'
    }
    if (emptyFetchBtn) {
      emptyFetchBtn.style.display = hasMore ? 'inline-flex' : 'none'
      emptyFetchBtn.disabled = st.busy
      emptyFetchBtn.textContent = st.busy ? 'Fetching…' : 'Click here to fetch more'
    }
    if (registryMoreBar) registryMoreBar.style.display = 'none'
    return
  }
  emptyState.style.display = 'none'

  const pendingThumbs: Array<{ thumb: HTMLElement; entry: ComponentEntry }> = []
  const frag = document.createDocumentFragment()
  matches.forEach((entry, idx) => {
    const immediate = idx < 18
    const card = buildCardElement(entry, immediate)
    if (!immediate) {
      pendingThumbs.push({ thumb: card.querySelector('.card-thumb') as HTMLElement, entry })
    }
    frag.appendChild(card)
  })
  cardsGrid.appendChild(frag)

  if (pendingThumbs.length) {
    let cursor = 0
    const pump = () => {
      if (token !== renderBatchToken) return
      const end = Math.min(cursor + 12, pendingThumbs.length)
      for (; cursor < end; cursor++) {
        mountExactCardThumbnail(pendingThumbs[cursor].thumb, pendingThumbs[cursor].entry)
      }
      if (cursor < pendingThumbs.length) requestAnimationFrame(pump)
    }
    requestAnimationFrame(pump)
  }
}

function openComponentDetail(id: string): void {
  const entry = findEntry(id)
  if (!entry) {
    setError(`Component "${id}" was not found in the catalog.`)
    return
  }
  if (state.activeId !== entry.id) {
    state.label = ''
  }
  state.activeId = entry.id
  state.width = entry.defaultWidth || 400
  if (!entry.variants.includes(state.variant)) {
    state.variant = entry.defaultVariant
  }
  renderDetailView()
}

function renderDetailView(): void {
  const entry = state.activeId ? findEntry(state.activeId) : undefined
  if (!entry) {
    detailView.classList.remove('open')
    browseView.style.display = 'flex'
    insertCta.disabled = true
    return
  }

  registryView.classList.remove('open')
  registryBtn.classList.remove('active')
  unsupportedView.classList.remove('open')
  unsupportedBtn.classList.remove('active')
  browseView.style.display = 'none'
  detailView.classList.add('open')
  insertCta.disabled = state.busy

  detailTitle.textContent = entry.name
  detailSource.textContent = SOURCES[entry.source].label
  detailSource.className = `src-badge ${entry.source}`
  const catLabel = CATEGORIES.find((c) => c.id === entry.category)?.label || entry.category
  const levelLabelMap: Record<ComponentLevel, string> = {
    primitive: 'Primitive',
    composition: 'Composition',
    template: 'Template',
  }
  detailCategory.textContent = `${catLabel} · ${levelLabelMap[getEntryLevel(entry)]}`
  detailRefLink.href = entry.referenceUrl

  variantSelect.innerHTML = ''
  entry.variants.forEach((v) => {
    const opt = document.createElement('option')
    opt.value = v
    opt.textContent = v
    variantSelect.appendChild(opt)
  })
  variantSelect.value = state.variant
  styleSelect.value = state.stylePreset

  widthInput.value = String(state.width)
  labelInput.value = state.label
  accStateWrap.style.display = entry.supportsStateToggle ? 'flex' : 'none'
  accStateSelect.value = state.accordionState

  variantSetWrap.style.display = entry.variants.length > 1 ? 'flex' : 'none'
  variantSetCheck.checked = state.asVariantSet

  Array.from(sizePresets.querySelectorAll('button')).forEach((b) => {
    b.classList.toggle('active', Number((b as HTMLButtonElement).dataset.w) === state.width)
  })
  Array.from(themeBtns.querySelectorAll('button')).forEach((b) => {
    b.classList.toggle('active', (b as HTMLButtonElement).dataset.theme === state.theme)
  })
  Array.from(previewModeTabs.querySelectorAll('button')).forEach((b) => {
    b.classList.toggle('active', (b as HTMLButtonElement).dataset.mode === state.previewMode)
  })

  metaDesc.textContent = entry.description
  metaResponsive.textContent = `Auto Layout: ${entry.responsiveNotes}`
  const src = SOURCES[entry.source]
  metaSource.textContent = `Attribution: ${src.attribution} · ${src.license}`
  if (entry.figmaLimitation) {
    metaLimit.style.display = 'block'
    metaLimit.textContent = `Preview vs. Figma note: ${entry.figmaLimitation}`
  } else {
    metaLimit.style.display = 'none'
  }

  metaRelated.innerHTML = ''
  const relatedEntries = (entry.related || [])
    .map((id) => findEntry(id))
    .filter((e): e is ComponentEntry => Boolean(e))
  if (relatedEntries.length) {
    metaRelated.style.display = 'flex'
    const lbl = document.createElement('span')
    lbl.style.fontSize = '10px'
    lbl.style.fontWeight = '700'
    lbl.style.color = 'var(--muted)'
    lbl.textContent = 'Related:'
    metaRelated.appendChild(lbl)
    for (const rel of relatedEntries) {
      const chip = document.createElement('button')
      chip.type = 'button'
      chip.className = 'chip'
      chip.textContent = rel.name
      chip.addEventListener('click', () => openComponentDetail(rel.id))
      metaRelated.appendChild(chip)
    }
  } else {
    metaRelated.style.display = 'none'
  }

  stageCanvas.classList.toggle('dark-well', state.theme === 'Dark')
  stageCanvas.classList.toggle('fit-active', state.previewFit)
  fitToggleBtn.classList.toggle('active', state.previewFit)
  fitToggleBtn.textContent = state.previewFit ? 'Fit' : '1:1'

  stageScaleBox.innerHTML = ''
  stageScaleBox.style.width = 'auto'
  stageScaleBox.style.height = 'auto'

  const previewEl = renderExactFigmaPreview({
    item: entry.id,
    theme: state.theme,
    width: state.width,
    label: state.label,
    state: state.accordionState,
    variant: state.variant,
    stylePreset: state.stylePreset,
    asVariantSet: state.asVariantSet,
    importedSite: IMPORTED_SPECS.get(entry.id),
  })
  stageScaleBox.appendChild(previewEl)

  if (state.previewMode === 'figma') {
    liveControlsBar.style.display = 'none'
    liveControlsBar.innerHTML = ''
    stageLog.textContent = `${state.width}px · ${state.theme} · ${state.variant}`
    stageHint.textContent = state.previewFit ? 'Auto-fitted 100% visible' : '1:1 pixel scale'
  } else {
    liveControlsBar.style.display = 'block'
    renderInteractivePreview(
      liveControlsBar,
      entry,
      {
        theme: state.theme,
        width: state.width,
        label: state.label,
        state: state.accordionState,
        variant: state.variant,
      },
      (msg) => {
        stageLog.textContent = `Live test: ${msg}`
      }
    )
    stageLog.textContent = `Live test ready · Imports exact Figma preview above`
    stageHint.textContent = '1:1 with canvas'
  }

  requestAnimationFrame(() => applyStageFitScale())
}

function applyStageFitScale(): void {
  const child = stageScaleBox.firstElementChild as HTMLElement | null
  if (!child || detailView.classList.contains('open') === false) return
  child.style.transform = 'none'
  child.style.transformOrigin = 'top left'
  stageScaleBox.style.width = 'auto'
  stageScaleBox.style.height = 'auto'

  if (!state.previewFit) return

  const availW = Math.max(180, stageCanvas.clientWidth - 24)
  const contentW = Math.max(child.scrollWidth, child.offsetWidth, 1)
  const contentH = Math.max(child.scrollHeight, child.offsetHeight, 1)
  const scale = Math.min(1, availW / contentW)

  if (scale < 0.995) {
    child.style.transform = `scale(${scale.toFixed(4)})`
    stageScaleBox.style.width = `${Math.ceil(contentW * scale)}px`
    stageScaleBox.style.height = `${Math.ceil(contentH * scale)}px`
    stageHint.textContent = `Fit ${Math.round(scale * 100)}% (100% visible)`
  } else {
    stageScaleBox.style.width = `${contentW}px`
    stageScaleBox.style.height = `${contentH}px`
    stageHint.textContent = '100% fit'
  }
}

function triggerInsert(params: InsertParams): void {
  if (state.busy) return
  setError('')
  state.busy = true
  insertCta.disabled = true
  statusLabel.textContent = state.simulated ? 'Simulating add…' : 'Adding to Figma…'
  updateEnvironmentBadge()

  parent.postMessage({ pluginMessage: { type: 'insert', params } }, '*')
}

function renderUnsupportedList(): void {
  unsupportedList.innerHTML = ''
  if (unsupportedCountPill) {
    unsupportedCountPill.textContent = `${UNSUPPORTED_ITEMS.length} item${UNSUPPORTED_ITEMS.length === 1 ? '' : 's'}`
  }
  UNSUPPORTED_ITEMS.forEach((u) => {
    const item = document.createElement('div')
    item.className = 'reg-cat-row'

    const ico = document.createElement('span')
    ico.className = 'reg-cat-icon'
    ico.setAttribute('aria-hidden', 'true')
    ico.innerHTML =
      '<svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="8" r="5.5"/><path d="M8 5.2v3.3M8 10.8h.01"/></svg>'

    const meta = document.createElement('div')
    meta.className = 'reg-cat-meta'
    meta.innerHTML = `
      <div class="reg-cat-head">
        <span class="reg-cat-name">${u.name}</span>
        <span class="src-badge ${u.source}">${SOURCES[u.source].label}</span>
      </div>
      <div style="font-size:10.5px;color:var(--muted);line-height:1.35;">${u.reason}</div>
    `

    item.appendChild(ico)
    item.appendChild(meta)
    unsupportedList.appendChild(item)
  })
}

// Event wiring
sourceSelect.addEventListener('change', () => {
  state.source = sourceSelect.value as AppState['source']
  renderGrid()
})

categorySelect.addEventListener('change', () => {
  state.category = categorySelect.value as AppState['category']
  renderGrid()
  if (state.category !== 'all') {
    void registry.ensureCategoryStarted(state.category, persistChunkBoth).then((added) => {
      if (added > 0) renderGrid()
    })
  }
})

searchInput.addEventListener('input', () => {
  state.query = searchInput.value
  renderGrid()
})

clearSearchBtn.addEventListener('click', () => {
  state.query = ''
  searchInput.value = ''
  renderGrid()
  searchInput.focus()
})

levelRow.addEventListener('click', (ev) => {
  const btn = (ev.target as HTMLElement).closest('button[data-level]') as HTMLButtonElement | null
  if (!btn) return
  state.level = (btn.dataset.level as AppState['level']) || 'all'
  renderFilters()
  renderGrid()
})

resetFiltersBtn.addEventListener('click', () => {
  state.query = ''
  state.level = 'all'
  state.source = 'all'
  state.category = 'all'
  searchInput.value = ''
  renderFilters()
  renderGrid()
})

importMakeBtn.addEventListener('click', () => makeFileInput.click())

makeFileInput.addEventListener('change', async () => {
  const file = makeFileInput.files?.[0]
  makeFileInput.value = ''
  if (!file) return
  try {
    setError('')
    const buf = await file.arrayBuffer()
    const { entry, spec } = await parseMakeFile(buf, file.name)
    const idx = DYNAMIC_ENTRIES.findIndex((e) => e.id === entry.id)
    if (idx >= 0) DYNAMIC_ENTRIES.splice(idx, 1)
    DYNAMIC_ENTRIES.unshift(entry)
    IMPORTED_SPECS.set(entry.id, spec)
    SEARCH_INDEX.set(entry.id, buildSearchText(entry))
    renderFilters()
    renderGrid()
    websiteCaptureUI.close()
    openComponentDetail(entry.id)
  } catch (err) {
    setError(err instanceof Error ? err.message : 'Failed to parse .make file.')
  }
})

browseThemeBtn.addEventListener('click', () => {
  state.theme = state.theme === 'Light' ? 'Dark' : 'Light'
  renderGrid()
})

errorClose.addEventListener('click', () => setError(''))

function openUnsupportedView(): void {
  detailView.classList.remove('open')
  registryView.classList.remove('open')
  registryBtn.classList.remove('active')
  document.getElementById('capture-view')?.classList.remove('open')
  browseView.style.display = 'none'
  unsupportedView.classList.add('open')
  unsupportedBtn.classList.add('active')
  state.showUnsupported = true
}

function closeUnsupportedView(): void {
  unsupportedView.classList.remove('open')
  unsupportedBtn.classList.remove('active')
  state.showUnsupported = false
  browseView.style.display = 'flex'
}

unsupportedBtn.addEventListener('click', () => {
  if (unsupportedView.classList.contains('open')) closeUnsupportedView()
  else openUnsupportedView()
})

closeUnsupportedBtn.addEventListener('click', () => {
  closeUnsupportedView()
})

backBtn.addEventListener('click', () => {
  state.activeId = null
  renderDetailView()
  renderGrid()
})

previewModeTabs.addEventListener('click', (e) => {
  const b = (e.target as HTMLElement).closest('button') as HTMLButtonElement | null
  if (!b || !b.dataset.mode) return
  state.previewMode = b.dataset.mode === 'interactive' ? 'interactive' : 'figma'
  renderDetailView()
})

sizePresets.addEventListener('click', (e) => {
  const b = (e.target as HTMLElement).closest('button') as HTMLButtonElement | null
  if (!b || !b.dataset.w) return
  state.width = Number(b.dataset.w)
  renderDetailView()
})

themeBtns.addEventListener('click', (e) => {
  const b = (e.target as HTMLElement).closest('button') as HTMLButtonElement | null
  if (!b || !b.dataset.theme) return
  state.theme = b.dataset.theme === 'Dark' ? 'Dark' : 'Light'
  renderDetailView()
})

fitToggleBtn.addEventListener('click', () => {
  state.previewFit = !state.previewFit
  renderDetailView()
})

styleSelect.addEventListener('change', () => {
  state.stylePreset = (styleSelect.value as DesignStyle) || 'default'
  renderDetailView()
})

if (typeof ResizeObserver !== 'undefined') {
  new ResizeObserver(() => {
    if (state.activeId) applyStageFitScale()
  }).observe(stageCanvas)
}

variantSelect.addEventListener('change', () => {
  state.variant = variantSelect.value
  renderDetailView()
})

widthInput.addEventListener('input', () => {
  const n = Number(widthInput.value)
  if (Number.isFinite(n) && n >= 320 && n <= 1920) {
    state.width = Math.round(n)
    renderDetailView()
  }
})

labelInput.addEventListener('input', () => {
  state.label = labelInput.value.slice(0, 80)
  renderDetailView()
})

accStateSelect.addEventListener('change', () => {
  state.accordionState = accStateSelect.value === 'Collapsed' ? 'Collapsed' : 'Expanded'
  renderDetailView()
})

variantSetCheck.addEventListener('change', () => {
  state.asVariantSet = variantSetCheck.checked
  renderDetailView()
})

insertCta.addEventListener('click', () => {
  const entry = state.activeId ? findEntry(state.activeId) : undefined
  if (!entry) return
  triggerInsert({
    item: entry.id,
    theme: state.theme,
    width: state.width,
    label: state.label,
    state: state.accordionState,
    variant: state.variant,
    stylePreset: state.stylePreset,
    asVariantSet: state.asVariantSet,
    importedSite: IMPORTED_SPECS.get(entry.id),
  })
})

window.addEventListener('message', (event) => {
  const msg = event.data?.pluginMessage
  if (!msg) return
  if (msg.type === 'init' && msg.registryState) {
    registry.hydrateFromPersisted(msg.registryState as Partial<PersistedRegistryState>)
    syncRegistryInputsFromConfig()
    renderGrid()
  }
  if (msg.type === 'env') {
    state.simulated = Boolean(msg.simulated)
    updateEnvironmentBadge()
    websiteCaptureUI.updateEnv(state.simulated)
  } else if (msg.type === 'capture-progress' || msg.type === 'capture-done') {
    websiteCaptureUI.handlePluginMessage(msg)
  } else if (msg.type === 'done') {
    state.busy = false
    insertCta.disabled = !state.activeId
    updateEnvironmentBadge()
    if (msg.error) {
      setError(msg.message || 'Could not add component. Check settings.')
      statusLabel.textContent = 'Add failed'
    } else {
      statusLabel.textContent = state.simulated
        ? `Added ${msg.item || 'component'} to Preview Canvas`
        : `Added ${msg.item || 'component'} to Figma`
    }
  }
})

const websiteCaptureUI = initWebsiteCaptureUI({
  onOpen: () => {
    browseView.style.display = 'none'
    detailView.classList.remove('open')
  },
  onClose: () => {
    if (state.activeId) {
      renderDetailView()
    } else {
      browseView.style.display = 'flex'
    }
  },
})

openCaptureBtn.addEventListener('click', () => {
  websiteCaptureUI.open()
})

function persistChunkBoth(chunkKey: string, items: ComponentEntry[]): void {
  parent.postMessage({ pluginMessage: { type: 'registry-save-chunk', chunkKey, items } }, '*')
  try {
    const raw = window.localStorage.getItem(LOCAL_CACHE_KEY)
    const saved = (raw ? JSON.parse(raw) : {}) as Partial<PersistedRegistryState>
    const chunks = { ...(saved.chunks || {}), [chunkKey]: items }
    window.localStorage.setItem(LOCAL_CACHE_KEY, JSON.stringify({ ...saved, config: registry.getConfig(), chunks }))
  } catch {
    // ignore
  }
}

function syncRegistryInputsFromConfig(): void {
  const cfg = registry.getConfig()
  if (registryRepoInput) registryRepoInput.value = cfg.repo
  if (registryBranchInput) registryBranchInput.value = cfg.branch
}

const CAT_ICONS: Record<string, string> = {
  actions: '<svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="m4 2.5 8.5 5.2-3.8 1.2-1.7 3.6L4 2.5Z"/></svg>',
  forms: '<svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="3.5" width="11" height="9" rx="1.8"/><path d="M5 7h6M5 10h3.5"/></svg>',
  layout: '<svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="2.5" width="11" height="11" rx="1.5"/><path d="M2.5 6.5h11M6.5 6.5v7"/></svg>',
  navigation: '<svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="8" r="5.5"/><path d="m10.2 5.8-1.4 3.4-3.4 1.4 1.4-3.4 3.4-1.4Z"/></svg>',
  overlays: '<svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M8 2.5 13.5 5.5 8 8.5 2.5 5.5 8 2.5Z"/><path d="m2.5 8.5 5.5 3 5.5-3"/><path d="m2.5 11.2 5.5 2.8 5.5-2.8"/></svg>',
  feedback: '<svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M8 2.5a4 4 0 0 0-4 4v2.8L2.8 11h10.4L12 9.3V6.5a4 4 0 0 0-4-4Z"/><path d="M6.7 13a1.4 1.4 0 0 0 2.6 0"/></svg>',
  display: '<svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="3" width="11" height="10" rx="1.6"/><circle cx="6" cy="6.5" r="1"/><path d="m3.5 11.5 3.2-3 2.3 2.1 1.8-1.6 2.2 2.5"/></svg>',
  data: '<svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M3 13V9M8 13V5M13 13V3"/></svg>',
  templates: '<svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="2.5" width="11" height="11" rx="1.6"/><path d="M2.5 6h11M9 6v7.5"/></svg>',
}

let lastRegistryLatencyMs: number | null = null

function setRegistryLatency(label: string): void {
  if (registryLatencyPill) registryLatencyPill.textContent = label
}

function renderRegistryCategories(busy: boolean): void {
  if (!registryCategoryList) return
  const cats = registry.getCategoryProgress()
  registryCategoryList.innerHTML = ''
  for (const cp of cats) {
    const row = document.createElement('div')
    row.className = 'reg-cat-row'

    const ico = document.createElement('span')
    ico.className = 'reg-cat-icon'
    ico.setAttribute('aria-hidden', 'true')
    ico.innerHTML = CAT_ICONS[cp.category] || CAT_ICONS.layout

    const meta = document.createElement('div')
    meta.className = 'reg-cat-meta'

    const head = document.createElement('div')
    head.className = 'reg-cat-head'
    const name = document.createElement('span')
    name.className = 'reg-cat-name'
    name.textContent = cp.label
    const count = document.createElement('span')
    count.className = 'reg-cat-count'
    count.textContent = `${cp.cached}/${cp.total}`
    head.appendChild(name)
    head.appendChild(count)

    const track = document.createElement('div')
    track.className = 'reg-cat-track'
    const fill = document.createElement('div')
    fill.className = 'reg-cat-fill'
    const pct = cp.total > 0 ? Math.min(100, Math.round((cp.cached / cp.total) * 100)) : 0
    fill.style.width = `${pct}%`
    track.appendChild(fill)

    meta.appendChild(head)
    meta.appendChild(track)

    const btns = document.createElement('div')
    btns.className = 'reg-cat-btns'
    const remaining = cp.cachedChunks < cp.totalChunks

    if (!remaining) {
      const donePill = document.createElement('span')
      donePill.className = 'reg-done-pill'
      donePill.textContent = '✓'
      donePill.title = 'All cached'
      btns.appendChild(donePill)
    } else {
      const plusBtn = document.createElement('button')
      plusBtn.type = 'button'
      plusBtn.className = 'chip'
      plusBtn.style.padding = '2px 7px'
      plusBtn.style.fontSize = '10px'
      plusBtn.disabled = busy
      plusBtn.textContent = '+30'
      plusBtn.title = `Fetch 30 ${cp.label}`
      plusBtn.addEventListener('click', async () => {
        await fetchNextRegistryBatch(cp.category, false)
      })
      btns.appendChild(plusBtn)

      if (cp.totalChunks - cp.cachedChunks > 1) {
        const allBtn = document.createElement('button')
        allBtn.type = 'button'
        allBtn.className = 'chip'
        allBtn.style.padding = '2px 7px'
        allBtn.style.fontSize = '10px'
        allBtn.disabled = busy
        allBtn.textContent = 'All'
        allBtn.title = `Fetch all ${cp.total} ${cp.label}`
        allBtn.addEventListener('click', async () => {
          setRegistryLatency('Fetching…')
          const t0 = performance.now()
          updateRegistryUI()
          await registry.fetchAllInCategory(cp.category, persistChunkBoth, () => {
            renderGrid()
          })
          lastRegistryLatencyMs = Math.max(1, Math.round(performance.now() - t0))
          setRegistryLatency(`${lastRegistryLatencyMs}ms · Synced`)
          renderGrid()
        })
        btns.appendChild(allBtn)
      }
    }

    row.appendChild(ico)
    row.appendChild(meta)
    row.appendChild(btns)
    registryCategoryList.appendChild(row)
  }
}

function updateRegistryUI(): void {
  const st = registry.getStatus()
  if (registrySourcePill) registrySourcePill.textContent = st.sourceLabel
  if (registryStatusMsg) registryStatusMsg.textContent = st.lastMessage
  if (registryFetchBtn) registryFetchBtn.disabled = st.busy
  if (registryPullNextBtn) registryPullNextBtn.disabled = st.busy || !registry.hasRemainingBatches('all')
  if (registryGlobalCount) registryGlobalCount.textContent = `${st.cachedCount.toLocaleString()} / ${st.totalCount.toLocaleString()}`
  if (registryGlobalFill) {
    const pct = st.totalCount > 0 ? Math.min(100, Math.round((st.cachedCount / st.totalCount) * 100)) : 0
    registryGlobalFill.style.width = `${pct}%`
  }
  renderRegistryCategories(st.busy)
  if (registryMoreBar && registryMoreText && registryMoreBtn) {
    const activeCat = state.category
    const hasMore = registry.hasRemainingBatches(activeCat)
    registryMoreBar.style.display = hasMore ? 'flex' : 'none'
    const remainingTotal = Math.max(0, st.totalCount - st.cachedCount)
    if (activeCat !== 'all') {
      const cp = registry.getCategoryProgress().find((x) => x.category === activeCat)
      const catLabel = CATEGORIES.find((c) => c.id === activeCat)?.label || activeCat
      const catRem = cp ? Math.max(0, cp.total - cp.cached) : 0
      registryMoreText.textContent = cp
        ? `Showing ${cp.cached} loaded in ${catLabel} · ${catRem} more available`
        : `${st.cachedCount} loaded · ${remainingTotal} more available`
      if (registryMoreBtnLabel) registryMoreBtnLabel.textContent = st.busy ? 'Fetching…' : 'Click here to fetch more'
    } else {
      registryMoreText.textContent = `Showing ${st.cachedCount.toLocaleString()} of ${st.totalCount.toLocaleString()} loaded · ${remainingTotal.toLocaleString()} more available`
      if (registryMoreBtnLabel) registryMoreBtnLabel.textContent = st.busy ? 'Fetching…' : 'Click here to fetch more'
    }
    registryMoreBtn.disabled = st.busy
  }
}

async function fetchNextRegistryBatch(category: CategoryId | 'all' = state.category, useQuery = true): Promise<void> {
  setRegistryLatency('Fetching…')
  const t0 = performance.now()
  updateRegistryUI()
  if (useQuery && state.query.trim()) {
    await registry.fetchNextForQuery(state.query, persistChunkBoth, category)
  } else {
    await registry.fetchNextBatch(persistChunkBoth, category)
  }
  lastRegistryLatencyMs = Math.max(1, Math.round(performance.now() - t0))
  setRegistryLatency(`${lastRegistryLatencyMs}ms · CDN`)
  renderGrid()
}

function openRegistryView(): void {
  detailView.classList.remove('open')
  unsupportedView.classList.remove('open')
  unsupportedBtn.classList.remove('active')
  document.getElementById('capture-view')?.classList.remove('open')
  browseView.style.display = 'none'
  registryView.classList.add('open')
  registryBtn.classList.add('active')
  syncRegistryInputsFromConfig()
  updateRegistryUI()
}

function closeRegistryView(): void {
  registryView.classList.remove('open')
  registryBtn.classList.remove('active')
  browseView.style.display = 'flex'
}

registryBtn.addEventListener('click', () => {
  if (registryView.classList.contains('open')) closeRegistryView()
  else openRegistryView()
})
closeRegistryBtn.addEventListener('click', () => {
  closeRegistryView()
})
registryPullNextBtn?.addEventListener('click', () => {
  void fetchNextRegistryBatch('all', false)
})
registryFetchBtn.addEventListener('click', async () => {
  const cfg = registry.updateConfig({
    repo: registryRepoInput.value,
    branch: registryBranchInput.value,
    remoteEnabled: true,
  })
  parent.postMessage({ pluginMessage: { type: 'registry-save-config', config: cfg } }, '*')
  await fetchNextRegistryBatch(state.category, false)
})
registryClearBtn.addEventListener('click', async () => {
  registry.clearCache()
  parent.postMessage({ pluginMessage: { type: 'registry-clear' } }, '*')
  try { window.localStorage.removeItem(LOCAL_CACHE_KEY) } catch {}
  await registry.ensureInitialBatch(persistChunkBoth)
  renderGrid()
})
registryMoreBtn.addEventListener('click', () => {
  void fetchNextRegistryBatch(state.category, true)
})
emptyFetchBtn?.addEventListener('click', () => {
  void fetchNextRegistryBatch(state.category, true)
})
moreOpenCloudBtn?.addEventListener('click', () => {
  openRegistryView()
})

// Boot directly to Browse Catalog: hydrate local/cached first batch (30 items) cleanly without fetching all 792 at once
try {
  const cachedFallback = window.localStorage.getItem(LOCAL_CACHE_KEY)
  if (cachedFallback) {
    registry.hydrateFromPersisted(JSON.parse(cachedFallback) as Partial<PersistedRegistryState>)
  }
} catch {
  // ignore
}
void registry.ensureInitialBatch(persistChunkBoth).then(() => {
  syncRegistryInputsFromConfig()
  renderGrid()
})
renderFilters()
renderUnsupportedList()
renderGrid()
updateEnvironmentBadge()
if (state.activeId) {
  renderDetailView()
} else {
  insertCta.disabled = true
}
parent.postMessage({ pluginMessage: { type: 'ready' } }, '*')
