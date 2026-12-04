import { createPixelCanvas, runsToSvg, toPixelRuns } from '@/shared/lib/pixelArt'

/**
 * Pixel map for the hero console mascot (42 × 33 grid).
 * Palette keys: o = outline, b = body, R/G/B/Y = button colors.
 */
export const CONSOLE_WIDTH = 42
export const CONSOLE_HEIGHT = 33

export type ConsolePalette = 'o' | 'b' | 'R' | 'G' | 'B' | 'Y'

function drawConsole() {
  const c = createPixelCanvas(CONSOLE_WIDTH, CONSOLE_HEIGHT)

  // Body (x 8–33, y 0–27) with clipped corners
  c.rect(9, 1, 24, 26, 'b')
  c.rect(9, 0, 24, 1, 'o')
  c.rect(9, 27, 24, 1, 'o')
  c.rect(8, 1, 1, 26, 'o')
  c.rect(33, 1, 1, 26, 'o')

  // Side vents
  c.rect(11, 1, 1, 26, 'o')
  for (let y = 2; y <= 25; y += 2) c.rect(9, y, 2, 1, 'o')

  // Cartridge slot with a down arrow
  c.rect(13, 1, 1, 4, 'o')
  c.rect(31, 1, 1, 4, 'o')
  c.rect(13, 5, 19, 1, 'o')
  c.rect(21, 2, 3, 1, 'o')
  c.set(22, 3, 'o')

  // Screen frame (inner area x 14–30, y 8–17)
  c.rect(13, 7, 19, 1, 'o')
  c.rect(13, 18, 19, 1, 'o')
  c.rect(13, 7, 1, 12, 'o')
  c.rect(31, 7, 1, 12, 'o')

  // Power LEDs
  c.set(15, 9, 'R')
  c.set(17, 9, 'G')

  // Bold "AT." on screen
  c.stamp(15, 11, ['.###.', '##.##', '#####', '##.##', '##.##'], 'o')
  c.stamp(21, 11, ['######', '..##..', '..##..', '..##..', '..##..'], 'o')
  c.rect(28, 14, 2, 2, 'G')

  // D-pad
  c.rect(16, 20, 2, 6, 'o')
  c.rect(14, 22, 6, 2, 'o')

  // Select / start
  c.rect(21, 25, 2, 1, 'o')
  c.rect(24, 25, 2, 1, 'o')

  // Action buttons (diamond)
  c.rect(28, 19, 2, 2, 'B')
  c.rect(26, 21, 2, 2, 'R')
  c.rect(30, 21, 2, 2, 'Y')
  c.rect(28, 23, 2, 2, 'G')

  // Arms + hands, mirrored on both sides
  const drawArm = (mirror: boolean) => {
    const x = (value: number) => (mirror ? CONSOLE_WIDTH - 1 - value : value)
    c.set(x(7), 14, 'o')
    c.set(x(6), 15, 'o')
    c.rect(x(5), 16, 1, 4, 'o')
    for (let col = 4; col <= 6; col++) {
      c.set(x(col), 20, 'o')
      c.set(x(col), 21, 'b')
      c.set(x(col), 22, 'b')
      c.set(x(col), 23, 'o')
    }
    c.rect(x(3), 21, 1, 2, 'o')
    c.rect(x(7), 21, 1, 2, 'o')
  }
  drawArm(false)
  drawArm(true)

  // Legs
  for (const left of [14, 24]) {
    c.rect(left, 28, 1, 2, 'o')
    c.rect(left + 1, 28, 2, 2, 'b')
    c.rect(left + 3, 28, 1, 2, 'o')
  }

  // Shoes, toes pointing outwards
  const drawShoe = (from: number) => {
    c.rect(from + 1, 30, 8, 1, 'o')
    c.set(from, 31, 'o')
    c.rect(from + 1, 31, 8, 1, 'b')
    c.set(from + 9, 31, 'o')
    c.rect(from, 32, 10, 1, 'o')
  }
  drawShoe(10)
  drawShoe(22)

  return c.toRows()
}

export const CONSOLE_RUNS = toPixelRuns(drawConsole())

/** Standalone SVG markup of the console with explicit colors (for OG images). */
export function renderConsoleSvg(palette: Readonly<Record<ConsolePalette, string>>): string {
  return runsToSvg(CONSOLE_RUNS, CONSOLE_WIDTH, CONSOLE_HEIGHT, palette)
}
