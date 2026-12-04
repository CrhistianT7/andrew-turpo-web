import { commonMessages } from '@/shared/i18n'
import type { MetaResolver } from '@/shared/seo'

export const notFoundMeta: MetaResolver = ({ locale }) => {
  const t = commonMessages[locale].notFound

  return {
    title: t.title,
    description: t.description,
    noindex: true,
    og: { eyebrow: '404', heading: t.title, description: t.description },
  }
}
