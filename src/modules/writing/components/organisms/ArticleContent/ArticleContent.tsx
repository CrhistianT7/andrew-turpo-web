import { Heading, Label, Text } from '@/shared/components/atoms'
import { useLocale, useLocalize } from '@/shared/i18n'
import { formatDate } from '@/shared/lib/format'
import type { Article } from '../../../types'
import styles from './ArticleContent.module.css'

export function ArticleContent({ article }: { article: Article }) {
  const locale = useLocale()
  const localize = useLocalize()

  return (
    <article className={styles.article}>
      <header className={styles.header}>
        <Label as="time" dateTime={article.date}>
          {formatDate(article.date, locale)}
        </Label>
        <Heading level={1} size="lg" className={styles.title}>
          {localize(article.title)}
        </Heading>
        <Text size="lg" tone="muted">
          {localize(article.excerpt)}
        </Text>
      </header>
      <div className={styles.body}>
        {localize(article.body).map((paragraph) => (
          <Text key={paragraph}>{paragraph}</Text>
        ))}
      </div>
    </article>
  )
}
