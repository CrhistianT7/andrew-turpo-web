import { useLocalize } from '@/shared/i18n'
import type { ImpactMetric } from '../../../types'
import styles from './ImpactMetrics.module.css'

/** "40%   Reduction in manual work" list. */
export function ImpactMetrics({ items }: { items: readonly ImpactMetric[] }) {
  const localize = useLocalize()

  return (
    <ul className={styles.list}>
      {items.map((item) => (
        <li key={item.value + item.label.en} className={styles.item}>
          <strong className={styles.value}>{item.value}</strong>
          <span className={styles.label}>{localize(item.label)}</span>
        </li>
      ))}
    </ul>
  )
}
