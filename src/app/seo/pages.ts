import { ROUTES } from '@/shared/config/routes'
import { LOCALES, localizePath } from '@/shared/i18n'
import { getProjectSlugs } from '@/modules/work'
import { getArticleSlugs } from '@/modules/writing'

/** Every indexable page, without locale prefix. */
export function getPagePaths(): string[] {
  return [
    ROUTES.home,
    ROUTES.work,
    ...getProjectSlugs().map(ROUTES.project),
    ROUTES.about,
    ROUTES.lab,
    ROUTES.writing,
    ...getArticleSlugs().map(ROUTES.article),
    ROUTES.contact,
  ]
}

/** Every page in every locale ("/work", "/es/work", …). */
export function getPrerenderPaths(): string[] {
  return LOCALES.flatMap((locale) => getPagePaths().map((path) => localizePath(path, locale)))
}
