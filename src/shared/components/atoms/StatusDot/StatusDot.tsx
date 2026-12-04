import { cx } from '@/shared/lib/cx'
import styles from './StatusDot.module.css'

type StatusDotProps = {
  blinking?: boolean
  className?: string
}

export function StatusDot({ blinking = true, className }: StatusDotProps) {
  return <span className={cx(styles.dot, blinking && styles.blinking, className)} aria-hidden="true" />
}
