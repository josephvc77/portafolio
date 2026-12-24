import { PROFILE, SEO, SITE_URL, TECH_LIST } from '../content';
import { absolute, type RenderContext } from './context';

/** schema.org nodes. Only facts already visible on the page belong here. */
export type SchemaNode = Record<string, unknown>;

const ORG_ID = `${SITE_URL}/#organization`;
const SITE_ID = `${SITE_URL}/#website`;
export const orgRef = { '@id': ORG_ID };

export const baseNodes = (ctx: RenderContext): SchemaNode[] => [
  {
    '@type': 'ProfessionalService',
    '@id': ORG_ID,
    name: PROFILE.company.name,
    alternateName: 'Nexus BPO',
    description: ctx.t(SEO.description),
    email: PROFILE.email,
    url: `${SITE_URL}/`,
    logo: absolute('/icon-512.png'),
    image: absolute(`/og-${ctx.locale}.png`),
    areaServed: { '@type': 'Country', name: 'México' },
    founder: { '@type': 'Person', name: PROFILE.name, sameAs: Object.values(PROFILE.social) },
    knowsAbout: TECH_LIST.map((tech) => ctx.t(tech.label)),
    knowsLanguage: ['es', 'en'],
  },
  {
    '@type': 'WebSite',
    '@id': SITE_ID,
    url: `${SITE_URL}/`,
    name: PROFILE.company.name,
    alternateName: 'Nexus BPO',
    inLanguage: ['es', 'en'],
    publisher: orgRef,
  },
];

export const webPage = (ctx: RenderContext, name: string, extra: SchemaNode = {}): SchemaNode => ({
  '@type': 'WebPage',
  '@id': `${ctx.urlFor(ctx.locale)}#page`,
  url: ctx.urlFor(ctx.locale),
  name,
  inLanguage: ctx.locale,
  isPartOf: { '@id': SITE_ID },
  about: orgRef,
  ...extra,
});

export interface Crumb {
  label: string;
  path: string;
}

export const breadcrumbs = (crumbs: readonly Crumb[]): SchemaNode => ({
  '@type': 'BreadcrumbList',
  itemListElement: crumbs.map((crumb, i) => ({ '@type': 'ListItem', position: i + 1, name: crumb.label, item: absolute(crumb.path) })),
});
