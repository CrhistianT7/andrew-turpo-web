import { Resvg } from '@resvg/resvg-js'
import satori, { type Font } from 'satori'
import { SITE } from '@/shared/config/site'
import { OG_IMAGE_SIZE, type OgCard } from '@/shared/seo'
import { ogTemplate } from './ogTemplate'

export type OgFont = Font

/** Renders an OG card to PNG bytes (build time only, runs in Node). */
export async function renderOgImage(card: OgCard, fonts: OgFont[]): Promise<Uint8Array> {
  const svg = await satori(ogTemplate(card, new URL(SITE.url).host), { ...OG_IMAGE_SIZE, fonts })
  return new Resvg(svg, { fitTo: { mode: 'width', value: OG_IMAGE_SIZE.width } }).render().asPng()
}
