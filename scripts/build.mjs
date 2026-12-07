import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import * as esbuild from 'esbuild'
import { exportRegistryChunks } from './export-registry.mjs'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const rootDir = path.resolve(__dirname, '..')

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
    .replace('<!--INJECT_CSS-->', `<style>${css}</style>`)
    .replace('<!--INJECT_JS-->', `<script>${js}</script>`)

  fs.writeFileSync(path.join(rootDir, 'ui.html'), html, 'utf8')
  const reg = await exportRegistryChunks()
  console.log(`[build] Built code.js, ui.html, and ${reg.chunkCount} registry chunks (${reg.chunkSize}/chunk)`)
}

build().catch((err) => {
  console.error(err)
  process.exit(1)
})
