import { useParams } from 'react-router'
import { ArrowLink } from '@/shared/components/molecules'
import { PageContainer } from '@/shared/components/templates'
import { ROUTES } from '@/shared/config/routes'
import { useMessages } from '@/shared/i18n'
import { NotFoundPage } from '@/modules/not-found'
import { ArticleContent } from '../../components/organisms/ArticleContent/ArticleContent'
import { writingMessages } from '../../i18n/messages'
import { getArticleBySlug } from '../../lib/articles'
import type { Article } from '../../types'
import styles from './ArticlePage.module.css'

export function ArticlePage() {
  const { slug = '' } = useParams()
  const article = getArticleBySlug(slug)

  return article ? <ArticleView article={article} /> : <NotFoundPage />
}

function ArticleView({ article }: { article: Article }) {
  const t = useMessages(writingMessages)

  return (
    <PageContainer>
      <ArrowLink to={ROUTES.writing} direction="left" variant="muted" className={styles.back}>
        {t.backToWriting}
      </ArrowLink>
      <ArticleContent article={article} />
    </PageContainer>
  )
}
