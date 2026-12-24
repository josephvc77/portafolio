import { LOCALES, POSTS, SERVICES, SITE_URL, type Locale } from '../content';
import { createContext, type RenderContext } from './context';
import type { PageMeta } from './head';
import type { Raw } from './html';
import { renderHome, renderShell, type RenderedPage } from './page';
import { blogMeta, postMeta, renderBlog, renderPost } from './pages/blog';
import { notFoundMeta, privacyMeta, renderNotFound, renderPrivacy } from './pages/plain';
import { pupitreMeta, renderPupitre } from './pages/pupitre';
import { renderService, serviceMeta } from './pages/service';
import { BLOG_PATHS, HOME_PATHS, postPath, PRIVACY_PATHS, PUPITRE_PATHS, servicePath, type LocalizedPath } from './paths';

export interface Route {
  path: string;
  locale: Locale;
  render: () => RenderedPage;
}

interface PageDef {
  paths: LocalizedPath;
  /** Last real content change (ISO date) — crawlers stop trusting lastmod when it always says "today". */
  updated: string;
  meta: (ctx: RenderContext) => PageMeta;
  main: (ctx: RenderContext) => Raw;
  hasContact?: boolean;
}

const localized = (fn: (locale: Locale) => string): LocalizedPath => ({ es: fn('es'), en: fn('en') });
const SITE_UPDATED = '2026-12-23';

const PAGES: readonly PageDef[] = [
  ...SERVICES.map((service) => ({
    paths: localized((locale) => servicePath(service, locale)),
    updated: SITE_UPDATED,
    meta: (ctx: RenderContext) => serviceMeta(ctx, service),
    main: (ctx: RenderContext) => renderService(ctx, service),
  })),
  { paths: PUPITRE_PATHS, updated: SITE_UPDATED, meta: pupitreMeta, main: renderPupitre },
  { paths: BLOG_PATHS, updated: SITE_UPDATED, meta: blogMeta, main: renderBlog },
  ...POSTS.map((post) => ({
    paths: localized((locale) => postPath(post, locale)),
    updated: post.updated,
    meta: (ctx: RenderContext) => postMeta(ctx, post),
    main: (ctx: RenderContext) => renderPost(ctx, post),
  })),
  { paths: PRIVACY_PATHS, updated: SITE_UPDATED, meta: privacyMeta, main: renderPrivacy, hasContact: false },
];

/** The two home pages: they are real Vite entries, everything else reuses their built assets. */
export const HOME_ROUTES: readonly Route[] = LOCALES.map((locale) => ({ path: HOME_PATHS[locale], locale, render: () => renderHome(locale) }));

export const INNER_ROUTES: readonly Route[] = PAGES.flatMap((page) =>
  LOCALES.map((locale) => ({
    path: page.paths[locale],
    locale,
    render: () => {
      const ctx = createContext(locale, page.paths, page.hasContact);
      return renderShell(ctx, page.meta(ctx), page.main(ctx));
    },
  })),
);

export function renderNotFoundPage(): RenderedPage {
  const ctx = createContext('es', { es: '/404.html', en: '/en/' }, false);
  return renderShell(ctx, notFoundMeta(ctx), renderNotFound(ctx));
}

export function renderSitemap(): string {
  const entries = [{ paths: HOME_PATHS, updated: SITE_UPDATED }, ...PAGES];
  const urls = entries.flatMap(({ paths, updated }) => {
    const alternates = LOCALES.map((locale) => `    <xhtml:link rel="alternate" hreflang="${locale}" href="${SITE_URL}${paths[locale]}" />`);
    alternates.push(`    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE_URL}${paths.es}" />`);
    return LOCALES.map((locale) => `  <url>\n    <loc>${SITE_URL}${paths[locale]}</loc>\n    <lastmod>${updated}</lastmod>\n${alternates.join('\n')}\n  </url>`);
  });
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join('\n')}\n</urlset>\n`;
}
