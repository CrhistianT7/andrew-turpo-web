import { cx } from '@/shared/lib/cx'
import styles from './PixelSquare.module.css'

type PixelSquareProps = {
  size?: 'sm' | 'md'
  className?: string
}

/** Small green square used as a pixel accent. */
export function PixelSquare({ size = 'md', className }: PixelSquareProps) {
  return <span className={cx(styles.square, styles[size], className)} aria-hidden="true" />
}
