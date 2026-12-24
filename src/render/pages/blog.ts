import { POSTS, SEO, SERVICES, UI, type Post } from '../../content';
import type { RenderContext } from '../context';
import { absolute } from '../context';
import type { PageMeta } from '../head';
import { html, type Raw } from '../html';
import { icon } from '../icons';
import { BLOG_PATHS, postPath, servicePath } from '../paths';
import { breadcrumbs, orgRef, webPage, type Crumb } from '../schema';
import { renderContact } from '../sections/contact';
import { guideList } from '../sections/guides';
import { sheetHead } from './parts';

const home = (ctx: RenderContext): Crumb => ({ label: ctx.t(UI.home), path: ctx.pathFor(ctx.locale) });
const blog = (ctx: RenderContext): Crumb => ({ label: ctx.t({ es: 'Guías', en: 'Guides' }), path: BLOG_PATHS[ctx.locale] });

const formatDate = (iso: string, locale: string): string =>
  new Intl.DateTimeFormat(locale === 'es' ? 'es-MX' : 'en-US', { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(iso));

export function blogMeta(ctx: RenderContext): PageMeta {
  const title = ctx.t(SEO.blog.title);
  return { title, description: ctx.t(SEO.blog.description), schema: [webPage(ctx, title, { '@type': 'CollectionPage' }), breadcrumbs([home(ctx), blog(ctx)])] };
}

export function renderBlog(ctx: RenderContext): Raw {
  return html`
    <div class="sheet">
      <div class="container">
        ${sheetHead(ctx, { crumbs: [home(ctx), blog(ctx)], label: ctx.t({ es: 'Guías', en: 'Guides' }), title: ctx.t(SEO.blog.title), lede: ctx.t(SEO.blog.description) })}
        ${guideList(ctx, POSTS, 2)}
      </div>
    </div>
    ${renderContact(ctx)}
  `;
}

export function postMeta(ctx: RenderContext, post: Post): PageMeta {
  const title = ctx.t(post.title);
  return {
    title,
    description: ctx.t(post.description),
    article: { published: post.published, updated: post.updated },
    schema: [
      webPage(ctx, title),
      {
        '@type': 'BlogPosting',
        '@id': `${ctx.urlFor(ctx.locale)}#article`,
        headline: title,
        description: ctx.t(post.description),
        datePublished: post.published,
        dateModified: post.updated,
        inLanguage: ctx.locale,
        image: absolute(`/og-${ctx.locale}.png`),
        author: orgRef,
        publisher: orgRef,
        mainEntityOfPage: { '@id': `${ctx.urlFor(ctx.locale)}#page` },
      },
      breadcrumbs([home(ctx), blog(ctx), { label: title, path: postPath(post, ctx.locale) }]),
    ],
  };
}

export function renderPost(ctx: RenderContext, post: Post): Raw {
  const service = SERVICES.find((item) => item.id === post.service)!;
  return html`
    <article class="sheet">
      <div class="container">
        ${sheetHead(ctx, {
          crumbs: [home(ctx), blog(ctx), { label: ctx.t(post.title), path: postPath(post, ctx.locale) }],
          label: ctx.t(UI.guide),
          title: ctx.t(post.title),
          lede: ctx.t(post.intro),
        })}
        <div class="article">
          <aside class="article__rail t-mono">
            <p><span class="t-label">${ctx.t(UI.published)}</span><time datetime="${post.published}">${formatDate(post.published, ctx.locale)}</time></p>
            <p><span class="t-label">${ctx.t(UI.relatedService)}</span><a class="link" href="${servicePath(service, ctx.locale)}">${ctx.t(service.title)} ${icon('arrow-right')}</a></p>
          </aside>
          <div class="article__body">
            ${post.sections.map(
              (section) => html`
                <h2>${ctx.t(section.heading)}</h2>
                ${section.body.map((paragraph) => html`<p>${ctx.t(paragraph)}</p>`)}
                ${section.list ? html`<ul class="bullet-list" role="list">${section.list.map((item) => html`<li>${ctx.t(item)}</li>`)}</ul>` : ''}`,
            )}
          </div>
        </div>
        <section class="article__more" aria-labelledby="more-title">
          <h2 class="spec__label" id="more-title">${ctx.t(UI.keepReading)}</h2>
          ${guideList(ctx, POSTS.filter((other) => other !== post))}
        </section>
      </div>
    </article>
    ${renderContact(ctx, service.id)}
  `;
}
