import { Container } from '@/shared/components/atoms'
import { ArrowLink, SectionTitle } from '@/shared/components/molecules'
import { ROUTES } from '@/shared/config/routes'
import { useMessages } from '@/shared/i18n'
import { getFeaturedProjectEntries, ProjectCard } from '@/modules/work'
import { homeMessages } from '../../../i18n/messages'
import styles from './SelectedWork.module.css'

/** Featured projects grid on the home page. */
export function SelectedWork() {
  const t = useMessages(homeMessages)
  const entries = getFeaturedProjectEntries()

  return (
    <Container as="section" aria-labelledby="selected-work-title" className={styles.section}>
      <div className={styles.header}>
        <SectionTitle id="selected-work-title">{t.selectedWork}</SectionTitle>
        <ArrowLink to={ROUTES.work} variant="muted">
          {t.viewAllProjects}
        </ArrowLink>
      </div>
      <ul className={styles.grid}>
        {entries.map((entry) => (
          <li key={entry.project.slug}>
            <ProjectCard entry={entry} />
          </li>
        ))}
      </ul>
    </Container>
  )
}
