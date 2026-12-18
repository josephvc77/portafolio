import type { L10n } from './types';

export interface Service {
  title: L10n;
  body: L10n;
  tech: string;
}

const s = (es: string, en: string, bodyEs: string, bodyEn: string, tech: string): Service => ({
  title: { es, en },
  body: { es: bodyEs, en: bodyEn },
  tech,
});

export const SERVICES: readonly Service[] = [
  s('Páginas web', 'Websites', 'Sitios rápidos, claros en el celular y preparados para Google.', 'Fast sites, clear on mobile and ready for Google.', 'Angular · React · SEO'),
  s('Tiendas en línea', 'Online stores', 'Catálogo, carrito y cobros conectados a una pasarela de pago.', 'Catalog, cart and checkout wired to a payment gateway.', 'Angular · Node.js · Stripe'),
  s('Sistemas y plataformas', 'Systems & platforms', 'Sistemas internos y SaaS con usuarios, permisos y reportes.', 'Internal tools and SaaS with users, permissions and reports.', 'NestJS · PostgreSQL'),
  s('Apps móviles', 'Mobile apps', 'Android e iOS compartiendo base de código con tu sistema web.', 'Android and iOS sharing a codebase with your web system.', 'React Native · Capacitor'),
  s('Backend e integraciones', 'Backend & integrations', 'APIs seguras, automatizaciones, pagos, correo e IA.', 'Secure APIs, automations, payments, email and AI.', 'NestJS · Django · Docker'),
  s('Soporte y mantenimiento', 'Support & maintenance', 'Monitoreo, respaldos, actualizaciones y mejoras continuas.', 'Monitoring, backups, updates and ongoing improvements.', 'Linux · Cloudflare'),
];

/** Scroll story next to the 3D scene; one step per shape (see three/process/shapes.ts). */
export const STEPS: readonly { title: L10n; body: L10n }[] = [
  { title: { es: 'La idea', en: 'The idea' }, body: { es: 'Platicamos sobre tu negocio, tu meta y tu presupuesto, y lo convertimos en un alcance concreto.', en: 'We talk about your business, goal and budget, and turn them into a concrete scope.' } },
  { title: { es: 'Diseño web', en: 'Web design' }, body: { es: 'La estructura y la identidad aparecen en pantalla. Las ajustamos contigo antes de construir.', en: 'Structure and identity show up on screen. We refine them with you before building.' } },
  { title: { es: 'En tu bolsillo', en: 'In your pocket' }, body: { es: 'Cada vista se piensa para el celular, donde llega buena parte de tus clientes.', en: 'Every view is designed for phones, where many of your customers arrive.' } },
  { title: { es: 'Backend y datos', en: 'Backend & data' }, body: { es: 'API, base de datos, permisos y respaldos: lo que sostiene el producto.', en: 'API, database, permissions and backups: what holds the product up.' } },
  { title: { es: 'En producción', en: 'In production' }, body: { es: 'Lo publicamos, lo monitoreamos y seguimos mejorándolo contigo.', en: 'We launch it, monitor it and keep improving it with you.' } },
];
