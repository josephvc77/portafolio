import type { Locale, Post, Service } from '../content';

/** One place for every public URL. Trailing slash on purpose: each page is a folder with its index.html. */
export type LocalizedPath = Record<Locale, string>;

export const HOME_PATHS: LocalizedPath = { es: '/', en: '/en/' };
export const BLOG_PATHS: LocalizedPath = { es: '/blog/', en: '/en/blog/' };
export const PUPITRE_PATHS: LocalizedPath = { es: '/proyectos/pupitre/', en: '/en/work/pupitre/' };
export const PRIVACY_PATHS: LocalizedPath = { es: '/privacidad/', en: '/en/privacy/' };

const SERVICE_BASE: LocalizedPath = { es: '/servicios/', en: '/en/services/' };

export const servicePath = (service: Service, locale: Locale): string => `${SERVICE_BASE[locale]}${service.slug[locale]}/`;
export const postPath = (post: Post, locale: Locale): string => `${BLOG_PATHS[locale]}${post.slug[locale]}/`;
