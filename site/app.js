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
      tip: 'Other browsers: download Tampermonkey (or Userscripts for Safari) from tampermonkey.net, then click "Install Component shelf Script" again.',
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

  // ───────────────── Preloader Screen Logic ─────────────────
  const preloader = $('preloader')
  const preloaderFill = $('preloader-fill')
  const preloaderPct = $('preloader-pct')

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
      const target = Math.min(cap, Math.round((elapsed / 820) * 100))
      pct = Math.max(pct, target)

      if (preloaderFill) preloaderFill.style.width = `${pct}%`
      if (preloaderPct) preloaderPct.textContent = `${pct}%`

      if (pct >= 100 && pageLoaded) {
        window.setTimeout(() => {
          preloader.classList.add('is-done')
          document.body.classList.remove('is-loading')
          window.setTimeout(() => {
            preloader.style.display = 'none'
          }, 760)
        }, 140)
        return
      }
      requestAnimationFrame(tick)
    }
    requestAnimationFrame(tick)
  }

  // ───────────────── Scroll Choreography Engine ─────────────────
  const heroTrack = $('hero')
  const heroImg = $('hero-bg-img')
  const showcaseTrack = $('showcase')
  const mascotDiagram = $('mascot-diagram')
  const reviewsTrack = $('testimonials')
  const reviewsStage = $('reviews-stage')
  const processTrack = $('workflow')
  const copySlides = Array.from(document.querySelectorAll('[data-pstep-copy]'))
  const visSlides = Array.from(document.querySelectorAll('[data-pstep-vis]'))
  const stepPills = Array.from(document.querySelectorAll('[data-pstep]'))

  let manualProcessLock = null

  function trackProgress(el) {
    if (!el) return 0
    const rect = el.getBoundingClientRect()
    const total = Math.max(1, el.offsetHeight - window.innerHeight)
    return Math.max(0, Math.min(1, -rect.top / total))
  }

  function applyProcessStep(activeIdx) {
    copySlides.forEach((el, idx) => {
      el.classList.toggle('is-active', idx === activeIdx)
      el.classList.toggle('is-past', idx < activeIdx)
    })
    visSlides.forEach((el, idx) => {
      el.classList.toggle('is-active', idx === activeIdx)
      el.classList.toggle('is-past', idx < activeIdx)
    })
    stepPills.forEach((btn, idx) => {
      btn.classList.toggle('active', idx === activeIdx)
    })
  }

  stepPills.forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.pstep) || 0
      manualProcessLock = idx
      applyProcessStep(idx)
      window.setTimeout(() => {
        manualProcessLock = null
      }, 1200)
    })
  })

  let maxDiagramStage = 0
  function updateDiagramStage(stage) {
    if (!mascotDiagram) return
    if (stage > maxDiagramStage) maxDiagramStage = stage
    mascotDiagram.setAttribute('data-stage', String(maxDiagramStage))
  }

  function onScrollFrame() {
    // 1) Hero zoomed stag scales smoothly as showcase curtain rises over it
    if (heroTrack && heroImg) {
      const pHero = trackProgress(heroTrack)
      heroImg.style.setProperty('--hero-zoom', (1.08 + pHero * 0.1).toFixed(4))
    }

    // 2) Mascot Callouts: Staged reveal (1=logo -> 2=boxes -> 3=lines -> 4=labels)
    if (showcaseTrack) {
      const rect = showcaseTrack.getBoundingClientRect()
      const entered = rect.top < window.innerHeight * 0.78
      if (entered) {
        const pShow = trackProgress(showcaseTrack)
        if (pShow >= 0.44) updateDiagramStage(4)
        else if (pShow >= 0.26) updateDiagramStage(3)
        else if (pShow >= 0.1) updateDiagramStage(2)
        else updateDiagramStage(1)
      }
    }

    // 3) Reviews Stage: Frozen title + cards rising upwards
    if (reviewsTrack && reviewsStage) {
      const rect = reviewsTrack.getBoundingClientRect()
      const span = reviewsTrack.offsetHeight + window.innerHeight * 0.3
      const pRev = Math.max(0, Math.min(1, (window.innerHeight * 0.85 - rect.top) / Math.max(1, span)))
      reviewsStage.style.setProperty('--rev-p', pRev.toFixed(4))
    }

    // 4) Black "From a site to Design" Curtain: step 0 -> 1 -> 2
    if (processTrack && manualProcessLock === null) {
      const pProc = trackProgress(processTrack)
      const stepIdx = pProc < 0.34 ? 0 : pProc < 0.68 ? 1 : 2
      applyProcessStep(stepIdx)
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

  // Auto-advance mascot reveal smoothly once the section enters the viewport so clicking or light scrolling still sees all 4 beats cleanly
  if (typeof IntersectionObserver !== 'undefined' && showcaseTrack) {
    let played = false
    const io = new IntersectionObserver(
      (entries) => {
        if (played) return
        if (entries.some((e) => e.isIntersecting)) {
          played = true
          updateDiagramStage(1)
          window.setTimeout(() => updateDiagramStage(2), 340)
          window.setTimeout(() => updateDiagramStage(3), 760)
          window.setTimeout(() => updateDiagramStage(4), 1220)
        }
      },
      { threshold: 0.22 }
    )
    io.observe(showcaseTrack)
  }

  window.addEventListener('scroll', scheduleScrollUpdate, { passive: true })
  window.addEventListener('resize', scheduleScrollUpdate, { passive: true })

  // ───────────────── Tampermonkey & Scanner Installer ─────────────────
  const statusBanner = $('status-banner')
  const statusText = $('status-text')
  const navScannerPill = $('nav-scanner-pill')
  const navScannerText = $('nav-scanner-text')
  const detectedBrowserName = $('detected-browser-name')
  const smartInstallBtn = $('smart-install-btn')
  const smartInstallLabel = $('smart-install-label')
  const tmHeroBtn = $('tm-hero-btn')
  const tmHeroLabel = $('tm-hero-label')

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
  const rawUrlDisplay = $('raw-url-display')

  if (rawUrlDisplay) rawUrlDisplay.textContent = REPO_RAW_SCRIPT_URL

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
    if (tmHeroBtn) tmHeroBtn.href = info.url
    if (tmHeroLabel) tmHeroLabel.textContent = `Get Tampermonkey (${info.name})`
    if (storeInstallBtn) storeInstallBtn.href = info.url
    if (storeInstallLabel) storeInstallLabel.textContent = `Add Tampermonkey from ${info.storeName} ↗`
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
    if (statusText) {
      statusText.textContent = `Scanner active (${installedVersion}) · Ready to capture websites`
    }
    if (navScannerPill) navScannerPill.classList.add('is-active')
    if (navScannerText) navScannerText.textContent = `v${installedVersion} ✓`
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
    if (statusText) {
      statusText.textContent = 'Scanner not detected · Scroll or click GET Started to install'
    }
    if (navScannerText) navScannerText.textContent = 'Setup Needed'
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
  scheduleScrollUpdate()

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
