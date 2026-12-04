import { ROUTES } from './routes'

export type SectionKey = 'work' | 'about' | 'lab' | 'writing' | 'contact'

/** Section numbers shown in the navigation and in each page heading. */
export const SECTION_NUMBER: Record<SectionKey, string> = {
  work: '01',
  about: '02',
  lab: '03',
  writing: '04',
  contact: '05',
}

export const NAV_ITEMS: ReadonlyArray<{ key: SectionKey; to: string }> = [
  { key: 'work', to: ROUTES.work },
  { key: 'about', to: ROUTES.about },
  { key: 'lab', to: ROUTES.lab },
  { key: 'writing', to: ROUTES.writing },
  { key: 'contact', to: ROUTES.contact },
]
