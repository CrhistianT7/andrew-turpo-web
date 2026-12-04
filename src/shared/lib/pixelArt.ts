export type PixelRun = { x: number; y: number; width: number; value: string }

const EMPTY = '.'

/**
 * Converts rows of characters into horizontal runs so a sprite renders with
 * one <rect> per run instead of one per pixel. `.` means transparent.
 */
export function toPixelRuns(rows: readonly string[]): PixelRun[] {
  const runs: PixelRun[] = []
  rows.forEach((row, y) => {
    let x = 0
    while (x < row.length) {
      const value = row[x]
      let width = 1
      while (row[x + width] === value) width++
      if (value !== EMPTY) runs.push({ x, y, width, value })
      x += width
    }
  })
  return runs
}

/** Serializes runs to a standalone SVG string (used for generated OG images). */
export function runsToSvg(
  runs: readonly PixelRun[],
  width: number,
  height: number,
  palette: Readonly<Record<string, string>>,
): string {
  const rects = runs
    .map(({ x, y, width: w, value }) => `<rect x="${x}" y="${y}" width="${w}" height="1" fill="${palette[value]}"/>`)
    .join('')
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" shape-rendering="crispEdges">${rects}</svg>`
}

/** Small drawing API for building sprites procedurally. */
export function createPixelCanvas(width: number, height: number) {
  const grid = Array.from({ length: height }, () => Array<string>(width).fill(EMPTY))

  const set = (x: number, y: number, value: string) => {
    if (y >= 0 && y < height && x >= 0 && x < width) grid[y][x] = value
  }

  return {
    set,
    rect(x: number, y: number, w: number, h: number, value: string) {
      for (let row = y; row < y + h; row++) {
        for (let col = x; col < x + w; col++) set(col, row, value)
      }
    },
    /** Draws a pattern where `#` is painted with `value` and anything else is skipped. */
    stamp(x: number, y: number, pattern: readonly string[], value: string) {
      pattern.forEach((line, row) => {
        ;[...line].forEach((char, col) => {
          if (char === '#') set(x + col, y + row, value)
        })
      })
    },
    toRows: () => grid.map((row) => row.join('')),
  }
}
