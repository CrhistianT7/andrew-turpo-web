import { cx } from '@/shared/lib/cx'
import { CONSOLE_HEIGHT, CONSOLE_RUNS, CONSOLE_WIDTH, type ConsolePalette } from './consoleSprite'
import styles from './PixelConsole.module.css'

const FILL_CLASS: Record<ConsolePalette, string> = {
  o: styles.outline,
  b: styles.body,
  R: styles.red,
  G: styles.green,
  B: styles.blue,
  Y: styles.yellow,
}

type PixelConsoleProps = {
  /** Accessible description of the illustration. */
  title: string
  className?: string
}

/** Pixel-art console mascot drawn as an SVG; colors follow the theme tokens. */
export function PixelConsole({ title, className }: PixelConsoleProps) {
  return (
    <svg
      className={cx(styles.console, className)}
      viewBox={`0 0 ${CONSOLE_WIDTH} ${CONSOLE_HEIGHT}`}
      shapeRendering="crispEdges"
      role="img"
      aria-label={title}
    >
      {CONSOLE_RUNS.map(({ x, y, width, value }) => (
        <rect
          key={`${x}-${y}`}
          x={x}
          y={y}
          width={width}
          height={1}
          className={FILL_CLASS[value as ConsolePalette]}
        />
      ))}
    </svg>
  )
}
