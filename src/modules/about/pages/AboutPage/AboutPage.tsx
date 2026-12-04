import { PageHeader } from '@/shared/components/molecules'
import { PageContainer } from '@/shared/components/templates'
import { SECTION_NUMBER } from '@/shared/config/navigation'
import { useMessages } from '@/shared/i18n'
import { AboutIntro } from '../../components/organisms/AboutIntro/AboutIntro'
import { AboutStats } from '../../components/organisms/AboutStats/AboutStats'
import { SkillsPanel } from '../../components/organisms/SkillsPanel/SkillsPanel'
import { aboutMessages } from '../../i18n/messages'
import styles from './AboutPage.module.css'

export function AboutPage() {
  const t = useMessages(aboutMessages)

  return (
    <PageContainer>
      <PageHeader number={SECTION_NUMBER.about} title={t.title} />
      <div className={styles.columns}>
        <AboutIntro />
        <SkillsPanel />
      </div>
      <AboutStats />
    </PageContainer>
  )
}
