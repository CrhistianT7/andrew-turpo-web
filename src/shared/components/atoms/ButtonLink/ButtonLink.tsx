import type { ReactNode } from 'react'
import { cx } from '@/shared/lib/cx'
import { AppLink } from '../AppLink/AppLink'
import styles from './ButtonLink.module.css'

type ButtonLinkProps = {
  to: string
  className?: string
  children: ReactNode
}

/** Primary call to action rendered as a link, with a terminal-style `>` prompt. */
export function ButtonLink({ to, className, children }: ButtonLinkProps) {
  return (
    <AppLink to={to} className={cx(styles.button, className)}>
      <span className={styles.prompt} aria-hidden="true">
        &gt;
      </span>
      {children}
    </AppLink>
  )
}
