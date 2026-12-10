import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import * as esbuild from 'esbuild'
import { exportRegistryChunks } from './export-registry.mjs'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const rootDir = path.resolve(__dirname, '..')

const USERSCRIPT_BANNER = `// ==UserScript==
// @name         Component Shelf — Website Capture
// @namespace    https://component-shelf.local/
// @version      2.0.0
// @author       Aaryan Banskota
// @description  Component shelf capture & code exporter: Stabilized DOM/Figma snapshots, Part A–J AI Design Specs, and Export as Code (Static/Live HTML+CSS+JS+Assets ZIP).
// @icon         https://aaryanbanskota.github.io/Component-shelf-/assets/logo-only.png
// @homepageURL  https://aaryanbanskota.github.io/Component-shelf-/
// @supportURL   https://github.com/Aaryanbanskota/Component-shelf-/issues
// @updateURL    https://raw.githubusercontent.com/Aaryanbanskota/Component-shelf-/main/scripts/component-shelf-capture.user.js
// @downloadURL  https://raw.githubusercontent.com/Aaryanbanskota/Component-shelf-/main/scripts/component-shelf-capture.user.js
// @match        http://*/*
// @match        https://*/*
// @noframes
// @require      https://cdn.jsdelivr.net/npm/jszip@3.10.1/dist/jszip.min.js
// @grant        GM_setClipboard
// @grant        GM_xmlhttpRequest
// @grant        GM_download
// @grant        GM_setValue
// @grant        GM_getValue
// @grant        unsafeWindow
// @connect      *
// @run-at       document-start
// ==/UserScript==
/* global JSZip, GM_setClipboard, GM_xmlhttpRequest, GM_download, GM_setValue, GM_getValue, unsafeWindow */
/* eslint-disable no-var */`

async function build() {
  // 1. Bundle Figma plugin main -> code.js
  await esbuild.build({
    entryPoints: [path.join(rootDir, 'src/plugin/main.ts')],
    bundle: true,
    platform: 'neutral',
    format: 'iife',
    target: ['es2020'],
    outfile: path.join(rootDir, 'code.js'),
    logLevel: 'silent',
  })

  // 2. Bundle UI script & CSS -> ui.html
  const [jsRes, cssRes] = await Promise.all([
    esbuild.build({
      entryPoints: [path.join(rootDir, 'src/ui/app.ts')],
      bundle: true,
      write: false,
      platform: 'browser',
      format: 'iife',
      target: ['es2020'],
      minify: true,
      logLevel: 'silent',
    }),
    esbuild.build({
      entryPoints: [path.join(rootDir, 'src/ui/styles.css')],
      bundle: true,
      write: false,
      minify: true,
      logLevel: 'silent',
    }),
  ])

  const template = fs.readFileSync(path.join(rootDir, 'src/ui/template.html'), 'utf8')
  const css = cssRes.outputFiles[0].text
  const js = jsRes.outputFiles[0].text.replace(/<\/script>/gi, '<\\/script>')

  const html = template
    .replace('<!--INJECT_CSS-->', () => `<style>${css}</style>`)
    .replace('<!--INJECT_JS-->', () => `<script>${js}</script>`)

  fs.writeFileSync(path.join(rootDir, 'ui.html'), html, 'utf8')

  // 3. Bundle modular Tampermonkey userscript -> scripts/component-shelf-capture.user.js
  await esbuild.build({
    entryPoints: [path.join(rootDir, 'src/userscript/index.ts')],
    bundle: true,
    platform: 'browser',
    format: 'iife',
    target: ['es2022'],
    charset: 'utf8',
    banner: { js: USERSCRIPT_BANNER },
    outfile: path.join(rootDir, 'scripts/component-shelf-capture.user.js'),
    logLevel: 'silent',
  })

  const reg = await exportRegistryChunks()
  console.log(`[build] Built code.js, ui.html, component-shelf-capture.user.js, and ${reg.chunkCount} registry chunks (${reg.chunkSize}/chunk)`)
}

build().catch((err) => {
  console.error(err)
  process.exit(1)
})
