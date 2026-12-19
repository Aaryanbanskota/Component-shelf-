import { generateAgentDesignSpec } from '../websiteCapture/agentSpec'
import { CAPTURE_FORMAT, CaptureImportProgress, CaptureImportReport, SiteCapturePayload } from '../websiteCapture/types'
import { ParsedCaptureOutcome, parseWebsiteCapture } from '../websiteCapture/parseCapture'

export interface WebsiteCaptureController {
  open(): void
  close(): void
  handlePluginMessage(msg: {
    type: string
    progress?: CaptureImportProgress
    report?: CaptureImportReport
    error?: boolean
    message?: string
  }): void
  updateEnv(simulated: boolean): void
}

const SAMPLE_CAPTURE: SiteCapturePayload = {
  format: CAPTURE_FORMAT,
  version: 2,
  source: {
    url: 'https://example.com/',
    origin: 'https://example.com',
    title: 'Sample SaaS Capture',
    capturedAt: new Date().toISOString(),
  },
  canvas: { width: 1200, height: 760, devicePixelRatio: 1, unit: 'px' },
  metadata: { captureMode: 'viewport', elementCount: 9, scannerVersion: '1.0.0' },
  document: {
    id: 'document-root',
    type: 'container',
    tag: 'body',
    name: 'Page',
    bounds: { x: 0, y: 0, width: 1200, height: 760 },
    style: { backgroundColor: '#ffffff' },
    children: [
      {
        id: 'navbar',
        type: 'container',
        tag: 'header',
        name: 'Top Navigation',
        bounds: { x: 0, y: 0, width: 1200, height: 68 },
        style: {
          display: 'flex',
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: [16, 40, 16, 40],
          backgroundColor: '#fafafa',
          borderColor: '#e4e4e7',
          borderWidth: 1,
        },
        children: [
          {
            id: 'brand-logo',
            type: 'svg',
            tag: 'svg',
            name: 'Brand Mark',
            bounds: { x: 40, y: 20, width: 28, height: 28 },
            asset: {
              kind: 'svg',
              markup: '<svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="28" height="28" rx="7" fill="#09090b"/><path d="M9 14h10M14 9v10" stroke="#ffffff" stroke-width="2" stroke-linecap="round"/></svg>',
            },
          },
          {
            id: 'nav-cta',
            type: 'container',
            tag: 'button',
            name: 'Get Started CTA',
            bounds: { x: 1030, y: 16, width: 130, height: 36 },
            style: {
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'center',
              alignItems: 'center',
              padding: [8, 16, 8, 16],
              backgroundColor: '#09090b',
              borderRadius: '8px',
            },
            children: [
              {
                id: 'nav-cta-txt',
                type: 'text',
                tag: 'span',
                name: 'Get Started',
                bounds: { x: 16, y: 8, width: 98, height: 20 },
                text: 'Get Started',
                style: { color: '#ffffff', fontSize: 13, fontWeight: 600, fontFamily: 'Inter' },
              },
            ],
          },
        ],
      },
      {
        id: 'hero-sec',
        type: 'container',
        tag: 'section',
        name: 'Hero Section',
        bounds: { x: 80, y: 116, width: 1040, height: 260 },
        style: {
          display: 'flex',
          flexDirection: 'column',
          gap: 16,
          padding: [40, 40, 40, 40],
          backgroundColor: '#f4f4f5',
          borderRadius: '16px',
          borderColor: '#e4e4e7',
          borderWidth: 1,
        },
        children: [
          {
            id: 'hero-h1',
            type: 'text',
            tag: 'h1',
            name: 'Hero Headline',
            bounds: { x: 40, y: 40, width: 760, height: 48 },
            text: 'Ship responsive pages straight to editable Figma layers',
            style: { color: '#09090b', fontSize: 32, fontWeight: 700, fontFamily: 'Inter', lineHeight: 40 },
          },
          {
            id: 'hero-sub',
            type: 'text',
            tag: 'p',
            name: 'Hero Subtitle',
            bounds: { x: 40, y: 104, width: 640, height: 48 },
            text: 'Captured text stays editable text, flex containers map cleanly to Auto Layout, and assets stay independent.',
            style: { color: '#52525b', fontSize: 16, fontWeight: 400, fontFamily: 'Inter', lineHeight: 24 },
          },
        ],
      },
    ],
  },
}

export function initWebsiteCaptureUI(opts: {
  onOpen: () => void
  onClose: () => void
}): WebsiteCaptureController {
  const view = document.getElementById('capture-view')!
  const backBtn = document.getElementById('capture-back-btn')!
  const cancelBtn = document.getElementById('capture-cancel-btn')!
  const dropzone = document.getElementById('capture-dropzone')!
  const fileBtn = document.getElementById('capture-file-btn')
  const pasteBtn = document.getElementById('capture-paste-btn')
  const fileInput = document.getElementById('capture-file-input') as HTMLInputElement
  const sampleBtn = document.getElementById('capture-sample-btn')!
  const clearBtn = document.getElementById('capture-clear-btn')!
  const eraseTopBtn = document.getElementById('capture-erase-top-btn')
  const eraseFooterBtn = document.getElementById('capture-erase-footer-btn')
  const memBanner = document.getElementById('capture-memory-pill')
  const memText = document.getElementById('capture-memory-text')
  const memClear = document.getElementById('capture-memory-clear')
  const textarea = document.getElementById('capture-json-input') as HTMLTextAreaElement
  const validateBtn = document.getElementById('capture-validate-btn')!
  const errorsBox = document.getElementById('capture-errors')!
  const previewCard = document.getElementById('capture-preview-card')!
  const sourceTitle = document.getElementById('cap-src-title')!
  const sourceUrl = document.getElementById('cap-src-url')!
  const statsRow = document.getElementById('cap-stats-row')!
  const dprWrap = document.getElementById('cap-dpr-wrap')!
  const dprCheck = document.getElementById('capture-normalize-dpr') as HTMLInputElement
  const dprLabel = document.getElementById('cap-dpr-label')!
  const outlineList = document.getElementById('cap-outline-list')!
  const copySpecBtn = document.getElementById('capture-copy-spec-btn')
  const dlSpecBtn = document.getElementById('capture-dl-spec-btn')
  const guideToggleBtn = document.getElementById('capture-guide-toggle')
  const guideCard = document.getElementById('capture-guide-card')
  const copySetupBtn = document.getElementById('capture-copy-setup-btn')
  const SETUP_URL = 'https://aaryanbanskota.github.io/Component-shelf-/'
  const warningsBox = document.getElementById('cap-warnings')!
  const progressWrap = document.getElementById('capture-progress-wrap')!
  const progressBar = document.getElementById('capture-progress-fill')!
  const progressText = document.getElementById('capture-progress-text')!
  const reportCard = document.getElementById('capture-report-card')!
  const statusLbl = document.getElementById('capture-status-label')!
  const importBtn = document.getElementById('capture-import-btn') as HTMLButtonElement
  const heroImportBtn = document.getElementById('capture-hero-import-btn') as HTMLButtonElement | null

  const LARGE_TEXT_DOM_LIMIT = 48 * 1024
  let memoryRawJson: string | null = null
  let currentOutcome: ParsedCaptureOutcome | null = null
  let importing = false
  let simulatedEnv = false

  function syncGuideVisibility(hidden: boolean): void {
    if (guideCard) guideCard.style.display = hidden ? 'none' : 'flex'
    if (guideToggleBtn) {
      guideToggleBtn.classList.toggle('active', !hidden)
      guideToggleBtn.setAttribute('aria-expanded', hidden ? 'false' : 'true')
    }
  }

  // Collapsed by default — opens cleanly only when user clicks "See Guide"
  syncGuideVisibility(true)

  guideToggleBtn?.addEventListener('click', () => {
    const isHidden = guideCard?.style.display === 'none'
    syncGuideVisibility(!isHidden)
  })

  copySetupBtn?.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(SETUP_URL)
      statusLbl.textContent = 'Copied setup page link — open it in your browser'
    } catch {
      statusLbl.textContent = SETUP_URL
    }
  })

  function formatBytes(chars: number): string {
    if (chars < 1024) return `${chars} B`
    if (chars < 1024 * 1024) return `${(chars / 1024).toFixed(1)} KB`
    return `${(chars / (1024 * 1024)).toFixed(2)} MB`
  }

  const DEFAULT_PLACEHOLDER = 'Paste copied JSON here (large captures bypass DOM rendering automatically to prevent hangs)...'

  function setInputSource(rawText: string): void {
    if (!rawText) {
      memoryRawJson = null
      textarea.readOnly = false
      textarea.value = ''
      textarea.placeholder = DEFAULT_PLACEHOLDER
      if (memBanner) memBanner.style.display = 'none'
      renderValidation('')
      return
    }
    if (rawText.length > LARGE_TEXT_DOM_LIMIT) {
      // Hold multi-megabyte JSON cleanly in JS memory; keep <textarea> empty & writable for zero-lag replacement!
      memoryRawJson = rawText
      textarea.readOnly = false
      textarea.value = ''
      textarea.placeholder = `Fast memory buffer active (${formatBytes(rawText.length)} loaded). Paste new JSON here or click Erase to reset.`
      if (memBanner && memText) {
        memText.textContent = `Fast memory buffer active (${formatBytes(rawText.length)})`
        memBanner.style.display = 'flex'
      }
      statusLbl.textContent = `Validating ${formatBytes(rawText.length)}…`
      window.setTimeout(() => renderValidation(rawText), 16)
    } else {
      memoryRawJson = null
      textarea.readOnly = false
      textarea.value = rawText
      textarea.placeholder = DEFAULT_PLACEHOLDER
      if (memBanner) memBanner.style.display = 'none'
      renderValidation(rawText)
    }
  }

  function syncImportButton(): void {
    const canImport = Boolean(currentOutcome?.validation.valid && currentOutcome.payload && !importing)
    importBtn.disabled = !canImport
    if (heroImportBtn) heroImportBtn.disabled = !canImport
    const label = importing ? 'Importing…' : simulatedEnv ? 'Import to Canvas' : 'Import to Figma'
    importBtn.textContent = label
    if (heroImportBtn) {
      const span = heroImportBtn.querySelector('span')
      if (span) span.textContent = label
      else heroImportBtn.textContent = label
    }
  }

  function renderValidation(rawText: string): void {
    reportCard.style.display = 'none'
    if (!rawText.trim()) {
      currentOutcome = null
      errorsBox.style.display = 'none'
      previewCard.style.display = 'none'
      statusLbl.textContent = 'Drop or paste JSON'
      syncImportButton()
      return
    }

    const res = parseWebsiteCapture(rawText)
    currentOutcome = res

    if (!res.validation.valid || !res.payload) {
      previewCard.style.display = 'none'
      errorsBox.style.display = 'block'
      errorsBox.innerHTML = ''
      const heading = document.createElement('strong')
      heading.textContent = 'Validation failed:'
      errorsBox.appendChild(heading)
      res.validation.errors.forEach((err) => {
        const line = document.createElement('div')
        line.textContent = `• ${err}`
        errorsBox.appendChild(line)
      })
      statusLbl.textContent = `${res.validation.errors.length} validation error(s)`
      syncImportButton()
      return
    }

    errorsBox.style.display = 'none'
    previewCard.style.display = 'flex'
    const { payload, validation } = res
    sourceTitle.textContent = payload.source.title || 'Captured Website'
    sourceUrl.textContent = payload.source.url || 'No URL provided'

    const dpr = payload.canvas.devicePixelRatio || 1
    if (payload.version >= 2 && dpr > 1) {
      dprWrap.style.display = 'flex'
      dprLabel.textContent = `Normalize retina ${dpr}× scale (${Math.round(payload.canvas.width)}px → ${Math.round(payload.canvas.width / dpr)}px CSS px)`
    } else {
      dprWrap.style.display = 'none'
    }

    statsRow.innerHTML = ''
    const statBadges = [
      `v${payload.version}`,
      `${validation.stats.nodeCount} nodes`,
      `${validation.stats.containerCount} frames`,
      `${validation.stats.textCount} text`,
      `${validation.stats.imageCount} imgs`,
      `${validation.stats.svgCount} svgs`,
      `${Math.round(payload.canvas.width)}×${Math.round(payload.canvas.height)}`,
    ]
    if (validation.stats.embeddedAssetCount > 0) {
      statBadges.push(`${validation.stats.embeddedAssetCount} embedded`)
    }
    if (payload.metadata?.scrollAreas) {
      statBadges.push(`${payload.metadata.scrollAreas} scroll areas`)
    }
    if (payload.metadata?.virtualRowsRecovered) {
      statBadges.push(`+${payload.metadata.virtualRowsRecovered} virtual rows`)
    }
    statBadges.forEach((txt) => {
      const pill = document.createElement('span')
      pill.className = 'pill'
      pill.textContent = txt
      statsRow.appendChild(pill)
    })

    outlineList.innerHTML = ''
    validation.outline.forEach((item) => {
      const row = document.createElement('div')
      row.className = 'cap-outline-row'
      row.style.paddingLeft = `${item.depth * 12 + 4}px`
      const tag = document.createElement('span')
      tag.className = 'cap-type-tag'
      tag.textContent = item.type
      const nm = document.createElement('span')
      nm.className = 'cap-node-name'
      nm.textContent = item.name
      const dim = document.createElement('span')
      dim.className = 'cap-node-dim'
      dim.textContent = item.dimensions
      row.appendChild(tag)
      row.appendChild(nm)
      row.appendChild(dim)
      outlineList.appendChild(row)
    })

    if (validation.warnings.length > 0) {
      warningsBox.style.display = 'block'
      warningsBox.innerHTML = ''
      validation.warnings.slice(0, 8).forEach((w) => {
        const d = document.createElement('div')
        d.textContent = `⚠ ${w}`
        warningsBox.appendChild(d)
      })
    } else {
      warningsBox.style.display = 'none'
    }

    statusLbl.textContent = `Ready · ${validation.stats.nodeCount} layers validated`
    syncImportButton()
  }

  async function readFileObject(file: File): Promise<void> {
    try {
      statusLbl.textContent = `Reading ${file.name}…`
      const text = await file.text()
      setInputSource(text)
    } catch (err) {
      errorsBox.style.display = 'block'
      errorsBox.textContent = err instanceof Error ? err.message : 'Could not read selected file.'
    }
  }

  backBtn.addEventListener('click', close)
  cancelBtn.addEventListener('click', close)

  fileBtn?.addEventListener('click', () => fileInput.click())
  dropzone.addEventListener('click', () => fileInput.click())
  dropzone.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      fileInput.click()
    }
  })
  fileInput.addEventListener('change', () => {
    const file = fileInput.files?.[0]
    fileInput.value = ''
    if (file) void readFileObject(file)
  })

  dropzone.addEventListener('dragover', (e) => {
    e.preventDefault()
    dropzone.classList.add('drag-over')
  })
  dropzone.addEventListener('dragleave', () => {
    dropzone.classList.remove('drag-over')
  })
  dropzone.addEventListener('drop', (e) => {
    e.preventDefault()
    dropzone.classList.remove('drag-over')
    const file = e.dataTransfer?.files?.[0]
    if (file) void readFileObject(file)
  })

  sampleBtn.addEventListener('click', () => {
    const txt = JSON.stringify(SAMPLE_CAPTURE, null, 2)
    setInputSource(txt)
  })

  function eraseAndFocus(): void {
    setInputSource('')
    textarea.focus()
    statusLbl.textContent = 'Erased — ready to paste new capture JSON'
  }

  clearBtn.addEventListener('click', eraseAndFocus)
  memClear?.addEventListener('click', eraseAndFocus)
  eraseTopBtn?.addEventListener('click', eraseAndFocus)
  eraseFooterBtn?.addEventListener('click', eraseAndFocus)

  pasteBtn?.addEventListener('click', async () => {
    try {
      const txt = await navigator.clipboard.readText()
      if (!txt || !txt.trim()) {
        statusLbl.textContent = 'Clipboard is empty'
        return
      }
      setInputSource(txt)
    } catch {
      textarea.focus()
      statusLbl.textContent = 'Press Ctrl+V / Cmd+V inside the box below to paste'
    }
  })

  // Intercept any paste (even on top of existing memory buffer) for instant replacement
  textarea.addEventListener('paste', (e) => {
    const pasted = e.clipboardData?.getData('text/plain')
    if (pasted !== undefined) {
      e.preventDefault()
      setInputSource(pasted)
    }
  })

  // Pressing Backspace/Delete while a memory buffer is loaded immediately erases it
  textarea.addEventListener('keydown', (e) => {
    if (memoryRawJson !== null && (e.key === 'Backspace' || e.key === 'Delete')) {
      e.preventDefault()
      eraseAndFocus()
    }
  })

  validateBtn.addEventListener('click', () => {
    renderValidation(memoryRawJson ?? textarea.value)
  })

  copySpecBtn?.addEventListener('click', async () => {
    if (!currentOutcome?.validation.valid || !currentOutcome.payload) return
    const md = generateAgentDesignSpec(currentOutcome.payload)
    try {
      await navigator.clipboard.writeText(md)
      statusLbl.textContent = `Copied AI Design Spec (${formatBytes(md.length)}) — paste into any AI coding agent`
    } catch {
      const blob = new Blob([md], { type: 'text/markdown' })
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `design-spec-${Date.now()}.md`
      document.body.appendChild(a)
      a.click()
      a.remove()
      window.setTimeout(() => URL.revokeObjectURL(url), 4000)
      statusLbl.textContent = 'Downloaded AI Design Spec (.md)'
    }
  })

  dlSpecBtn?.addEventListener('click', () => {
    if (!currentOutcome?.validation.valid || !currentOutcome.payload) return
    const md = generateAgentDesignSpec(currentOutcome.payload)
    const slug = (currentOutcome.payload.source.title || 'website')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '')
      .slice(0, 40) || 'website'
    const blob = new Blob([md], { type: 'text/markdown' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `${slug}-agent-design-spec.md`
    document.body.appendChild(a)
    a.click()
    a.remove()
    window.setTimeout(() => URL.revokeObjectURL(url), 4000)
    statusLbl.textContent = `Downloaded ${slug}-agent-design-spec.md (${formatBytes(md.length)})`
  })

  let debounceTimer: number | null = null
  textarea.addEventListener('input', () => {
    if (memoryRawJson !== null && textarea.value.length > 0) {
      memoryRawJson = null
      if (memBanner) memBanner.style.display = 'none'
    }
    if (debounceTimer) window.clearTimeout(debounceTimer)
    debounceTimer = window.setTimeout(() => {
      renderValidation(textarea.value)
    }, 250)
  })

  importBtn.addEventListener('click', () => {
    if (!currentOutcome?.validation.valid || !currentOutcome.payload || importing) return
    importing = true
    progressWrap.style.display = 'flex'
    progressBar.style.width = '5%'
    progressText.textContent = 'Starting capture import…'
    reportCard.style.display = 'none'
    statusLbl.textContent = 'Importing capture…'
    syncImportButton()

    parent.postMessage(
      {
        pluginMessage: {
          type: 'import-website-capture',
          payload: currentOutcome.payload,
          options: { normalizeDpr: dprCheck ? dprCheck.checked : true },
        },
      },
      '*'
    )
  })

  heroImportBtn?.addEventListener('click', () => {
    if (!importBtn.disabled) importBtn.click()
  })

  function open(): void {
    document.getElementById('registry-view')?.classList.remove('open')
    document.getElementById('registry-btn')?.classList.remove('active')
    document.getElementById('unsupported-view')?.classList.remove('open')
    document.getElementById('unsupported-btn')?.classList.remove('active')
    view.classList.add('open')
    opts.onOpen()
    syncImportButton()
  }

  function close(): void {
    view.classList.remove('open')
    opts.onClose()
  }

  return {
    open,
    close,
    updateEnv(simulated: boolean) {
      simulatedEnv = simulated
      syncImportButton()
    },
    handlePluginMessage(msg) {
      if (msg.type === 'capture-progress' && msg.progress) {
        progressWrap.style.display = 'flex'
        progressBar.style.width = `${Math.max(5, Math.min(100, msg.progress.percent))}%`
        progressText.textContent = `${msg.progress.percent}% · ${msg.progress.detail}`
        return
      }
      if (msg.type === 'capture-done') {
        importing = false
        syncImportButton()
        if (msg.error || !msg.report) {
          progressWrap.style.display = 'none'
          errorsBox.style.display = 'block'
          errorsBox.textContent = msg.message || 'Website capture import failed.'
          statusLbl.textContent = 'Import failed'
          return
        }
        progressBar.style.width = '100%'
        progressText.textContent = '100% · Imported and selected on canvas'
        const rep = msg.report
        statusLbl.textContent = `Imported "${rep.rootName}"`

        reportCard.style.display = 'flex'
        reportCard.innerHTML = ''
        const title = document.createElement('strong')
        title.textContent = `✓ Imported "${rep.rootName}"`
        reportCard.appendChild(title)

        const summary = document.createElement('div')
        summary.style.color = 'var(--muted)'
        summary.textContent = `${rep.importedLayers} layers · ${rep.importedImages} images · ${rep.importedSvgs} SVGs · ${rep.skippedNodes} skipped`
        reportCard.appendChild(summary)

        if (rep.warnings.length > 0) {
          const warnWrap = document.createElement('div')
          warnWrap.style.color = '#d97706'
          warnWrap.textContent = `Warnings (${rep.warnings.length}): ${rep.warnings.slice(0, 4).join(' | ')}`
          reportCard.appendChild(warnWrap)
        }
      }
    },
  }
}
