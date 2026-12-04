import type { ReactNode } from 'react'
import { cx } from '@/shared/lib/cx'
import { Container } from '../../atoms'
import styles from './PageContainer.module.css'

type PageContainerProps = {
  className?: string
  children: ReactNode
}

/** Standard vertical rhythm for inner pages. */
export function PageContainer({ className, children }: PageContainerProps) {
  return <Container className={cx(styles.page, className)}>{children}</Container>
}
