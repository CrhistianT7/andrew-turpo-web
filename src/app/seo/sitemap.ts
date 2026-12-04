import { DEFAULT_LOCALE, LOCALES, localizePath } from '@/shared/i18n'
import { absoluteUrl } from '@/shared/seo'
import { getPagePaths } from './pages'

/** sitemap.xml with hreflang alternates for every page in every locale. */
export function buildSitemapXml(): string {
  const entries = getPagePaths().flatMap((path) => {
    const alternates = [
      ...LOCALES.map(
        (locale) => `<xhtml:link rel="alternate" hreflang="${locale}" href="${absoluteUrl(localizePath(path, locale))}"/>`,
      ),
      `<xhtml:link rel="alternate" hreflang="x-default" href="${absoluteUrl(localizePath(path, DEFAULT_LOCALE))}"/>`,
    ].join('')

    return LOCALES.map(
      (locale) => `  <url><loc>${absoluteUrl(localizePath(path, locale))}</loc>${alternates}</url>`,
    )
  })

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
    ...entries,
    '</urlset>',
    '',
  ].join('\n')
}

export function buildRobotsTxt(): string {
  return `User-agent: *\nAllow: /\n\nSitemap: ${absoluteUrl('/sitemap.xml')}\n`
}
