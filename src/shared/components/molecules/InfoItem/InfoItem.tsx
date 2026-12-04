import type { ReactNode } from 'react'
import type { LucideIcon } from 'lucide-react'
import { Label } from '../../atoms'
import styles from './InfoItem.module.css'

type InfoItemProps = {
  icon: LucideIcon
  label: string
  children: ReactNode
}

/** Fact row with icon, label and value. Render inside a <ul>. */
export function InfoItem({ icon: Icon, label, children }: InfoItemProps) {
  return (
    <li className={styles.item}>
      <Icon className={styles.icon} size={18} strokeWidth={1.5} aria-hidden="true" />
      <div className={styles.content}>
        <Label>{label}</Label>
        <div className={styles.value}>{children}</div>
      </div>
    </li>
  )
}
