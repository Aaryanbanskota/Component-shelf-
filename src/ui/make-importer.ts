import { ComponentEntry } from '../catalog/types'
import { ImportedSiteSection, ImportedSiteSpec } from '../plugin/builders/sites'

async function inflateRaw(bytes: Uint8Array): Promise<Uint8Array> {
  if (typeof DecompressionStream !== 'undefined') {
    const ds = new DecompressionStream('deflate-raw')
    const writer = ds.writable.getWriter()
    const copy = new Uint8Array(bytes.byteLength)
    copy.set(bytes)
    void writer.write(copy)
    void writer.close()
    const out = await new Response(ds.readable).arrayBuffer()
    return new Uint8Array(out)
  }
  throw new Error('Browser DecompressionStream("deflate-raw") is required to import .make files.')
}

async function readZipEntries(buffer: ArrayBuffer): Promise<Map<string, Uint8Array>> {
  const bytes = new Uint8Array(buffer)
  const view = new DataView(buffer)

  // Locate End of Central Directory (PK\x05\x06)
  let eocd = -1
  for (let i = bytes.length - 22; i >= Math.max(0, bytes.length - 65558); i--) {
    if (view.getUint32(i, true) === 0x06054b50) {
      eocd = i
      break
    }
  }
  if (eocd === -1) throw new Error('Invalid .make archive (not a valid ZIP file).')

  const totalEntries = view.getUint16(eocd + 10, true)
  let cdOffset = view.getUint32(eocd + 16, true)
  const files = new Map<string, Uint8Array>()

  for (let i = 0; i < totalEntries; i++) {
    if (view.getUint32(cdOffset, true) !== 0x02014b50) break
    const method = view.getUint16(cdOffset + 10, true)
    const compSize = view.getUint32(cdOffset + 20, true)
    const nameLen = view.getUint16(cdOffset + 28, true)
    const extraLen = view.getUint16(cdOffset + 30, true)
    const commentLen = view.getUint16(cdOffset + 32, true)
    const localOffset = view.getUint32(cdOffset + 42, true)
    const name = new TextDecoder().decode(bytes.subarray(cdOffset + 46, cdOffset + 46 + nameLen))
    cdOffset += 46 + nameLen + extraLen + commentLen

    if (name.endsWith('/')) continue
    const lNameLen = view.getUint16(localOffset + 26, true)
    const lExtraLen = view.getUint16(localOffset + 28, true)
    const dataStart = localOffset + 30 + lNameLen + lExtraLen
    const slice = bytes.subarray(dataStart, dataStart + compSize)

    if (method === 0) {
      files.set(name, slice)
    } else if (method === 8) {
      files.set(name, await inflateRaw(slice))
    }
  }

  return files
}

function rgbStrToHex(r: number, g: number, b: number): string {
  const h = (n: number) => Math.max(0, Math.min(255, Math.round(n))).toString(16).padStart(2, '0')
  return `#${h(r)}${h(g)}${h(b)}`
}

function extractTextTokens(htmlSlice: string): string[] {
  const raw = Array.from(htmlSlice.matchAll(/>([^<>{}\n]{2,160})</g)).map((m) =>
    m[1].replace(/&amp;/g, '&').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim()
  )
  const seen = new Set<string>()
  const out: string[] = []
  for (const t of raw) {
    if (!t || t.startsWith('http') || seen.has(t)) continue
    seen.add(t)
    out.push(t)
  }
  return out
}

export interface ParsedMakeResult {
  entry: ComponentEntry
  spec: ImportedSiteSpec
}

export async function parseMakeFile(buffer: ArrayBuffer, filename: string): Promise<ParsedMakeResult> {
  const entries = await readZipEntries(buffer)
  let siteTitle = filename.replace(/\.make$/i, '').replace(/[_-]+/g, ' ')

  const metaRaw = entries.get('meta.json')
  if (metaRaw) {
    try {
      const meta = JSON.parse(new TextDecoder().decode(metaRaw)) as { file_name?: string }
      if (meta.file_name) {
        siteTitle = meta.file_name
          .replace(/^https?:\/\//, '')
          .replace(/\s+by\s+.*$/i, '')
          .replace(/\/+$/, '')
      }
    } catch {}
  }

  const figBytes = entries.get('canvas.fig')
  if (!figBytes || figBytes.length < 20) {
    throw new Error('Missing canvas.fig inside .make archive.')
  }

  const figView = new DataView(figBytes.buffer, figBytes.byteOffset, figBytes.byteLength)
  let pos = 12 // skip 8-byte magic ('fig-make' / 'fig-kiwi') + 4-byte version
  const chunks: Uint8Array[] = []
  while (pos + 4 <= figBytes.length) {
    const clen = figView.getUint32(pos, true)
    pos += 4
    if (pos + clen > figBytes.length) break
    chunks.push(figBytes.subarray(pos, pos + clen))
    pos += clen
  }
  if (chunks.length < 2) {
    throw new Error('Unsupported canvas.fig chunk layout in .make file.')
  }

  const msgBytes = await inflateRaw(chunks[1])
  const decoded = new TextDecoder('utf-8', { fatal: false }).decode(msgBytes)
  const appStart = decoded.indexOf('export default function App()')
  const jsxStart = appStart !== -1 ? appStart : decoded.indexOf('import React')
  const jsxEnd = jsxStart !== -1 ? decoded.indexOf(');}', jsxStart) : -1
  const jsx =
    jsxStart !== -1
      ? decoded.slice(jsxStart, jsxEnd !== -1 ? jsxEnd + 3 : decoded.length)
      : decoded

  // Extract accent color & background tones
  const rgbMatches = Array.from(jsx.matchAll(/bg-\[rgb\((\d+),\s*_?(\d+),\s*_?(\d+)\)\]/g))
  let accentHex = '#0d99ff'
  let bgHex = '#ffffff'
  for (const m of rgbMatches) {
    const r = Number(m[1]), g = Number(m[2]), b = Number(m[3])
    const max = Math.max(r, g, b), min = Math.min(r, g, b)
    if (max - min > 35 && accentHex === '#0d99ff') {
      accentHex = rgbStrToHex(r, g, b)
    } else if (r > 240 && g > 240 && b > 240) {
      bgHex = rgbStrToHex(r, g, b)
    }
  }

  const sections: ImportedSiteSection[] = []

  // Nav
  const navMatch = jsx.match(/<nav[\s\S]*?<\/nav>/)
  if (navMatch) {
    const navTexts = extractTextTokens(navMatch[0])
    if (navTexts.length) {
      sections.push({
        kind: 'nav',
        title: navTexts[0],
        items: navTexts.slice(1, 6),
      })
    }
  }

  // Sections
  const secMatches = Array.from(jsx.matchAll(/<section[\s\S]*?<\/section>/g))
  secMatches.forEach((m, idx) => {
    const texts = extractTextTokens(m[0])
    if (!texts.length) return
    if (idx === 0) {
      sections.push({
        kind: 'hero',
        title: texts.slice(0, 3).join(' '),
        subtitle: texts[3] || '',
        items: texts.slice(4, 6),
      })
    } else {
      sections.push({
        kind: texts.length >= 4 ? 'grid' : 'section',
        title: texts[0],
        subtitle: texts[1],
        items: texts.slice(1, 7),
      })
    }
  })

  // Fallback if site uses <div>/<a> layout instead of <section> (e.g. Framer exports)
  if (sections.length < 2) {
    const allTexts = extractTextTokens(jsx)
    if (allTexts.length) {
      sections.push({
        kind: 'hero',
        title: allTexts[0] || siteTitle,
        subtitle: allTexts[1] || '',
        items: allTexts.slice(2, 4),
      })
      if (allTexts.length > 4) {
        sections.push({
          kind: 'grid',
          title: 'Page sections & content',
          items: allTexts.slice(4, 12),
        })
      }
    }
  }

  // Footer
  const footMatch = jsx.match(/<footer[\s\S]*?<\/footer>/)
  if (footMatch) {
    const footTexts = extractTextTokens(footMatch[0])
    if (footTexts.length) {
      sections.push({
        kind: 'footer',
        title: siteTitle,
        items: footTexts.slice(0, 5),
      })
    }
  }

  const safeId = `make-${siteTitle.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 32) || Date.now()}`
  const spec: ImportedSiteSpec = {
    id: safeId,
    name: siteTitle,
    bgHex,
    fgHex: '#09090b',
    mutedHex: '#71717a',
    accentHex,
    sections,
  }

  const entry: ComponentEntry = {
    id: safeId,
    name: `${siteTitle} (Imported .make)`,
    category: 'templates',
    source: 'framer',
    defaultWidth: 960,
    description: `Full site imported from ${filename} (${sections.length} parsed sections, editable Figma Auto Layout).`,
    referenceUrl: 'https://www.framer.com/marketplace/templates',
    variants: ['Full Page'],
    defaultVariant: 'Full Page',
    interactiveFeatures: ['Imported from .make archive — click sections & CTAs'],
    responsiveNotes: 'Converted into responsive Figma Auto Layout sections.',
    tags: ['make', 'imported', 'site', siteTitle.toLowerCase()],
  }

  return { entry, spec }
}
