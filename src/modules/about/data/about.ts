import type { Localized } from '@/shared/i18n'

/** Ordered row by row: left column, right column. */
export const EXPERTISE: readonly Localized[] = [
  { en: 'Web Development', es: 'Desarrollo web' },
  { en: 'API Design', es: 'Diseño de APIs' },
  { en: 'Mobile Development', es: 'Desarrollo móvil' },
  { en: 'DevOps', es: 'DevOps' },
  { en: 'Backend Development', es: 'Desarrollo backend' },
  { en: 'Team Leadership', es: 'Liderazgo de equipos' },
  { en: 'System Architecture', es: 'Arquitectura de sistemas' },
  { en: 'Product Thinking', es: 'Visión de producto' },
  { en: 'Database Design', es: 'Diseño de bases de datos' },
  { en: 'Problem Solving', es: 'Resolución de problemas' },
]

export const TECHNOLOGIES: readonly string[] = [
  'React',
  'Next.js',
  'TypeScript',
  'Vue',
  '.NET',
  'C#',
  'Node.js',
  'Go',
  'PostgreSQL',
  'SQL Server',
  'MongoDB',
  'Docker',
  'AWS',
  'Azure',
  'Git',
  'CI/CD',
]

export type Stat = { icon: string; value: string; label: Localized }

export const STATS: readonly Stat[] = [
  { icon: '⭐', value: '6+', label: { en: 'Years experience', es: 'Años de experiencia' } },
  { icon: '🏆', value: '20+', label: { en: 'Projects completed', es: 'Proyectos completados' } },
  { icon: '❤️', value: '10+', label: { en: 'Happy clients', es: 'Clientes felices' } },
  { icon: '🎮', value: '∞', label: { en: 'Learning every day', es: 'Aprendiendo cada día' } },
]
