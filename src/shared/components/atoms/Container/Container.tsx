import type { ElementType, ReactNode } from 'react'
import { cx } from '@/shared/lib/cx'
import styles from './Container.module.css'

type ContainerProps = {
  as?: ElementType
  className?: string
  children: ReactNode
  id?: string
  'aria-labelledby'?: string
  'aria-label'?: string
}

/** Centered content column: max 72rem with 1.5rem side gutters. */
export function Container({ as: Component = 'div', className, children, ...rest }: ContainerProps) {
  return (
    <Component className={cx(styles.container, className)} {...rest}>
      {children}
    </Component>
  )
}
