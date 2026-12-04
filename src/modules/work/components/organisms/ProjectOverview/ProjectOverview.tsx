import { Heading, Label, Text } from '@/shared/components/atoms'
import { ChipGroup } from '@/shared/components/molecules'
import { useLocalize, useMessages } from '@/shared/i18n'
import { workMessages } from '../../../i18n/messages'
import type { ProjectEntry } from '../../../types'
import { ProjectCover } from '../../atoms/ProjectCover/ProjectCover'
import styles from './ProjectOverview.module.css'

/** Top of a case study: number, name, summary, stack and cover. */
export function ProjectOverview({ entry }: { entry: ProjectEntry }) {
  const { project, number } = entry
  const t = useMessages(workMessages)
  const localize = useLocalize()

  return (
    <div className={styles.overview}>
      <div>
        <Label as="p" className={styles.number}>
          {number}.
        </Label>
        <Heading level={1} size="xl">
          {project.name}
        </Heading>
        <Text size="lg" tone="muted" className={styles.tagline}>
          {localize(project.tagline)}
        </Text>
        <Text size="sm" tone="muted" className={styles.summary}>
          {localize(project.summary)}
        </Text>
        <ChipGroup items={project.stack} label={t.stack} />
      </div>
      <ProjectCover name={project.name} image={project.image} size="lg" />
    </div>
  )
}
