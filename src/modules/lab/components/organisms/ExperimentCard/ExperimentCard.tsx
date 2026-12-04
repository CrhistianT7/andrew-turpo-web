import { AppLink, Card, Heading, Text } from '@/shared/components/atoms'
import { useLocalize, useMessages } from '@/shared/i18n'
import { labMessages } from '../../../i18n/messages'
import type { Experiment } from '../../../types'
import { StatusTag } from '../../atoms/StatusTag/StatusTag'
import styles from './ExperimentCard.module.css'

export function ExperimentCard({ experiment }: { experiment: Experiment }) {
  const t = useMessages(labMessages)
  const localize = useLocalize()
  const title = localize(experiment.title)

  return (
    <Card as="article" interactive={Boolean(experiment.href)} className={styles.card}>
      <StatusTag>{t.status[experiment.status]}</StatusTag>
      <Heading level={2} size="sm" className={styles.title}>
        {experiment.href ? (
          <AppLink to={experiment.href} className={styles.link}>
            {title}
          </AppLink>
        ) : (
          title
        )}
      </Heading>
      <Text size="sm" tone="muted">
        {localize(experiment.description)}
      </Text>
    </Card>
  )
}
