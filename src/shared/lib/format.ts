import type { Locale } from '@/shared/i18n/types'

const DATE_LOCALES: Record<Locale, string> = { en: 'en-US', es: 'es-PE' }

/** Formats an ISO date (YYYY-MM-DD) as e.g. "May 12, 2026" / "12 may 2026". */
export function formatDate(isoDate: string, locale: Locale): string {
  return new Intl.DateTimeFormat(DATE_LOCALES[locale], {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }).format(new Date(`${isoDate}T00:00:00`))
}

/** 1 → "01" */
export function formatIndex(value: number): string {
  return String(value).padStart(2, '0')
}
