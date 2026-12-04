import { formatIndex } from '@/shared/lib/format'
import { PROJECTS } from '../data/projects'
import type { CategoryFilterValue, Project, ProjectEntry } from '../types'

const ENTRIES: readonly ProjectEntry[] = PROJECTS.map((project, index) => ({
  project,
  number: formatIndex(index + 1),
}))

export function getProjectEntries(): readonly ProjectEntry[] {
  return ENTRIES
}

export function getProjectSlugs(): string[] {
  return PROJECTS.map((project) => project.slug)
}

export function getFeaturedProjectEntries(): readonly ProjectEntry[] {
  return ENTRIES.filter(({ project }) => project.featured)
}

export function filterProjectEntries(
  entries: readonly ProjectEntry[],
  category: CategoryFilterValue,
): readonly ProjectEntry[] {
  if (category === 'all') return entries
  return entries.filter(({ project }) => project.categories.includes(category))
}

export type ProjectDetail = ProjectEntry & {
  total: string
  previous?: Project
  next?: Project
}

export function getProjectDetail(slug: string): ProjectDetail | undefined {
  const index = ENTRIES.findIndex(({ project }) => project.slug === slug)
  if (index === -1) return undefined

  return {
    ...ENTRIES[index],
    total: formatIndex(ENTRIES.length),
    previous: ENTRIES[index - 1]?.project,
    next: ENTRIES[index + 1]?.project,
  }
}
