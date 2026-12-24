import { LOCALES, PROFILE } from '../content';
import { absolute, type RenderContext } from './context';
import { html, raw, type Raw } from './html';
import { baseNodes, type SchemaNode } from './schema';

const OG_LOCALE = { es: 'es_MX', en: 'en_US' } as const;

/** Runs before first paint: theme without flash, and a `js` hook for progressive enhancement. */
const BOOT_SCRIPT = `(function(){var d=document.documentElement;d.classList.add('js');try{var s=localStorage.getItem('theme');d.dataset.theme=s||(matchMedia('(prefers-color-scheme: light)').matches?'light':'dark')}catch(e){}})();`;

export interface PageMeta {
  title: string;
  description: string;
  /** Page-specific schema.org nodes, added to the organization and website. */
  schema: readonly SchemaNode[];
  article?: { published: string; updated: string };
  /** Error pages: keep them out of the index and without canonical/hreflang. */
  noindex?: boolean;
}

/** Brand goes last, and only when the title doesn't already carry it. */
const withBrand = (title: string): string => (title.includes(PROFILE.company.name) ? title : `${title} | ${PROFILE.company.name}`);

// `<` escaped so content can never close the script tag.
const jsonLd = (ctx: RenderContext, meta: PageMeta): Raw =>
  raw(JSON.stringify({ '@context': 'https://schema.org', '@graph': [...baseNodes(ctx), ...meta.schema] }).replace(/</g, '\\u003c'));

export function renderHead(ctx: RenderContext, meta: PageMeta): Raw {
  const url = ctx.urlFor(ctx.locale);
  const title = withBrand(meta.title);
  const image = absolute(`/og-${ctx.locale}.png`);
  return html`
    <title>${title}</title>
    <meta name="description" content="${meta.description}" />
    <meta name="author" content="${PROFILE.company.name}" />
    <meta name="robots" content="${meta.noindex ? 'noindex' : 'index, follow, max-image-preview:large'}" />
    <meta name="theme-color" content="#0b0c0f" media="(prefers-color-scheme: dark)" />
    <meta name="theme-color" content="#f3f4f6" media="(prefers-color-scheme: light)" />
    ${meta.noindex
      ? ''
      : html`<link rel="canonical" href="${url}" />
    ${LOCALES.map((locale) => html`<link rel="alternate" hreflang="${locale}" href="${ctx.urlFor(locale)}" />`)}
    <link rel="alternate" hreflang="x-default" href="${ctx.urlFor('es')}" />`}

    <meta property="og:type" content="${meta.article ? 'article' : 'website'}" />
    <meta property="og:site_name" content="${PROFILE.company.name}" />
    <meta property="og:url" content="${url}" />
    <meta property="og:title" content="${title}" />
    <meta property="og:description" content="${meta.description}" />
    <meta property="og:image" content="${image}" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:locale" content="${OG_LOCALE[ctx.locale]}" />
    <meta property="og:locale:alternate" content="${OG_LOCALE[ctx.otherLocale]}" />
    ${meta.article
      ? html`<meta property="article:published_time" content="${meta.article.published}" />
    <meta property="article:modified_time" content="${meta.article.updated}" />`
      : ''}
    <meta name="twitter:card" content="summary_large_image" />

    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    <link rel="icon" type="image/png" sizes="96x96" href="/favicon-96.png" />
    <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Geist:wght@400..600&family=Geist+Mono:wght@400..500&display=swap" />

    <script>${raw(BOOT_SCRIPT)}</script>
    <script type="application/ld+json">${jsonLd(ctx, meta)}</script>
  `;
}
