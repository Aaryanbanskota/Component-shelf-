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
  const { CATALOG, CATEGORIES } = await import(modUrl)

  const outDir = path.join(rootDir, 'registry')
  const oldChunksDir = path.join(outDir, 'chunks')
  if (fs.existsSync(oldChunksDir)) {
    fs.rmSync(oldChunksDir, { recursive: true, force: true })
  }

  const catsDir = path.join(outDir, 'categories')
  const stageDir = path.join(outDir, `.categories.stage.${process.pid}`)
  fs.rmSync(stageDir, { recursive: true, force: true })
  fs.mkdirSync(stageDir, { recursive: true })

  const chunksMeta = []
  const categoriesMeta = {}
  const fullHash = crypto.createHash('sha1')

  // Group strictly by CategoryId so users can fetch & cache any category independently
  for (const catInfo of CATEGORIES) {
    const catId = catInfo.id
    const catItems = CATALOG.filter((item) => item.category === catId)
    const catDir = path.join(stageDir, catId)
    fs.mkdirSync(catDir, { recursive: true })

    const catChunks = []
    for (let i = 0; i < catItems.length; i += CHUNK_SIZE) {
      const idx = Math.floor(i / CHUNK_SIZE)
      const slice = catItems.slice(i, i + CHUNK_SIZE)
      const fileName = `chunk-${String(idx).padStart(2, '0')}.json`
      const relFile = `categories/${catId}/${fileName}`
      const key = `${catId}:${idx}`
      const chunkJson = JSON.stringify({
        key,
        category: catId,
        chunkIndex: idx,
        count: slice.length,
        items: slice,
      })
      const hash = crypto.createHash('sha1').update(chunkJson).digest('hex').slice(0, 12)
      fullHash.update(hash)
      fs.writeFileSync(path.join(catDir, fileName), chunkJson, 'utf8')

      const meta = {
        key,
        category: catId,
        indexInCategory: idx,
        file: relFile,
        count: slice.length,
        hash,
        sources: [...new Set(slice.map((item) => item.source))],
        ids: slice.map((item) => item.id),
      }
      catChunks.push(meta)
      chunksMeta.push(meta)
    }

    categoriesMeta[catId] = {
      id: catId,
      label: catInfo.label,
      total: catItems.length,
      chunkCount: catChunks.length,
      chunks: catChunks,
    }
  }

  const indexObj = {
    schema: 'component-shelf-registry',
    version: 2,
    totalComponents: CATALOG.length,
    chunkSize: CHUNK_SIZE,
    chunkCount: chunksMeta.length,
    etag: fullHash.digest('hex').slice(0, 16),
    generatedAt: new Date().toISOString(),
    categories: categoriesMeta,
    chunks: chunksMeta,
  }

  const prevDir = path.join(outDir, `.categories.old.${process.pid}`)
  fs.rmSync(prevDir, { recursive: true, force: true })
  if (fs.existsSync(catsDir)) fs.renameSync(catsDir, prevDir)
  fs.renameSync(stageDir, catsDir)
  fs.rmSync(prevDir, { recursive: true, force: true })

  fs.writeFileSync(path.join(outDir, 'index.json'), JSON.stringify(indexObj, null, 2), 'utf8')
  return indexObj
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  exportRegistryChunks()
    .then((meta) => {
      console.log(
        `[registry] Exported ${meta.totalComponents} components across ${Object.keys(meta.categories).length} categories (${meta.chunkCount} chunks, ${meta.chunkSize}/chunk) at registry/`
      )
    })
    .catch((err) => {
      console.error(err)
      process.exit(1)
    })
}
