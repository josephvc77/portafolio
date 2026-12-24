import { POSTS, UI, type Post } from '../../content';
import type { RenderContext } from '../context';
import { html } from '../html';
import { icon } from '../icons';
import { BLOG_PATHS, postPath } from '../paths';
import { sectionHead } from './section-head';

export const guideList = (ctx: RenderContext, posts: readonly Post[], level: 2 | 3 = 3) => html`
  <ul class="guides__list" role="list">
    ${posts.map((post) => {
      const link = html`<a class="guide__link" href="${postPath(post, ctx.locale)}">${ctx.t(post.title)}</a>`;
      return html`
        <li class="guide">
          ${level === 2 ? html`<h2 class="guide__title">${link}</h2>` : html`<h3 class="guide__title">${link}</h3>`}
          <p class="t-muted">${ctx.t(post.description)}</p>
          <span class="guide__arrow" aria-hidden="true">${icon('arrow-right')}</span>
        </li>`;
    })}
  </ul>
`;

export function renderGuides(ctx: RenderContext) {
  return html`
    <section class="section guides" id="guides" aria-labelledby="guides-title">
      <div class="container">
        ${sectionHead(ctx, 'guides')}
        ${guideList(ctx, POSTS)}
        <p class="guides__all"><a class="btn btn--ghost" href="${BLOG_PATHS[ctx.locale]}">${ctx.t(UI.allGuides)}</a></p>
      </div>
    </section>
  `;
}
