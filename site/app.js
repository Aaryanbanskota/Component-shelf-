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
      tip: 'Chrome / Brave / Arc tip: after adding Tampermonkey, open chrome://extensions -> Tampermonkey -> Details and ensure "Allow User Scripts" (or Developer Mode) is enabled.',
    },
    edge: {
      name: 'Microsoft Edge',
      storeName: 'Microsoft Edge Add-ons',
      url: 'https://microsoftedge.microsoft.com/addons/detail/tampermonkey/iikmkjmpaadaobahmlepeloendndfphd',
      tip: 'Edge tip: pin Tampermonkey to the toolbar and make sure "Allow User Scripts" is enabled under edge://extensions if prompted.',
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

  const statusBanner = $('status-banner')
  const statusText = $('status-text')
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

  if (rawUrlDisplay) {
    rawUrlDisplay.textContent = REPO_RAW_SCRIPT_URL
  }

  let selectedBrowser = detectBrowserKey()
  let scriptInstalled = false
  let installedVersion = '1.0.0'

  function applyBrowserChoice(key) {
    selectedBrowser = BROWSER_STORES[key] ? key : 'chrome'
    const info = BROWSER_STORES[selectedBrowser]

    document.querySelectorAll('.b-tab').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.browser === selectedBrowser)
    })

    if (detectedBrowserName) detectedBrowserName.textContent = info.name
    if (tmHeroBtn) tmHeroBtn.href = info.url
    if (tmHeroLabel) tmHeroLabel.textContent = `Get Tampermonkey (${info.name})`
    if (storeInstallBtn) storeInstallBtn.href = info.url
    if (storeInstallLabel) storeInstallLabel.textContent = `Add Tampermonkey from ${info.storeName} ↗`
    if (assistTmLink) assistTmLink.href = info.url
    if (assistTmLink) assistTmLink.textContent = `Install Tampermonkey for ${info.name} ↗`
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
      statusText.textContent = `Scanner active (${installedVersion}) · Ready to capture websites into Figma`
    }
    if (smartInstallLabel) {
      smartInstallLabel.textContent = 'Test Floating Scanner on This Page'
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
    if (statusText) {
      statusText.textContent = 'Not detected yet · Follow the 2 steps below to enable Website Capture'
    }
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

    // Open the .user.js URL so Tampermonkey intercepts it cleanly.
    // Also show the clear helper drawer below so if raw code opened instead of Tampermonkey,
    // the user immediately gets a direct link to install Tampermonkey for their browser.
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

  // Poll gently for 2.5s before showing "Not detected yet", plus re-check whenever user switches back to tab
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
