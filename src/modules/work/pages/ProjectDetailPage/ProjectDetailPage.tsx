import { useParams } from 'react-router'
import { ArrowLink } from '@/shared/components/molecules'
import { PageContainer } from '@/shared/components/templates'
import { ROUTES } from '@/shared/config/routes'
import { useMessages } from '@/shared/i18n'
import { NotFoundPage } from '@/modules/not-found'
import { ProjectPager } from '../../components/molecules/ProjectPager/ProjectPager'
import { CaseStudy } from '../../components/organisms/CaseStudy/CaseStudy'
import { ProjectOverview } from '../../components/organisms/ProjectOverview/ProjectOverview'
import { workMessages } from '../../i18n/messages'
import { getProjectDetail, type ProjectDetail } from '../../lib/projects'
import styles from './ProjectDetailPage.module.css'

export function ProjectDetailPage() {
  const { slug = '' } = useParams()
  const detail = getProjectDetail(slug)

  return detail ? <ProjectDetailView detail={detail} /> : <NotFoundPage />
}

function ProjectDetailView({ detail }: { detail: ProjectDetail }) {
  const t = useMessages(workMessages)

  return (
    <PageContainer>
      <div className={styles.topBar}>
        <ArrowLink to={ROUTES.work} direction="left" variant="muted">
          {t.backToWork}
        </ArrowLink>
        <span className={styles.counter}>
          {detail.number} / {detail.total}
        </span>
      </div>

      <article>
        <ProjectOverview entry={detail} />
        <CaseStudy project={detail.project} />
      </article>

      <ProjectPager previous={detail.previous} next={detail.next} />
    </PageContainer>
  )
}
