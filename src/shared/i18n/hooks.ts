import { useLocation } from 'react-router'
import { getLocaleFromPath, localizePath } from './paths'
import type { Locale, Localized } from './types'

/** The active locale comes from the URL ("/es/..." → "es"). */
export function useLocale(): Locale {
  return getLocaleFromPath(useLocation().pathname)
}

/** Returns the dictionary for the active locale. */
export function useMessages<M>(messages: Localized<M>): M {
  return messages[useLocale()]
}

/** Returns a resolver for localized data fields, e.g. `localize(project.tagline)`. */
export function useLocalize() {
  const locale = useLocale()
  return <T>(value: Localized<T>): T => value[locale]
}

/** Returns a function that prefixes an internal path with the active locale. */
export function useLocalizePath() {
  const locale = useLocale()
  return (path: string) => localizePath(path, locale)
}
