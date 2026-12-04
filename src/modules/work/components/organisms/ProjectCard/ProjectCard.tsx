import { Card, Heading, Label, Text, VisuallyHidden } from '@/shared/components/atoms'
import { ArrowLink, ChipGroup } from '@/shared/components/molecules'
import { ROUTES } from '@/shared/config/routes'
import { useLocalize, useMessages } from '@/shared/i18n'
import { workMessages } from '../../../i18n/messages'
import type { ProjectEntry } from '../../../types'
import { ProjectCover } from '../../atoms/ProjectCover/ProjectCover'
import styles from './ProjectCard.module.css'

/** Card used in "Selected work"; the whole card is clickable via a stretched link. */
export function ProjectCard({ entry }: { entry: ProjectEntry }) {
  const { project, number } = entry
  const t = useMessages(workMessages)
  const localize = useLocalize()

  return (
    <Card as="article" interactive className={styles.card}>
      <Label as="p">{number}</Label>
      <ProjectCover name={project.name} image={project.image} />
      <Heading level={3} size="md">
        {project.name}
      </Heading>
      <Text size="sm" tone="muted">
        {localize(project.tagline)}
      </Text>
      <ChipGroup items={project.stack} label={t.stack} />
      <ArrowLink to={ROUTES.project(project.slug)} className={styles.link}>
        {t.viewCaseStudy}
        <VisuallyHidden>: {project.name}</VisuallyHidden>
      </ArrowLink>
    </Card>
  )
}
