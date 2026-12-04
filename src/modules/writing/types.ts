import type { Localized } from '@/shared/i18n'

export type Article = {
  slug: string
  /** ISO date, YYYY-MM-DD. */
  date: string
  title: Localized
  excerpt: Localized
  /** One string per paragraph. */
  body: Localized<readonly string[]>
}
