import { DEFAULT_LOCALE, LOCALES, type Locale } from './types'

/**
 * URL ↔ locale mapping. The default locale (English) lives at the root
 * ("/work"); every other locale is prefixed ("/es/work").
 */

/** "/work/" → "/work", "" → "/" */
export function normalizePath(pathname: string): string {
  const trimmed = pathname.replace(/\/+$/, '')
  return trimmed === '' ? '/' : trimmed
}

export function getLocaleFromPath(pathname: string): Locale {
  const firstSegment = normalizePath(pathname).split('/')[1]
  const match = LOCALES.find((locale) => locale !== DEFAULT_LOCALE && locale === firstSegment)
  return match ?? DEFAULT_LOCALE
}

/** "/es/work" → "/work", "/es" → "/" */
export function stripLocale(pathname: string): string {
  const path = normalizePath(pathname)
  const locale = getLocaleFromPath(path)
  if (locale === DEFAULT_LOCALE) return path
  return path.slice(locale.length + 1) || '/'
}

/** "/work" + "es" → "/es/work" */
export function localizePath(path: string, locale: Locale): string {
  const base = normalizePath(path)
  if (locale === DEFAULT_LOCALE) return base
  return base === '/' ? `/${locale}` : `/${locale}${base}`
}
