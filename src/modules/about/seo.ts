import { SECTION_NUMBER } from '@/shared/config/navigation'
import type { MetaResolver } from '@/shared/seo'
import { aboutMessages } from './i18n/messages'

export const aboutMeta: MetaResolver = ({ locale }) => {
  const t = aboutMessages[locale]

  return {
    title: t.title,
    description: t.metaDescription,
    og: { eyebrow: `${SECTION_NUMBER.about}. ${t.title}`, heading: t.title, description: t.intro },
  }
}
