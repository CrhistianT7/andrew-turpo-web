import type { Params } from 'react-router'
import type { Locale } from '@/shared/i18n'

/** Content of the generated 1200×630 link-preview image. */
export type OgCard = {
  eyebrow?: string
  heading: string
  /** Green line under the heading (used on the home card). */
  subheading?: string
  description?: string
}

export type JsonLdContext = {
  /** Absolute canonical URL of the page. */
  url: string
  /** Absolute URL of the page's OG image. */
  image: string
  locale: Locale
}

export type PageMeta = {
  /** Page part of <title>; omitted on the home page, which uses the site title. */
  title?: string
  /** Meta/OG description, ideally 110–160 characters. */
  description: string
  og: OgCard
  type?: 'website' | 'article'
  /** ISO date for articles. */
  publishedTime?: string
  /** Excludes the page from search results (404s). */
  noindex?: boolean
  /** Structured data (schema.org) rendered as JSON-LD. */
  jsonLd?: (context: JsonLdContext) => Record<string, unknown>
}

export type MetaResolver = (context: { params: Params; locale: Locale }) => PageMeta

/** Shape of `handle` on every route. */
export type RouteHandle = { meta: MetaResolver }
