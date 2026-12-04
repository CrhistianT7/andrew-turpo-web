import { Text } from '@/shared/components/atoms'
import { PageHeader } from '@/shared/components/molecules'
import { PageContainer } from '@/shared/components/templates'
import { SECTION_NUMBER } from '@/shared/config/navigation'
import { useMessages } from '@/shared/i18n'
import { CategoryFilter } from '../../components/molecules/CategoryFilter/CategoryFilter'
import { ProjectList } from '../../components/organisms/ProjectList/ProjectList'
import { workMessages } from '../../i18n/messages'
import { filterProjectEntries, getProjectEntries } from '../../lib/projects'
import { useWorkFilterStore } from '../../store/useWorkFilterStore'
import { PROJECT_CATEGORIES } from '../../types'
import styles from './WorkPage.module.css'

const FILTERS = ['all', ...PROJECT_CATEGORIES] as const

export function WorkPage() {
  const t = useMessages(workMessages)
  const category = useWorkFilterStore((state) => state.category)
  const setCategory = useWorkFilterStore((state) => state.setCategory)

  const entries = filterProjectEntries(getProjectEntries(), category)
  const options = FILTERS.map((value) => ({ value, label: t.categories[value] }))

  return (
    <PageContainer>
      <PageHeader number={SECTION_NUMBER.work} title={t.title} />
      <CategoryFilter label={t.filterLabel} value={category} options={options} onChange={setCategory} />
      {entries.length > 0 ? (
        <ProjectList entries={entries} />
      ) : (
        <Text tone="muted" size="sm" className={styles.empty}>
          {t.empty}
        </Text>
      )}
    </PageContainer>
  )
}
