import { toPixelRuns } from '@/shared/lib/pixelArt'
import { HEART_ROWS } from '@/shared/lib/sprites'

const HEART = toPixelRuns(HEART_ROWS)

type PixelHeartProps = {
  /** Width in px. */
  size?: number
  className?: string
}

/** 7×6 pixel heart painted with `currentColor`. */
export function PixelHeart({ size = 14, className }: PixelHeartProps) {
  return (
    <svg
      className={className}
      width={size}
      height={(size * 6) / 7}
      viewBox="0 0 7 6"
      fill="currentColor"
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      {HEART.map(({ x, y, width }) => (
        <rect key={`${x}-${y}`} x={x} y={y} width={width} height={1} />
      ))}
    </svg>
  )
}
