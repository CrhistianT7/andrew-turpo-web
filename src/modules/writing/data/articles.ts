import type { Article } from '../types'

/** TODO: article bodies are draft placeholders — replace with the real posts. */
export const ARTICLES: readonly Article[] = [
  {
    slug: 'building-scalable-systems-with-clean-architecture',
    date: '2026-05-12',
    title: {
      en: 'Building scalable systems with clean architecture',
      es: 'Construyendo sistemas escalables con arquitectura limpia',
    },
    excerpt: {
      en: 'Some principles and patterns that help me build maintainable software.',
      es: 'Algunos principios y patrones que me ayudan a construir software mantenible.',
    },
    body: {
      en: [
        'Scalability is rarely about traffic on day one. It is about how cheaply a codebase absorbs the next feature, the next teammate and the next change of mind.',
        'I start by naming things after the business, not the framework. When folders scream "projects", "billing" or "inventory", newcomers find their way and boundaries become obvious.',
        'Dependencies point inwards: the domain knows nothing about HTTP, databases or UI. That single rule keeps the core testable and lets the edges evolve without a rewrite.',
      ],
      es: [
        'La escalabilidad rara vez trata del tráfico del primer día. Trata de qué tan barato le resulta a un código absorber la siguiente funcionalidad, el siguiente compañero y el siguiente cambio de opinión.',
        'Empiezo nombrando las cosas según el negocio, no según el framework. Cuando las carpetas gritan "proyectos", "facturación" o "inventario", los nuevos se orientan rápido y los límites se vuelven evidentes.',
        'Las dependencias apuntan hacia adentro: el dominio no sabe nada de HTTP, bases de datos ni UI. Esa sola regla mantiene el núcleo testeable y permite que los bordes evolucionen sin reescribir todo.',
      ],
    },
  },
  {
    slug: 'why-simplicity-is-the-ultimate-competitive-edge',
    date: '2026-04-28',
    title: {
      en: 'Why simplicity is the ultimate competitive edge',
      es: 'Por qué la simplicidad es la mayor ventaja competitiva',
    },
    excerpt: {
      en: 'The product, the code and the process should be as simple as possible.',
      es: 'El producto, el código y el proceso deben ser lo más simples posible.',
    },
    body: {
      en: [
        'Every feature has a carrying cost. Simple products ship faster, break less and are easier to explain to the people who pay for them.',
        'In code, simplicity means fewer moving parts: boring technology, explicit data flow and abstractions that earn their place after the third repetition, not before the first.',
        'In process, it means short feedback loops. Small pull requests, frequent releases and conversations with real users beat any amount of upfront planning.',
      ],
      es: [
        'Cada funcionalidad tiene un costo de mantenimiento. Los productos simples se lanzan más rápido, fallan menos y son más fáciles de explicar a quienes pagan por ellos.',
        'En el código, simplicidad significa menos piezas móviles: tecnología aburrida, flujo de datos explícito y abstracciones que se ganan su lugar después de la tercera repetición, no antes de la primera.',
        'En el proceso, significa ciclos de feedback cortos. Pull requests pequeños, releases frecuentes y conversaciones con usuarios reales superan cualquier planificación anticipada.',
      ],
    },
  },
  {
    slug: 'things-ive-learned-building-saas-products',
    date: '2026-04-10',
    title: {
      en: "Things I've learned building SaaS products",
      es: 'Lo que he aprendido construyendo productos SaaS',
    },
    excerpt: {
      en: 'Lessons after 4 years building and shipping software products.',
      es: 'Lecciones tras 4 años construyendo y lanzando productos de software.',
    },
    body: {
      en: [
        'Onboarding is the product. If a new customer cannot reach their first win in minutes, no amount of features will save the trial.',
        'Multi-tenancy, billing and permissions are never "later" problems. Designing them early is far cheaper than retrofitting them into a live system.',
        'Measure what customers do, not what they say. Usage data settles debates that meetings never will.',
      ],
      es: [
        'El onboarding es el producto. Si un cliente nuevo no logra su primera victoria en minutos, ninguna cantidad de funcionalidades salvará la prueba.',
        'Multi-tenancy, facturación y permisos nunca son problemas "para después". Diseñarlos temprano es mucho más barato que adaptarlos a un sistema en producción.',
        'Mide lo que los clientes hacen, no lo que dicen. Los datos de uso zanjan debates que las reuniones nunca resuelven.',
      ],
    },
  },
]
