(() => {
  'use strict'

  const LATEST_SCANNER_VERSION = '2.1.0'
  const REPO_RAW_SCRIPT_URL =
    'https://raw.githubusercontent.com/Aaryanbanskota/Component-shelf-/main/scripts/component-shelf-capture.user.js'

  const SCRIPT_INSTALL_URL =
    location.protocol.startsWith('http') && location.hostname.endsWith('github.io')
      ? REPO_RAW_SCRIPT_URL
      : location.hostname === 'localhost' || location.hostname === '127.0.0.1' || location.pathname === '/setup'
        ? './scripts/component-shelf-capture.user.js'
        : REPO_RAW_SCRIPT_URL

  const BROWSER_STORES = {
    chrome: {
      name: 'Chrome',
      storeName: 'Chrome Web Store',
      url: 'https://chromewebstore.google.com/detail/tampermonkey/dhdgffkkebhmkfjojejmpbldmpobfkfo',
      tip: 'Chrome / Brave / Arc / Opera tip: after adding Tampermonkey, open chrome://extensions -> Tampermonkey -> Details and ensure "Allow User Scripts" is enabled.',
    },
    edge: {
      name: 'Microsoft Edge',
      storeName: 'Microsoft Edge Add-ons',
      url: 'https://microsoftedge.microsoft.com/addons/detail/tampermonkey/iikmkjmpaadaobahmlepeloendndfphd',
      tip: 'Edge tip: pin Tampermonkey to your toolbar and ensure "Allow User Scripts" is enabled under edge://extensions if prompted.',
    },
    firefox: {
      name: 'Firefox',
      storeName: 'Firefox Add-ons',
      url: 'https://addons.mozilla.org/firefox/addon/tampermonkey/',
      tip: 'Firefox tip: click "Add to Firefox", confirm permissions, and Tampermonkey will intercept .user.js links immediately.',
    },
    safari: {
      name: 'Safari / Other',
      storeName: 'tampermonkey.net',
      url: 'https://www.tampermonkey.net/',
      tip: 'Other browsers: download Tampermonkey (or Userscripts for Safari) from tampermonkey.net, then click "Install script" again.',
    },
  }

  function detectBrowserInfo() {
    const ua = navigator.userAgent || ''
    const brands = Array.isArray(navigator.userAgentData?.brands)
      ? navigator.userAgentData.brands.map((b) => String(b.brand || '')).join(' ')
      : ''

    if (/Edg\//i.test(ua) || /Microsoft Edge/i.test(brands)) {
      return { tabKey: 'edge', displayName: 'Microsoft Edge' }
    }
    if (/Firefox\//i.test(ua)) {
      return { tabKey: 'firefox', displayName: 'Firefox' }
    }
    if (/OPR\//i.test(ua) || /Opera/i.test(brands)) {
      return { tabKey: 'chrome', displayName: 'Opera' }
    }
    if (/Vivaldi/i.test(ua)) {
      return { tabKey: 'chrome', displayName: 'Vivaldi' }
    }
    if (/Brave/i.test(brands)) {
      return { tabKey: 'chrome', displayName: 'Brave' }
    }
    if (/Safari\//i.test(ua) && !/Chrome|Chromium|Edg\//i.test(ua)) {
      return { tabKey: 'safari', displayName: 'Safari' }
    }
    if (/Chrome|Chromium|CriOS/i.test(ua) || /Google Chrome|Chromium/i.test(brands)) {
      return { tabKey: 'chrome', displayName: 'Chrome' }
    }
    return { tabKey: 'safari', displayName: 'Web Browser' }
  }

  const $ = (id) => document.getElementById(id)

  // ───────────────── Preloader Screen ─────────────────
  const preloader = $('preloader')
  const preloaderFill = $('preloader-fill')

  function runPreloader() {
    if (!preloader) {
      document.body.classList.remove('is-loading')
      return
    }
    const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) {
      preloader.classList.add('is-done')
      document.body.classList.remove('is-loading')
      return
    }

    let pct = 0
    let pageLoaded = document.readyState === 'complete'
    window.addEventListener('load', () => { pageLoaded = true }, { once: true })

    const started = performance.now()
    const tick = (now) => {
      const elapsed = now - started
      const cap = pageLoaded ? 100 : 88
      const target = Math.min(cap, Math.round((elapsed / 800) * 100))
      pct = Math.max(pct, target)

      if (preloaderFill) preloaderFill.style.width = `${pct}%`

      if (pct >= 100 && pageLoaded) {
        window.setTimeout(() => {
          preloader.classList.add('is-done')
          document.body.classList.remove('is-loading')
          window.setTimeout(() => {
            preloader.style.display = 'none'
          }, 760)
        }, 120)
        return
      }
      requestAnimationFrame(tick)
    }
    requestAnimationFrame(tick)
  }

  // ───────────────── Horizontal + Vertical Reversible Scroll Engine ─────────────────
  const topbar = $('topbar')
  const heroTrack = $('hero')
  const heroImg = $('hero-bg-img')
  const showcaseTrack = $('showcase')
  const mascotDiagram = $('mascot-diagram')
  const diagramLogo = $('diagram-logo')
  const calloutNodes = [1, 2, 3, 4].map((idx) => ({
    box: $(`g-box-${idx}`),
    line: $(`c-line-${idx}`),
    dot: $(`c-dot-${idx}`),
    label: $(`c-label-${idx}`),
  }))

  const reviewsTrack = $('testimonials')
  const reviewsStage = $('reviews-stage')

  const processTrack = $('workflow')
  const processHTrack = $('process-h-track')
  const stepPills = Array.from(document.querySelectorAll('[data-pstep]'))

  const setupTrack = $('setup-steps')
  const setupHTrack = $('setup-h-track')
  const setupPills = Array.from(document.querySelectorAll('[data-sstep]'))

  function clamp01(v) { return Math.max(0, Math.min(1, v)) }
  function seg(p, a, b) { return clamp01((p - a) / Math.max(0.001, b - a)) }
  function smoothstep(t) { const x = clamp01(t); return x * x * (3 - 2 * x) }
  function navHeight() { return topbar ? topbar.offsetHeight : 64 }

  function trackProgress(el) {
    if (!el) return 0
    const rect = el.getBoundingClientRect()
    const navH = navHeight()
    const total = Math.max(1, el.offsetHeight - window.innerHeight)
    return clamp01((-rect.top + navH) / total)
  }

  // Click step pill -> smoothly scroll vertical page to that slide's horizontal plateau
  function scrollToSectionFraction(sectionEl, fraction) {
    if (!sectionEl) return
    const docTop = window.scrollY + sectionEl.getBoundingClientRect().top - navHeight()
    const span = Math.max(1, sectionEl.offsetHeight - window.innerHeight)
    window.scrollTo({ top: Math.max(0, Math.round(docTop + span * fraction)), behavior: 'smooth' })
  }

  stepPills.forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.pstep) || 0
      const targets = [0.04, 0.50, 0.94]
      scrollToSectionFraction(processTrack, targets[idx] ?? 0)
    })
  })

  setupPills.forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.sstep) || 0
      const targets = [0.04, 0.92]
      scrollToSectionFraction(setupTrack, targets[idx] ?? 0)
    })
  })

  const CALLOUT_WINDOWS = [
    [0.06, 0.28],
    [0.28, 0.50],
    [0.50, 0.72],
    [0.72, 0.94],
  ]

  function onScrollFrame() {
    const navH = navHeight()

    // 1) Hero zoomed framing
    if (heroTrack && heroImg) {
      const pHero = trackProgress(heroTrack)
      heroImg.style.setProperty('--hero-zoom', (1 + pHero * 0.05).toFixed(4))
    }

    // 2) Showcase Mascot Section (Strictly reversible 1->2->3->4 forward & backward)
    if (showcaseTrack && mascotDiagram) {
      const rect = showcaseTrack.getBoundingClientRect()
      const stickySpan = Math.max(1, showcaseTrack.offsetHeight - window.innerHeight)
      const pShow = clamp01((navH - rect.top) / stickySpan)

      if (diagramLogo) {
        const enterRatio = clamp01((window.innerHeight * 0.9 - rect.top) / (window.innerHeight * 0.45))
        diagramLogo.style.opacity = enterRatio.toFixed(3)
        diagramLogo.style.transform = `scale(${(0.86 + enterRatio * 0.14).toFixed(3)})`
      }

      let activeStages = 0
      CALLOUT_WINDOWS.forEach(([start, end], i) => {
        const local = seg(pShow, start, end)
        if (local > 0.05) activeStages = i + 1

        const node = calloutNodes[i]
        const boxT = seg(local, 0.0, 0.35)
        const lineT = seg(local, 0.28, 0.75)
        const dotT = seg(local, 0.68, 0.86)
        const lblT = seg(local, 0.76, 1.0)

        if (node.box) {
          node.box.style.opacity = boxT.toFixed(3)
          node.box.style.transform = `scale(${(0.5 + 0.5 * boxT).toFixed(3)})`
        }
        if (node.line) {
          node.line.style.strokeDashoffset = (100 * (1 - lineT)).toFixed(2)
        }
        if (node.dot) {
          node.dot.style.opacity = dotT.toFixed(3)
          node.dot.style.transform = `scale(${(0.2 + 0.8 * dotT).toFixed(3)})`
        }
        if (node.label) {
          node.label.style.opacity = lblT.toFixed(3)
          node.label.style.transform = `translate3d(0, ${(12 * (1 - lblT)).toFixed(2)}px, 0)`
        }
      })
      mascotDiagram.setAttribute('data-stage', String(activeStages))
    }

    // 3) Reviews Stage: "What people say" locks first, cards rise afterwards
    if (reviewsTrack && reviewsStage) {
      const rect = reviewsTrack.getBoundingClientRect()
      const lockedScroll = Math.max(0, navH - rect.top)
      const travelDist = Math.max(1, reviewsTrack.offsetHeight - window.innerHeight)
      const pRev = clamp01(lockedScroll / travelDist)
      reviewsStage.style.setProperty('--rev-p', pRev.toFixed(4))
    }

    // 4) Black "From a site to Design" HORIZONTAL PAN (Step 01 -> 02 -> 03 across 300% track)
    if (processTrack && processHTrack) {
      const pProc = trackProgress(processTrack)
      // Dwell on 01 [0..0.10], glide horizontally to 02 [0.10..0.36], generous dwell [0.36..0.62],
      // glide horizontally to 03 [0.62..0.88], dwell [0.88..1.0] before vertical exit!
      const h1 = smoothstep(seg(pProc, 0.10, 0.36))
      const h2 = smoothstep(seg(pProc, 0.62, 0.88))
      const translatePct = ((h1 + h2) * 33.333333).toFixed(4)
      processHTrack.style.transform = `translate3d(-${translatePct}%, 0, 0)`

      const activeIdx = h2 > 0.5 ? 2 : h1 > 0.5 ? 1 : 0
      stepPills.forEach((btn, idx) => btn.classList.toggle('active', idx === activeIdx))
    }

    // 5) White "Setup" HORIZONTAL PAN (Step 01 -> 02 across 200% track) before resuming vertical scroll!
    if (setupTrack && setupHTrack) {
      const pSetup = trackProgress(setupTrack)
      // Dwell on 01 [0..0.18], glide horizontally [0.18..0.82] into 02, dwell [0.82..1.0] -> vertical exit!
      const hSetup = smoothstep(seg(pSetup, 0.18, 0.82))
      const translatePct = (hSetup * 50).toFixed(4)
      setupHTrack.style.transform = `translate3d(-${translatePct}%, 0, 0)`

      const setupIdx = hSetup > 0.5 ? 1 : 0
      setupPills.forEach((btn, idx) => btn.classList.toggle('active', idx === setupIdx))
    }
  }

  let rafScheduled = false
  function scheduleScrollUpdate() {
    if (rafScheduled) return
    rafScheduled = true
    requestAnimationFrame(() => {
      rafScheduled = false
      onScrollFrame()
    })
  }

  window.addEventListener('scroll', scheduleScrollUpdate, { passive: true })
  window.addEventListener('resize', scheduleScrollUpdate, { passive: true })

  // ───────────────── Particle Field for Second-to-Last Action Banner ─────────────────
  const particleCanvas = $('particle-canvas')
  function initParticleCanvas() {
    if (!particleCanvas || !particleCanvas.getContext) return
    const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const ctx = particleCanvas.getContext('2d')
    let width = 0
    let height = 0
    let dots = []

    function buildDots() {
      width = particleCanvas.width = particleCanvas.offsetWidth || 960
      height = particleCanvas.height = particleCanvas.offsetHeight || 380
      dots = []
      const count = 160
      for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2
        const radius = 0.08 + Math.random() * 0.72
        dots.push({
          angle,
          radius,
          speed: 0.0008 + Math.random() * 0.0018,
          len: 3 + Math.random() * 7,
          alpha: 0.25 + Math.random() * 0.65,
        })
      }
    }

    function drawFrame() {
      ctx.clearRect(0, 0, width, height)
      const cx = width * 0.36
      const cy = height * 0.48
      const maxR = Math.max(width, height) * 0.65
      for (const d of dots) {
        if (!reduced) d.radius += d.speed
        if (d.radius > 0.92) d.radius = 0.06
        const r = d.radius * maxR
        const x1 = cx + Math.cos(d.angle) * r
        const y1 = cy + Math.sin(d.angle) * r
        const x2 = cx + Math.cos(d.angle) * (r + d.len)
        const y2 = cy + Math.sin(d.angle) * (r + d.len)
        ctx.strokeStyle = `rgba(96, 165, 250, ${d.alpha * (0.3 + d.radius * 0.7)})`
        ctx.lineWidth = 2
        ctx.lineCap = 'round'
        ctx.beginPath()
        ctx.moveTo(x1, y1)
        ctx.lineTo(x2, y2)
        ctx.stroke()
      }
      if (!reduced) requestAnimationFrame(drawFrame)
    }

    buildDots()
    window.addEventListener('resize', buildDots, { passive: true })
    drawFrame()
  }

  // ───────────────── Automatic Browser Detection & Scanner Installer ─────────────────
  const statusBanner = $('status-banner')
  const statusText = $('status-text')
  const detectedBrowserName = $('detected-browser-name')
  const step1BrowserBadge = $('step1-browser-badge')
  const step1AutoTag = $('step1-auto-tag')
  const smartInstallBtn = $('smart-install-btn')
  const smartInstallLabel = $('smart-install-label')

  const storeInstallBtn = $('store-install-btn')
  const storeInstallLabel = $('store-install-label')
  const browserTip = $('browser-tip')
  const installScriptBtn = $('install-script-btn')
  const copyScriptUrlBtn = $('copy-script-url-btn')
  const copyRawCodeBtn = $('copy-raw-code-btn')
  const scriptFeedback = $('script-feedback')

  const noTmDrawer = $('no-tm-drawer')
  const assistTmLink = $('assist-tm-link')
  const assistRetryBtn = $('assist-retry-btn')
  const assistCopyUrlBtn = $('assist-copy-url-btn')
  const assistCloseBtn = $('assist-close-btn')

  const installedDrawer = $('installed-drawer')
  const installedVersionTag = $('installed-version-tag')
  const triggerDemoScanBtn = $('trigger-demo-scan-btn')

  const detected = detectBrowserInfo()
  let selectedBrowser = detected.tabKey
  let detectedDisplay = detected.displayName
  let scriptInstalled = false
  let installedVersion = LATEST_SCANNER_VERSION

  function applyBrowserChoice(key, customDisplayName) {
    selectedBrowser = BROWSER_STORES[key] ? key : 'chrome'
    const info = BROWSER_STORES[selectedBrowser]
    const labelName = customDisplayName || info.name

    document.querySelectorAll('.b-tab').forEach((btn) => {
      const active = btn.dataset.browser === selectedBrowser
      btn.classList.toggle('active', active)
      btn.setAttribute('aria-selected', active ? 'true' : 'false')
    })

    if (detectedBrowserName) detectedBrowserName.textContent = labelName
    if (step1BrowserBadge) step1BrowserBadge.textContent = labelName
    if (step1AutoTag) {
      step1AutoTag.textContent =
        customDisplayName ? `Auto-detected: ${labelName} ✓` : `Selected: ${labelName}`
    }
    if (storeInstallBtn) storeInstallBtn.href = info.url
    if (storeInstallLabel) storeInstallLabel.textContent = `Add Tampermonkey for ${labelName} ↗`
    if (assistTmLink) {
      assistTmLink.href = info.url
      assistTmLink.textContent = `Install Tampermonkey for ${labelName} ↗`
    }
    if (browserTip) browserTip.textContent = info.tip
  }

  // Upgrade Brave asynchronously if running in Brave Chromium
  if (navigator.brave && typeof navigator.brave.isBrave === 'function') {
    navigator.brave
      .isBrave()
      .then((isBrave) => {
        if (isBrave && selectedBrowser === 'chrome') {
          detectedDisplay = 'Brave'
          applyBrowserChoice('chrome', 'Brave')
        }
      })
      .catch(() => {})
  }

  function markInstalled(version) {
    scriptInstalled = true
    installedVersion = version || '1.0.0'
    const needsUpdate = installedVersion !== LATEST_SCANNER_VERSION

    if (statusBanner) {
      statusBanner.classList.remove('status-checking', 'status-needs-setup')
      statusBanner.classList.add('status-installed')
    }
    if (statusText) {
      statusText.textContent = needsUpdate
        ? `Component Shelf - Update Available (v${installedVersion} → v${LATEST_SCANNER_VERSION})`
        : `Component Shelf - Scanner Active (v${installedVersion})`
    }
    if (smartInstallLabel) {
      smartInstallLabel.textContent = needsUpdate
        ? `Update Scanner (v${LATEST_SCANNER_VERSION})`
        : 'Test Floating Scanner Here'
    }
    if (installScriptBtn) {
      installScriptBtn.textContent = needsUpdate
        ? `Update script to v${LATEST_SCANNER_VERSION} ↗`
        : 'Install / Reinstall script ↗'
    }
    if (installedVersionTag) installedVersionTag.textContent = `v${installedVersion}`
    if (installedDrawer) installedDrawer.hidden = false
    if (noTmDrawer) noTmDrawer.hidden = true
  }

  function markNeedsSetup() {
    if (scriptInstalled) return
    if (statusBanner) {
      statusBanner.classList.remove('status-checking', 'status-installed')
      statusBanner.classList.add('status-needs-setup')
    }
    if (statusText) statusText.textContent = 'Component Shelf - Scanner Setup Required'
  }

  function pingUserscript() {
    const datasetVersion = document.documentElement.dataset.csUserscriptVersion
    if (datasetVersion) {
      markInstalled(datasetVersion)
      return true
    }
    try {
      window.postMessage({ type: 'CS_USERSCRIPT_PING' }, '*')
    } catch (_) {}
    return false
  }

  window.addEventListener('message', (event) => {
    if (!event.data || typeof event.data !== 'object') return
    if (event.data.type === 'CS_USERSCRIPT_PONG') {
      markInstalled(event.data.version || '1.0.0')
    }
  })

  function getFreshInstallUrl() {
    const sep = SCRIPT_INSTALL_URL.includes('?') ? '&' : '?'
    return `${SCRIPT_INSTALL_URL}${sep}v=${encodeURIComponent(LATEST_SCANNER_VERSION)}&t=${Date.now()}`
  }

  function openScriptInstaller() {
    window.open(getFreshInstallUrl(), '_blank', 'noopener')
    if (noTmDrawer && !scriptInstalled) {
      noTmDrawer.hidden = false
      noTmDrawer.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
    }
  }

  function triggerUserscriptInstall() {
    if (scriptInstalled && installedVersion === LATEST_SCANNER_VERSION) {
      window.postMessage({ type: 'CS_OPEN_SCANNER' }, '*')
      return
    }
    openScriptInstaller()
  }

  async function copyText(text, message) {
    try {
      await navigator.clipboard.writeText(text)
      if (scriptFeedback) scriptFeedback.textContent = message
    } catch (_) {
      window.prompt('Copy to clipboard:', text)
    }
  }

  async function copyFullScriptCode() {
    if (scriptFeedback) scriptFeedback.textContent = 'Fetching script source…'
    try {
      const res = await fetch(SCRIPT_INSTALL_URL)
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      const code = await res.text()
      await copyText(code, 'Copied full .user.js code — paste in Tampermonkey Dashboard -> Utilities -> Import!')
    } catch (err) {
      if (scriptFeedback) scriptFeedback.textContent = `Could not fetch script (${err.message}). Use Copy Script URL instead.`
    }
  }

  document.querySelectorAll('.b-tab').forEach((btn) => {
    btn.addEventListener('click', () => applyBrowserChoice(btn.dataset.browser))
  })

  const reinstallLink = document.getElementById('reinstall-script-link')
  if (reinstallLink) {
    reinstallLink.setAttribute('href', getFreshInstallUrl())
    reinstallLink.addEventListener('click', (e) => {
      e.preventDefault()
      openScriptInstaller()
    })
  }

  smartInstallBtn?.addEventListener('click', triggerUserscriptInstall)
  installScriptBtn?.addEventListener('click', openScriptInstaller)
  assistRetryBtn?.addEventListener('click', openScriptInstaller)
  assistCloseBtn?.addEventListener('click', () => {
    if (noTmDrawer) noTmDrawer.hidden = true
  })

  copyScriptUrlBtn?.addEventListener('click', () =>
    copyText(REPO_RAW_SCRIPT_URL, 'Copied .user.js URL — paste into Tampermonkey -> Utilities -> Import from URL')
  )
  assistCopyUrlBtn?.addEventListener('click', () =>
    copyText(REPO_RAW_SCRIPT_URL, 'Copied .user.js URL — paste into Tampermonkey -> Utilities -> Import from URL')
  )
  copyRawCodeBtn?.addEventListener('click', copyFullScriptCode)
  triggerDemoScanBtn?.addEventListener('click', () => {
    window.postMessage({ type: 'CS_OPEN_SCANNER' }, '*')
  })

  applyBrowserChoice(selectedBrowser, detectedDisplay)
  pingUserscript()
  runPreloader()
  initParticleCanvas()
  onScrollFrame()

  window.setTimeout(() => {
    if (!pingUserscript()) markNeedsSetup()
  }, 1500)

  window.addEventListener('focus', pingUserscript)
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') pingUserscript()
  })
  window.setInterval(() => {
    if (!scriptInstalled && document.visibilityState === 'visible') pingUserscript()
  }, 1500)
})()
