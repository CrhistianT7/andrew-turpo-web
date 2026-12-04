import type { ReactNode } from 'react'
import { cx } from '@/shared/lib/cx'
import styles from './Card.module.css'

type CardProps = {
  as?: 'article' | 'div' | 'section'
  /** Adds the pixel-shadow hover state; use when the card contains a stretched link. */
  interactive?: boolean
  className?: string
  children: ReactNode
}

/** Bordered surface reserved for repeated items (projects, articles, experiments). */
export function Card({ as: Component = 'div', interactive = false, className, children }: CardProps) {
  return <Component className={cx(styles.card, interactive && styles.interactive, className)}>{children}</Component>
}
