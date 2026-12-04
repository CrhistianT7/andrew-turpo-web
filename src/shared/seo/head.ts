import { SITE } from '@/shared/config/site'
import { commonMessages, DEFAULT_LOCALE, LOCALES, localizePath, normalizePath, type Locale } from '@/shared/i18n'
import type { PageMeta } from './types'

/**
 * Builds every <head> tag for a page. The same output is serialized into the
 * prerendered HTML at build time and applied to the DOM on client navigation.
 */

export type HeadTag =
  | { tag: 'meta' | 'link'; attrs: Record<string, string> }
  | { tag: 'script'; attrs: Record<string, string>; content: string }

export type PageHead = {
  title: string
  lang: Locale
  tags: HeadTag[]
}

export const OG_IMAGE_SIZE = { width: 1200, height: 630 } as const

const OG_LOCALE: Record<Locale, string> = { en: 'en_US', es: 'es_PE' }

export function absoluteUrl(path: string): string {
  return new URL(path, SITE.url).toString()
}

/** "/work/terracampo" + "es" → "/og/es/work/terracampo.png" */
export function ogImagePath(path: string, locale: Locale): string {
  const normalized = normalizePath(path)
  return `/og/${locale}${normalized === '/' ? '/home' : normalized}.png`
}

/** @param path Locale-agnostic path ("/work"). */
export function buildPageHead(meta: PageMeta, { path, locale }: { path: string; locale: Locale }): PageHead {
  const { siteTitle } = commonMessages[locale]
  const title = meta.title ? `${meta.title} · ${SITE.name}` : `${SITE.name} — ${siteTitle}`
  const url = absoluteUrl(localizePath(path, locale))
  // 404s have no image of their own; they reuse the home card.
  const image = absoluteUrl(ogImagePath(meta.noindex ? '/' : path, locale))

  const tags: HeadTag[] = []
  const named = (name: string, content: string) => tags.push({ tag: 'meta', attrs: { name, content } })
  const property = (key: string, content: string) => tags.push({ tag: 'meta', attrs: { property: key, content } })
  const link = (attrs: Record<string, string>) => tags.push({ tag: 'link', attrs })

  named('description', meta.description)

  if (meta.noindex) {
    named('robots', 'noindex')
  } else {
    link({ rel: 'canonical', href: url })
    for (const alternate of LOCALES) {
      link({ rel: 'alternate', hreflang: alternate, href: absoluteUrl(localizePath(path, alternate)) })
    }
    link({ rel: 'alternate', hreflang: 'x-default', href: absoluteUrl(localizePath(path, DEFAULT_LOCALE)) })
  }

  property('og:type', meta.type ?? 'website')
  property('og:site_name', SITE.name)
  property('og:title', title)
  property('og:description', meta.description)
  property('og:url', url)
  property('og:image', image)
  property('og:image:width', String(OG_IMAGE_SIZE.width))
  property('og:image:height', String(OG_IMAGE_SIZE.height))
  property('og:image:alt', meta.og.heading)
  property('og:locale', OG_LOCALE[locale])
  for (const alternate of LOCALES) {
    if (alternate !== locale) property('og:locale:alternate', OG_LOCALE[alternate])
  }
  if (meta.publishedTime) property('article:published_time', meta.publishedTime)

  named('twitter:card', 'summary_large_image')
  named('twitter:title', title)
  named('twitter:description', meta.description)
  named('twitter:image', image)

  if (meta.jsonLd && !meta.noindex) {
    tags.push({
      tag: 'script',
      attrs: { type: 'application/ld+json' },
      content: JSON.stringify(meta.jsonLd({ url, image, locale })),
    })
  }

  return { title, lang: locale, tags }
}

const escapeHtml = (value: string) =>
  value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

/** Serializes a head for the prerendered HTML. Tags carry `data-seo` so the client can replace them. */
export function serializePageHead(head: PageHead): string {
  const lines = head.tags.map((tag) => {
    const attrs = Object.entries(tag.attrs)
      .map(([key, value]) => `${key}="${escapeHtml(value)}"`)
      .join(' ')
    if (tag.tag === 'script') {
      return `<script ${attrs} data-seo>${tag.content.replace(/</g, '\\u003c')}</script>`
    }
    return `<${tag.tag} ${attrs} data-seo>`
  })
  return [`<title>${escapeHtml(head.title)}</title>`, ...lines].join('\n    ')
}
