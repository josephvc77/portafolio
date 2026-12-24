import { PROJECTS, SERVICES, UI, type Service } from '../../content';
import type { RenderContext } from '../context';
import type { PageMeta } from '../head';
import { html, type Raw } from '../html';
import { icon } from '../icons';
import { PUPITRE_PATHS, servicePath } from '../paths';
import { breadcrumbs, orgRef, webPage, type Crumb } from '../schema';
import { renderContact } from '../sections/contact';
import { techTags } from '../sections/experience';
import { preview } from '../sections/projects';
import { sheetHead, specRow } from './parts';

const crumbsFor = (ctx: RenderContext, service: Service): Crumb[] => [
  { label: ctx.t(UI.home), path: ctx.pathFor(ctx.locale) },
  { label: ctx.t(service.title), path: servicePath(service, ctx.locale) },
];

export function serviceMeta(ctx: RenderContext, service: Service): PageMeta {
  const title = ctx.t(service.heading);
  return {
    title,
    description: ctx.t(service.description),
    schema: [
      webPage(ctx, title),
      {
        '@type': 'Service',
        '@id': `${ctx.urlFor(ctx.locale)}#service`,
        name: title,
        serviceType: ctx.t(service.title),
        description: ctx.t(service.description),
        url: ctx.urlFor(ctx.locale),
        provider: orgRef,
        areaServed: { '@type': 'Country', name: 'México' },
      },
      breadcrumbs(crumbsFor(ctx, service)),
    ],
  };
}

export function renderService(ctx: RenderContext, service: Service): Raw {
  const index = SERVICES.indexOf(service);
  const example = PROJECTS.find((project) => project.id === service.example)!;
  const link = example.id === 'pupitre' ? { label: { es: 'Cómo construimos Pupitre', en: 'How we built Pupitre' }, href: PUPITRE_PATHS[ctx.locale] } : example.links?.[0];

  return html`
    <article class="sheet">
      <div class="container">
        ${sheetHead(ctx, {
          crumbs: crumbsFor(ctx, service),
          label: `${ctx.t(UI.service)} ${String(index + 1).padStart(2, '0')} / ${String(SERVICES.length).padStart(2, '0')}`,
          title: ctx.t(service.heading),
          lede: ctx.t(service.intro),
          actions: html`<a class="btn btn--primary" href="#contact" data-magnetic>${ctx.t(UI.ctaContact)}</a>
            <a class="btn btn--ghost" href="#example">${ctx.t(UI.example)} ${icon('arrow-down')}</a>`,
        })}

        ${specRow('includes', ctx.t(UI.includes), html`<ol class="spec__list" role="list">${service.includes.map((item) => html`<li>${icon('check')}<span>${ctx.t(item)}</span></li>`)}</ol>`, ctx.t(UI.includesNote))}
        ${specRow('ideal', ctx.t(UI.idealFor), html`<p class="spec__statement">${ctx.t(service.idealFor)}</p>`)}
        ${specRow(
          'example',
          ctx.t(UI.example),
          html`
            <div class="spec__example">
              ${preview(ctx, example)}
              <h3 class="t-h3">${ctx.t(example.name)}</h3>
              <p class="t-muted">${ctx.t(example.summary)}</p>
              ${link ? html`<p><a class="link" href="${link.href}" ${link.href.startsWith('http') ? html`target="_blank" rel="noopener noreferrer"` : ''}>${ctx.t(link.label)} ${icon(link.href.startsWith('http') ? 'arrow-up-right' : 'arrow-right')}</a></p>` : ''}
            </div>`,
        )}
        ${specRow('built-with', ctx.t(UI.builtWith), techTags(ctx, service.stack))}
        ${specRow(
          'faq',
          ctx.t(UI.faq),
          html`<div class="faq">${service.faqs.map((faq) => html`<details class="faq__item"><summary>${ctx.t(faq.q)}</summary><p class="t-muted">${ctx.t(faq.a)}</p></details>`)}</div>`,
        )}
        ${specRow(
          'others',
          ctx.t(UI.otherServices),
          html`<ul class="spec__links" role="list">${SERVICES.filter((other) => other !== service).map((other) => html`<li><a href="${servicePath(other, ctx.locale)}">${ctx.t(other.title)} ${icon('arrow-right')}</a></li>`)}</ul>`,
        )}
      </div>
    </article>
    ${renderContact(ctx, service.id)}
  `;
}
