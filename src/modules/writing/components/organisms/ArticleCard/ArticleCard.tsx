import { Card, Heading, Label, Text, VisuallyHidden } from '@/shared/components/atoms'
import { ArrowLink } from '@/shared/components/molecules'
import { ROUTES } from '@/shared/config/routes'
import { useLocale, useLocalize, useMessages } from '@/shared/i18n'
import { formatDate } from '@/shared/lib/format'
import { writingMessages } from '../../../i18n/messages'
import type { Article } from '../../../types'
import styles from './ArticleCard.module.css'

export function ArticleCard({ article }: { article: Article }) {
  const t = useMessages(writingMessages)
  const locale = useLocale()
  const localize = useLocalize()
  const title = localize(article.title)

  return (
    <Card as="article" interactive className={styles.card}>
      <Label as="time" dateTime={article.date}>
        {formatDate(article.date, locale)}
      </Label>
      <Heading level={2} size="sm" className={styles.title}>
        {title}
      </Heading>
      <Text size="sm" tone="muted">
        {localize(article.excerpt)}
      </Text>
      <ArrowLink to={ROUTES.article(article.slug)} className={styles.link}>
        {t.readArticle}
        <VisuallyHidden>: {title}</VisuallyHidden>
      </ArrowLink>
    </Card>
  )
}
