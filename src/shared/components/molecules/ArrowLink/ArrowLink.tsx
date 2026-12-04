import type { ReactNode } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { cx } from '@/shared/lib/cx'
import { AppLink } from '../../atoms'
import styles from './ArrowLink.module.css'

type ArrowLinkProps = {
  to: string
  direction?: 'left' | 'right'
  /** `underline`: primary text link ("View case study →"); `muted`: secondary ("View all projects →"). */
  variant?: 'underline' | 'muted'
  className?: string
  children: ReactNode
}

export function ArrowLink({ to, direction = 'right', variant = 'underline', className, children }: ArrowLinkProps) {
  const iconProps = { size: 14, strokeWidth: 1.75, 'aria-hidden': true } as const

  return (
    <AppLink to={to} className={cx(styles.link, styles[variant], styles[direction], className)}>
      {direction === 'left' && <ArrowLeft className={styles.icon} {...iconProps} />}
      <span className={styles.text}>{children}</span>
      {direction === 'right' && <ArrowRight className={styles.icon} {...iconProps} />}
    </AppLink>
  )
}
