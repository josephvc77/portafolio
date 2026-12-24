import { PROJECTS, SEO, SERVICES, UI } from '../../content';
import type { RenderContext } from '../context';
import type { PageMeta } from '../head';
import { html, type Raw } from '../html';
import { icon } from '../icons';
import { PUPITRE_PATHS, servicePath } from '../paths';
import { breadcrumbs, orgRef, webPage, type Crumb } from '../schema';
import { renderContact } from '../sections/contact';
import { techTags } from '../sections/experience';
import { architecture, preview } from '../sections/projects';
import { sheetHead, specRow } from './parts';

const project = PROJECTS.find((item) => item.id === 'pupitre')!;
const systems = SERVICES.find((item) => item.id === 'systems')!;
const LIVE_URL = 'https://holapupitre.com.mx/';

const crumbsFor = (ctx: RenderContext): Crumb[] => [
  { label: ctx.t(UI.home), path: ctx.pathFor(ctx.locale) },
  { label: 'Pupitre', path: PUPITRE_PATHS[ctx.locale] },
];

export function pupitreMeta(ctx: RenderContext): PageMeta {
  const title = ctx.t(SEO.pupitre.title);
  return {
    title,
    description: ctx.t(SEO.pupitre.description),
    schema: [
      webPage(ctx, title),
      { '@type': 'CreativeWork', name: 'Pupitre', description: ctx.t(project.summary), url: LIVE_URL, creator: orgRef },
      breadcrumbs(crumbsFor(ctx)),
    ],
  };
}

export function renderPupitre(ctx: RenderContext): Raw {
  return html`
    <article class="sheet">
      <div class="container">
        ${sheetHead(ctx, {
          crumbs: crumbsFor(ctx),
          label: ctx.t(project.context),
          title: ctx.t(SEO.pupitre.title),
          lede: ctx.t(project.summary),
          actions: html`<a class="btn btn--primary" href="${LIVE_URL}" target="_blank" rel="noopener noreferrer">${ctx.t({ es: 'Visitar Pupitre', en: 'Visit Pupitre' })} ${icon('arrow-up-right')}<span class="sr-only">${ctx.t(UI.opensInNewTab)}</span></a>
            <a class="btn btn--ghost" href="#contact">${ctx.t({ es: 'Quiero algo así', en: 'I want something like this' })}</a>`,
        })}
        <div class="sheet__figure">${preview(ctx, project)}</div>
        ${specRow('solves', ctx.t({ es: 'Qué resuelve', en: 'What it solves' }), html`<ol class="spec__list" role="list">${project.highlights.map((item) => html`<li>${icon('check')}<span>${ctx.t(item)}</span></li>`)}</ol>`)}
        ${specRow('built', ctx.t({ es: 'Cómo está hecho', en: 'How it’s built' }), architecture(ctx, project) || html``)}
        ${specRow('built-with', ctx.t(UI.builtWith), techTags(ctx, project.tech))}
        ${specRow('next', ctx.t(UI.relatedService), html`<ul class="spec__links" role="list"><li><a href="${servicePath(systems, ctx.locale)}">${ctx.t(systems.title)} ${icon('arrow-right')}</a></li></ul>`)}
      </div>
    </article>
    ${renderContact(ctx, systems.id)}
  `;
}
