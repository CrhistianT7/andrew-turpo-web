import { SECTION_NUMBER } from '@/shared/config/navigation'
import type { MetaResolver } from '@/shared/seo'
import { labMessages } from './i18n/messages'

export const labMeta: MetaResolver = ({ locale }) => {
  const t = labMessages[locale]

  return {
    title: t.title,
    description: t.description,
    og: { eyebrow: `${SECTION_NUMBER.lab}. ${t.title}`, heading: t.title, description: t.description },
  }
}
