import { LogCollector } from './types'

export const SVG_NS = 'http://www.w3.org/2000/svg'
export const SKIP_TAGS = new Set([
  'SCRIPT', 'STYLE', 'NOSCRIPT', 'TEMPLATE', 'META', 'LINK', 'HEAD', 'TITLE',
  'BASE', 'SOURCE', 'TRACK', 'PARAM', 'BR', 'WBR', 'DATALIST', 'AREA', 'MAP',
])
export const REPLACED_TAGS = new Set([
  'img', 'video', 'canvas', 'iframe', 'input', 'textarea', 'select', 'object', 'embed',
])

export const sleep = (ms: number): Promise<void> => new Promise((r) => setTimeout(r, ms))
export const waitRaf = (): Promise<void> => new Promise((r) => requestAnimationFrame(() => r()))
export const waitRaf2 = (): Promise<void> => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(() => r())))

export const num = (v: unknown): number => {
  const n = parseFloat(String(v ?? ''))
  return Number.isFinite(n) ? n : 0
}
export const r2 = (v: number): number => Math.round(v * 100) / 100
export const tidy = (s: unknown): string => String(s || '').replace(/\s+/g, ' ').trim()

export class CancelError extends Error {
  constructor() {
    super('Export cancelled by user')
    this.name = 'CancelError'
  }
}

export function createLogger(): LogCollector {
  const entries: Array<{ level: 'info' | 'warn' | 'error'; time: string; message: string }> = []
  const push = (level: 'info' | 'warn' | 'error', msg: string) => {
    const time = new Date().toISOString().slice(11, 19)
    entries.push({ level, time, message: msg })
  }
  return {
    info: (m) => push('info', m),
    warn: (m) => push('warn', m),
    error: (m) => push('error', m),
    getEntries: () => [...entries],
  }
}

/**
 * Generates a stable CSS selector path for any DOM element so animations,
 * interactions, and ScrollTriggers can re-target it reliably in cloned HTML.
 */
export function stableCssSelector(el: Element | null): string {
  if (!el || el.nodeType !== 1) return ''
  if (el === document.documentElement) return 'html'
  if (el === document.body) return 'body'
  if (el.id && /^[A-Za-z_][\w-]*$/.test(el.id)) {
    try {
      if (document.querySelectorAll(`#${CSS.escape(el.id)}`).length === 1) {
        return `#${CSS.escape(el.id)}`
      }
    } catch {
      // ignore invalid escape
    }
  }
  const parts: string[] = []
  let cur: Element | null = el
  while (cur && cur.nodeType === 1 && cur !== document.documentElement) {
    if (cur.id && /^[A-Za-z_][\w-]*$/.test(cur.id)) {
      try {
        if (document.querySelectorAll(`#${CSS.escape(cur.id)}`).length === 1) {
          parts.unshift(`#${CSS.escape(cur.id)}`)
          break
        }
      } catch {
        // continue walking
      }
    }
    const tag = cur.tagName.toLowerCase()
    const parent: Element | null = cur.parentElement
    if (!parent) {
      parts.unshift(tag)
      break
    }
    const siblings = Array.from(parent.children).filter((s: Element) => s.tagName === cur!.tagName)
    if (siblings.length === 1) {
      parts.unshift(tag)
    } else {
      const idx = siblings.indexOf(cur) + 1
      parts.unshift(`${tag}:nth-of-type(${idx})`)
    }
    cur = parent
    if (cur === document.body) {
      parts.unshift('body')
      break
    }
  }
  return parts.join(' > ')
}

export function resolveUrl(raw: string | null | undefined, base = document.baseURI): string {
  if (!raw) return ''
  const trimmed = raw.trim()
  if (!trimmed || trimmed.startsWith('#') || /^(?:javascript|mailto|tel|about):/i.test(trimmed)) return ''
  if (/^(?:data|blob):/i.test(trimmed)) return trimmed
  try {
    return new URL(trimmed, base).href
  } catch {
    return trimmed
  }
}

export function isFullscreenOverlay(el: Element): boolean {
  if (!el || el.nodeType !== 1) return false
  const cs = getComputedStyle(el)
  if (cs.position !== 'fixed') return false
  const r = el.getBoundingClientRect()
  const idCls = `${el.id || ''} ${typeof el.className === 'string' ? el.className : ''}`
  return (
    r.width >= window.innerWidth * 0.85 &&
    r.height >= window.innerHeight * 0.85 &&
    (cs.pointerEvents === 'none' || /preloader|loader|splash/i.test(idCls))
  )
}

const colorCanvas = typeof document !== 'undefined' ? document.createElement('canvas') : null
if (colorCanvas) {
  colorCanvas.width = 1
  colorCanvas.height = 1
}
const colorCtx = colorCanvas ? colorCanvas.getContext('2d', { willReadFrequently: true }) : null
const colorCache = new Map<string, string | null>()

export function normColor(c: string | null | undefined): string | null {
  if (!c) return null
  const trimmed = c.trim()
  if (!trimmed || trimmed === 'transparent' || trimmed === 'none' || trimmed === 'rgba(0, 0, 0, 0)') return null
  if (/^rgba?\([^/]*,/.test(trimmed)) {
    return /^rgba/.test(trimmed) && /,\s*0(?:\.0+)?\s*\)$/.test(trimmed) ? null : trimmed
  }
  if (colorCache.has(trimmed)) return colorCache.get(trimmed) ?? null
  let v: string | null = null
  try {
    if (colorCtx) {
      if (typeof CSS !== 'undefined' && typeof CSS.supports === 'function' && !CSS.supports('color', trimmed)) {
        colorCache.set(trimmed, null)
        return null
      }
      colorCtx.clearRect(0, 0, 1, 1)
      colorCtx.fillStyle = 'rgba(0, 0, 0, 0)'
      colorCtx.fillStyle = trimmed
      colorCtx.fillRect(0, 0, 1, 1)
      const d = colorCtx.getImageData(0, 0, 1, 1).data
      v = d[3] === 0 ? null : `rgba(${d[0]}, ${d[1]}, ${d[2]}, ${+(d[3] / 255).toFixed(3)})`
    } else {
      v = trimmed
    }
  } catch {
    v = trimmed
  }
  colorCache.set(trimmed, v)
  return v
}

export function normColorsInCss(str: string, currentCol?: string): string {
  if (!str || str === 'none') return str
  if (currentCol && /currentcolor/i.test(str)) {
    str = str.replace(/currentcolor/gi, normColor(currentCol) || currentCol)
  }
  const fns = /(?:oklch|oklab|lch|lab|hsla?|color-mix|color)\(/gi
  let out = ''
  let idx = 0
  let m: RegExpExecArray | null
  while ((m = fns.exec(str))) {
    if (m.index < idx) continue
    out += str.slice(idx, m.index)
    const start = m.index
    let i = m.index + m[0].length - 1
    let depth = 0
    for (; i < str.length; i++) {
      if (str[i] === '(') depth++
      else if (str[i] === ')') {
        depth--
        if (depth === 0) {
          i++
          break
        }
      }
    }
    const token = str.slice(start, i)
    out += normColor(token) || token
    idx = i
    fns.lastIndex = i
  }
  return out + str.slice(idx)
}

export function splitTopLevel(str: string): string[] {
  const out: string[] = []
  let depth = 0
  let cur = ''
  let q: string | null = null
  for (const ch of String(str || '')) {
    if (q) {
      cur += ch
      if (ch === q) q = null
      continue
    }
    if (ch === '"' || ch === "'") {
      q = ch
      cur += ch
      continue
    }
    if (ch === '(') depth++
    if (ch === ')') depth--
    if (ch === ',' && depth === 0) {
      out.push(cur.trim())
      cur = ''
    } else {
      cur += ch
    }
  }
  if (cur.trim()) out.push(cur.trim())
  return out
}

export interface ParsedMatrix {
  a: number
  b: number
  c: number
  d: number
  e: number
  f: number
}

export function parseMatrix(t: string | null | undefined): ParsedMatrix | null {
  if (!t || t === 'none') return null
  const m = t.match(/^matrix\(([^)]+)\)$/)
  if (m) {
    const a = m[1].split(',').map(Number)
    return { a: a[0], b: a[1], c: a[2], d: a[3], e: a[4], f: a[5] }
  }
  const m3 = t.match(/^matrix3d\(([^)]+)\)$/)
  if (m3) {
    const a = m3[1].split(',').map(Number)
    return { a: a[0], b: a[1], c: a[4], d: a[5], e: a[12], f: a[13] }
  }
  return null
}

declare const GM_xmlhttpRequest:
  | ((opts: {
      method: string
      url: string
      responseType?: string
      timeout?: number
      headers?: Record<string, string>
      onload?: (res: { status: number; response: Blob; responseHeaders?: string; finalUrl?: string }) => void
      onerror?: () => void
      ontimeout?: () => void
      onabort?: () => void
    }) => { abort?: () => void } | void)
  | undefined

/** Fetch a URL via GM_xmlhttpRequest (bypasses CORS), with retry + backoff + hard timeout */
export function gmFetchBlob(
  url: string,
  opts: { timeoutMs?: number; retries?: number } = {}
): Promise<{ blob: Blob; contentType: string; finalUrl: string }> {
  const timeoutMs = opts.timeoutMs ?? 10000
  const retries = opts.retries ?? 1

  const attempt = (n: number): Promise<{ blob: Blob; contentType: string; finalUrl: string }> =>
    new Promise<{ blob: Blob; contentType: string; finalUrl: string }>((resolve, reject) => {
      if (!/^https?:/i.test(url) || typeof GM_xmlhttpRequest !== 'function') {
        const ctl = new AbortController()
        const timer = setTimeout(() => ctl.abort(), timeoutMs)
        fetch(url, /^https?:/i.test(url) ? { mode: 'cors', credentials: 'omit', signal: ctl.signal } : { signal: ctl.signal })
          .then(async (r) => {
            if (!r.ok) throw new Error(`HTTP ${r.status}`)
            const blob = await r.blob()
            const ct = (r.headers.get('content-type') || blob.type || '').split(';')[0].trim().toLowerCase()
            resolve({ blob, contentType: ct, finalUrl: r.url || url })
          })
          .catch(reject)
          .finally(() => clearTimeout(timer))
        return
      }

      let settled = false
      let reqHandle: { abort?: () => void } | void
      const done = (fn: () => void) => {
        if (settled) return
        settled = true
        clearTimeout(hardTimer)
        fn()
      }
      const hardTimer = setTimeout(() => {
        try {
          reqHandle?.abort?.()
        } catch {
          // ignore abort failure
        }
        done(() => reject(new Error('Request hard timeout')))
      }, timeoutMs + 1500)

      try {
        reqHandle = GM_xmlhttpRequest({
          method: 'GET',
          url,
          responseType: 'blob',
          timeout: timeoutMs,
          headers: { Accept: '*/*' },
          onload: (res: { status: number; response: Blob; responseHeaders?: string; finalUrl?: string }) => {
            if (res.status >= 200 && res.status < 300 && res.response) {
              const ctMatch = (res.responseHeaders || '').match(/content-type:\s*([^\r\n;]+)/i)
              const ct = (res.response.type || (ctMatch ? ctMatch[1] : '') || '').trim().toLowerCase()
              done(() => resolve({ blob: res.response, contentType: ct, finalUrl: res.finalUrl || url }))
            } else {
              done(() => reject(new Error(`HTTP ${res.status}`)))
            }
          },
          onerror: () => done(() => reject(new Error('Network error'))),
          ontimeout: () => done(() => reject(new Error('Request timeout'))),
          onabort: () => done(() => reject(new Error('Request aborted'))),
        })
      } catch (err) {
        done(() => reject(err instanceof Error ? err : new Error(String(err))))
      }
    }).catch(async (err) => {
      if (n < retries) {
        await sleep(250 * Math.pow(2, n))
        return attempt(n + 1)
      }
      throw err
    })

  return attempt(0)
}
