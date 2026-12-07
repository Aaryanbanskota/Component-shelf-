import fs from 'node:fs'
import path from 'node:path'
import crypto from 'node:crypto'
import { fileURLToPath } from 'node:url'
import * as esbuild from 'esbuild'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const rootDir = path.resolve(__dirname, '..')
const CHUNK_SIZE = 30

export async function exportRegistryChunks() {
  const res = await esbuild.build({
    entryPoints: [path.join(rootDir, 'src/catalog/index.ts')],
    bundle: true,
    write: false,
    platform: 'node',
    format: 'esm',
    target: ['es2020'],
  })

  const modUrl = 'data:text/javascript;base64,' + Buffer.from(res.outputFiles[0].text).toString('base64')
  const { CATALOG } = await import(modUrl)

  const outDir = path.join(rootDir, 'registry')
  const chunksDir = path.join(outDir, 'chunks')
  fs.mkdirSync(chunksDir, { recursive: true })

  // Remove stale chunk files if count shrank
  for (const f of fs.readdirSync(chunksDir)) {
    if (/^chunk-\d+\.json$/.test(f)) fs.unlinkSync(path.join(chunksDir, f))
  }

  const chunkMeta = []
  const fullHash = crypto.createHash('sha1')

  for (let i = 0; i < CATALOG.length; i += CHUNK_SIZE) {
    const idx = Math.floor(i / CHUNK_SIZE)
    const slice = CATALOG.slice(i, i + CHUNK_SIZE)
    const fileName = `chunk-${String(idx).padStart(2, '0')}.json`
    const chunkJson = JSON.stringify({
      chunkIndex: idx,
      count: slice.length,
      items: slice,
    })
    const hash = crypto.createHash('sha1').update(chunkJson).digest('hex').slice(0, 12)
    fullHash.update(hash)
    fs.writeFileSync(path.join(chunksDir, fileName), chunkJson, 'utf8')
    chunkMeta.push({
      id: idx,
      file: `chunks/${fileName}`,
      count: slice.length,
      hash,
      categories: [...new Set(slice.map((item) => item.category))],
      ids: slice.map((item) => item.id),
    })
  }

  const indexObj = {
    schema: 'component-shelf-registry',
    version: 1,
    totalComponents: CATALOG.length,
    chunkSize: CHUNK_SIZE,
    chunkCount: chunkMeta.length,
    etag: fullHash.digest('hex').slice(0, 16),
    generatedAt: new Date().toISOString(),
    chunks: chunkMeta,
  }

  fs.writeFileSync(path.join(outDir, 'index.json'), JSON.stringify(indexObj, null, 2), 'utf8')
  return indexObj
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  exportRegistryChunks()
    .then((meta) => {
      console.log(`[registry] Exported ${meta.totalComponents} components into ${meta.chunkCount} chunks (${meta.chunkSize}/chunk) at registry/`)
    })
    .catch((err) => {
      console.error(err)
      process.exit(1)
    })
}
