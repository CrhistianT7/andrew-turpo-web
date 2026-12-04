import { Label, Text } from '@/shared/components/atoms'
import { useLocalize, useMessages } from '@/shared/i18n'
import { workMessages } from '../../../i18n/messages'
import type { Project } from '../../../types'
import { ImpactMetrics } from '../../molecules/ImpactMetrics/ImpactMetrics'
import styles from './CaseStudy.module.css'

/** Challenge · Solution · Impact columns. */
export function CaseStudy({ project }: { project: Project }) {
  const t = useMessages(workMessages)
  const localize = useLocalize()

  return (
    <div className={styles.caseStudy}>
      <section>
        <Label as="h2" className={styles.heading}>
          {t.challenge}
        </Label>
        <Text size="sm" tone="muted">
          {localize(project.challenge)}
        </Text>
      </section>
      <section>
        <Label as="h2" className={styles.heading}>
          {t.solution}
        </Label>
        <Text size="sm" tone="muted">
          {localize(project.solution)}
        </Text>
      </section>
      <section>
        <Label as="h2" className={styles.heading}>
          {t.impact}
        </Label>
        <ImpactMetrics items={project.impact} />
      </section>
    </div>
  )
}
