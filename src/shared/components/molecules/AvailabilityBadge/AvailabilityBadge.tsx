import { commonMessages, useMessages } from '@/shared/i18n'
import { cx } from '@/shared/lib/cx'
import { Label, StatusDot } from '../../atoms'
import styles from './AvailabilityBadge.module.css'

/** "● AVAILABLE FOR WORK" indicator. */
export function AvailabilityBadge({ className }: { className?: string }) {
  const t = useMessages(commonMessages)

  return (
    <p className={cx(styles.badge, className)}>
      <StatusDot />
      <Label size="sm">{t.availableForWork}</Label>
    </p>
  )
}
