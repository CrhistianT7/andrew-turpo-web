import { ArrowRight } from 'lucide-react'
import { AppLink } from '@/shared/components/atoms'
import { ROUTES } from '@/shared/config/routes'
import { useLocalize } from '@/shared/i18n'
import type { ProjectEntry } from '../../../types'
import styles from './ProjectRow.module.css'

/** One clickable row of the /work table. */
export function ProjectRow({ entry }: { entry: ProjectEntry }) {
  const { project, number } = entry
  const localize = useLocalize()

  return (
    <AppLink to={ROUTES.project(project.slug)} className={styles.row}>
      <span className={styles.number}>{number}</span>
      <span className={styles.name}>{project.name}</span>
      <span className={styles.description}>{localize(project.tagline)}</span>
      <span className={styles.year}>{project.year}</span>
      <span className={styles.stack}>{project.stack.join(', ')}</span>
      <ArrowRight className={styles.arrow} size={16} strokeWidth={1.5} aria-hidden="true" />
    </AppLink>
  )
}
