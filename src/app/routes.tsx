import type { RouteObject } from 'react-router'
import { SiteLayout } from '@/shared/components/templates'
import { DEFAULT_LOCALE, LOCALES } from '@/shared/i18n'
import type { MetaResolver, RouteHandle } from '@/shared/seo'
import { AboutPage, aboutMeta } from '@/modules/about'
import { ContactPage, contactMeta } from '@/modules/contact'
import { HomePage, homeMeta } from '@/modules/home'
import { LabPage, labMeta } from '@/modules/lab'
import { NotFoundPage, notFoundMeta } from '@/modules/not-found'
import { ProjectDetailPage, projectMeta, WorkPage, workMeta } from '@/modules/work'
import { ArticlePage, articleMeta, WritingPage, writingMeta } from '@/modules/writing'

const withMeta = (meta: MetaResolver): RouteHandle => ({ meta })

function createPageRoutes(): RouteObject[] {
  return [
    { index: true, element: <HomePage />, handle: withMeta(homeMeta) },
    { path: 'work', element: <WorkPage />, handle: withMeta(workMeta) },
    { path: 'work/:slug', element: <ProjectDetailPage />, handle: withMeta(projectMeta) },
    { path: 'about', element: <AboutPage />, handle: withMeta(aboutMeta) },
    { path: 'lab', element: <LabPage />, handle: withMeta(labMeta) },
    { path: 'writing', element: <WritingPage />, handle: withMeta(writingMeta) },
    { path: 'writing/:slug', element: <ArticlePage />, handle: withMeta(articleMeta) },
    { path: 'contact', element: <ContactPage />, handle: withMeta(contactMeta) },
    { path: '*', element: <NotFoundPage />, handle: withMeta(notFoundMeta) },
  ]
}

/**
 * Same page tree mounted once per locale: English at "/", the rest under "/<locale>".
 * Shared by the browser router and the build-time prerenderer.
 */
export function createRoutes(): RouteObject[] {
  const prefixed = LOCALES.filter((locale) => locale !== DEFAULT_LOCALE).map(
    (locale): RouteObject => ({ path: `/${locale}`, element: <SiteLayout />, children: createPageRoutes() }),
  )

  return [...prefixed, { path: '/', element: <SiteLayout />, children: createPageRoutes() }]
}
