import { SERVICES } from '../../content';
import type { RenderContext } from '../context';
import { html } from '../html';
import { icon } from '../icons';
import { servicePath } from '../paths';
import { sectionHead } from './section-head';

export function renderServices(ctx: RenderContext) {
  return html`
    <section class="section services" id="services" aria-labelledby="services-title">
      <div class="container">
        ${sectionHead(ctx, 'services')}
        <ol class="services__list" role="list" data-reveal-group>
          ${SERVICES.map(
            (service, i) => html`
              <li class="service" data-reveal="fade-up">
                <span class="t-mono service__index">${String(i + 1).padStart(2, '0')}</span>
                <h3 class="service__title t-h3"><a class="service__link" href="${servicePath(service, ctx.locale)}">${ctx.t(service.title)}</a></h3>
                <p class="service__body t-muted">${ctx.t(service.body)}</p>
                <span class="t-mono service__tech">${service.tech} ${icon('arrow-right')}</span>
              </li>`,
          )}
        </ol>
      </div>
    </section>
  `;
}
