import type { ReactNode } from 'react'
import styles from './VisuallyHidden.module.css'

/** Content available to screen readers but not shown on screen. */
export function VisuallyHidden({ children }: { children: ReactNode }) {
  return <span className={styles.hidden}>{children}</span>
}
