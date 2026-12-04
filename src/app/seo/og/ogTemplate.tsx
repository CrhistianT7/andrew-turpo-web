import { HEART_ROWS } from '@/shared/lib/sprites'
import { runsToSvg, toPixelRuns } from '@/shared/lib/pixelArt'
import type { OgCard } from '@/shared/seo'
import { renderConsoleSvg } from '@/modules/home'

/**
 * Layout of the 1200×630 link-preview card, rendered by satori (flexbox +
 * inline styles only, no CSS modules). Colors are the HEX approximations of
 * the light-theme OKLCH tokens, since satori doesn't parse OKLCH.
 *
 * Intentionally a plain function (not a component) so the React Compiler
 * leaves it alone — satori calls it outside React.
 */

const COLORS = {
  background: '#F9F7F3',
  foreground: '#1A1813',
  muted: '#6E6C64',
  card: '#FDFCF9',
  primary: '#17933E',
  red: '#E5383B',
  blue: '#3C7DDB',
  yellow: '#F2C230',
}

const toDataUri = (svg: string) => `data:image/svg+xml;base64,${btoa(svg)}`

const CONSOLE_URI = toDataUri(
  renderConsoleSvg({
    o: COLORS.foreground,
    b: COLORS.card,
    R: COLORS.red,
    G: COLORS.primary,
    B: COLORS.blue,
    Y: COLORS.yellow,
  }),
)

const HEART_URI = toDataUri(runsToSvg(toPixelRuns(HEART_ROWS), 7, 6, { '#': COLORS.red }))

function headingSize(text: string): number {
  if (text.length <= 16) return 80
  if (text.length <= 30) return 62
  return 50
}

function truncate(text: string, max: number): string {
  return text.length <= max ? text : `${text.slice(0, max - 1).trimEnd()}…`
}

export function ogTemplate(card: OgCard, siteLabel: string) {
  return (
    // Outer box fills the canvas; spacing lives on the inner box as margin because
    // satori adds padding on top of a 100% width (content-box sizing).
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        background: COLORS.background,
        color: COLORS.foreground,
        fontFamily: 'JetBrains Mono',
      }}
    >
      <div
        style={{
          display: 'flex',
          flex: 1,
          flexDirection: 'column',
          justifyContent: 'space-between',
          margin: '56px 72px',
        }}
      >
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            padding: '16px 18px',
            border: `4px solid ${COLORS.foreground}`,
            fontFamily: 'Press Start 2P',
            fontSize: 22,
          }}
        >
          AT<span style={{ color: COLORS.primary }}>.</span>
        </div>
        <div style={{ display: 'flex', fontSize: 24, color: COLORS.muted }}>{siteLabel}</div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center' }}>
        <div style={{ display: 'flex', flexDirection: 'column', flex: 1, paddingRight: 56 }}>
          {card.eyebrow && (
            <div
              style={{
                display: 'flex',
                color: COLORS.primary,
                fontSize: 22,
                letterSpacing: 5,
                textTransform: 'uppercase',
              }}
            >
              {card.eyebrow}
            </div>
          )}
          <div
            style={{
              display: 'flex',
              marginTop: 18,
              fontSize: headingSize(card.heading),
              fontWeight: 700,
              lineHeight: 1.1,
              letterSpacing: -1,
            }}
          >
            {card.heading}
          </div>
          {card.subheading && (
            <div style={{ display: 'flex', marginTop: 14, color: COLORS.primary, fontSize: 40 }}>
              {card.subheading}
            </div>
          )}
          {card.description && (
            <div style={{ display: 'flex', marginTop: 26, color: COLORS.muted, fontSize: 25, lineHeight: 1.5 }}>
              {truncate(card.description, 130)}
            </div>
          )}
        </div>
        <img src={CONSOLE_URI} width={290} height={228} />
      </div>

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', gap: 10 }}>
          <img src={HEART_URI} width={28} height={24} />
          <img src={HEART_URI} width={28} height={24} />
          <img src={HEART_URI} width={28} height={24} />
        </div>
        <div style={{ display: 'flex', width: 18, height: 18, background: COLORS.primary }} />
      </div>
      </div>
    </div>
  )
}
