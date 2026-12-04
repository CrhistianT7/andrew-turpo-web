import type { ReactNode } from 'react'
import { cx } from '@/shared/lib/cx'
import styles from './Text.module.css'

type TextProps = {
  as?: 'p' | 'span' | 'div'
  size?: 'xs' | 'sm' | 'base' | 'lg'
  tone?: 'default' | 'muted' | 'primary'
  className?: string
  children: ReactNode
}

export function Text({ as: Component = 'p', size = 'base', tone = 'default', className, children }: TextProps) {
  return <Component className={cx(styles.text, styles[size], styles[tone], className)}>{children}</Component>
}
