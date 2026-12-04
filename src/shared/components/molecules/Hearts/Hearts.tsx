import { cx } from '@/shared/lib/cx'
import { PixelHeart } from '../../atoms'
import styles from './Hearts.module.css'

type HeartsProps = {
  count?: number
  tone?: 'red' | 'primary' | 'muted'
  className?: string
}

/** Row of pixel hearts, like a game's life counter. Decorative. */
export function Hearts({ count = 3, tone = 'red', className }: HeartsProps) {
  return (
    <span className={cx(styles.hearts, styles[tone], className)} aria-hidden="true">
      {Array.from({ length: count }, (_, index) => (
        <PixelHeart key={index} size={15} />
      ))}
    </span>
  )
}
