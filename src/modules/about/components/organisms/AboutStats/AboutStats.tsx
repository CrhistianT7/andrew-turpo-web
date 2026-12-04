import { VisuallyHidden } from '@/shared/components/atoms'
import { useLocalize, useMessages } from '@/shared/i18n'
import { STATS } from '../../../data/about'
import { aboutMessages } from '../../../i18n/messages'
import { StatItem } from '../../molecules/StatItem/StatItem'
import styles from './AboutStats.module.css'

export function AboutStats() {
  const t = useMessages(aboutMessages)
  const localize = useLocalize()

  return (
    <section aria-labelledby="stats-title" className={styles.section}>
      <h2 id="stats-title">
        <VisuallyHidden>{t.stats}</VisuallyHidden>
      </h2>
      <ul className={styles.grid}>
        {STATS.map((stat) => (
          <StatItem key={stat.label.en} icon={stat.icon} value={stat.value} label={localize(stat.label)} />
        ))}
      </ul>
    </section>
  )
}
