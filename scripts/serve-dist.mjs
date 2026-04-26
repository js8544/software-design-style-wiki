import http from 'node:http'
import fs from 'node:fs/promises'
import path from 'node:path'
import { existsSync, createReadStream } from 'node:fs'

const port = Number(process.env.PORT || 3000)
const distDir = path.resolve('dist')

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.json': 'application/json; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.ico': 'image/x-icon',
}

function safeJoin(base, target) {
  const targetPath = path.resolve(base, '.' + target)
  if (!targetPath.startsWith(base)) return null
  return targetPath
}

async function resolvePath(urlPath) {
  const decoded = decodeURIComponent(urlPath.split('?')[0])
  const clean = decoded === '/' ? '/' : decoded.replace(/\/+$/, '')

  const fileCandidate = safeJoin(distDir, clean)
  if (fileCandidate && existsSync(fileCandidate)) {
    const stat = await fs.stat(fileCandidate)
    if (stat.isFile()) return fileCandidate
    const nestedIndex = path.join(fileCandidate, 'index.html')
    if (existsSync(nestedIndex)) return nestedIndex
  }

  const routeIndex = safeJoin(distDir, path.join(clean, 'index.html'))
  if (routeIndex && existsSync(routeIndex)) return routeIndex

  const htmlCandidate = safeJoin(distDir, `${clean}.html`)
  if (htmlCandidate && existsSync(htmlCandidate)) return htmlCandidate

  const fallback = path.join(distDir, '404.html')
  return existsSync(fallback) ? fallback : path.join(distDir, 'index.html')
}

const server = http.createServer(async (req, res) => {
  const method = req.method || 'GET'
  if (!['GET', 'HEAD'].includes(method)) {
    res.writeHead(405, { 'Content-Type': 'text/plain; charset=utf-8' })
    res.end('Method Not Allowed')
    return
  }

  try {
    const filePath = await resolvePath(req.url || '/')
    const ext = path.extname(filePath)
    const contentType = MIME[ext] || 'application/octet-stream'
    const stat = await fs.stat(filePath)
    res.writeHead(filePath.endsWith('404.html') ? 404 : 200, {
      'Content-Type': contentType,
      'Content-Length': stat.size,
      'Cache-Control': ext === '.html' ? 'no-cache' : 'public, max-age=31536000, immutable',
    })
    if (method === 'HEAD') {
      res.end()
      return
    }
    createReadStream(filePath).pipe(res)
  } catch (error) {
    res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' })
    res.end(`Server error: ${error instanceof Error ? error.message : String(error)}`)
  }
})

server.listen(port, '0.0.0.0', () => {
  console.log(`Static route server listening on http://0.0.0.0:${port}`)
})
