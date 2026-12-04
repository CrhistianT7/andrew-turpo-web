import { cx } from '@/shared/lib/cx'
import styles from './ProjectCover.module.css'

type ProjectCoverProps = {
  name: string
  image?: string
  size?: 'md' | 'lg'
  className?: string
}

/** Project image, or a flat placeholder block with the name in pixel type. */
export function ProjectCover({ name, image, size = 'md', className }: ProjectCoverProps) {
  if (image) {
    return <img src={image} alt={name} loading="lazy" className={cx(styles.cover, styles.image, className)} />
  }

  return (
    <div className={cx(styles.cover, styles.placeholder, styles[size], className)} role="img" aria-label={name}>
      <span aria-hidden="true">{name}</span>
    </div>
  )
}
