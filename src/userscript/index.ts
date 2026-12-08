import { installDocumentStartHooks } from './capture/hooks'
import { mountUserscriptUI } from './ui/panel'

;(() => {
  'use strict'
  if (typeof window === 'undefined' || window.top !== window.self) return

  // Part 1 & 3.4: Install hooks at @run-at document-start before page JS runs
  const hooks = installDocumentStartHooks()

  const boot = () => {
    if (!document.body && !document.documentElement) return
    mountUserscriptUI(hooks)
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot, { once: true })
    window.addEventListener('load', boot, { once: true })
  } else {
    boot()
  }
  window.addEventListener('pageshow', boot)
})()
