import { PixelHeart } from '@/shared/components/atoms'
import { cx } from '@/shared/lib/cx'
import styles from './ScrollIndicator.module.css'

type ScrollIndicatorProps = {
  label: string
  className?: string
}

/** Vertical dashed line + heart + "SCROLL DOWN". Decorative. */
export function ScrollIndicator({ label, className }: ScrollIndicatorProps) {
  return (
    <div className={cx(styles.indicator, className)} aria-hidden="true">
      <span className={styles.line} />
      <PixelHeart size={14} className={styles.heart} />
      <span className={styles.text}>{label}</span>
    </div>
  )
}
