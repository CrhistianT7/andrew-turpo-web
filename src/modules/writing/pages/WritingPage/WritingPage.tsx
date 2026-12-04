import { PageHeader } from '@/shared/components/molecules'
import { PageContainer } from '@/shared/components/templates'
import { SECTION_NUMBER } from '@/shared/config/navigation'
import { useMessages } from '@/shared/i18n'
import { ArticleCard } from '../../components/organisms/ArticleCard/ArticleCard'
import { writingMessages } from '../../i18n/messages'
import { getArticles } from '../../lib/articles'
import styles from './WritingPage.module.css'

export function WritingPage() {
  const t = useMessages(writingMessages)

  return (
    <PageContainer>
      <PageHeader number={SECTION_NUMBER.writing} title={t.title} />
      <ul className={styles.grid}>
        {getArticles().map((article) => (
          <li key={article.slug}>
            <ArticleCard article={article} />
          </li>
        ))}
      </ul>
    </PageContainer>
  )
}
