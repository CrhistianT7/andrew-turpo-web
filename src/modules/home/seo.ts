import { SITE } from '@/shared/config/site'
import { personJsonLd, type MetaResolver } from '@/shared/seo'
import { homeMessages } from './i18n/messages'

export const homeMeta: MetaResolver = ({ locale }) => {
  const t = homeMessages[locale]

  return {
    description: t.metaDescription,
    og: { eyebrow: t.player, heading: SITE.name, subheading: t.role, description: t.intro },
    jsonLd: ({ image }) => ({ '@context': 'https://schema.org', ...personJsonLd(), image }),
  }
}
