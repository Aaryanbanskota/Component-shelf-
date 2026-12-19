import http from 'node:http'
import fs from 'node:fs'
import path from 'node:path'
import { exec } from 'node:child_process'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const rootDir = path.resolve(__dirname, '..')
const port = Number(process.env.PORT || 4173)

const mimeTypes = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
}

const clients = new Set()
let rebuildTimer = null
let building = false

function broadcast(event, data = '') {
  const payload = `event: ${event}\ndata: ${JSON.stringify(data)}\n\n`
  for (const res of clients) {
    res.write(payload)
  }
}

function triggerRebuild() {
  clearTimeout(rebuildTimer)
  rebuildTimer = setTimeout(() => {
    if (building) return
    building = true
    exec('npm run build', { cwd: rootDir }, (err, stdout, stderr) => {
      building = false
      if (err) {
        const msg = (stderr || stdout || err.message).trim().split('\n')[0]
        console.error('[build error]', msg)
        broadcast('build-error', msg)
        return
      }
      console.log('[build] rebuilt code.js and ui.html')
      broadcast('reload', 'src')
    })
  }, 150)
}

function watchDirs(dir) {
  if (!fs.existsSync(dir)) return
  fs.watch(dir, (_event, filename) => {
    if (filename && /\.(ts|css|html)$/.test(String(filename))) {
      triggerRebuild()
    }
  })
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      watchDirs(path.join(dir, entry.name))
    }
  }
}

watchDirs(path.join(rootDir, 'src'))

const routes = {
  '/': path.join(__dirname, 'index.html'),
  '/setup': path.join(rootDir, 'index.html'),
  '/index.html': path.join(rootDir, 'index.html'),
  '/components.html': path.join(rootDir, 'components.html'),
  '/docs.html': path.join(rootDir, 'docs.html'),
  '/changelog.html': path.join(rootDir, 'changelog.html'),
  '/faqs.html': path.join(rootDir, 'faqs.html'),
  '/privacy.html': path.join(rootDir, 'privacy.html'),
  '/terms.html': path.join(rootDir, 'terms.html'),
  '/404.html': path.join(rootDir, '404.html'),
  '/robots.txt': path.join(rootDir, 'robots.txt'),
  '/sitemap.xml': path.join(rootDir, 'sitemap.xml'),
  '/site/styles.css': path.join(rootDir, 'site', 'styles.css'),
  '/site/pages.css': path.join(rootDir, 'site', 'pages.css'),
  '/site/app.js': path.join(rootDir, 'site', 'app.js'),
  '/assets/logo.svg': path.join(rootDir, 'assets', 'logo.svg'),
  '/assets/logo-only.png': path.join(rootDir, 'assets', 'logo-only.png'),
  '/assets/hero-stag.jpg': path.join(rootDir, 'assets', 'hero-stag.jpg'),
  '/assets/step2-capture.png': path.join(rootDir, 'assets', 'step2-capture.png'),
  '/assets/step3-figma.png': path.join(rootDir, 'assets', 'step3-figma.png'),
  '/assets/tampermonkey-icon.webp': path.join(rootDir, 'assets', 'tampermonkey-icon.webp'),
  '/assets/tampermonkey-dashboard.jpg': path.join(rootDir, 'assets', 'tampermonkey-dashboard.jpg'),
  '/scripts/component-shelf-capture.user.js': path.join(rootDir, 'scripts', 'component-shelf-capture.user.js'),
  '/preview/figma-runtime.js': path.join(__dirname, 'figma-runtime.js'),
  '/preview/fig-ui-shim.js': path.join(__dirname, 'fig-ui-shim.js'),
  '/raw/code.js': path.join(rootDir, 'code.js'),
  '/raw/ui.html': path.join(rootDir, 'ui.html'),
  '/raw/manifest.json': path.join(rootDir, 'manifest.json'),
}

const server = http.createServer((req, res) => {
  const urlPath = (req.url || '/').split('?')[0]

  if (urlPath === '/events') {
    res.writeHead(200, {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache',
      Connection: 'keep-alive',
    })
    res.write(': connected\n\n')
    clients.add(res)
    req.on('close', () => clients.delete(res))
    return
  }

  const target = routes[urlPath]
  if (!target || !fs.existsSync(target)) {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' })
    res.end('Not found')
    return
  }

  const ext = path.extname(target)
  res.writeHead(200, {
    'Content-Type': mimeTypes[ext] || 'application/octet-stream',
    'Cache-Control': 'no-store',
  })
  fs.createReadStream(target).pipe(res)
})

server.listen(port, '127.0.0.1', () => {
  console.log(`Component shelf preview running at http://127.0.0.1:${port}`)
})
