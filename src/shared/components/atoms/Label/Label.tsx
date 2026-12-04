import type { ReactNode } from 'react'
import { cx } from '@/shared/lib/cx'
import styles from './Label.module.css'

type LabelProps = {
  as?: 'span' | 'p' | 'h2' | 'h3' | 'div' | 'time'
  tone?: 'muted' | 'primary' | 'foreground' | 'inherit'
  size?: 'xs' | 'sm'
  className?: string
  children: ReactNode
  id?: string
  dateTime?: string
}

/** Short uppercase text with wide tracking (token label-xs). */
export function Label({
  as: Component = 'span',
  tone = 'muted',
  size = 'xs',
  className,
  children,
  ...rest
}: LabelProps) {
  return (
    <Component className={cx(styles.label, styles[size], styles[tone], className)} {...rest}>
      {children}
    </Component>
  )
}
