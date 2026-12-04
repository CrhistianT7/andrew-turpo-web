import { ARTICLES } from '../data/articles'
import type { Article } from '../types'

const SORTED: readonly Article[] = [...ARTICLES].sort((a, b) => b.date.localeCompare(a.date))

/** Newest first. */
export function getArticles(): readonly Article[] {
  return SORTED
}

export function getArticleSlugs(): string[] {
  return ARTICLES.map((article) => article.slug)
}

export function getArticleBySlug(slug: string): Article | undefined {
  return ARTICLES.find((article) => article.slug === slug)
}
