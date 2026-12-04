export const LOCALES = ['en', 'es'] as const

export type Locale = (typeof LOCALES)[number]

/** Served at the root without a prefix; also the hreflang x-default. */
export const DEFAULT_LOCALE: Locale = 'en'

/** A value available in every supported locale. */
export type Localized<T = string> = Record<Locale, T>
