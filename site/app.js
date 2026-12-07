(() => {
  'use strict'

  const REPO_RAW_SCRIPT_URL =
    'https://raw.githubusercontent.com/Aaryanbanskota/Component-shelf-/main/scripts/component-shelf-capture.user.js'

  const SCRIPT_INSTALL_URL =
    location.protocol.startsWith('http') && location.hostname.endsWith('github.io')
      ? REPO_RAW_SCRIPT_URL
      : location.pathname === '/setup'
        ? './scripts/component-shelf-capture.user.js'
        : REPO_RAW_SCRIPT_URL

  const BROWSER_STORES = {
    chrome: {
      name: 'Chrome',
      storeName: 'Chrome Web Store',
      url: 'https://chromewebstore.google.com/detail/tampermonkey/dhdgffkkebhmkfjojejmpbldmpobfkfo',
      tip: 'Chrome / Brave / Arc tip: after adding Tampermonkey, open chrome://extensions -> Tampermonkey -> Details and ensure "Allow User Scripts" is enabled.',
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

  function detectBrowserKey() {
    const ua = navigator.userAgent || ''
    if (/Edg\//i.test(ua)) return 'edge'
    if (/Firefox\//i.test(ua)) return 'firefox'
    if (/Safari\//i.test(ua) && !/Chrome|Chromium|Edg\//i.test(ua)) return 'safari'
    if (/Chrome|Chromium|CriOS|Brave/i.test(ua)) return 'chrome'
    return 'safari'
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

  // ───────────────── Reversible Scroll Choreography Engine ─────────────────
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
  const copySlides = Array.from(document.querySelectorAll('[data-pstep-copy]'))
  const visSlides = Array.from(document.querySelectorAll('[data-pstep-vis]'))
  const stepPills = Array.from(document.querySelectorAll('[data-pstep]'))

  const setupTrack = $('setup-steps')
  const setupCopySlides = Array.from(document.querySelectorAll('[data-sstep-copy]'))
  const setupVisSlides = Array.from(document.querySelectorAll('[data-sstep-vis]'))
  const setupPills = Array.from(document.querySelectorAll('[data-sstep]'))

  let manualProcessLock = null
  let manualSetupLock = null

  function clamp01(v) { return Math.max(0, Math.min(1, v)) }
  function seg(p, a, b) { return clamp01((p - a) / Math.max(0.001, b - a)) }
  function navHeight() { return topbar ? topbar.offsetHeight : 64 }

  function trackProgress(el) {
    if (!el) return 0
    const rect = el.getBoundingClientRect()
    const navH = navHeight()
    const total = Math.max(1, el.offsetHeight - window.innerHeight)
    return clamp01((-rect.top + navH) / total)
  }

  function applyStepGroup(copyEls, visEls, pillEls, activeIdx) {
    copyEls.forEach((el, idx) => {
      el.classList.toggle('is-active', idx === activeIdx)
      el.classList.toggle('is-past', idx < activeIdx)
    })
    visEls.forEach((el, idx) => {
      el.classList.toggle('is-active', idx === activeIdx)
      el.classList.toggle('is-past', idx < activeIdx)
    })
    pillEls.forEach((btn, idx) => {
      btn.classList.toggle('active', idx === activeIdx)
    })
  }

  stepPills.forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.pstep) || 0
      manualProcessLock = idx
      applyStepGroup(copySlides, visSlides, stepPills, idx)
      window.setTimeout(() => { manualProcessLock = null }, 1200)
    })
  })

  setupPills.forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.sstep) || 0
      manualSetupLock = idx
      applyStepGroup(setupCopySlides, setupVisSlides, setupPills, idx)
      window.setTimeout(() => { manualSetupLock = null }, 1200)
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

    // 4) Black "From a site to Design": steps 01 -> 02 -> 03 (reversible)
    if (processTrack && manualProcessLock === null) {
      const pProc = trackProgress(processTrack)
      const stepIdx = pProc < 0.34 ? 0 : pProc < 0.68 ? 1 : 2
      applyStepGroup(copySlides, visSlides, stepPills, stepIdx)
    }

    // 5) White "Setup" Curtain: steps 01 -> 02 (reversible!)
    if (setupTrack && manualSetupLock === null) {
      const pSetup = trackProgress(setupTrack)
      const setupIdx = pSetup < 0.48 ? 0 : 1
      applyStepGroup(setupCopySlides, setupVisSlides, setupPills, setupIdx)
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

  // ───────────────── Tampermonkey & Scanner Installer ─────────────────
  const statusBanner = $('status-banner')
  const statusText = $('status-text')
  const detectedBrowserName = $('detected-browser-name')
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

  let selectedBrowser = detectBrowserKey()
  let scriptInstalled = false
  let installedVersion = '1.0.0'

  function applyBrowserChoice(key) {
    selectedBrowser = BROWSER_STORES[key] ? key : 'chrome'
    const info = BROWSER_STORES[selectedBrowser]

    document.querySelectorAll('.b-tab').forEach((btn) => {
      const active = btn.dataset.browser === selectedBrowser
      btn.classList.toggle('active', active)
      btn.setAttribute('aria-selected', active ? 'true' : 'false')
    })

    if (detectedBrowserName) detectedBrowserName.textContent = info.name
    if (storeInstallBtn) storeInstallBtn.href = info.url
    if (storeInstallLabel) storeInstallLabel.textContent = `Add Tampermonkey ↗`
    if (assistTmLink) {
      assistTmLink.href = info.url
      assistTmLink.textContent = `Install Tampermonkey for ${info.name} ↗`
    }
    if (browserTip) browserTip.textContent = info.tip
  }

  function markInstalled(version) {
    scriptInstalled = true
    installedVersion = version || '1.0.0'

    if (statusBanner) {
      statusBanner.classList.remove('status-checking', 'status-needs-setup')
      statusBanner.classList.add('status-installed')
    }
    if (statusText) statusText.textContent = `Component Shelf - Scanner Active (v${installedVersion})`
    if (smartInstallLabel) smartInstallLabel.textContent = 'Test Floating Scanner Here'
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

  function triggerUserscriptInstall() {
    if (scriptInstalled) {
      window.postMessage({ type: 'CS_OPEN_SCANNER' }, '*')
      return
    }
    window.open(SCRIPT_INSTALL_URL, '_blank', 'noopener')
    if (noTmDrawer) {
      noTmDrawer.hidden = false
      noTmDrawer.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
    }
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

  smartInstallBtn?.addEventListener('click', triggerUserscriptInstall)
  installScriptBtn?.addEventListener('click', triggerUserscriptInstall)
  assistRetryBtn?.addEventListener('click', triggerUserscriptInstall)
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

  applyBrowserChoice(selectedBrowser)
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
