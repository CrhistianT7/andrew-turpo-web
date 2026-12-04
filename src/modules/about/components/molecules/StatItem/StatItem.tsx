import { Label } from '@/shared/components/atoms'
import styles from './StatItem.module.css'

type StatItemProps = {
  icon: string
  value: string
  label: string
}

/** Big number with an emoji badge and an uppercase caption. Render inside a <ul>. */
export function StatItem({ icon, value, label }: StatItemProps) {
  return (
    <li className={styles.stat}>
      <span className={styles.icon} aria-hidden="true">
        {icon}
      </span>
      <strong className={styles.value}>{value}</strong>
      <Label size="sm">{label}</Label>
    </li>
  )
}
