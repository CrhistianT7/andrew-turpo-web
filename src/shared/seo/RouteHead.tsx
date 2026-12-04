import { useEffect } from 'react'
import { useLocation, useMatches } from 'react-router'
import { getLocaleFromPath, stripLocale } from '@/shared/i18n'
import { applyPageHead } from './applyPageHead'
import { buildPageHead } from './head'
import { resolveRouteMeta } from './resolveRouteMeta'

/** Keeps <title>, meta tags and <html lang> in sync with the current route. Renders nothing. */
export function RouteHead() {
  const matches = useMatches()
  const { pathname } = useLocation()
  const locale = getLocaleFromPath(pathname)
  const head = buildPageHead(resolveRouteMeta(matches, locale), { path: stripLocale(pathname), locale })

  useEffect(() => {
    applyPageHead(head)
  }, [head])

  return null
}
