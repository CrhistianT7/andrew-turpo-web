import type { AnchorHTMLAttributes } from 'react'
import { Link } from 'react-router'
import { useLocalizePath } from '@/shared/i18n'
import { isExternalUrl, opensInNewTab } from '@/shared/lib/url'

type AppLinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> & {
  /** Internal paths are locale-agnostic ("/work"); the active locale prefix is added automatically. */
  to: string
}

/** Unstyled link: router <Link> for internal paths, <a> for external/mailto. */
export function AppLink({ to, children, ...rest }: AppLinkProps) {
  const localizePath = useLocalizePath()

  if (isExternalUrl(to)) {
    const newTab = opensInNewTab(to) ? { target: '_blank', rel: 'noopener noreferrer' } : {}
    return (
      <a href={to} {...newTab} {...rest}>
        {children}
      </a>
    )
  }

  return (
    <Link to={localizePath(to)} {...rest}>
      {children}
    </Link>
  )
}
