import type { L10n, Metric } from './types';

export const SITE_URL = 'https://joseph-valencia-frontend.netlify.app';

export const PROFILE = {
  /** Founder. */
  name: 'Joseph Valencia Cisneros',
  email: 'noskedev@gmail.com',
  social: {
    github: 'https://github.com/josephvc77',
    linkedin: 'https://www.linkedin.com/in/joseph-valencia-cisneros/',
  },
  company: { name: 'nexusBPO', url: 'https://nexusbpo.net/' },

  pitch: {
    es: 'Diseñamos y desarrollamos páginas web, plataformas y apps a la medida. Del primer boceto al servidor en producción.',
    en: 'We design and build custom websites, platforms and apps. From the first sketch to the production server.',
  } satisfies L10n,

  location: { es: 'México · Nayarit / CDMX / Morelia', en: 'Mexico · Nayarit / Mexico City / Morelia' } satisfies L10n,
  languages: { es: 'Español nativo · Inglés técnico B1/B2', en: 'Native Spanish · Technical English B1/B2' } satisfies L10n,

  about: [
    {
      es: 'nexusBPO es un estudio de desarrollo fundado por Joseph Valencia Cisneros. Construimos el producto completo: diseño, frontend, backend, base de datos e infraestructura.',
      en: 'nexusBPO is a development studio founded by Joseph Valencia Cisneros. We build the whole product: design, frontend, backend, database and infrastructure.',
    },
    {
      es: 'Nuestro fundador trae experiencia en sistemas institucionales de alcance nacional, con fechas estrictas y decenas de miles de usuarios.',
      en: 'Our founder brings experience from nationwide institutional systems with strict deadlines and tens of thousands of users.',
    },
    {
      es: 'Trabajamos con comunicación clara, alcance por escrito y atención al rendimiento y la accesibilidad desde el primer día.',
      en: 'We work with clear communication, written scope, and attention to performance and accessibility from day one.',
    },
  ] satisfies L10n[],

  stats: [
    { value: '4+', label: { es: 'años de experiencia del fundador', en: 'years of founder experience' } },
    { value: '50,000+', label: { es: 'usuarios en NEN, sistema con frontend liderado por nuestro fundador', en: 'users on NEN, where our founder led the frontend' } },
    { value: '80+', label: { es: 'componentes Angular en ese sistema', en: 'Angular components in that system' } },
    { value: '2', label: { es: 'idiomas: español e inglés técnico', en: 'languages: Spanish and technical English' } },
  ] satisfies Metric[],

  education: [
    {
      period: '2021 – 2023',
      degree: { es: 'Ingeniería en Desarrollo y Gestión de Software', en: 'B.Eng. in Software Development & Management' },
      school: 'Universidad Tecnológica de Morelia',
    },
    {
      period: '2019 – 2021',
      degree: {
        es: 'TSU en Tecnologías de la Información — Desarrollo de Software Multiplataforma',
        en: 'Associate degree in IT — Multiplatform Software Development',
      },
      school: 'Universidad Tecnológica de Morelia',
    },
  ] satisfies { period: string; degree: L10n; school: string }[],

  /** How the studio works with clients. */
  principles: [
    {
      title: { es: 'Alcance por escrito', en: 'Written scope' },
      body: {
        es: 'Qué incluye, cuánto cuesta y cuándo se entrega, antes de empezar.',
        en: 'What is included, what it costs and when it ships, before we start.',
      },
    },
    {
      title: { es: 'Avances que puedes probar', en: 'Progress you can try' },
      body: {
        es: 'Ves el proyecto funcionando en cada etapa y opinas a tiempo.',
        en: 'You see the project working at every stage and weigh in early.',
      },
    },
    {
      title: { es: 'Comunicación sin tecnicismos', en: 'Plain-language updates' },
      body: {
        es: 'Te explicamos las decisiones y lo que implican para tu negocio.',
        en: 'We explain each decision and what it means for your business.',
      },
    },
    {
      title: { es: 'Código mantenible', en: 'Maintainable code' },
      body: {
        es: 'Arquitectura modular y revisiones para que el sistema pueda crecer.',
        en: 'Modular architecture and code review so the system can grow.',
      },
    },
    {
      title: { es: 'Seguridad y respaldos', en: 'Security and backups' },
      body: {
        es: 'Permisos, validaciones y copias de seguridad como parte del proyecto.',
        en: 'Permissions, validation and backups as part of the project.',
      },
    },
    {
      title: { es: 'Acompañamiento', en: 'Ongoing support' },
      body: {
        es: 'Publicar no es el final: monitoreamos, corregimos y mejoramos.',
        en: 'Shipping is not the end: we monitor, fix and improve.',
      },
    },
  ] satisfies { title: L10n; body: L10n }[],
};
