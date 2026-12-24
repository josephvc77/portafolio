import { PROJECTS, SEO, validateContent, type Locale } from '../content';
import { absolute, createContext, type RenderContext } from './context';
import { renderHead, type PageMeta } from './head';
import { html, type Raw } from './html';
import { HOME_PATHS } from './paths';
import { webPage } from './schema';
import { renderAbout } from './sections/about';
import { renderContact } from './sections/contact';
import { renderExperience } from './sections/experience';
import { renderFooter } from './sections/footer';
import { renderGuides } from './sections/guides';
import { renderHeader } from './sections/header';
import { renderHero } from './sections/hero';
import { renderPrinciples } from './sections/principles';
import { renderProcess } from './sections/process';
import { renderServices } from './sections/services';
import { renderProjects } from './sections/projects';
import { renderStack } from './sections/stack';

export interface RenderedPage {
  head: string;
  body: string;
}

/** Build-time only: wraps any page in the shared shell. Complete and crawlable with no JS. */
export function renderShell(ctx: RenderContext, meta: PageMeta, main: Raw): RenderedPage {
  const body = html`
    <div class="ground" aria-hidden="true"></div>
    ${renderHeader(ctx)}
    <main id="main" tabindex="-1">${main}</main>
    ${renderFooter(ctx)}
    <div class="toast-region" role="status" aria-live="polite" data-toast-region></div>
  `;
  assertUniqueIds(body.value, ctx.paths[ctx.locale]);
  return { head: renderHead(ctx, meta).value, body: body.value };
}

export function renderHome(locale: Locale): RenderedPage {
  validateContent();
  const ctx = createContext(locale, HOME_PATHS);
  const title = ctx.t(SEO.title);

  return renderShell(
    ctx,
    {
      title,
      description: ctx.t(SEO.description),
      schema: [
        webPage(ctx, title, {
          hasPart: PROJECTS.filter((project) => project.kind === 'product').map((project) => ({
            '@type': 'CreativeWork',
            name: ctx.t(project.name),
            description: ctx.t(project.summary),
            url: `${absolute(HOME_PATHS[locale])}#project-${project.id}`,
          })),
        }),
      ],
    },
    html`
      ${renderHero(ctx)}
      ${renderServices(ctx)}
      ${renderProcess(ctx)}
      ${renderProjects(ctx)}
      ${renderStack(ctx)}
      ${renderExperience(ctx)}
      ${renderAbout(ctx)}
      ${renderPrinciples(ctx)}
      ${renderGuides(ctx)}
      ${renderContact(ctx)}
    `,
  );
}

/** Duplicate ids break getElementById, label/aria references and anchors — fail the build instead. */
function assertUniqueIds(markup: string, page: string): void {
  const seen = new Set<string>();
  const duplicates = new Set<string>();
  for (const [, id] of markup.matchAll(/\sid="([^"]+)"/g)) {
    if (seen.has(id)) duplicates.add(id);
    seen.add(id);
  }
  if (duplicates.size) throw new Error(`[${page}] duplicate element ids: ${[...duplicates].join(', ')}`);
}

