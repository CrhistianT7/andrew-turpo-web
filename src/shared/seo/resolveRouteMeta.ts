import type { Params } from 'react-router'
import { SITE } from '@/shared/config/site'
import type { Locale } from '@/shared/i18n'
import type { PageMeta, RouteHandle } from './types'

type MatchLike = { handle?: unknown; params: Params }

function hasMeta(handle: unknown): handle is RouteHandle {
  return typeof handle === 'object' && handle !== null && typeof (handle as RouteHandle).meta === 'function'
}

/** Meta of the deepest matched route that declares `handle.meta`. */
export function resolveRouteMeta(matches: readonly MatchLike[], locale: Locale): PageMeta {
  for (let index = matches.length - 1; index >= 0; index--) {
    const { handle, params } = matches[index]
    if (hasMeta(handle)) return handle.meta({ params, locale })
  }
  return { description: '', og: { heading: SITE.name } }
}
