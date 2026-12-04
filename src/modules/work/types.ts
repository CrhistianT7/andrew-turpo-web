import type { Localized } from '@/shared/i18n'

export const PROJECT_CATEGORIES = ['web', 'mobile', 'saas', 'internal'] as const

export type ProjectCategory = (typeof PROJECT_CATEGORIES)[number]

export type CategoryFilterValue = 'all' | ProjectCategory

export type ImpactMetric = {
  value: string
  label: Localized
}

export type Project = {
  slug: string
  name: string
  year: number
  categories: readonly ProjectCategory[]
  stack: readonly string[]
  /** Shown in "Selected work" on the home page. */
  featured: boolean
  /** Optional cover image URL; a pixel placeholder with the name is shown otherwise. */
  image?: string
  tagline: Localized
  summary: Localized
  challenge: Localized
  solution: Localized
  impact: readonly ImpactMetric[]
}

/** A project plus its display number ("01") within the full list. */
export type ProjectEntry = {
  project: Project
  number: string
}
