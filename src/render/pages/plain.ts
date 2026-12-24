import { PROFILE, SEO, UI, type L10n } from '../../content';
import type { RenderContext } from '../context';
import type { PageMeta } from '../head';
import { html, type Raw } from '../html';
import { PRIVACY_PATHS } from '../paths';
import { breadcrumbs, webPage, type Crumb } from '../schema';
import { sheetHead } from './parts';

const l = (es: string, en: string): L10n => ({ es, en });

// TODO(content): the owner must confirm the address of the data controller; Mexican law asks for it in the notice.
const PRIVACY: readonly { heading: L10n; body: L10n }[] = [
  { heading: l('Quién es responsable', 'Who is responsible'), body: l(`${PROFILE.name}, fundador de nexusBPO, es responsable de los datos personales que nos compartes en este sitio. Puedes escribirle a ${PROFILE.email}.`, `${PROFILE.name}, founder of nexusBPO, is responsible for the personal data you share on this site. You can write to ${PROFILE.email}.`) },
  { heading: l('Qué datos recibimos', 'What data we receive'), body: l('Los que escribes en el formulario: nombre, correo electrónico, el servicio que te interesa y tu mensaje. No pedimos datos sensibles; por favor no los incluyas.', 'What you type in the form: name, email, the service you are interested in and your message. We do not ask for sensitive data; please do not include it.') },
  { heading: l('Para qué los usamos', 'What we use it for'), body: l('Para responderte, preparar tu cotización y dar seguimiento. No los vendemos ni los usamos para publicidad de terceros.', 'To reply to you, prepare your quote and follow up. We do not sell it or use it for third-party advertising.') },
  { heading: l('Quién nos ayuda a procesarlos', 'Who helps us process it'), body: l('Netlify hospeda el sitio y recibe el formulario por nosotros; Google proporciona el correo y las tipografías que carga la página. Tratan los datos para prestarnos ese servicio y pueden hacerlo fuera de México.', 'Netlify hosts the site and receives the form on our behalf; Google provides our email and the fonts this page loads. They process data to provide that service and may do so outside Mexico.') },
  { heading: l('Cookies', 'Cookies'), body: l('No usamos cookies de publicidad ni de rastreo. Solo guardamos en tu navegador si prefieres el tema claro u oscuro.', 'We do not use advertising or tracking cookies. We only store in your browser whether you prefer the light or dark theme.') },
  { heading: l('Tus derechos', 'Your rights'), body: l(`Puedes pedir acceso, rectificación, cancelación u oposición (derechos ARCO), o retirar tu consentimiento, escribiendo a ${PROFILE.email}. Dinos tu nombre, qué solicitas y cómo responderte.`, `You can request access, correction, deletion or objection, or withdraw your consent, by writing to ${PROFILE.email}. Tell us your name, what you are requesting and how to reply.`) },
  { heading: l('Cambios', 'Changes'), body: l('Publicaremos aquí cualquier cambio. Última actualización: 23 de diciembre de 2026.', 'We will publish any change here. Last updated: December 23, 2026.') },
];

const crumbsFor = (ctx: RenderContext): Crumb[] => [
  { label: ctx.t(UI.home), path: ctx.pathFor(ctx.locale) },
  { label: ctx.t(UI.privacy), path: PRIVACY_PATHS[ctx.locale] },
];

export function privacyMeta(ctx: RenderContext): PageMeta {
  const title = ctx.t(SEO.privacy.title);
  return { title, description: ctx.t(SEO.privacy.description), schema: [webPage(ctx, title), breadcrumbs(crumbsFor(ctx))] };
}

export function renderPrivacy(ctx: RenderContext): Raw {
  return html`
    <article class="sheet sheet--last">
      <div class="container">
        ${sheetHead(ctx, { crumbs: crumbsFor(ctx), label: PROFILE.company.name, title: ctx.t(SEO.privacy.title), lede: ctx.t(SEO.privacy.description) })}
        <div class="article"><div class="article__body">
          ${PRIVACY.map((section) => html`<h2>${ctx.t(section.heading)}</h2><p>${ctx.t(section.body)}</p>`)}
        </div></div>
      </div>
    </article>
  `;
}

export const notFoundMeta = (ctx: RenderContext): PageMeta => ({
  title: ctx.t(UI.notFound.title),
  description: ctx.t(UI.notFound.body),
  schema: [],
  noindex: true,
});

export function renderNotFound(ctx: RenderContext): Raw {
  return html`
    <div class="sheet sheet--last">
      <div class="container">
        <header class="sheet-head">
          <p class="sheet-head__label t-label">404</p>
          <h1 class="sheet-head__title t-h2">${ctx.t(UI.notFound.title)}</h1>
          <p class="sheet-head__lede t-lede">${ctx.t(UI.notFound.body)}</p>
          <div class="sheet-head__actions"><a class="btn btn--primary" href="/">${ctx.t(UI.notFound.action)}</a><a class="btn btn--ghost" href="/en/" lang="en" hreflang="en">English</a></div>
        </header>
      </div>
    </div>
  `;
}
