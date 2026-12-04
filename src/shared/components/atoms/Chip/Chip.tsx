import type { ReactNode } from 'react'
import { cx } from '@/shared/lib/cx'
import styles from './Chip.module.css'

export type ChipSize = 'sm' | 'md'

type ChipProps = {
  size?: ChipSize
  className?: string
  children: ReactNode
}

/** Bordered tag for a technology or keyword. */
export function Chip({ size = 'sm', className, children }: ChipProps) {
  return <span className={cx(styles.chip, styles[size], className)}>{children}</span>
}
