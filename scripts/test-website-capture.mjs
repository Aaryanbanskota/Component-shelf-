import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import * as esbuild from 'esbuild'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const rootDir = path.resolve(__dirname, '..')

// Bundle websiteCapture modules cleanly for direct unit tests
const capBuild = await esbuild.build({
  stdin: {
    contents: `
      export * from './src/websiteCapture/types.ts';
      export * from './src/websiteCapture/validateCapture.ts';
      export * from './src/websiteCapture/parseCapture.ts';
      export * from './src/websiteCapture/styleMappers.ts';
      export * from './src/websiteCapture/assetLoader.ts';
      export * from './src/websiteCapture/buildFigmaNodes.ts';
      export * from './src/websiteCapture/agentSpec.ts';
      export * from './src/registry/githubCache.ts';
    `,
    resolveDir: rootDir,
    loader: 'ts',
  },
  bundle: true,
  platform: 'node',
  format: 'esm',
  write: false,
})
const wc = await import('data:text/javascript;base64,' + Buffer.from(capBuild.outputFiles[0].text).toString('base64'))

// 1. Color & style mappers
assert.deepEqual(wc.parseCssColor('#000'), { r: 0, g: 0, b: 0, a: 1 })
assert.equal(Math.round(wc.parseCssColor('rgba(255, 0, 128, 0.5)').a * 10), 5)
assert.equal(wc.cssColorToSolidPaint('transparent'), null)
assert.deepEqual(wc.parsePadding([10, 20, 30, 40]), [10, 20, 30, 40])
assert.deepEqual(wc.parsePadding('12px 24px'), [12, 24, 12, 24])
assert.equal(wc.parseBorderRadius('12px 12px 0 0'), 12)
assert.equal(wc.parseBoxShadow('0px 8px 24px rgba(0, 0, 0, 0.2)').length, 1)
const insetAndDrop = wc.parseBoxShadow('0px 0px 0px 2px rgba(59, 130, 246, 0.5) inset, 0px 4px 12px rgba(0, 0, 0, 0.1)')
assert.equal(insetAndDrop.length, 2)
assert.equal(insetAndDrop[0].type, 'INNER_SHADOW')
assert.equal(insetAndDrop[1].type, 'DROP_SHADOW')
assert.equal(Math.round(wc.parseCssColor('hsl(220 90% 56% / 0.5)').a * 10), 5)
assert.equal(Math.round(wc.parseCssColor('color(srgb 0.2 0.4 0.6 / 0.8)').b * 10), 6)
assert.deepEqual(wc.parsePrimaryFontFamilies('"Plus Jakarta Sans", -apple-system, sans-serif'), ['Plus Jakarta Sans', 'Inter'])
assert.deepEqual(wc.parseFontWeightStyleCandidates(700), ['Bold', 'Semi Bold', 'Medium', 'Regular'])

// Auto Layout inference vs mixed/absolute fallback
const cleanFlex = {
  id: 'flex',
  type: 'container',
  bounds: { x: 0, y: 0, width: 400, height: 100 },
  style: { display: 'flex', flexDirection: 'row', gap: 12, justifyContent: 'space-between', alignItems: 'center' },
  children: [
    { id: 'c1', type: 'text', bounds: { x: 0, y: 0, width: 100, height: 24 }, text: 'One' },
    { id: 'c2', type: 'text', bounds: { x: 120, y: 0, width: 100, height: 24 }, text: 'Two' },
  ],
}
assert.equal(wc.inferAutoLayout(cleanFlex).layoutMode, 'HORIZONTAL')
assert.equal(wc.inferAutoLayout(cleanFlex).primaryAxisAlignItems, 'SPACE_BETWEEN')

const absChildFlex = {
  ...cleanFlex,
  children: [
    { id: 'c1', type: 'text', bounds: { x: 0, y: 0, width: 100, height: 24 }, text: 'One', style: { position: 'absolute' } },
  ],
}
assert.equal(wc.inferAutoLayout(absChildFlex), null)

// 2. Schema validation & error cases
const badJson = wc.parseWebsiteCapture('{not-valid-json')
assert.equal(badJson.validation.valid, false)
assert.match(badJson.validation.errors[0], /Malformed JSON/)

const wrongFormat = wc.validateCapture({ format: 'other', version: 1, source: {}, canvas: { width: 100, height: 100 }, document: { id: 'r', type: 'container', bounds: { x: 0, y: 0, width: 100, height: 100 } } })
assert.equal(wrongFormat.valid, false)

const badVersion = wc.validateCapture({ format: 'component-shelf-site-capture', version: 99, source: {}, canvas: { width: 100, height: 100 }, document: { id: 'r', type: 'container', bounds: { x: 0, y: 0, width: 100, height: 100 } } })
assert.equal(badVersion.valid, false)

const badBounds = wc.validateCapture({
  format: 'component-shelf-site-capture',
  version: 1,
  source: { url: 'https://a.com', title: 'A' },
  canvas: { width: 1200, height: 800 },
  document: { id: 'r', type: 'container', bounds: { x: 0, y: 0, width: -10, height: Number.NaN } },
})
assert.equal(badBounds.valid, false)

const badType = wc.validateCapture({
  format: 'component-shelf-site-capture',
  version: 2,
  source: { url: 'https://a.com', title: 'A' },
  canvas: { width: 1200, height: 800 },
  document: { id: 'r', type: 'widget', bounds: { x: 0, y: 0, width: 100, height: 100 } },
})
assert.equal(badType.valid, false)

// Depth > 150 guard
let deep = { id: 'leaf', type: 'text', bounds: { x: 0, y: 0, width: 10, height: 10 }, text: 'hi' }
for (let i = 0; i < 152; i++) {
  deep = { id: `n-${i}`, type: 'container', bounds: { x: 0, y: 0, width: 100, height: 100 }, children: [deep] }
}
const depthCheck = wc.validateCapture({
  format: 'component-shelf-site-capture',
  version: 2,
  source: { url: 'https://a.com', title: 'Deep' },
  canvas: { width: 100, height: 100 },
  document: deep,
})
assert.equal(depthCheck.valid, false)
assert.match(depthCheck.errors.join(' '), /Nesting depth exceeds/)

// Node limit > 60000 guard
const manyChildren = Array.from({ length: 60005 }, (_, i) => ({
  id: `c-${i}`,
  type: 'text',
  bounds: { x: 0, y: i * 10, width: 80, height: 10 },
  text: 'x',
}))
const limitCheck = wc.validateCapture({
  format: 'component-shelf-site-capture',
  version: 2,
  source: { url: 'https://a.com', title: 'Huge' },
  canvas: { width: 100, height: 50000 },
  document: { id: 'root', type: 'container', bounds: { x: 0, y: 0, width: 100, height: 50000 }, children: manyChildren },
})
assert.equal(limitCheck.valid, false)
assert.match(limitCheck.errors.join(' '), /over 60000 nodes/)

// 3. SVG Sanitizer security checks
const dirtySvg = `<svg xmlns="http://www.w3.org/2000/svg" onload="alert(1)"><script>steal()</script><foreignObject><div>bad</div></foreignObject><circle cx="10" cy="10" r="8" onclick="evil()" fill="#000"/></svg>`
const cleanSvgRes = wc.sanitizeSvgMarkup(dirtySvg)
assert.equal(cleanSvgRes.ok, true)
assert.equal(cleanSvgRes.svg.includes('<script'), false)
assert.equal(cleanSvgRes.svg.includes('onload'), false)
assert.equal(cleanSvgRes.svg.includes('onclick'), false)
assert.equal(cleanSvgRes.svg.includes('<foreignObject'), false)
assert.equal(cleanSvgRes.svg.includes('<circle'), true)

assert.equal(wc.sanitizeSvgMarkup('<div>not an svg</div>').ok, false)

// 4. End-to-end Figma capture import (font fallback, duplicate image cache, failed image placeholder, SVG, non-destructive root, rollback)
let nodeSeq = 1
function makeNode(type) {
  return {
    id: `m-${nodeSeq++}`,
    type,
    name: type,
    parent: null,
    children: [],
    x: 0,
    y: 0,
    width: 100,
    height: 100,
    layoutMode: 'NONE',
    fills: [],
    strokes: [],
    effects: [],
    appendChild(c) {
      if (c.parent && c.parent !== this) {
        const idx = c.parent.children.indexOf(c)
        if (idx >= 0) c.parent.children.splice(idx, 1)
      }
      c.parent = this
      this.children.push(c)
    },
    resize(w, h) { this.width = w; this.height = h },
    remove() {
      if (this.parent) {
        const idx = this.parent.children.indexOf(this)
        if (idx >= 0) this.parent.children.splice(idx, 1)
      }
      this.parent = null
    },
    setPluginData() {},
    getPluginData() { return '' },
    setRelaunchData() {},
  }
}

const existingUserNode = makeNode('FRAME')
existingUserNode.name = 'Existing User Work'
const page = {
  children: [existingUserNode],
  selection: [existingUserNode],
  appendChild(c) {
    c.parent = this
    if (!this.children.includes(c)) this.children.push(c)
  },
}
existingUserNode.parent = page

let zoomedNodes = []
let fetchCount = 0
globalThis.figma = {
  currentPage: page,
  viewport: {
    center: { x: 500, y: 400 },
    scrollAndZoomIntoView(nodes) { zoomedNodes = nodes },
  },
  async loadFontAsync(fn) {
    // Only allow Inter Regular and Medium; force custom font fallback test!
    if (fn.family !== 'Inter' || (fn.style !== 'Regular' && fn.style !== 'Medium')) {
      throw new Error(`Font missing: ${fn.family} ${fn.style}`)
    }
  },
  createFrame() { return makeNode('FRAME') },
  createText() { return makeNode('TEXT') },
  createRectangle() { return makeNode('RECTANGLE') },
  createNodeFromSvg(svg) {
    const f = makeNode('FRAME')
    f._svg = svg
    return f
  },
  createImage(bytes) { return { hash: `hash-${bytes.length}` } },
  async createImageAsync(url) {
    fetchCount += 1
    if (url.includes('404')) throw new Error('404 Not Found')
    return { hash: `url-hash-${url}` }
  },
}

const samplePayload = {
  format: 'component-shelf-site-capture',
  version: 1,
  source: { url: 'https://demo.site', title: 'Demo Site' },
  canvas: { width: 1200, height: 800, devicePixelRatio: 1, unit: 'px' },
  document: {
    id: 'root',
    type: 'container',
    tag: 'body',
    name: 'Page',
    bounds: { x: 0, y: 0, width: 1200, height: 800 },
    style: { backgroundColor: '#ffffff' },
    children: [
      {
        id: 't1',
        type: 'text',
        tag: 'h1',
        bounds: { x: 20, y: 20, width: 400, height: 40 },
        text: 'Editable Headline',
        style: { fontFamily: 'MissingCustomFont, sans-serif', fontWeight: 700, fontSize: 28, color: '#111827' },
      },
      {
        id: 'i1',
        type: 'image',
        bounds: { x: 20, y: 80, width: 200, height: 120 },
        asset: { kind: 'image', url: 'https://cdn.example.com/pic.png', alt: 'Hero' },
      },
      {
        id: 'i1-dup',
        type: 'image',
        bounds: { x: 240, y: 80, width: 200, height: 120 },
        asset: { kind: 'image', url: 'https://cdn.example.com/pic.png', alt: 'Hero Copy' },
      },
      {
        id: 'i2-fail',
        type: 'image',
        bounds: { x: 460, y: 80, width: 200, height: 120 },
        asset: { kind: 'image', url: 'https://cdn.example.com/404.png', alt: 'Broken Banner' },
      },
      {
        id: 's1',
        type: 'svg',
        bounds: { x: 20, y: 220, width: 32, height: 32 },
        asset: { kind: 'svg', markup: '<svg viewBox="0 0 24 24"><rect width="24" height="24"/></svg>' },
      },
      {
        id: 's2-bad',
        type: 'svg',
        bounds: { x: 60, y: 220, width: 32, height: 32 },
        asset: { kind: 'svg', markup: 'invalid-svg' },
      },
    ],
  },
}

const progressEvents = []
const report = await wc.importWebsiteCapture(samplePayload, (p) => progressEvents.push(p))
assert.equal(report.rootName, 'Capture: Demo Site')
assert.equal(report.importedImages, 2)
assert.equal(report.importedSvgs, 1)
assert.equal(fetchCount, 2, 'Duplicate pic.png must be cached & fetched only once')
assert.equal(report.warnings.length, 3, 'Missing font + failed image + invalid SVG must produce actionable warnings')
assert.match(report.warnings.join(' | '), /MissingCustomFont/)
assert.equal(page.children.includes(existingUserNode), true, 'Existing canvas work must not be deleted')
assert.equal(page.selection[0].id, report.rootId)
assert.equal(zoomedNodes[0].id, report.rootId)

// Font fallback assertion (weight 700 falls back through MissingCustomFont -> Inter Bold/Semi Bold -> Inter Medium)
const textNode = page.selection[0].children.find((n) => n.type === 'TEXT')
assert.equal(textNode.characters, 'Editable Headline')
assert.deepEqual(textNode.fontName, { family: 'Inter', style: 'Medium' })

// Second full bundle check through compiled code.js + preview/figma-runtime.js
const postedMsgs = []
const rtWindow = { addEventListener() {}, removeEventListener() {} }
globalThis.window = rtWindow
new Function(fs.readFileSync(path.join(rootDir, 'preview/figma-runtime.js'), 'utf8'))()
const rt = globalThis.window.FigmaPreviewRuntime.createFigmaRuntime({
  iframe: {
    srcdoc: '',
    contentWindow: { postMessage(m) { postedMsgs.push(m.pluginMessage) } },
  },
  onNodesChanged() {},
  onSelectionChanged() {},
  onNotify() {},
})
rt.run(fs.readFileSync(path.join(rootDir, 'code.js'), 'utf8'), '<html></html>')
await rt.figma.ui.onmessage({ type: 'import-website-capture', payload: samplePayload })
const doneMsg = postedMsgs.find((m) => m && m.type === 'capture-done')
assert.equal(Boolean(doneMsg && !doneMsg.error), true, 'code.js import-website-capture must succeed')
assert.equal(rt.page.children.length, 1)
assert.equal(rt.page.children[0].name, 'Capture: Demo Site')

// Name collision assertion on second import
const report2 = await wc.importWebsiteCapture(samplePayload)
assert.equal(report2.rootName, 'Capture: Demo Site (2)')

// Partial failure cleanup assertion: fail mid-import cleanly removes partial root only
const countBeforeFail = page.children.length
const origCreateSvg = globalThis.figma.createNodeFromSvg
globalThis.figma.createFrame = (() => {
  let n = 0
  return () => {
    n++
    if (n === 3) throw new Error('Simulated mid-import failure')
    return makeNode('FRAME')
  }
})()
await assert.rejects(() =>
  wc.importWebsiteCapture({
    ...samplePayload,
    document: {
      ...samplePayload.document,
      children: [
        { id: 'c1', type: 'container', bounds: { x: 0, y: 0, width: 50, height: 50 } },
        { id: 'c2', type: 'container', bounds: { x: 60, y: 0, width: 50, height: 50 } },
      ],
    },
  })
)
assert.equal(page.children.length, countBeforeFail, 'Partial failure rollback must leave zero orphan nodes')
globalThis.figma.createNodeFromSvg = origCreateSvg

// 5. Full v2.0.0 capture test (DPR=2 normalization, embedded PNG + SVG in assets map, gradient, per-side border, blur, rotation, video, input control, iframe, textDecoration)
const pngTinyB64 = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg=='
const svgDataB64 = 'data:image/svg+xml;base64,' + Buffer.from('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 10 10"><circle cx="5" cy="5" r="4"/></svg>').toString('base64')

const v2Payload = {
  format: 'component-shelf-site-capture',
  version: 2,
  source: { url: 'https://v2.example.com', title: 'V2 Deep Capture' },
  canvas: { width: 2880, height: 1600, devicePixelRatio: 2, unit: 'px' },
  assets: {
    'https://cdn.example.com/embedded.png': { dataUri: pngTinyB64, mime: 'image/png', bytes: 68 },
    'https://cdn.example.com/icon.svg': { dataUri: svgDataB64, mime: 'image/svg+xml', bytes: 80 },
  },
  document: {
    id: 'document-root',
    type: 'container',
    tag: 'html',
    name: 'V2 Root',
    bounds: { x: 0, y: 0, width: 2880, height: 1600 },
    style: {
      backgroundLayers: [{ kind: 'gradient', value: 'linear-gradient(135deg, #ffffff 0%, #f4f4f5 100%)' }],
    },
    children: [
      {
        id: 'card',
        type: 'container',
        tag: 'div',
        bounds: { x: 80, y: 80, width: 400, height: 200 },
        transform: { rotation: 15 },
        style: {
          radii: [24, 24, 8, 8],
          borders: { bottom: { width: 4, style: 'solid', color: 'rgb(15, 23, 42)' } },
          backdropFilter: 'blur(16px)',
          mixBlendMode: 'multiply',
        },
        children: [
          {
            id: 'emb-img',
            type: 'image',
            bounds: { x: 20, y: 20, width: 120, height: 80 },
            asset: { kind: 'image', url: 'https://cdn.example.com/embedded.png', alt: 'Embedded' },
          },
          {
            id: 'emb-svg',
            type: 'image',
            bounds: { x: 160, y: 20, width: 48, height: 48 },
            asset: { kind: 'image', url: 'https://cdn.example.com/icon.svg', alt: 'SVG Img' },
          },
          {
            id: 'vid',
            type: 'video',
            bounds: { x: 220, y: 20, width: 120, height: 80 },
            asset: { kind: 'image', url: 'https://cdn.example.com/embedded.png', alt: 'video' },
          },
          {
            id: 'chk',
            type: 'input',
            tag: 'input',
            bounds: { x: 20, y: 120, width: 32, height: 32 },
            control: { kind: 'checkbox', checked: true, accent: 'rgb(37, 99, 235)' },
            children: [],
          },
          {
            id: 'txt-ul',
            type: 'text',
            tag: 'a',
            bounds: { x: 64, y: 120, width: 200, height: 32 },
            text: 'Underlined link',
            lines: [{ text: 'Underlined link', bounds: { x: 64, y: 120, width: 200, height: 32 } }],
            style: { fontSize: 32, textDecoration: { line: 'underline' }, color: '#2563eb' },
          },
          {
            id: 'grad-headline',
            type: 'text',
            tag: 'h1',
            bounds: { x: 20, y: 180, width: 320, height: 48 },
            text: 'Gradient Title',
            lines: [{ text: 'Gradient Title', bounds: { x: 20, y: 180, width: 320, height: 48 } }],
            style: {
              fontSize: 48,
              color: 'rgba(0, 0, 0, 0)',
              fill: 'rgba(0, 0, 0, 0)',
              backgroundClip: 'text',
              backgroundLayers: [{ kind: 'gradient', value: 'linear-gradient(90deg, #ff0080, #7928ca)' }],
            },
          },
          {
            id: 'scrim-card',
            type: 'container',
            tag: 'div',
            bounds: { x: 20, y: 240, width: 120, height: 60 },
            style: {
              backgroundColor: 'rgb(10, 10, 10)',
              backgroundLayers: [
                { kind: 'gradient', value: 'linear-gradient(180deg, rgba(0,0,0,0), rgba(0,0,0,0.7))' },
                { kind: 'image', url: 'https://cdn.example.com/embedded.png', size: 'cover' },
              ],
            },
            children: [],
          },
          {
            id: 'ext-iframe',
            type: 'iframe',
            name: 'iframe: https://embed.example.com',
            crossOrigin: true,
            bounds: { x: 20, y: 160, width: 200, height: 40 },
          },
        ],
      },
    ],
  },
}

const v2Validation = wc.validateCapture(v2Payload)
assert.equal(v2Validation.valid, true)
assert.equal(v2Validation.stats.embeddedAssetCount, 2)

const v2Report = await wc.importWebsiteCapture(v2Payload, undefined, { normalizeDpr: true })
assert.equal(v2Report.rootName, 'Capture: V2 Deep Capture')
assert.equal(v2Report.importedImages, 3, 'Embedded PNG image + video poster + scrim card bg image should import without network')
assert.equal(v2Report.importedSvgs, 1, 'Embedded SVG data URI img should convert into native SVG vector frame')
const v2Root = page.selection[0]
assert.equal(v2Root.width, 1440, 'DPR=2 capture should normalize cleanly to 1440px CSS width')
assert.equal(v2Root.height, 800, 'DPR=2 capture should normalize cleanly to 800px CSS height')
const cardFrame = v2Root.children[0]
assert.equal(cardFrame.width, 200)
assert.equal(cardFrame.rotation, -15)
assert.equal(cardFrame.strokeBottomWeight, 2)
assert.equal(cardFrame.topLeftRadius, 12)
assert.equal(cardFrame.bottomRightRadius, 4)

const gradHeadline = cardFrame.children.find((n) => n.name === 'Gradient Title')
assert.equal(gradHeadline.fills[0].type, 'GRADIENT_LINEAR', 'background-clip: text must apply linear gradient fill')

const scrimCard = cardFrame.children.find((n) => n.idAttribute === 'scrim-card' || (n.fills && n.fills.length === 3))
assert.equal(scrimCard.fills[0].type, 'SOLID')
assert.equal(scrimCard.fills[1].type, 'IMAGE', 'Bottom CSS background layer must sit below top scrim in Figma fills[]')
assert.equal(scrimCard.fills[2].type, 'GRADIENT_LINEAR', 'Top CSS scrim gradient must sit on top in Figma fills[]')

// 6. Strict Auto Layout coordinate-deviation guard + gradient transforms + font weights + dashed borders
assert.equal(
  wc.shouldApplyAutoLayout(cleanFlex, wc.inferAutoLayout(cleanFlex)),
  false,
  'Auto Layout must fall back to exact browser coordinates when child y differs from centered axis'
)
const trueRowFlex = {
  id: 'true-row',
  type: 'container',
  bounds: { x: 0, y: 0, width: 220, height: 44 },
  style: { display: 'flex', flexDirection: 'row', gap: 10, padding: [10, 10, 10, 10], justifyContent: 'flex-start', alignItems: 'center' },
  children: [
    { id: 'r1', type: 'text', bounds: { x: 10, y: 10, width: 90, height: 24 }, text: 'A' },
    { id: 'r2', type: 'text', bounds: { x: 110, y: 10, width: 90, height: 24 }, text: 'B' },
  ],
}
assert.equal(wc.shouldApplyAutoLayout(trueRowFlex, wc.inferAutoLayout(trueRowFlex)), true)

const radial = wc.parseCssGradient('radial-gradient(circle at top left, rgba(255,0,0,0.8) 0%, transparent 70%)')
assert.equal(radial.type, 'GRADIENT_RADIAL')
const conic = wc.parseCssGradient('conic-gradient(from 90deg, #ff0000, #0000ff)')
assert.equal(conic.type, 'GRADIENT_ANGULAR')
const lin180 = wc.parseCssGradient('linear-gradient(180deg, #ffffff 0%, #000000 100%)')
assert.equal(lin180.type, 'GRADIENT_LINEAR')
// At 180deg (top -> bottom), top-center (0.5, 0) maps to u=0 and bottom-center (0.5, 1) maps to u=1
const m180 = lin180.gradientTransform[0]
assert.equal(Math.round(m180[0] * 0.5 + m180[1] * 0 + m180[2]), 0)
assert.equal(Math.round(m180[0] * 0.5 + m180[1] * 1 + m180[2]), 1)

assert.equal(wc.parseFontWeightStyleCandidates(900)[0], 'Black')
assert.equal(wc.parseFontWeightStyleCandidates(800)[0], 'Extra Bold')
assert.deepEqual(wc.parseBorders({ borders: { top: { width: 2, style: 'dashed', color: '#000' } } }).dashPattern, [6, 4])
assert.equal(wc.parseBorders({ outline: { width: 2, style: 'solid', color: '#0d99ff' } }).strokeAlign, 'OUTSIDE')

const aiSpec = wc.generateAgentDesignSpec(v2Payload)
assert.match(aiSpec, /# Website Design & Behavioral Specification — V2 Deep Capture/)
assert.match(aiSpec, /## Part A — Website Overview/)
assert.match(aiSpec, /## Part B — Global Design System/)
assert.match(aiSpec, /## Part C — Complete Page Structure/)
assert.match(aiSpec, /## Part D — Detailed Section Specifications/)
assert.match(aiSpec, /## Part E — Animation Timeline/)
assert.match(aiSpec, /## Part F — Interaction Inventory/)
assert.match(aiSpec, /## Part G — Responsive Specification/)
assert.match(aiSpec, /## Part H — Asset Registry/)
assert.match(aiSpec, /## Part I — Reconstruction Instructions/)
assert.match(aiSpec, /## Part J — Verification Checklist/)
assert.equal(aiSpec.includes('data:image/'), false, 'AI Design Spec must omit raw base64 URIs to keep context compact')

const analyzedSpec = wc.generateAgentDesignSpec({
  ...v2Payload,
  analysis: {
    scannerVersion: '1.0.0',
    capturedAt: '2026-12-08T00:00:00.000Z',
    viewport: { width: 1440, height: 900, devicePixelRatio: 2 },
    documentSize: { width: 1440, height: 800 },
    frameworks: ['HTML5 Canvas'],
    fonts: [{ family: 'Inter', weight: '700', style: 'normal', status: 'loaded' }],
    cssVariables: { '--bg': '#ffffff' },
    keyframes: [{ name: 'fade', summary: '0%: opacity: 0 | 100%: opacity: 1' }],
    breakpoints: [{ condition: '(max-width: 900px)', ruleCount: 2, changes: [{ selector: '.grid', properties: { 'grid-template-columns': '1fr' } }] }],
    coverage: { totalStylesheets: 1, accessibleStylesheets: 1, blockedStylesheets: [], scrollCheckpointsSampled: 12, probedInteractions: 1, visualScreenshotsAvailable: false, limitations: ['No PNG screenshots in userscript'] },
    sections: [{
      sectionId: 'sec-01-hero', order: 1, tag: 'section', title: 'Hero', semanticRole: 'hero',
      docBounds: { x: 0, y: 0, width: 1440, height: 800 }, marginTopPx: 0, marginBottomPx: 0, zIndex: '1', overflow: 'visible / visible',
      background: { color: '#ffffff', layers: [] }, sticky: null, internalContainer: null, horizontalTrack: null,
      compositionNotes: ['Centered hero composition'], layeringNotes: [], typographyRoles: [],
      elementTree: ['- section: { rel:(0,0), size:1440x800 }'], assetIds: ['ASSET-01'], animationIds: ['ANIM-01'], interactionIds: ['INT-01'],
      confidenceNotes: ['[Observed]'],
    }],
    animations: [{
      id: 'ANIM-01', target: 'img.hero', sectionId: 'sec-01-hero', kind: 'scroll-scrubbed', trigger: 'scroll',
      initialState: 'scale(1)', peakState: 'scale(1.05)', finalState: 'scale(1.05)', duration: 'Scroll-coupled', delay: '0s', easing: 'linear',
      scrollWindow: '0%–100%', reversible: 'Yes', confidence: 'Observed',
    }],
    interactions: [{
      id: 'INT-01', sectionId: 'sec-01-hero', tag: 'button', label: '01',
      docBounds: { x: 10, y: 10, width: 40, height: 32 }, defaultStyle: 'bg: #000', probedOutcome: 'Scrolls to step 1', probeStatus: 'Observed (probed)',
    }],
    assets: [{
      assetId: 'ASSET-01', kind: 'img', url: 'https://cdn.example.com/embedded.png', sectionId: 'sec-01-hero', elementLabel: 'img.hero',
      role: 'background-visual', intrinsicSize: '691×919px', renderedSize: '717×953px', docBounds: { x: 0, y: 0, width: 717, height: 953 },
      parentRelBounds: { x: 0, y: 0, width: 717, height: 953 }, croppedByParent: true, loadingStatus: 'loaded', confidence: 'Observed',
    }],
  },
})
assert.match(analyzedSpec, /CROPPED_BY_PARENT/)
assert.match(analyzedSpec, /Scrolls to step 1/)
assert.match(analyzedSpec, /\(max-width: 900px\)/)
assert.match(analyzedSpec, /ANIM-01/)

// 7. GitHub Lazy Category-Wise Registry & Persistent Cache tests
assert.equal(wc.sanitizeRepoSlug('https://github.com/aaryan/Component-shelf.git'), 'aaryan/Component-shelf')
const dummyCatalog = [
  ...Array.from({ length: 45 }, (_, i) => ({
    id: `act-${i}`,
    name: `Action ${i}`,
    category: 'actions',
    source: 'reui',
    level: 'primitive',
    description: 'desc',
    variants: ['Default'],
    defaultVariant: 'Default',
    defaultWidth: 260,
    referenceUrl: 'https://example.com',
    responsiveNotes: '',
  })),
  ...Array.from({ length: 40 }, (_, i) => ({
    id: `dat-${i}`,
    name: `Data ${i}`,
    category: 'data',
    source: 'reui',
    level: 'composition',
    description: 'desc',
    variants: ['Default'],
    defaultVariant: 'Default',
    defaultWidth: 680,
    referenceUrl: 'https://example.com',
    responsiveNotes: '',
  })),
]
const persistedWrites = []
const reg = new wc.GitHubLazyRegistry(dummyCatalog)
reg.updateConfig({ remoteEnabled: false })
await reg.ensureInitialBatch((key, items) => persistedWrites.push({ key, len: items.length }))
assert.equal(reg.getEntries().length, 30, 'Initial starter batch must cache only 30 components')
assert.equal(persistedWrites[0].key, 'actions:0')

// Fetching 'data' strictly pulls ONLY 'data' components, never mixing other categories!
const addedData = await reg.fetchNextBatch((key, items) => persistedWrites.push({ key, len: items.length }), 'data')
assert.equal(addedData, 30)
assert.equal(persistedWrites[1].key, 'data:0')
const dataProg = reg.getCategoryProgress().find((c) => c.category === 'data')
assert.equal(dataProg.cached, 30)
assert.equal(dataProg.total, 40)
assert.equal(reg.hasRemainingBatches('data'), true)

// Duplicate re-ensure must not re-fetch cached category
const noMore = await reg.ensureCategoryStarted('data', (key, items) => persistedWrites.push({ key, len: items.length }))
assert.equal(noMore, 0, 'Already-cached category batch 0 must not be re-fetched')

// Fetch remaining in 'data'
await reg.fetchAllInCategory('data', (key, items) => persistedWrites.push({ key, len: items.length }))
assert.equal(reg.hasRemainingBatches('data'), false, 'All data category chunks should now be cached')
assert.equal(reg.hasRemainingBatches('actions'), true, 'Other categories remain lazily uncached until requested')

// 8. Validate Studio Light v2.0.0 Tampermonkey script syntax, branding & accuracy features
const userscript = fs.readFileSync(path.join(rootDir, 'scripts/component-shelf-capture.user.js'), 'utf8')
new Function(userscript)
assert.match(userscript, /@version\s+2\.1\.0/)
assert.match(userscript, /@author\s+Aaryan Banskota/)
assert.match(userscript, /@require\s+https:\/\/cdn\.jsdelivr\.net\/npm\/jszip/)
assert.match(userscript, /@grant\s+GM_download/)
assert.match(userscript, /@grant\s+GM_setValue/)
assert.match(userscript, /\/\*\s*global JSZip,\s*GM_setClipboard,\s*GM_xmlhttpRequest,\s*GM_download,\s*GM_setValue,\s*GM_getValue,\s*unsafeWindow\s*\*\//)
assert.match(userscript, /SCANNER_VERSION\s*=\s*["']2\.1\.0["']/)
assert.match(userscript, /id="progress-track"/)
assert.match(userscript, /id="info-btn"/)
assert.match(userscript, /id="info-modal"/)
assert.match(userscript, /id="autoscroll"/)
assert.match(userscript, /id="aispec"/)
assert.match(userscript, /id="export-code-btn"/)
assert.match(userscript, /id="dl-zip-btn"/)
assert.match(userscript, /id="preview-clone-btn"/)
assert.match(userscript, /Use only on sites you own or have permission to copy/)
assert.match(userscript, /preserveDrawingBuffer:\s*true/)
assert.match(userscript, /Fixed overlays/)
assert.match(userscript, /M36 89 C13 80/)
assert.match(userscript, /@downloadURL\s+https:\/\/raw\.githubusercontent\.com\/Aaryanbanskota\/Component-shelf-\/main\/scripts\/component-shelf-capture\.user\.js/)
assert.match(userscript, /@updateURL\s+https:\/\/raw\.githubusercontent\.com\/Aaryanbanskota\/Component-shelf-\/main\/scripts\/component-shelf-capture\.user\.js/)
assert.match(userscript, /CS_USERSCRIPT_PING/)
assert.match(userscript, /Part A — Website Overview/)
assert.match(userscript, /Part J — Verification Checklist/)

// 9. Validate GitHub Pages setup site + plugin UI onboarding links
const setupHtml = fs.readFileSync(path.join(rootDir, 'index.html'), 'utf8')
const setupJs = fs.readFileSync(path.join(rootDir, 'site/app.js'), 'utf8')
const setupCss = fs.readFileSync(path.join(rootDir, 'site/styles.css'), 'utf8')
const templateHtml = fs.readFileSync(path.join(rootDir, 'src/ui/template.html'), 'utf8')
new Function(setupJs)
assert.match(setupHtml, /id="smart-install-btn"/)
assert.match(setupHtml, /id="no-tm-drawer"/)
assert.match(setupHtml, /id="installed-drawer"/)
assert.match(setupHtml, /id="setup-steps"/)
assert.match(setupCss, /\.setup-sticky/)
assert.match(setupCss, /\.particle-cta-banner/)
assert.match(setupJs, /chromewebstore\.google\.com\/detail\/tampermonkey/)
assert.match(setupJs, /addons\.mozilla\.org\/firefox\/addon\/tampermonkey/)
assert.match(setupJs, /microsoftedge\.microsoft\.com\/addons\/detail\/tampermonkey/)
assert.match(templateHtml, /id="capture-guide-card"/)
assert.match(templateHtml, /id="capture-setup-link"/)
assert.ok(fs.existsSync(path.join(rootDir, '.nojekyll')), '.nojekyll must exist for GitHub Pages')

// 10. Validate built ui.html inline script parses cleanly (guards against String.replace $&/$' corruption)
const builtUiHtml = fs.readFileSync(path.join(rootDir, 'ui.html'), 'utf8')
assert.ok(!builtUiHtml.includes('<!--INJECT_JS-->'), 'ui.html must not contain unreplaced <!--INJECT_JS-->')
assert.ok(!builtUiHtml.includes('<!--INJECT_CSS-->'), 'ui.html must not contain unreplaced <!--INJECT_CSS-->')
const uiScriptStart = builtUiHtml.indexOf('<script>', builtUiHtml.indexOf('</head>'))
const uiScriptEnd = builtUiHtml.lastIndexOf('</script>')
assert.ok(uiScriptStart >= 0 && uiScriptEnd > uiScriptStart, 'ui.html inline script block missing')
new Function(builtUiHtml.slice(uiScriptStart + 8, uiScriptEnd))

console.log('All Website Capture + GitHub Lazy Registry + Userscript v2.0.0 + Setup Site tests passed!')
