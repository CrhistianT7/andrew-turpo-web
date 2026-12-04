import type { Project } from '../types'

/**
 * Project catalogue. Order defines the display number (01, 02, …).
 * TODO: case-study copy and impact metrics for projects 02–05 are placeholders.
 */
export const PROJECTS: readonly Project[] = [
  {
    slug: 'terracampo',
    name: 'TerraCampo',
    year: 2026,
    categories: ['web', 'saas'],
    stack: ['React', '.NET', 'PostgreSQL', 'Docker'],
    featured: true,
    tagline: {
      en: 'Agricultural management platform to plan, monitor and analyze crops.',
      es: 'Plataforma de gestión agrícola para planificar, monitorear y analizar cultivos.',
    },
    summary: {
      en: 'A platform that helps teams plan, monitor and analyze their operations in one place, replacing scattered spreadsheets with a single source of truth.',
      es: 'Una plataforma que ayuda a los equipos a planificar, monitorear y analizar sus operaciones en un solo lugar, reemplazando hojas de cálculo dispersas por una única fuente de verdad.',
    },
    challenge: {
      en: 'Data was scattered across spreadsheets and disconnected tools, making it hard to track operations, expenses and outcomes.',
      es: 'Los datos estaban dispersos en hojas de cálculo y herramientas desconectadas, lo que dificultaba el seguimiento de operaciones, gastos y resultados.',
    },
    solution: {
      en: 'A centralized platform to manage records, expenses and analytics in real time, accessible from any device.',
      es: 'Una plataforma centralizada para gestionar registros, gastos y analíticas en tiempo real, accesible desde cualquier dispositivo.',
    },
    impact: [
      { value: '40%', label: { en: 'Reduction in manual work', es: 'Menos trabajo manual' } },
      { value: '60%', label: { en: 'Faster reporting', es: 'Reportes más rápidos' } },
      { value: '100+', label: { en: 'Active users', es: 'Usuarios activos' } },
      { value: '5', label: { en: 'Modules shipped', es: 'Módulos entregados' } },
    ],
  },
  {
    slug: 'pollos-control',
    name: 'Pollos Control',
    year: 2025,
    categories: ['mobile'],
    stack: ['React Native', 'C#', 'SQL Server', 'Azure'],
    featured: true,
    tagline: {
      en: 'Poultry farm management app to control batches, records and performance.',
      es: 'App de gestión avícola para controlar lotes, registros y rendimiento.',
    },
    summary: {
      en: 'A mobile app for poultry farms that follows each batch from arrival to sale, with daily records for feed, weight and mortality — even offline.',
      es: 'Una app móvil para granjas avícolas que sigue cada lote desde su llegada hasta la venta, con registros diarios de alimento, peso y mortalidad, incluso sin conexión.',
    },
    challenge: {
      en: 'Daily records were written on paper and typed in days later, so problems with a batch were detected too late.',
      es: 'Los registros diarios se anotaban en papel y se digitaban días después, por lo que los problemas de un lote se detectaban demasiado tarde.',
    },
    solution: {
      en: 'An offline-first mobile app that syncs to the cloud and alerts when weight or mortality drift from the expected curve.',
      es: 'Una app móvil offline-first que se sincroniza con la nube y alerta cuando el peso o la mortalidad se desvían de la curva esperada.',
    },
    impact: [
      { value: '3x', label: { en: 'Faster data capture', es: 'Captura de datos más rápida' } },
      { value: '25%', label: { en: 'Less feed waste', es: 'Menos desperdicio de alimento' } },
      { value: '12', label: { en: 'Farms onboarded', es: 'Granjas incorporadas' } },
      { value: '100%', label: { en: 'Offline coverage', es: 'Cobertura sin conexión' } },
    ],
  },
  {
    slug: 'qori-cambio',
    name: 'Qori Cambio',
    year: 2025,
    categories: ['saas'],
    stack: ['Next.js', 'Go', 'PostgreSQL', 'Redis'],
    featured: true,
    tagline: {
      en: 'Currency exchange platform with real-time rates and secure transactions.',
      es: 'Plataforma de cambio de divisas con tasas en tiempo real y transacciones seguras.',
    },
    summary: {
      en: 'An online exchange house that quotes live rates, verifies customers and settles transfers in minutes.',
      es: 'Una casa de cambio online que cotiza tasas en vivo, verifica clientes y liquida transferencias en minutos.',
    },
    challenge: {
      en: 'Customers had to queue at physical branches, and rates changed faster than staff could update them.',
      es: 'Los clientes hacían cola en agencias físicas y las tasas cambiaban más rápido de lo que el personal podía actualizarlas.',
    },
    solution: {
      en: 'A web platform with a Go pricing service, Redis-cached quotes and an auditable transaction flow.',
      es: 'Una plataforma web con un servicio de precios en Go, cotizaciones en caché con Redis y un flujo de transacciones auditable.',
    },
    impact: [
      { value: '<5m', label: { en: 'Average settlement', es: 'Liquidación promedio' } },
      { value: '1s', label: { en: 'Rate refresh', es: 'Actualización de tasas' } },
      { value: '2k+', label: { en: 'Monthly operations', es: 'Operaciones mensuales' } },
      { value: '0', label: { en: 'Security incidents', es: 'Incidentes de seguridad' } },
    ],
  },
  {
    slug: 'binland-dev',
    name: 'Binland.dev',
    year: 2024,
    categories: ['web'],
    stack: ['Next.js', 'TypeScript', 'Tailwind'],
    featured: false,
    tagline: {
      en: 'Company landing page and service catalogue with a headless CMS.',
      es: 'Landing corporativa y catálogo de servicios con un CMS headless.',
    },
    summary: {
      en: 'A fast marketing site where the team publishes services and case studies without touching code.',
      es: 'Un sitio de marketing rápido donde el equipo publica servicios y casos de éxito sin tocar código.',
    },
    challenge: {
      en: 'Every content change required a developer, and the old site performed poorly on speed and SEO.',
      es: 'Cada cambio de contenido requería un desarrollador y el sitio anterior tenía un rendimiento y SEO deficientes.',
    },
    solution: {
      en: 'A statically generated Next.js site connected to a headless CMS, built from reusable content blocks.',
      es: 'Un sitio Next.js generado estáticamente, conectado a un CMS headless y construido con bloques de contenido reutilizables.',
    },
    impact: [
      { value: '98', label: { en: 'Lighthouse score', es: 'Puntaje Lighthouse' } },
      { value: '2x', label: { en: 'Inbound leads', es: 'Leads entrantes' } },
      { value: '30+', label: { en: 'Pages managed by the team', es: 'Páginas gestionadas por el equipo' } },
    ],
  },
  {
    slug: 'internal-crm',
    name: 'Internal CRM',
    year: 2024,
    categories: ['internal'],
    stack: ['React', 'Node.js', 'MongoDB'],
    featured: false,
    tagline: {
      en: 'Internal client management tool for a distributed sales team.',
      es: 'Herramienta interna de gestión de clientes para un equipo de ventas distribuido.',
    },
    summary: {
      en: 'A lightweight CRM shaped around how the sales team actually works: pipelines, follow-ups and shared notes.',
      es: 'Un CRM ligero adaptado a cómo trabaja realmente el equipo de ventas: pipelines, seguimientos y notas compartidas.',
    },
    challenge: {
      en: 'Leads lived in personal inboxes and chats, so follow-ups were missed and nobody had the full picture.',
      es: 'Los leads vivían en correos y chats personales, por lo que se perdían seguimientos y nadie tenía la visión completa.',
    },
    solution: {
      en: 'A shared pipeline with reminders, activity history and role-based access, built around the team’s process.',
      es: 'Un pipeline compartido con recordatorios, historial de actividad y acceso por roles, construido en torno al proceso del equipo.',
    },
    impact: [
      { value: '35%', label: { en: 'More follow-ups closed', es: 'Más seguimientos cerrados' } },
      { value: '20', label: { en: 'Sales reps onboarded', es: 'Vendedores incorporados' } },
      { value: '4', label: { en: 'Weeks to launch', es: 'Semanas para lanzar' } },
    ],
  },
]
