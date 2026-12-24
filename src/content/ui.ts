import type { L10n } from './types';

export type SectionId = 'services' | 'process' | 'projects' | 'stack' | 'experience' | 'about' | 'principles' | 'guides' | 'contact';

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
    id: 'guides',
    nav: { es: 'Guías', en: 'Guides' },
    eyebrow: { es: 'Guías', en: 'Guides' },
    title: { es: 'Antes de contratar, infórmate.', en: 'Know before you hire.' },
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
  studio: { es: 'Programadores full stack en México', en: 'Full-stack developers in Mexico' },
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
  home: { es: 'Inicio', en: 'Home' },
  breadcrumb: { es: 'Ruta de navegación', en: 'Breadcrumb' },
  service: { es: 'Servicio', en: 'Service' },
  serviceMore: { es: 'Ver servicio', en: 'View service' },
  includes: { es: 'Qué incluye', en: 'What’s included' },
  includesNote: { es: 'El alcance final se acuerda por escrito en tu propuesta.', en: 'The final scope is agreed in writing in your proposal.' },
  idealFor: { es: 'Para quién es', en: 'Who it’s for' },
  builtWith: { es: 'Con qué lo construimos', en: 'What we build it with' },
  example: { es: 'Un proyecto nuestro', en: 'One of our projects' },
  faq: { es: 'Preguntas frecuentes', en: 'Common questions' },
  otherServices: { es: 'Otros servicios', en: 'Other services' },
  guide: { es: 'Guía', en: 'Guide' },
  allGuides: { es: 'Todas las guías', en: 'All guides' },
  readGuide: { es: 'Leer guía', en: 'Read guide' },
  keepReading: { es: 'Sigue leyendo', en: 'Keep reading' },
  published: { es: 'Publicado', en: 'Published' },
  relatedService: { es: 'Servicio relacionado', en: 'Related service' },
  privacy: { es: 'Aviso de privacidad', en: 'Privacy notice' },
  consent: { es: 'Al enviar aceptas nuestro', en: 'By sending you accept our' },
  footerNav: { es: 'Pie de página', en: 'Footer' },
  company: { es: 'Empresa', en: 'Company' },
  notFound: {
    title: { es: 'Esta página no existe.', en: 'This page doesn’t exist.' },
    body: { es: 'Puede que el enlace haya cambiado. Desde aquí puedes volver a lo importante.', en: 'The link may have changed. From here you can get back to what matters.' },
    action: { es: 'Ir al inicio', en: 'Go to the home page' },
  },
  footer: {
    es: 'Construido a mano con TypeScript, Vite, GSAP y Three.js.',
    en: 'Hand-built with TypeScript, Vite, GSAP and Three.js.',
  },
} satisfies Record<string, L10n | Record<string, L10n>>;

export const SEO = {
  title: {
    es: 'Programadores de páginas web, sistemas y apps | nexusBPO',
    en: 'Website, system and app developers | nexusBPO',
  },
  description: {
    es: 'Somos programadores full stack en México. Hacemos páginas web, tiendas en línea, sistemas y apps a la medida, con alcance por escrito. Cotiza tu proyecto.',
    en: 'Full-stack developers based in Mexico. We build custom websites, online stores, systems and apps, with the scope in writing. Get a quote.',
  },
  blog: {
    title: { es: 'Guías para tu proyecto web', en: 'Guides for your web project' },
    description: {
      es: 'Guías claras sobre páginas web, precios, programadores y cómo aparecer en Google, escritas para negocios y no para técnicos.',
      en: 'Clear guides on websites, prices, developers and showing up on Google, written for businesses rather than technicians.',
    },
  },
  pupitre: {
    title: { es: 'Pupitre: cómo construimos una plataforma de gestión escolar', en: 'Pupitre: how we built a school management platform' },
    description: {
      es: 'Pupitre es nuestra plataforma para escuelas: calificaciones, asistencia, horarios e inscripciones. Conoce cómo está hecha y qué podemos construir para ti.',
      en: 'Pupitre is our platform for schools: grades, attendance, timetables and enrollment. See how it is built and what we can build for you.',
    },
  },
  privacy: {
    title: { es: 'Aviso de privacidad', en: 'Privacy notice' },
    description: {
      es: 'Qué datos recibe nexusBPO cuando nos escribes, para qué los usamos y cómo ejercer tus derechos.',
      en: 'What data nexusBPO receives when you contact us, what we use it for and how to exercise your rights.',
    },
  },
} satisfies Record<string, L10n | Record<string, L10n>>;
