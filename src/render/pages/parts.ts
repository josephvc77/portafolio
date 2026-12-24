import { UI } from '../../content';
import type { RenderContext } from '../context';
import { html, type Raw } from '../html';
import type { Crumb } from '../schema';

/** Interior page opening: breadcrumb, sheet label, H1 and lede. */
export const sheetHead = (ctx: RenderContext, options: { crumbs: readonly Crumb[]; label: string; title: string; lede: string; actions?: Raw }) => html`
  <header class="sheet-head">
    <nav class="crumbs t-mono" aria-label="${ctx.t(UI.breadcrumb)}">
      <ol role="list">
        ${options.crumbs.map((crumb, i) =>
          i === options.crumbs.length - 1
            ? html`<li aria-current="page">${crumb.label}</li>`
            : html`<li><a class="link" href="${crumb.path}">${crumb.label}</a></li>`,
        )}
      </ol>
    </nav>
    <p class="sheet-head__label t-label">${options.label}</p>
    <h1 class="sheet-head__title t-h2">${options.title}</h1>
    <p class="sheet-head__lede t-lede">${options.lede}</p>
    ${options.actions ? html`<div class="sheet-head__actions">${options.actions}</div>` : ''}
  </header>
`;

/** A row of the spec sheet: label on the left rail, content on the right. */
export const specRow = (id: string, label: string, content: Raw, note = '') => html`
  <section class="spec" aria-labelledby="${id}">
    <div class="spec__rail">
      <h2 class="spec__label" id="${id}">${label}</h2>
      ${note ? html`<p class="spec__note t-muted">${note}</p>` : ''}
    </div>
    <div class="spec__body">${content}</div>
  </section>
`;
