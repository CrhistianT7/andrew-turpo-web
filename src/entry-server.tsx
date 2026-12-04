/**
 * Build-time entry used by scripts/prerender.mjs (never shipped to the browser).
 * Renders each route to static HTML plus its <head> and OG image data.
 */
import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { createStaticHandler, createStaticRouter, StaticRouterProvider } from 'react-router'
import { createRoutes } from '@/app/routes'
import { SITE } from '@/shared/config/site'
import { getLocaleFromPath, stripLocale, type Locale } from '@/shared/i18n'
import { buildPageHead, ogImagePath, resolveRouteMeta, serializePageHead, type OgCard } from '@/shared/seo'

export { getPrerenderPaths } from '@/app/seo/pages'
export { buildRobotsTxt, buildSitemapXml } from '@/app/seo/sitemap'
export { renderOgImage } from '@/app/seo/og/renderOgImage'

export type RenderedPage = {
  html: string
  head: string
  lang: Locale
  /** null for pages without their own preview image (404). */
  og: { file: string; card: OgCard } | null
}

export async function render(pathname: string): Promise<RenderedPage> {
  const handler = createStaticHandler(createRoutes())
  const context = await handler.query(new Request(new URL(pathname, SITE.url)))
  if (context instanceof Response) {
    throw new Error(`Unexpected ${context.status} response while prerendering ${pathname}`)
  }

  const router = createStaticRouter(handler.dataRoutes, context)
  const html = renderToString(
    <StrictMode>
      <StaticRouterProvider router={router} context={context} hydrate={false} />
    </StrictMode>,
  )

  const locale = getLocaleFromPath(pathname)
  const path = stripLocale(pathname)
  const meta = resolveRouteMeta(
    context.matches.map((match) => ({ handle: match.route.handle, params: match.params })),
    locale,
  )

  return {
    html,
    head: serializePageHead(buildPageHead(meta, { path, locale })),
    lang: locale,
    og: meta.noindex ? null : { file: ogImagePath(path, locale), card: meta.og },
  }
}
