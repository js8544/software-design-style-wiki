import fs from 'node:fs/promises'
import path from 'node:path'
import { designStyles, siteMeta } from '../src/data/designStyles'

type RouteSpec = {
  route: string
  title: string
  description: string
}

const distDir = path.resolve('dist')

const routes: RouteSpec[] = [
  {
    route: '/',
    title: `${siteMeta.title} · 首页`,
    description: '软件设计风格 Wiki 首页：像 atlas / handbook / reference front page 一样浏览整个风格语料库。',
  },
  {
    route: '/styles',
    title: `${siteMeta.title} · 风格索引`,
    description: '按类别、时代与关键词浏览软件设计风格的完整索引。',
  },
  {
    route: '/about',
    title: `${siteMeta.title} · 方法与说明`,
    description: '了解这个软件设计风格 Wiki 的范围、方法、页面原则与反馈方式。',
  },
  ...designStyles.map((style) => ({
    route: `/styles/${style.slug}`,
    title: `${siteMeta.title} · ${style.name}`,
    description: `${style.name} 条目：${style.intro}`,
  })),
]

const escapeHtml = (value: string) =>
  value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;')

async function main() {
  const templatePath = path.join(distDir, 'index.html')
  const template = await fs.readFile(templatePath, 'utf8')

  for (const spec of routes) {
    const html = template
      .replace(/<title>.*?<\/title>/, `<title>${escapeHtml(spec.title)}</title>`)
      .replace(
        /<meta name="description" content=".*?" \/>/,
        `<meta name="description" content="${escapeHtml(spec.description)}" />`,
      )

    const targetDir = spec.route === '/' ? distDir : path.join(distDir, spec.route.replace(/^\//, ''))
    await fs.mkdir(targetDir, { recursive: true })
    await fs.writeFile(path.join(targetDir, 'index.html'), html)
  }

  await fs.copyFile(path.join(distDir, 'index.html'), path.join(distDir, '404.html'))
  console.log(`Generated prerender-style HTML shells for ${routes.length} routes.`)
}

main().catch((error) => {
  console.error(error)
  process.exit(1)
})
