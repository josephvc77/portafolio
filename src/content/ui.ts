import type { L10n } from './types';

export type SectionId = 'services' | 'process' | 'projects' | 'stack' | 'experience' | 'about' | 'principles' | 'contact';

/** Page order: the index shown in each section header comes from here. */
export const SECTIONS: readonly { id: SectionId; nav: L10n; eyebrow: L10n; title: L10n; hideFromNav?: boolean }[] = [
  {
    id: 'services',
    nav: { es: 'Servicios', en: 'Services' },
    eyebrow: { es: 'Servicios', en: 'Services' },
    title: { es: 'Lo que construimos para tu negocio.', en: 'What we build for your business.' },
  },
  {
    id: 'process',
    nav: { es: 'Proceso', en: 'Process' },
    eyebrow: { es: 'De la idea a producción', en: 'From idea to production' },
    title: { es: 'Tu proyecto toma forma.', en: 'Your project takes shape.' },
  },
  {
    id: 'projects',
    nav: { es: 'Proyectos', en: 'Work' },
    eyebrow: { es: 'Proyectos', en: 'Work' },
    title: { es: 'Trabajo real que puedes visitar.', en: 'Real work you can visit.' },
  },
  {
    id: 'stack',
    nav: { es: 'Tecnología', en: 'Tech' },
    eyebrow: { es: 'Tecnología', en: 'Technology' },
    title: { es: 'Un ecosistema, no una lista de logos.', en: 'An ecosystem, not a wall of logos.' },
  },
  {
    id: 'experience',
    nav: { es: 'Trayectoria', en: 'Background' },
    eyebrow: { es: 'Trayectoria del fundador', en: 'Founder background' },
    title: { es: 'La experiencia detrás de nexusBPO.', en: 'The experience behind nexusBPO.' },
    hideFromNav: true,
  },
  {
    id: 'about',
    nav: { es: 'Nosotros', en: 'About' },
    eyebrow: { es: 'Nosotros', en: 'About us' },
    title: { es: 'Un estudio que entrega el producto completo.', en: 'A studio that ships the whole product.' },
  },
  {
    id: 'principles',
    nav: { es: 'Método', en: 'Method' },
    eyebrow: { es: 'Cómo trabajamos', en: 'How we work' },
    title: { es: 'Claridad de principio a fin.', en: 'Clarity from start to finish.' },
    hideFromNav: true,
  },
  {
    id: 'contact',
    nav: { es: 'Contacto', en: 'Contact' },
    eyebrow: { es: 'Cotiza', en: 'Get a quote' },
    title: { es: 'Cuéntanos tu proyecto.', en: 'Tell us about your project.' },
  },
];

export const UI = {
  studio: { es: 'Estudio de desarrollo', en: 'Development studio' },
  headline: { es: 'Software que hace', en: 'Software that helps your' },
  headlineAccent: { es: 'crecer tu negocio.', en: 'business grow.' },
  inProduction: { es: 'En producción', en: 'In production' },
  skipLink: { es: 'Saltar al contenido', en: 'Skip to content' },
  primaryNav: { es: 'Navegación principal', en: 'Primary navigation' },
  openMenu: { es: 'Abrir menú', en: 'Open menu' },
  closeMenu: { es: 'Cerrar menú', en: 'Close menu' },
  themeToggle: { es: 'Cambiar tema claro/oscuro', en: 'Toggle light/dark theme' },
  switchLanguage: { es: 'Read in English', en: 'Leer en español' },
  hire: { es: 'Cotizar', en: 'Get a quote' },

  ctaProjects: { es: 'Ver proyectos', en: 'View projects' },
  ctaContact: { es: 'Cotizar mi proyecto', en: 'Get a quote' },
  availability: { es: 'Aceptando nuevos proyectos', en: 'Taking on new projects' },

  education: { es: 'Formación del fundador', en: 'Founder education' },
  usedIn: { es: 'Usado en', en: 'Used in' },
  worksWith: { es: 'Funciona con', en: 'Works with' },
  projectsInRole: { es: 'Proyectos en este rol', en: 'Projects in this role' },
  stackIntro: { es: 'Selecciona una tecnología para ver dónde la hemos usado y con qué se conecta.', en: 'Select a technology to see where we’ve used it and what it connects to.' },
  stackHint: {
    es: 'Usa las flechas para moverte entre tecnologías, Enter para seleccionar y Escape para limpiar.',
    en: 'Use the arrow keys to move between technologies, Enter to select and Escape to clear.',
  },
  stackTechnologies: { es: 'Tecnologías', en: 'Technologies' },
  stackSummary: { es: '{count} tecnologías en {groups} dominios', en: '{count} technologies across {groups} domains' },
  stackNotUsed: { es: 'Parte de nuestro stack de trabajo.', en: 'Part of our working stack.' },
  clearSelection: { es: 'Limpiar selección', en: 'Clear selection' },
  role: { es: 'Rol', en: 'Role' },
  context: { es: 'Contexto', en: 'Context' },
  basedIn: { es: 'Base', en: 'Based in' },
  core: { es: 'Núcleo', en: 'Core' },
  languages: { es: 'Idiomas', en: 'Languages' },
  stack: { es: 'Stack', en: 'Stack' },
  impact: { es: 'Impacto', en: 'Impact' },
  architecture: { es: 'Arquitectura', en: 'Architecture' },
  professionalWork: { es: 'Proyectos de gran escala en la trayectoria del fundador', en: 'Large-scale work from our founder’s background' },
  professionalNote: {
    es: 'Realizados por Joseph Valencia como parte de los equipos de la SEP e IA Interactive, antes de nexusBPO. No son clientes de la empresa.',
    en: 'Delivered by Joseph Valencia as part of teams at SEP and IA Interactive, before nexusBPO. They are not clients of the company.',
  },
  ownProducts: { es: 'Productos y webs que hemos creado', en: 'Products and websites we’ve built' },
  viewLive: { es: 'Ver {name} en vivo', en: 'View {name} live' },
  opensInNewTab: { es: '(abre en una pestaña nueva)', en: '(opens in a new tab)' },
  watchTrailer: { es: 'Ver tráiler', en: 'Watch trailer' },
  gameplayOf: { es: 'Gameplay de {name}', en: '{name} gameplay' },

  contactLede: { es: 'Escríbenos qué necesitas y te respondemos con los siguientes pasos. Cotizar no te compromete a nada.', en: 'Tell us what you need and we’ll reply with next steps. A quote carries no commitment.' },
  copyEmail: { es: 'Copiar correo', en: 'Copy email' },
  copied: { es: 'Correo copiado', en: 'Email copied' },
  copyFailed: { es: 'No se pudo copiar', en: 'Couldn’t copy' },
  form: {
    name: { es: 'Nombre', en: 'Name' },
    email: { es: 'Correo electrónico', en: 'Email' },
    service: { es: '¿Qué necesitas?', en: 'What do you need?' },
    servicePick: { es: 'Elige una opción', en: 'Choose one' },
    message: { es: 'Mensaje', en: 'Message' },
    messageHint: { es: 'Cuéntanos brevemente sobre tu negocio y tu idea.', en: 'Briefly tell us about your business and idea.' },
    submit: { es: 'Enviar mensaje', en: 'Send message' },
    sending: { es: 'Enviando…', en: 'Sending…' },
    success: { es: 'Mensaje enviado. Te responderemos pronto.', en: 'Message sent. We’ll get back to you soon.' },
    error: { es: 'No se pudo enviar. Escríbenos directamente por correo.', en: 'Couldn’t send. Please email us directly.' },
    honeypot: { es: 'No llenes este campo', en: 'Don’t fill this out' },
  },
  footer: {
    es: 'Construido a mano con TypeScript, Vite, GSAP y Three.js.',
    en: 'Hand-built with TypeScript, Vite, GSAP and Three.js.',
  },
} satisfies Record<string, L10n | Record<string, L10n>>;

export const SEO = {
  title: {
    es: 'nexusBPO — Páginas web, plataformas y apps a la medida',
    en: 'nexusBPO — Custom websites, platforms and apps',
  },
  description: {
    es: 'Estudio de desarrollo full stack: páginas web, tiendas en línea, sistemas y apps con Angular, React y NestJS. Conoce Pupitre y nuestros proyectos.',
    en: 'Full-stack development studio: websites, online stores, systems and apps with Angular, React and NestJS. See Pupitre and our work.',
  },
} satisfies Record<string, L10n>;
