import { CAPTURE_FORMAT, SiteCapturePayload } from '../../websiteCapture/types'
import { buildAnimationsExport, recordSafeInteractions } from '../animations/recorder'
import { AssetRegistry } from '../assets/registry'
import { extractAllCss } from '../css/extractor'
import { buildFigmaCaptureTree } from '../dom/captureTree'
import { serializeStabilizedHtml } from '../dom/htmlSerializer'
import { buildAssetsOnlyZipBlob, packageSiteZip, PackagedExportResult } from '../export/packager'
import { buildSiteAnalysisAndSpec } from '../report/agentSpec'
import { runFidelitySelfCheck } from '../report/fidelity'
import { stabilizePage } from '../stabilize/stabilizer'
import { AssetMode, ExportMode, ExportOptions, FigmaExportReport, HookRegistry, WarmupSpeed } from '../types'
import { CancelError, createLogger, gmFetchBlob, sleep } from '../utils'

declare const GM_setClipboard: ((text: string, type?: string) => void) | undefined
declare const GM_download: ((opts: { url: string; name: string; onerror?: () => void; ontimeout?: () => void }) => void) | undefined
declare const GM_setValue: ((k: string, v: unknown) => void) | undefined
declare const GM_getValue: ((k: string, def: unknown) => unknown) | undefined

export const SCANNER_VERSION = '2.1.1'

const UI_CSS = `
:host{all:initial}
*{box-sizing:border-box}
.hidden{display:none!important}
.launcher{
  position:fixed;right:20px;bottom:20px;width:48px;height:48px;display:grid;place-items:center;
  border:1px solid rgba(15,23,42,.12);border-radius:14px;cursor:pointer;padding:0;
  background:#ffffff;color:#0f172a;
  box-shadow:0 12px 30px rgba(15,23,42,.16),0 2px 6px rgba(15,23,42,.08);
  transition:transform .16s cubic-bezier(.2,.8,.2,1),box-shadow .16s ease,border-color .16s ease;
}
.launcher svg{width:32px;height:32px;display:block}
.launcher:hover{transform:translateY(-2px) scale(1.03);border-color:#0f172a;box-shadow:0 16px 36px rgba(15,23,42,.2)}
.box{
  position:fixed;right:20px;bottom:20px;width:396px;max-height:calc(100vh - 36px);background:#ffffff;color:#0f172a;
  border:1px solid #e2e8f0;border-radius:16px;display:flex;flex-direction:column;
  box-shadow:0 24px 60px rgba(15,23,42,.16),0 4px 16px rgba(15,23,42,.06);
  font:12.5px/1.45 'Inter',-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;
  overflow:hidden;-webkit-font-smoothing:antialiased;
}
.head{display:flex;align-items:center;gap:10px;padding:12px 14px;background:#ffffff;border-bottom:1px solid #f1f5f9;flex-shrink:0}
.mark{width:28px;height:28px;border-radius:8px;background:#ffffff;border:1px solid #e2e8f0;display:grid;place-items:center;flex-shrink:0;overflow:hidden}
.mark svg{width:22px;height:22px;display:block}
.title-col{min-width:0;flex:1}
.title-top{display:flex;align-items:center;gap:6px}
.name{font-weight:700;font-size:13px;letter-spacing:-.01em;color:#0f172a}
.pill{display:inline-flex;align-items:center;padding:1px 7px;border-radius:99px;font-size:10px;font-weight:600;background:#eff6ff;border:1px solid #bfdbfe;color:#0284c7}
.host{font-size:10.5px;color:#64748b;max-width:230px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.close-btn,.icon-btn{width:28px;height:28px;display:grid;place-items:center;border-radius:8px;border:1px solid #e2e8f0;background:#f8fafc;color:#475569;font-size:14px;font-weight:700;cursor:pointer;flex-shrink:0}
.close-btn:hover,.icon-btn:hover{background:#f1f5f9;color:#0f172a}
.head-actions{display:flex;align-items:center;gap:6px}
.info-backdrop{position:absolute;inset:0;z-index:20;background:rgba(15,23,42,.38);backdrop-filter:blur(2px);display:flex;align-items:center;justify-content:center;padding:14px}
.info-card{width:100%;background:#ffffff;border:1px solid #e2e8f0;border-radius:14px;padding:14px;box-shadow:0 18px 44px rgba(15,23,42,.22);display:flex;flex-direction:column;gap:9px;color:#0f172a}
.info-head{display:flex;align-items:center;justify-content:space-between;gap:8px;border-bottom:1px solid #f1f5f9;padding-bottom:8px}
.info-title{font-weight:700;font-size:13.5px;display:flex;align-items:center;gap:6px}
.info-meta{display:grid;grid-template-columns:1fr 1fr;gap:6px;background:#f8fafc;border:1px solid #e2e8f0;border-radius:9px;padding:8px 10px;font-size:11px}
.info-meta span{display:block;color:#64748b;font-size:10px}
.info-meta b{color:#0f172a;font-weight:600}
.info-summary{font-size:11.5px;color:#334155;line-height:1.45}
.info-news{background:#f0f9ff;border:1px solid #bae6fd;border-radius:9px;padding:8px 10px;font-size:11px;color:#0c4a6e}
.info-news b{display:block;margin-bottom:4px;font-size:11px;color:#0369a1}
.info-news ul{margin:0;padding-left:16px;display:flex;flex-direction:column;gap:3px}
.notice{padding:6px 14px;background:#fffbeb;border-bottom:1px solid #fde68a;color:#92400e;font-size:10.5px;font-weight:500;flex-shrink:0}
.tabs{display:grid;grid-template-columns:repeat(4,1fr);gap:4px;padding:8px 14px 0;background:#ffffff;flex-shrink:0}
.tab-btn{border:1px solid #e2e8f0;border-radius:8px;padding:6px 4px;background:#f8fafc;color:#64748b;font:600 11px/1.1 inherit;cursor:pointer;text-align:center}
.tab-btn.active{background:#0f172a;color:#ffffff;border-color:#0f172a}
.body{padding:11px 14px;display:flex;flex-direction:column;gap:10px;overflow-y:auto;flex:1}
.seg{display:grid;grid-template-columns:1fr 1fr;gap:4px;padding:3px;border-radius:10px;background:#f1f5f9;border:1px solid #e2e8f0}
.seg button{border:0;border-radius:7px;padding:5px 8px;background:transparent;color:#64748b;font:500 11px/1.2 inherit;cursor:pointer}
.seg button.active{background:#ffffff;color:#0f172a;font-weight:600;box-shadow:0 1px 2px rgba(15,23,42,.08)}
.panel{padding:10px 11px;border:1px solid #e2e8f0;background:#f8fafc;border-radius:11px}
.state{display:flex;justify-content:space-between;align-items:center;font-weight:600;font-size:11.5px;color:#0f172a}
.pct{padding:1px 7px;border-radius:99px;background:#ffffff;border:1px solid #e2e8f0;color:#0284c7;font-size:10.5px;font-weight:600}
.track{height:6px;border-radius:99px;background:#e2e8f0;margin:7px 0 6px;overflow:hidden}
.bar{height:100%;width:0;background:linear-gradient(90deg,#0d99ff,#38bdf8);border-radius:99px;transition:width .16s ease}
.detail{font-size:10.5px;color:#64748b;min-height:22px;line-height:1.35}
.stats{display:grid;grid-template-columns:repeat(4,1fr);gap:6px}
.stat{background:#f8fafc;border:1px solid #e2e8f0;border-radius:9px;padding:6px 7px}
.stat b{display:block;font-size:13px;font-weight:700;color:#0f172a}
.stat span{font-size:9.5px;color:#64748b}
.opts{display:flex;flex-direction:column;gap:7px;padding:9px 11px;border-radius:11px;background:#f8fafc;border:1px solid #e2e8f0}
.opt-row{display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:11.5px;font-weight:500;color:#1e293b;cursor:pointer;user-select:none}
.opt-row input[type=checkbox]{position:absolute;opacity:0;width:0;height:0;pointer-events:none}
.opt-row select{border:1px solid #cbd5e1;border-radius:6px;padding:3px 6px;font:500 11px inherit;background:#ffffff;color:#0f172a}
.sw{position:relative;width:30px;height:17px;border-radius:99px;background:#cbd5e1;flex-shrink:0;transition:background .15s ease}
.sw::after{content:"";position:absolute;top:2px;left:2px;width:13px;height:13px;border-radius:50%;background:#ffffff;box-shadow:0 1px 2px rgba(15,23,42,.2);transition:transform .15s ease}
.opt-row input:checked + .sw{background:#0d99ff}
.opt-row input:checked + .sw::after{transform:translateX(13px)}
.footer{padding:10px 14px 12px;border-top:1px solid #f1f5f9;background:#f8fafc;display:flex;flex-direction:column;gap:6px;flex-shrink:0}
button.primary-cta{width:100%;height:35px;border:0;border-radius:9px;background:#0f172a;color:#ffffff;font:600 12px/1 inherit;cursor:pointer}
button.primary-cta.stop{background:#dc2626}
button.primary-cta:disabled,button.chip:disabled{opacity:.45;cursor:not-allowed}
.pair{display:grid;grid-template-columns:1fr 1fr;gap:6px}
button.chip{height:30px;border-radius:8px;border:1px solid #cbd5e1;background:#ffffff;color:#0f172a;font:500 11px/1 inherit;cursor:pointer}
button.chip.ready{background:#0d99ff;border-color:#0284c7;color:#ffffff;font-weight:600}
button.ai-btn{width:100%;height:30px;border:1px solid #bae6fd;background:#f0f9ff;color:#0369a1;font-weight:600;border-radius:8px;cursor:pointer}
.dot{display:inline-block;width:7px;height:7px;border-radius:50%;background:#10b981;margin-right:6px}
.dot.on{background:#0d99ff;box-shadow:0 0 0 3px rgba(13,153,255,.2)}
.log-box{max-height:110px;overflow-y:auto;background:#0f172a;color:#e2e8f0;font:10.5px/1.4 ui-monospace,monospace;padding:7px 9px;border-radius:8px;white-space:pre-wrap}
.asset-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;max-height:160px;overflow-y:auto}
.asset-card{border:1px solid #e2e8f0;border-radius:7px;padding:4px;background:#ffffff;font-size:9.5px;display:flex;flex-direction:column;gap:3px}
.asset-card img{width:100%;height:42px;object-fit:contain;background:#f8fafc;border-radius:4px}
.preview-modal{position:fixed;inset:24px;z-index:2147483647;background:#ffffff;border:1px solid #cbd5e1;border-radius:14px;box-shadow:0 24px 80px rgba(0,0,0,.35);display:flex;flex-direction:column;overflow:hidden}
.preview-bar{display:flex;justify-content:space-between;align-items:center;padding:8px 14px;background:#0f172a;color:#ffffff;font:600 12px inherit}
.preview-frame{flex:1;border:0;width:100%;background:#ffffff}
`

function triggerFileDownload(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob)
  try {
    const a = document.createElement('a')
    a.href = url
    a.download = filename
    a.rel = 'noopener'
    a.style.cssText = 'position:fixed;left:-9999px;top:-9999px;opacity:0;pointer-events:none;'
    ;(document.body || document.documentElement).appendChild(a)
    a.click()
    a.remove()
    setTimeout(() => URL.revokeObjectURL(url), 60000)
    return
  } catch {
    // fallback below
  }
  if (typeof GM_download === 'function') {
    try {
      GM_download({
        url,
        name: filename,
        onerror: () => URL.revokeObjectURL(url),
        ontimeout: () => URL.revokeObjectURL(url),
      })
      setTimeout(() => URL.revokeObjectURL(url), 60000)
      return
    } catch {
      // ignore
    }
  }
  setTimeout(() => URL.revokeObjectURL(url), 10000)
}

async function copyClipboard(text: string): Promise<boolean> {
  try {
    if (typeof GM_setClipboard === 'function') {
      GM_setClipboard(text, 'text')
      return true
    }
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    return false
  }
}

export function mountUserscriptUI(hooks: HookRegistry): void {
  if (document.getElementById('cs-host')) return

  const host = document.createElement('div')
  host.id = 'cs-host'
  host.style.cssText = 'all:initial;position:fixed;right:0;bottom:0;width:0;height:0;z-index:2147483647;'
  const sh = host.attachShadow({ mode: 'closed' })

  const savedSpeed = (typeof GM_getValue === 'function' ? GM_getValue('cs_warmupSpeed', 'normal') : 'normal') as WarmupSpeed
  const savedMode = (typeof GM_getValue === 'function' ? GM_getValue('cs_exportMode', 'static') : 'static') as ExportMode

  sh.innerHTML = `<style>${UI_CSS}</style>
  <button class="launcher" id="launcher" title="Open Component shelf Capture" aria-label="Component shelf Capture">
    <svg viewBox="0 0 128 128" fill="none" aria-hidden="true"><path d="M36 89 C13 80, 12 43, 35 28 C56 15, 104 20, 112 52 C117 77, 94 94, 68 87 C57 84, 57 67, 69 66 C82 65, 85 83, 69 102" stroke="#09090b" stroke-width="8.5" stroke-linecap="round" stroke-linejoin="round"/><rect x="42" y="42" width="8.5" height="14.5" rx="4.25" transform="rotate(6 46 49)" fill="#09090b"/><rect x="65" y="42.5" width="8.5" height="14.5" rx="4.25" transform="rotate(-1 69 50)" fill="#09090b"/></svg>
  </button>
  <div class="box hidden" id="box">
    <div class="head">
      <div class="mark"><svg viewBox="0 0 128 128" fill="none"><path d="M36 89 C13 80, 12 43, 35 28 C56 15, 104 20, 112 52 C117 77, 94 94, 68 87 C57 84, 57 67, 69 66 C82 65, 85 83, 69 102" stroke="#09090b" stroke-width="8.5" stroke-linecap="round" stroke-linejoin="round"/><rect x="42" y="42" width="8.5" height="14.5" rx="4.25" transform="rotate(6 46 49)" fill="#09090b"/><rect x="65" y="42.5" width="8.5" height="14.5" rx="4.25" transform="rotate(-1 69 50)" fill="#09090b"/></svg></div>
      <div class="title-col">
        <div class="title-top"><span class="name">Component shelf</span><span class="pill">v2.1.1</span></div>
        <div class="host" id="hostname"></div>
      </div>
      <div class="head-actions">
        <button class="icon-btn" id="info-btn" type="button" title="About this version" aria-label="Component info &amp; changelog">?</button>
        <button class="close-btn" id="close" type="button" title="Minimize">×</button>
      </div>
    </div>
    <div class="info-backdrop hidden" id="info-modal" role="dialog" aria-modal="true" aria-labelledby="info-title">
      <div class="info-card">
        <div class="info-head">
          <div class="info-title" id="info-title"><span>Component shelf</span><span class="pill">v${SCANNER_VERSION}</span></div>
          <button class="close-btn" id="info-close" type="button" title="Close info">×</button>
        </div>
        <div class="info-summary">Captures any live website with animation-aware stabilization into editable Figma Auto Layout layers, AI Design Specs (.md), and portable HTML/CSS/JS code.</div>
        <div class="info-meta">
          <div><span>Version</span><b>v${SCANNER_VERSION}</b></div>
          <div><span>Added On</span><b>December 19, 2026</b></div>
        </div>
        <div class="info-news">
          <b>What's New in v${SCANNER_VERSION}</b>
          <ul>
            <li>Parallel 8-worker image embedding &amp; instant video frame capture (skips streaming loops)</li>
            <li>Animation-aware scroll warm-up that settles slow CSS, WAAPI &amp; GSAP animations</li>
            <li>Accurate DOM-order text, link, button, form control &amp; pseudo-element capture</li>
            <li>GSAP timeline reconstruction, replayable reveals &amp; interpolated scroll tracks</li>
            <li>Real-time weighted loading bar during Snapshot &amp; Stabilize</li>
          </ul>
        </div>
      </div>
    </div>
    <div class="notice">Use only on sites you own or have permission to copy.</div>
    <div class="tabs" role="tablist">
      <button type="button" class="tab-btn active" data-tab="snapshot">Snapshot</button>
      <button type="button" class="tab-btn" data-tab="figma">Figma</button>
      <button type="button" class="tab-btn" data-tab="aispec">AI Spec</button>
      <button type="button" class="tab-btn" data-tab="code">Export Code</button>
    </div>
    <div class="body">
      <div class="panel">
        <div class="state"><span><i class="dot" id="dot"></i><span id="state">Ready</span></span><span class="pct" id="pct">0%</span></div>
        <div class="track hidden" id="progress-track"><div class="bar" id="bar"></div></div>
        <div class="detail" id="detail">Stabilizes fonts, images & animations before Snapshot, Figma, AI Spec, or Code Export.</div>
      </div>

      <div id="pane-snapshot" class="tab-pane">
        <div class="seg" style="margin-bottom:8px">
          <button type="button" id="mode-full" class="active">Full Page</button>
          <button type="button" id="mode-view">Visible Viewport</button>
        </div>
        <div class="stats" style="margin-bottom:8px">
          <div class="stat"><b id="s-el">0</b><span>Elements</span></div>
          <div class="stat"><b id="s-tx">0</b><span>Text</span></div>
          <div class="stat"><b id="s-im">0</b><span>Media</span></div>
          <div class="stat"><b id="s-sv">0</b><span>Vectors</span></div>
        </div>
        <div class="opts">
          <label class="opt-row"><span>Auto-scroll whole website &amp; stabilize</span><input type="checkbox" id="autoscroll" checked><span class="sw"></span></label>
          <label class="opt-row"><span>Embed CORS-safe images</span><input type="checkbox" id="embed" checked><span class="sw"></span></label>
          <label class="opt-row"><span>Tampermonkey GM proxy (blocked CDNs)</span><input type="checkbox" id="gmproxy"><span class="sw"></span></label>
          <label class="opt-row"><span>Warm-up speed</span><select id="snap-speed"><option value="fast">Fast</option><option value="normal" selected>Normal</option><option value="thorough">Thorough</option></select></label>
        </div>
      </div>

      <div id="pane-figma" class="tab-pane hidden">
        <div class="opts">
          <div style="font-size:11px;color:#475569">Export stabilized JSON with fixed-overlay frame, per-line text rects, baked transforms &amp; <code>figma-export-report.json</code> verification.</div>
          <div class="pair">
            <button class="chip" id="download" type="button" disabled>Download .json</button>
            <button class="chip" id="copy" type="button" disabled>Copy JSON</button>
          </div>
          <button class="chip" id="dl-figma-report" type="button" disabled>Download figma-export-report.json</button>
        </div>
      </div>

      <div id="pane-aispec" class="tab-pane hidden">
        <div class="opts">
          <div style="font-size:11px;color:#475569">Generates the complete Part A–J Markdown specification (composition, animations, interactions, responsive rules, asset registry).</div>
          <button class="ai-btn" id="aispec" type="button" disabled>✦ Copy AI Agent Spec (.md)</button>
          <button class="chip" id="dl-aispec" type="button" disabled>Download Spec (.md)</button>
        </div>
      </div>

      <div id="pane-code" class="tab-pane hidden">
        <div class="opts">
          <label class="opt-row"><span>Build mode</span><select id="code-mode"><option value="static">Static (Cleanest &amp; Portable)</option><option value="live">Live (Keep Original JS)</option></select></label>
          <label class="opt-row"><span>Assets</span><select id="asset-mode"><option value="local">Code + assets (ZIP)</option><option value="remote">Code only (Remote URLs)</option><option value="assets-only">Assets only (Preview Grid)</option></select></label>
          <label class="opt-row"><span>Include @font-face fonts</span><input type="checkbox" id="opt-fonts" checked><span class="sw"></span></label>
          <label class="opt-row"><span>Keep remote Google/Adobe Fonts</span><input type="checkbox" id="opt-gfonts" checked><span class="sw"></span></label>
          <label class="opt-row"><span>Convert AVIF/WebP to PNG</span><input type="checkbox" id="opt-convert"><span class="sw"></span></label>
          <label class="opt-row"><span>Remove trackers &amp; cookie banners</span><input type="checkbox" id="opt-clean" checked><span class="sw"></span></label>
          <label class="opt-row"><span>Minify CSS &amp; JS</span><input type="checkbox" id="opt-minify"><span class="sw"></span></label>
          <label class="opt-row"><span>Same-origin crawl depth</span><select id="opt-crawl"><option value="0" selected>0 (Current page)</option><option value="1">1 (Linked pages)</option><option value="2">2 (Up to 10 pages)</option></select></label>
        </div>
        <div id="code-summary" class="panel hidden" style="margin-top:8px;font-size:11px"></div>
        <div id="assets-picker-wrap" class="panel hidden" style="margin-top:8px">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px">
            <b style="font-size:11px">Select Assets</b>
            <div style="display:flex;gap:4px">
              <button type="button" class="chip" id="as-all" style="height:22px;padding:0 6px">All</button>
              <button type="button" class="chip" id="as-img" style="height:22px;padding:0 6px">Images</button>
              <button type="button" class="chip" id="as-none" style="height:22px;padding:0 6px">None</button>
            </div>
          </div>
          <div class="asset-grid" id="asset-grid"></div>
        </div>
      </div>

      <details id="log-details">
        <summary style="cursor:pointer;font-size:11px;font-weight:600;color:#475569;display:flex;justify-content:space-between">
          <span>Logs &amp; Warnings (<span id="log-count">0</span>)</span>
          <button type="button" id="copy-logs" class="chip" style="height:20px;padding:0 6px;font-size:10px">Copy Log</button>
        </summary>
        <div class="log-box" id="log-box"></div>
      </details>
    </div>
    <div class="footer">
      <button class="primary-cta" id="scan" type="button">Run Snapshot &amp; Stabilize</button>
      <div class="pair">
        <button class="chip" id="export-code-btn" type="button">Export as Code</button>
        <button class="chip" id="dl-zip-btn" type="button" disabled>Download ZIP</button>
      </div>
      <button class="chip hidden" id="preview-clone-btn" type="button">Preview Clone (Blob Iframe)</button>
    </div>
  </div>
  <div class="preview-modal hidden" id="preview-modal">
    <div class="preview-bar">
      <span>Cloned Page Preview (Sandboxed Blob URL)</span>
      <button type="button" class="chip" id="close-preview" style="height:24px;padding:0 10px">Close</button>
    </div>
    <iframe class="preview-frame" id="preview-frame" sandbox="allow-scripts"></iframe>
  </div>`

  ;(document.documentElement || document.body).appendChild(host)
  const ensureHostMounted = () => {
    const root = document.documentElement || document.body
    if (root && !host.isConnected) root.appendChild(host)
  }
  try {
    const keepAlive = new MutationObserver(() => {
      if (!host.isConnected) ensureHostMounted()
    })
    keepAlive.observe(document.documentElement || document, { childList: true })
  } catch {
    // ignore observer error
  }
  setInterval(ensureHostMounted, 1200)

  const $ = <T extends HTMLElement = HTMLElement>(id: string) => sh.getElementById(id) as T
  $('hostname').textContent = location.hostname
  const ensureHostVisible = () => host.style.removeProperty('display')

  const speedEl = $<HTMLSelectElement>('snap-speed')
  speedEl.value = savedSpeed || 'normal'
  const codeModeEl = $<HTMLSelectElement>('code-mode')
  codeModeEl.value = savedMode || 'static'

  let busy = false
  let cancelled = false
  let captureMode: 'full' | 'viewport' = 'full'
  let snapshotResult: SiteCapturePayload | null = null
  let figmaReport: FigmaExportReport | null = null
  let packagedResult: PackagedExportResult | null = null
  let latestSpecMd = ''
  let previewBlobUrl: string | null = null

  const logger = createLogger()
  const syncLogs = () => {
    const entries = logger.getEntries()
    $('log-count').textContent = String(entries.length)
    $('log-box').textContent = entries.map((e) => `[${e.time}] ${e.level.toUpperCase()}: ${e.message}`).join('\n')
  }

  const checkCancel = () => {
    if (cancelled) throw new CancelError()
  }
  const progress = (pct: number, state: string, detail?: string) => {
    const clamped = Math.max(0, Math.min(100, pct))
    $('pct').textContent = `${Math.round(clamped)}%`
    $('bar').style.width = `${clamped}%`
    $('progress-track').classList.toggle('hidden', !busy && clamped === 0)
    $('state').textContent = state
    if (detail !== undefined) $('detail').textContent = detail
    $('dot').classList.toggle('on', busy)
  }

  // Tab switching
  const tabBtns = Array.from(sh.querySelectorAll('.tab-btn')) as HTMLButtonElement[]
  const panes = Array.from(sh.querySelectorAll('.tab-pane')) as HTMLElement[]
  const activateTab = (tab: string) => {
    tabBtns.forEach((b) => b.classList.toggle('active', b.dataset.tab === tab))
    panes.forEach((p) => p.classList.toggle('hidden', p.id !== `pane-${tab}`))
  }
  tabBtns.forEach((b) => b.addEventListener('click', () => activateTab(b.dataset.tab || 'snapshot')))

  $('info-btn').addEventListener('click', () => {
    $('info-modal').classList.toggle('hidden')
  })
  $('info-close').addEventListener('click', () => {
    $('info-modal').classList.add('hidden')
  })
  $('info-modal').addEventListener('click', (e) => {
    if (e.target === $('info-modal')) $('info-modal').classList.add('hidden')
  })

  $('launcher').addEventListener('click', () => {
    $('box').classList.remove('hidden')
    $('launcher').classList.add('hidden')
  })
  $('close').addEventListener('click', () => {
    $('box').classList.add('hidden')
    $('launcher').classList.remove('hidden')
  })

  const syncCaptureScope = () => {
    const full = captureMode === 'full'
    $('mode-full').classList.toggle('active', full)
    $('mode-view').classList.toggle('active', !full)
    $<HTMLInputElement>('autoscroll').checked = full
  }
  $('mode-full').addEventListener('click', () => {
    if (!busy) {
      captureMode = 'full'
      syncCaptureScope()
    }
  })
  $('mode-view').addEventListener('click', () => {
    if (!busy) {
      captureMode = 'viewport'
      syncCaptureScope()
    }
  })
  $('autoscroll').addEventListener('change', () => {
    if (!busy) {
      captureMode = $<HTMLInputElement>('autoscroll').checked ? 'full' : 'viewport'
      syncCaptureScope()
    }
  })

  const readOptions = (): ExportOptions => {
    const speed = speedEl.value as WarmupSpeed
    const mode = codeModeEl.value as ExportMode
    if (typeof GM_setValue === 'function') {
      try {
        GM_setValue('cs_warmupSpeed', speed)
        GM_setValue('cs_exportMode', mode)
      } catch {
        // ignore storage error
      }
    }
    return {
      mode,
      assetMode: $<HTMLSelectElement>('asset-mode').value as AssetMode,
      includeFonts: $<HTMLInputElement>('opt-fonts').checked,
      keepRemoteGoogleFonts: $<HTMLInputElement>('opt-gfonts').checked,
      convertModernImages: $<HTMLInputElement>('opt-convert').checked,
      removeTrackersAndBanners: $<HTMLInputElement>('opt-clean').checked,
      minify: $<HTMLInputElement>('opt-minify').checked,
      crawlDepth: parseInt($<HTMLSelectElement>('opt-crawl').value, 10) || 0,
      warmupSpeed: speed,
      captureMode,
      embedImages: $<HTMLInputElement>('embed').checked,
      allowGmProxy: $<HTMLInputElement>('gmproxy').checked,
    }
  }

  async function runSnapshotScan(): Promise<void> {
    if (busy) return
    busy = true
    cancelled = false
    const opts = readOptions()
    $('scan').textContent = '■ Cancel'
    $('scan').classList.add('stop')
    progress(1, 'Starting snapshot', 'Preparing page stabilization…')
    $<HTMLButtonElement>('download').disabled = true
    $<HTMLButtonElement>('copy').disabled = true
    $<HTMLButtonElement>('aispec').disabled = true
    $<HTMLButtonElement>('dl-aispec').disabled = true
    $<HTMLButtonElement>('dl-figma-report').disabled = true

    let stabRestore: (() => void) | null = null
    try {
      ensureHostMounted()
      ensureHostVisible()
      const stab = await stabilizePage(hooks, {
        doScroll: opts.captureMode === 'full',
        warmupSpeed: opts.warmupSpeed,
        sampleUnknownAnimations: false,
        checkCancel,
        progress,
      })
      stabRestore = stab.restore

      progress(48, 'Capturing DOM', 'Building per-line text rects, baked transforms & Fixed overlays…')
      const built = buildFigmaCaptureTree(stab, {
        viewOnly: opts.captureMode === 'viewport',
        log: logger,
        onProgress: (pct, detail) => progress(pct, 'Capturing DOM', detail),
      })
      figmaReport = built.report
      progress(71, 'DOM captured', `${built.stats.elements.toLocaleString()} nodes · ${built.stats.text.toLocaleString()} text layers`)

      // Inline images in parallel (8 workers, 4.5s timeout, skipping video/stream URLs)
      const assetsMap: Record<string, { dataUri?: string; mime?: string; bytes?: number; error?: string }> = {}
      const embedUrls = [...built.assetUrls]
        .filter((u) => !/^blob:/i.test(u) && !/\.(?:mp4|webm|mov|m4v|m3u8|mpd|ts|avi|mkv)(?:[?#]|$)/i.test(u))
        .slice(0, 120)
      if (opts.embedImages && embedUrls.length) {
        progress(72, 'Embedding images', `Fetching ${embedUrls.length} image(s)…`)
        let done = 0
        const queue = [...embedUrls]
        const worker = async () => {
          while (queue.length > 0) {
            checkCancel()
            const u = queue.shift()
            if (!u) break
            try {
              const { blob, contentType } = await gmFetchBlob(u, { timeoutMs: 4500, retries: 0 })
              if (blob.size <= 2.5 * 1024 * 1024 && !/^(?:video|audio)/i.test(contentType || blob.type || '')) {
                const dataUri = await new Promise<string>((res, rej) => {
                  const fr = new FileReader()
                  fr.onload = () => res(String(fr.result || ''))
                  fr.onerror = () => rej(fr.error)
                  fr.readAsDataURL(blob)
                })
                assetsMap[u] = { dataUri, mime: contentType || blob.type, bytes: blob.size }
              }
            } catch (e) {
              if (opts.allowGmProxy || !/^https:\/\//i.test(u)) {
                assetsMap[u] = { error: e instanceof Error ? e.message : String(e) }
              }
            }
            done++
            if (done % 4 === 0 || done === embedUrls.length) {
              progress(72 + Math.round((done / embedUrls.length) * 18), 'Embedding images', `${done}/${embedUrls.length}`)
            }
          }
        }
        await Promise.all(Array.from({ length: Math.min(8, embedUrls.length) }, () => worker()))
      } else {
        progress(90, 'Finalizing assets', 'Skipped inline image embedding')
      }

      progress(91, 'Building payload', 'Assembling snapshot JSON…')

      const payload: SiteCapturePayload = {
        format: CAPTURE_FORMAT,
        version: 2,
        source: {
          url: location.href,
          origin: location.origin,
          title: document.title,
          language: document.documentElement.lang || null,
          capturedAt: new Date().toISOString(),
          viewport: { width: stab.layoutWidth, height: stab.viewportHeight },
        },
        canvas: {
          width: Math.round(stab.layoutWidth * stab.dpr),
          height: Math.round(stab.layoutHeight * stab.dpr),
          devicePixelRatio: stab.dpr,
          unit: 'px',
        },
        metadata: {
          captureMode: opts.captureMode === 'full' ? 'full-page-deep' : 'viewport',
          scannerVersion: SCANNER_VERSION,
          elementCount: built.stats.elements,
          textCount: built.stats.text,
          imageCount: built.stats.images,
          svgCount: built.stats.svg,
          imagesEmbedded: opts.embedImages,
          notes: `Scrollbar width=${stab.scrollbarWidth}px, layoutWidth=${stab.layoutWidth}px, |dx|>1px deviations=${built.report.deviationsOver1Px.length}`,
        },
        assets: assetsMap,
        document: built.documentNode as unknown as SiteCapturePayload['document'],
      }

      progress(92, 'Analyzing Spec', 'Generating Part A–J AI Design Spec…')
      latestSpecMd = buildSiteAnalysisAndSpec(payload, hooks, stab)
      snapshotResult = payload

      $('s-el').textContent = built.stats.elements.toLocaleString()
      $('s-tx').textContent = built.stats.text.toLocaleString()
      $('s-im').textContent = built.stats.images.toLocaleString()
      $('s-sv').textContent = built.stats.svg.toLocaleString()

      $<HTMLButtonElement>('download').disabled = false
      $<HTMLButtonElement>('copy').disabled = false
      $<HTMLButtonElement>('aispec').disabled = false
      $<HTMLButtonElement>('dl-aispec').disabled = false
      $<HTMLButtonElement>('dl-figma-report').disabled = false

      if (built.report.deviationsOver1Px.length > 0) {
        logger.warn(`${built.report.deviationsOver1Px.length} node(s) deviated >1px from DOM rect; see figma-export-report.json.`)
      }
      if (built.report.missingFonts.length > 0) {
        logger.warn(`${built.report.missingFonts.length} font face(s) not loaded in browser: ${built.report.missingFonts.map((f) => f.family).join(', ')}`)
      }

      progress(100, 'Snapshot ready', `${stab.layoutHeight}px tall · ${built.stats.elements} nodes · ${built.report.deviationsOver1Px.length} >1px deviations`)
    } catch (e) {
      if (e instanceof CancelError) {
        progress(0, 'Cancelled', 'Snapshot stopped.')
      } else {
        const msg = e instanceof Error ? e.message : String(e)
        logger.error(`Snapshot failed: ${msg}`)
        progress(0, 'Failed', msg)
      }
    } finally {
      stabRestore?.()
      ensureHostMounted()
      ensureHostVisible()
      busy = false
      $('scan').textContent = 'Run Snapshot & Stabilize'
      $('scan').classList.remove('stop')
      $('dot').classList.remove('on')
      syncLogs()
    }
  }

  async function runExportAsCode(): Promise<void> {
    if (busy) return
    busy = true
    cancelled = false
    let stabRestore: (() => void) | null = null
    let lastAssetMode: AssetMode = 'local'
    try {
      ensureHostMounted()
      ensureHostVisible()
      activateTab('code')
      const opts = readOptions()
      lastAssetMode = opts.assetMode
      $('scan').textContent = '■ Cancel'
      $('scan').classList.add('stop')
      $<HTMLButtonElement>('export-code-btn').disabled = true
      $<HTMLButtonElement>('dl-zip-btn').disabled = true
      $('dl-zip-btn').classList.remove('ready')
      $('dl-zip-btn').textContent = 'Download ZIP'
      $('preview-clone-btn').classList.add('hidden')
      $('code-summary').classList.add('hidden')
      $('assets-picker-wrap').classList.add('hidden')

      const stab = await stabilizePage(hooks, {
        doScroll: true,
        warmupSpeed: opts.warmupSpeed,
        sampleUnknownAnimations: opts.mode === 'static',
        checkCancel,
        progress,
      })
      stabRestore = stab.restore

      progress(40, 'Recording interactions', 'Probing safe tabs/toggles & DOM diffs…')
      const interactions = opts.mode === 'static' ? await recordSafeInteractions(checkCancel) : []

      progress(48, 'Discovering assets', 'Scanning DOM, CSS, srcset, icons & performance resources…')
      const registry = new AssetRegistry()
      registry.discoverFromDocument(opts.includeFonts)
      for (const it of interactions) {
        for (const u of it.revealedAssetUrls || []) registry.register(u, 'hover-reveal')
      }

      progress(55, 'Extracting CSS', 'Reading CSSOM, adoptedStyleSheets, @import & @font-face…')
      const cssRes = await extractAllCss(registry, {
        assetMode: opts.assetMode,
        includeFonts: opts.includeFonts,
        keepRemoteGoogleFonts: opts.keepRemoteGoogleFonts,
        minify: opts.minify,
        log: logger,
      })

      progress(62, 'Downloading assets', `Fetching ${registry.getAllEntries().length} discovered asset(s)…`)
      await registry.downloadAll({
        assetMode: opts.assetMode,
        includeFonts: opts.includeFonts,
        convertModernImages: opts.convertModernImages,
        checkCancel,
        progress,
        log: logger,
      })

      // Re-run CSS rewrite if local paths were allocated during download
      const finalCssRes =
        opts.assetMode === 'local'
          ? await extractAllCss(registry, {
              assetMode: 'local',
              includeFonts: opts.includeFonts,
              keepRemoteGoogleFonts: opts.keepRemoteGoogleFonts,
              minify: opts.minify,
              log: logger,
            })
          : cssRes

      progress(84, 'Generating HTML & JS', 'Serializing stabilized DOM & animation runtime…')
      const animRes = buildAnimationsExport(hooks, stab, interactions, { mode: opts.mode, minify: opts.minify })
      const htmlRes = serializeStabilizedHtml(registry, {
        mode: opts.mode,
        assetMode: opts.assetMode,
        usedDataVAttrs: finalCssRes.usedDataVAttrs,
        googleFontLinks: finalCssRes.googleFontLinks,
        removeTrackersAndBanners: opts.removeTrackersAndBanners,
        log: logger,
      })
      const previewHtmlRes = serializeStabilizedHtml(registry, {
        mode: opts.mode,
        assetMode: 'remote',
        usedDataVAttrs: finalCssRes.usedDataVAttrs,
        googleFontLinks: finalCssRes.googleFontLinks,
        removeTrackersAndBanners: opts.removeTrackersAndBanners,
        inlineCssText: finalCssRes.cssText,
        inlineJsText: animRes.scriptJs,
        log: logger,
      })

      progress(87, 'Fidelity self-check', 'Testing clone in sandboxed iframe & scoring…')
      const fidelity = await runFidelitySelfCheck({
        mode: opts.mode,
        assetMode: opts.assetMode,
        cssRes: finalCssRes,
        htmlRes,
        animRes,
        assets: registry.getAllEntries(),
        hooks,
        previewHtml: previewHtmlRes.html,
        log: logger,
      })

      const selectedIds = new Set(registry.getAllEntries().filter((e) => e.selected).map((e) => e.id))
      packagedResult = await packageSiteZip({
        htmlRes,
        cssRes: finalCssRes,
        animRes,
        fidelity,
        assets: registry,
        selectedAssetIds: selectedIds,
        assetsOnly: opts.assetMode === 'assets-only',
        includeAssetsInZip: opts.assetMode === 'local',
        crawlDepth: opts.crawlDepth,
        previewHtml: previewHtmlRes.html,
        checkCancel,
        progress,
        log: logger,
      })

      // Render summary & optional asset grid
      const sumEl = $('code-summary')
      sumEl.classList.remove('hidden')
      sumEl.innerHTML = `<strong>Fidelity Score: ${fidelity.scores.overall}/100</strong> (Layout ${fidelity.scores.layout}, Typo ${fidelity.scores.typography}, Assets ${fidelity.scores.assets}, Anim ${fidelity.scores.animations})<br/>
        Sheets: ${fidelity.counts.stylesheetsRecovered}/${fidelity.counts.stylesheetsFound} · Assets: ${fidelity.counts.imagesDownloaded}/${fidelity.counts.imagesFound} · ZIP: ${packagedResult.zipSizeMb} MB
        ${packagedResult.sizeWarning ? `<div style="color:#b45309;margin-top:4px">${packagedResult.sizeWarning}</div>` : ''}`

      if (opts.assetMode === 'assets-only') {
        const grid = $('asset-grid')
        grid.innerHTML = ''
        $('assets-picker-wrap').classList.remove('hidden')
        for (const a of packagedResult.assets) {
          const card = document.createElement('label')
          card.className = 'asset-card'
          const previewSrc = a.dataUri || a.bestQualityUrl
          card.innerHTML = `<input type="checkbox" data-aid="${a.id}" ${a.selected ? 'checked' : ''}/>
            ${a.category === 'images' || a.category === 'svg' ? `<img src="${previewSrc}" alt="" loading="lazy"/>` : `<div style="height:42px;display:grid;place-items:center;background:#f1f5f9">${a.ext.toUpperCase()}</div>`}
            <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${a.localPath.split('/').pop() || a.id}</span>`
          const chk = card.querySelector('input')!
          chk.addEventListener('change', () => {
            a.selected = chk.checked
          })
          grid.appendChild(card)
        }
      }

      const dlBtn = $<HTMLButtonElement>('dl-zip-btn')
      dlBtn.disabled = !packagedResult.zipBlob
      if (packagedResult.zipBlob) {
        dlBtn.classList.add('ready')
        dlBtn.textContent = `⬇ Download ZIP (${packagedResult.zipSizeMb} MB)`
        if (lastAssetMode !== 'assets-only') {
          triggerFileDownload(packagedResult.zipBlob, `${location.hostname}-export-${Date.now()}.zip`)
        }
      }
      $('preview-clone-btn').classList.remove('hidden')
      progress(100, 'Code export ready', `Fidelity ${fidelity.scores.overall}/100 · ${packagedResult.zipSizeMb} MB ZIP ready`)
    } catch (e) {
      if (e instanceof CancelError) {
        progress(0, 'Cancelled', 'Code export stopped.')
      } else {
        const msg = e instanceof Error ? e.message : String(e)
        logger.error(`Code export failed: ${msg}`)
        progress(0, 'Failed', msg)
      }
    } finally {
      stabRestore?.()
      ensureHostMounted()
      ensureHostVisible()
      busy = false
      $<HTMLButtonElement>('export-code-btn').disabled = false
      $('scan').textContent = 'Run Snapshot & Stabilize'
      $('scan').classList.remove('stop')
      $('dot').classList.remove('on')
      syncLogs()
    }
  }

  $('scan').addEventListener('click', () => {
    if (busy) cancelled = true
    else void runSnapshotScan()
  })
  $('export-code-btn').addEventListener('click', () => {
    if (!busy) void runExportAsCode()
  })
  $('dl-zip-btn').addEventListener('click', async () => {
    if (!packagedResult) return
    const assetMode = $<HTMLSelectElement>('asset-mode').value as AssetMode
    let blob = packagedResult.zipBlob
    if (assetMode === 'assets-only') {
      blob = await buildAssetsOnlyZipBlob(packagedResult.assets, logger, progress, checkCancel)
      progress(100, 'Code export ready', `Selected assets ZIP ready (${(blob.size / (1024 * 1024)).toFixed(2)} MB)`)
    }
    if (blob) {
      triggerFileDownload(blob, `${location.hostname}-${assetMode === 'assets-only' ? 'assets' : 'export'}-${Date.now()}.zip`)
    }
  })
  $('preview-clone-btn').addEventListener('click', () => {
    if (!packagedResult) return
    if (previewBlobUrl) URL.revokeObjectURL(previewBlobUrl)
    previewBlobUrl = URL.createObjectURL(new Blob([packagedResult.previewHtml], { type: 'text/html' }))
    $<HTMLIFrameElement>('preview-frame').src = previewBlobUrl
    $('preview-modal').classList.remove('hidden')
  })
  $('close-preview').addEventListener('click', () => {
    $('preview-modal').classList.add('hidden')
    if (previewBlobUrl) {
      URL.revokeObjectURL(previewBlobUrl)
      previewBlobUrl = null
    }
  })

  // Assets-only batch selectors
  $('as-all').addEventListener('click', () => {
    sh.querySelectorAll<HTMLInputElement>('#asset-grid input[type="checkbox"]').forEach((c) => {
      c.checked = true
      c.dispatchEvent(new Event('change'))
    })
  })
  $('as-none').addEventListener('click', () => {
    sh.querySelectorAll<HTMLInputElement>('#asset-grid input[type="checkbox"]').forEach((c) => {
      c.checked = false
      c.dispatchEvent(new Event('change'))
    })
  })
  $('as-img').addEventListener('click', () => {
    const entries = new Map((packagedResult?.assets || []).map((a) => [a.id, a]))
    sh.querySelectorAll<HTMLInputElement>('#asset-grid input[type="checkbox"]').forEach((c) => {
      const a = entries.get(c.dataset.aid || '')
      c.checked = Boolean(a && (a.category === 'images' || a.category === 'svg'))
      c.dispatchEvent(new Event('change'))
    })
  })

  // Snapshot / Figma / AI Spec actions
  $('download').addEventListener('click', () => {
    if (!snapshotResult) return
    triggerFileDownload(new Blob([JSON.stringify(snapshotResult)], { type: 'application/json' }), `component-shelf-${location.hostname}-${Date.now()}.json`)
  })
  $('copy').addEventListener('click', async () => {
    if (!snapshotResult) return
    const raw = JSON.stringify(snapshotResult)
    const ok = await copyClipboard(raw)
    progress(100, ok ? 'Copied JSON' : 'Clipboard unavailable', ok ? `${(raw.length / (1024 * 1024)).toFixed(2)} MB copied.` : 'Use Download .json instead.')
  })
  $('dl-figma-report').addEventListener('click', () => {
    if (!figmaReport) return
    triggerFileDownload(new Blob([JSON.stringify(figmaReport, null, 2)], { type: 'application/json' }), `figma-export-report-${location.hostname}.json`)
  })
  $('aispec').addEventListener('click', async () => {
    if (!latestSpecMd) return
    const ok = await copyClipboard(latestSpecMd)
    if (ok) progress(100, `Copied AI Spec (${(latestSpecMd.length / 1024).toFixed(1)} KB)`, 'Paste into Antigravity / Cursor / Claude.')
    else triggerFileDownload(new Blob([latestSpecMd], { type: 'text/markdown' }), `${location.hostname}-design-spec.md`)
  })
  $('dl-aispec').addEventListener('click', () => {
    if (!latestSpecMd) return
    triggerFileDownload(new Blob([latestSpecMd], { type: 'text/markdown' }), `${location.hostname}-design-spec.md`)
  })
  $('copy-logs').addEventListener('click', async (ev) => {
    ev.preventDefault()
    ev.stopPropagation()
    const ok = await copyClipboard($('log-box').textContent || '')
    if (ok) progress(100, 'Logs copied', 'Warning/error log copied to clipboard.')
  })

  // Presence handshake for Component Shelf setup page
  if (/^(aaryanbanskota\.github\.io|localhost|127\.0\.0\.1)$/i.test(location.hostname)) {
    document.documentElement.dataset.csUserscriptVersion = SCANNER_VERSION
  }
  window.addEventListener('message', (ev) => {
    if (!ev.data || typeof ev.data !== 'object') return
    if (ev.data.type === 'CS_USERSCRIPT_PING') {
      window.postMessage({ type: 'CS_USERSCRIPT_PONG', version: SCANNER_VERSION }, '*')
    } else if (ev.data.type === 'CS_OPEN_SCANNER') {
      $('box').classList.remove('hidden')
      $('launcher').classList.add('hidden')
    }
  })

  void sleep(0)
}
