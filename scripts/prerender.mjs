/**
 * Post-build step: turns the client build in dist/ into static pages.
 *
 * For every route in every locale it writes dist/<path>.html with the
 * rendered markup and its own <head> (title, description, canonical, hreflang,
 * Open Graph, JSON-LD), plus a generated OG image in dist/og/. Also writes
 * 404.html, sitemap.xml and robots.txt.
 *
 * Expects `vite build` (→ dist/) and `vite build --ssr src/entry-server.tsx
 * --outDir dist-ssr` to have run first. Run through `pnpm build`.
 */
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

const root = process.cwd()
const distDir = path.join(root, 'dist')
const ssrDir = path.join(root, 'dist-ssr')

const server = await import(pathToFileURL(path.join(ssrDir, 'entry-server.js')).href)
const template = await readFile(path.join(distDir, 'index.html'), 'utf8')

const TITLE_PATTERN = /<title>[\s\S]*?<\/title>/
const HTML_TAG = '<html lang="en">'
const ROOT_DIV = '<div id="root"></div>'
for (const marker of [HTML_TAG, ROOT_DIV]) {
  if (!template.includes(marker)) throw new Error(`index.html is missing "${marker}"`)
}
if (!TITLE_PATTERN.test(template)) throw new Error('index.html is missing a <title>')

const font = (pkg, file) => readFile(path.join(root, 'node_modules', '@fontsource', pkg, 'files', file))
const fonts = [
  { name: 'JetBrains Mono', data: await font('jetbrains-mono', 'jetbrains-mono-latin-400-normal.woff'), weight: 400, style: 'normal' },
  { name: 'JetBrains Mono', data: await font('jetbrains-mono', 'jetbrains-mono-latin-700-normal.woff'), weight: 700, style: 'normal' },
  { name: 'Press Start 2P', data: await font('press-start-2p', 'press-start-2p-latin-400-normal.woff'), weight: 400, style: 'normal' },
]

function toHtml(page) {
  return template
    .replace(HTML_TAG, `<html lang="${page.lang}">`)
    .replace(TITLE_PATTERN, () => page.head)
    .replace(ROOT_DIV, () => `<div id="root">${page.html}</div>`)
}

async function write(relativePath, content) {
  const file = path.join(distDir, relativePath)
  await mkdir(path.dirname(file), { recursive: true })
  await writeFile(file, content)
}

// "/es/work" → "es/work.html" (not "es/work/index.html"): static hosts serve it at
// /es/work without redirecting to a trailing slash, matching the canonical URLs.
const htmlFileFor = (pagePath) => (pagePath === '/' ? 'index.html' : `${pagePath.slice(1)}.html`)

const paths = server.getPrerenderPaths()
let images = 0

for (const pagePath of paths) {
  const page = await server.render(pagePath)
  await write(htmlFileFor(pagePath), toHtml(page))

  if (page.og) {
    await write(page.og.file.slice(1), await server.renderOgImage(page.og.card, fonts))
    images++
  }
}

await write('404.html', toHtml(await server.render('/404')))
await write('sitemap.xml', server.buildSitemapXml())
await write('robots.txt', server.buildRobotsTxt())

await rm(ssrDir, { recursive: true, force: true })

console.log(`✓ prerendered ${paths.length} pages + 404.html, ${images} OG images, sitemap.xml, robots.txt`)
