import { Outlet, ScrollRestoration } from 'react-router'
import { commonMessages, useMessages } from '@/shared/i18n'
import { RouteHead } from '@/shared/seo'
import { SiteFooter, SiteHeader } from '../../organisms'
import styles from './SiteLayout.module.css'

/** Shell shared by every route: header, page content and footer. */
export function SiteLayout() {
  const t = useMessages(commonMessages)

  return (
    <div className={styles.layout}>
      <RouteHead />
      <a href="#main" className={styles.skipLink}>
        {t.skipToContent}
      </a>
      <SiteHeader />
      <main id="main" tabIndex={-1} className={styles.main}>
        <Outlet />
      </main>
      <SiteFooter />
      <ScrollRestoration />
    </div>
  )
}
