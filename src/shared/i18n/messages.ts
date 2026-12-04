import { defineMessages } from './defineMessages'

/** Copy shared across the whole site (navigation, header, footer, 404). */
export const commonMessages = defineMessages({
  en: {
    nav: {
      work: 'Work',
      about: 'About',
      lab: 'Lab',
      writing: 'Writing',
      contact: 'Contact',
    },
    header: {
      home: 'Andrew Turpo — home',
      mainNav: 'Main navigation',
      darkTheme: 'Switch to dark theme',
      lightTheme: 'Switch to light theme',
      switchLanguage: 'Ver en español',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
    },
    footer: {
      eyebrow: 'Ready to build',
      title: "Let's create something amazing together.",
      cta: 'Get in touch',
      socials: 'Social links',
    },
    availableForWork: 'Available for work',
    skipToContent: 'Skip to content',
    siteTitle: 'Software Engineer',
    notFound: {
      title: 'Game over',
      description: "This page doesn't exist — or it respawned somewhere else.",
      cta: 'Back to start',
    },
  },
  es: {
    nav: {
      work: 'Proyectos',
      about: 'Sobre mí',
      lab: 'Lab',
      writing: 'Artículos',
      contact: 'Contacto',
    },
    header: {
      home: 'Andrew Turpo — inicio',
      mainNav: 'Navegación principal',
      darkTheme: 'Cambiar a tema oscuro',
      lightTheme: 'Cambiar a tema claro',
      switchLanguage: 'View in English',
      openMenu: 'Abrir menú',
      closeMenu: 'Cerrar menú',
    },
    footer: {
      eyebrow: 'Listo para construir',
      title: 'Creemos algo increíble juntos.',
      cta: 'Hablemos',
      socials: 'Redes sociales',
    },
    availableForWork: 'Disponible para trabajar',
    skipToContent: 'Saltar al contenido',
    siteTitle: 'Ingeniero de Software',
    notFound: {
      title: 'Game over',
      description: 'Esta página no existe — o reapareció en otro lugar.',
      cta: 'Volver al inicio',
    },
  },
})
