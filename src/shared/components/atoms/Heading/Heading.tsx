import type { ReactNode } from 'react'
import { cx } from '@/shared/lib/cx'
import styles from './Heading.module.css'

type HeadingProps = {
  level: 1 | 2 | 3 | 4
  size?: 'display' | 'xl' | 'lg' | 'md' | 'sm'
  className?: string
  children: ReactNode
  id?: string
}

/** Semantic level and visual size are independent. */
export function Heading({ level, size = 'md', className, children, id }: HeadingProps) {
  const Tag = `h${level}` as 'h1' | 'h2' | 'h3' | 'h4'
  return (
    <Tag id={id} className={cx(styles.heading, styles[size], className)}>
      {children}
    </Tag>
  )
}
