import type { Experiment } from '../types'

export const EXPERIMENTS: readonly Experiment[] = [
  {
    id: 'pixel-ui-kit',
    status: 'wip',
    title: { en: 'Pixel UI kit', es: 'Pixel UI kit' },
    description: {
      en: 'A retro component library built on Tailwind tokens.',
      es: 'Una librería de componentes retro construida sobre tokens de Tailwind.',
    },
  },
  {
    id: 'edge-cache-proxy',
    status: 'wip',
    title: { en: 'Edge cache proxy', es: 'Proxy de caché en el edge' },
    description: {
      en: 'Tiny Go service for caching third-party APIs.',
      es: 'Pequeño servicio en Go para cachear APIs de terceros.',
    },
  },
  {
    id: 'crop-yield-model',
    status: 'wip',
    title: { en: 'Crop yield model', es: 'Modelo de rendimiento de cultivos' },
    description: {
      en: 'Notebook experiments on agricultural datasets.',
      es: 'Experimentos en notebooks con datasets agrícolas.',
    },
  },
]
