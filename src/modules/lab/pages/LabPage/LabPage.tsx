import { PageHeader } from '@/shared/components/molecules'
import { PageContainer } from '@/shared/components/templates'
import { SECTION_NUMBER } from '@/shared/config/navigation'
import { useMessages } from '@/shared/i18n'
import { ExperimentCard } from '../../components/organisms/ExperimentCard/ExperimentCard'
import { EXPERIMENTS } from '../../data/experiments'
import { labMessages } from '../../i18n/messages'
import styles from './LabPage.module.css'

export function LabPage() {
  const t = useMessages(labMessages)

  return (
    <PageContainer>
      <PageHeader number={SECTION_NUMBER.lab} title={t.title} description={t.description} />
      <ul className={styles.grid}>
        {EXPERIMENTS.map((experiment) => (
          <li key={experiment.id}>
            <ExperimentCard experiment={experiment} />
          </li>
        ))}
      </ul>
    </PageContainer>
  )
}
