import { PROFILE, SERVICES, UI } from '../../content';
import type { RenderContext } from '../context';
import { html } from '../html';
import { BLOG_PATHS, PRIVACY_PATHS, PUPITRE_PATHS, servicePath } from '../paths';

/** Site-wide links: every page is one click away from any other, for people and crawlers. */
export function renderFooter(ctx: RenderContext) {
  const { locale } = ctx;
  return html`
    <footer class="site-footer">
      <div class="container">
        <nav class="site-footer__nav" aria-label="${ctx.t(UI.footerNav)}">
          <div>
            <p class="t-label">${ctx.t({ es: 'Servicios', en: 'Services' })}</p>
            <ul role="list">${SERVICES.map((service) => html`<li><a class="link" href="${servicePath(service, locale)}">${ctx.t(service.title)}</a></li>`)}</ul>
          </div>
          <div>
            <p class="t-label">${ctx.t(UI.company)}</p>
            <ul role="list">
              <li><a class="link" href="${PUPITRE_PATHS[locale]}">Pupitre</a></li>
              <li><a class="link" href="${BLOG_PATHS[locale]}">${ctx.t(UI.allGuides)}</a></li>
              <li><a class="link" href="${PRIVACY_PATHS[locale]}">${ctx.t(UI.privacy)}</a></li>
            </ul>
          </div>
          <div>
            <p class="t-label">${ctx.t({ es: 'Contacto', en: 'Contact' })}</p>
            <ul role="list">
              <li><a class="link" href="mailto:${PROFILE.email}">${PROFILE.email}</a></li>
              <li><a class="link" href="${PROFILE.social.linkedin}" target="_blank" rel="noopener noreferrer">LinkedIn<span class="sr-only"> ${ctx.t(UI.opensInNewTab)}</span></a></li>
              <li><a class="link" href="${PROFILE.social.github}" target="_blank" rel="noopener noreferrer">GitHub<span class="sr-only"> ${ctx.t(UI.opensInNewTab)}</span></a></li>
            </ul>
          </div>
        </nav>
        <div class="site-footer__inner t-mono">
          <span>© ${new Date().getFullYear()} ${PROFILE.company.name}</span>
          <span class="t-muted">${ctx.t(UI.footer)}</span>
        </div>
      </div>
    </footer>
  `;
}
