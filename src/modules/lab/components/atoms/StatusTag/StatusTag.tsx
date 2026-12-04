import styles from './StatusTag.module.css'

/** Pixel-font status tag ("WIP"). */
export function StatusTag({ children }: { children: string }) {
  return <span className={styles.tag}>{children}</span>
}
