import { VisuallyHidden } from '@/shared/components/atoms'
import { ArrowLink } from '@/shared/components/molecules'
import { ROUTES } from '@/shared/config/routes'
import { useMessages } from '@/shared/i18n'
import { workMessages } from '../../../i18n/messages'
import type { Project } from '../../../types'
import styles from './ProjectPager.module.css'

type ProjectPagerProps = {
  previous?: Project
  next?: Project
}

/** Previous / next case study links. */
export function ProjectPager({ previous, next }: ProjectPagerProps) {
  const t = useMessages(workMessages)

  return (
    <nav aria-label={t.projectNav} className={styles.pager}>
      {previous ? (
        <ArrowLink to={ROUTES.project(previous.slug)} direction="left" variant="muted">
          <VisuallyHidden>{t.previous}: </VisuallyHidden>
          {previous.name}
        </ArrowLink>
      ) : (
        <span />
      )}
      {next && (
        <ArrowLink to={ROUTES.project(next.slug)} variant="muted">
          <VisuallyHidden>{t.next}: </VisuallyHidden>
          {next.name}
        </ArrowLink>
      )}
    </nav>
  )
}
