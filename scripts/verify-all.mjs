import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import * as esbuild from 'esbuild'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const rootDir = path.resolve(__dirname, '..')

const codeJs = fs.readFileSync(path.join(rootDir, 'code.js'), 'utf8')
const uiHtml = fs.readFileSync(path.join(rootDir, 'ui.html'), 'utf8')
const manifest = JSON.parse(fs.readFileSync(path.join(rootDir, 'manifest.json'), 'utf8'))

// Check manifest consistency
if (!fs.existsSync(path.join(rootDir, manifest.main))) throw new Error(`Missing manifest.main: ${manifest.main}`)
if (!fs.existsSync(path.join(rootDir, manifest.ui))) throw new Error(`Missing manifest.ui: ${manifest.ui}`)

// Minimal strict Figma API mock verifying all 89 components + VariantSets
function makeNode(type) {
  return {
    type,
    name: type,
    description: '',
    parent: null,
    children: [],
    x: 0,
    y: 0,
    width: 100,
    height: 100,
    layoutMode: 'NONE',
    primaryAxisSizingMode: 'AUTO',
    counterAxisSizingMode: 'AUTO',
    layoutSizingHorizontal: 'FIXED',
    layoutSizingVertical: 'HUG',
    fills: [],
    strokes: [],
    appendChild(c) {
      c.parent = this
      this.children.push(c)
    },
    resize(w, h) {
      this.width = w
      this.height = h
    },
    setPluginData() {},
    getPluginData() { return '' },
    setRelaunchData() {},
  }
}

const page = {
  children: [],
  selection: [],
  appendChild(n) {
    n.parent = this
    this.children.push(n)
  },
}

const posted = []
const figma = {
  root: makeNode('DOCUMENT'),
  currentPage: page,
  viewport: { center: { x: 0, y: 0 }, scrollAndZoomIntoView() {} },
  async loadFontAsync() {},
  createComponent() { const n = makeNode('COMPONENT'); page.appendChild(n); return n },
  combineAsVariants(nodes, parent) {
    const s = makeNode('COMPONENT_SET')
    nodes.forEach((n) => s.appendChild(n))
    ;(parent || page).appendChild(s)
    return s
  },
  createFrame() { return makeNode('FRAME') },
  createText() { return makeNode('TEXT') },
  createRectangle() { return makeNode('RECTANGLE') },
  createEllipse() { return makeNode('ELLIPSE') },
  notify() {},
  showUI() {},
  ui: {
    resize() {},
    postMessage(m) { posted.push(m) },
    onmessage: null,
  },
}

const fn = new Function('figma', '__html__', codeJs)
fn(figma, uiHtml)

// Bundle catalog cleanly in memory for verification
const catBuild = await esbuild.build({
  entryPoints: [path.join(rootDir, 'src/catalog/index.ts')],
  bundle: true,
  write: false,
  format: 'cjs',
  platform: 'node',
})
const mod = { exports: {} }
new Function('module', 'exports', catBuild.outputFiles[0].text)(mod, mod.exports)
const { CATALOG } = mod.exports
const seenIds = new Set()
for (const e of CATALOG) {
  if (seenIds.has(e.id)) throw new Error(`Duplicate ID in catalog: ${e.id}`)
  seenIds.add(e.id)
}

const original23 = [
  'button','badge','input','textarea','select','checkbox','switch','radio',
  'tabs','card','alert','accordion','apple','dialog','dropdown','progress',
  'avatar','table','pagination','login','pricing','settings','dashboard'
]
for (const id of original23) {
  if (!seenIds.has(id)) throw new Error(`Missing original 23 component: ${id}`)
}

let builtCount = 0
let variantSetCount = 0
for (const entry of CATALOG) {
  for (const theme of ['Light', 'Dark']) {
    posted.length = 0
    await figma.ui.onmessage({
      type: 'insert',
      params: {
        item: entry.id,
        theme,
        width: 400,
        label: 'Test label',
        state: 'Expanded',
        variant: entry.defaultVariant,
        asVariantSet: false,
      },
    })
    const res = posted.find((m) => m.type === 'done')
    if (!res || res.error) throw new Error(`Failed building ${entry.id} (${theme}): ${JSON.stringify(res)}`)
    builtCount++
  }

  if (entry.variants.length > 1) {
    posted.length = 0
    await figma.ui.onmessage({
      type: 'insert',
      params: {
        item: entry.id,
        theme: 'Light',
        width: 400,
        label: '',
        state: 'Expanded',
        variant: entry.defaultVariant,
        asVariantSet: true,
      },
    })
    const res = posted.find((m) => m.type === 'done')
    if (!res || res.error) throw new Error(`Failed ComponentSet for ${entry.id}: ${JSON.stringify(res)}`)
    variantSetCount++
  }
}

console.log(
  `Verified ${CATALOG.length} catalog entries (0 duplicates, all 23 originals preserved), ` +
  `${builtCount} single Light/Dark component builds, and ${variantSetCount} ComponentSet builds.`
)
