import { readFileSync } from 'node:fs';
import { relative, resolve, sep } from 'node:path';
import type { Plugin } from 'vite';
import { HOME_ROUTES, INNER_ROUTES, renderNotFoundPage, renderSitemap, type Route } from '../src/render/routes';

type Rendered = { head: string; body: string };

const HEAD_SLOT = /<!--app-head-->[\s\S]*?<!--\/app-head-->/;
const BODY_SLOT = /<!--app-body-->[\s\S]*?<!--\/app-body-->/;

/** Slots keep their markers so the built home can serve as the shell of every other page. */
const fill = (shell: string, locale: string, page: Rendered): string =>
  shell
    .replace(/<html lang="[^"]*"/, `<html lang="${locale}"`)
    .replace(HEAD_SLOT, () => `<!--app-head-->${page.head}<!--/app-head-->`)
    .replace(BODY_SLOT, () => `<!--app-body-->${page.body}<!--/app-body-->`);

const clean = (markup: string): string => markup.replace(/<!--\/?app-(?:head|body)-->/g, '');

/**
 * Static site generation without a framework. The home of each locale is a Vite
 * entry (`index.html`, `en/index.html`); after the build, its HTML — already
 * pointing at the hashed assets — becomes the shell for the inner pages.
 * Content edits restart the dev server because these modules are config dependencies.
 */
export function pages(): Plugin {
  let root = process.cwd();

  return {
    name: 'site-pages',
    enforce: 'post',
    configResolved(config) {
      root = config.root;
    },

    transformIndexHtml: {
      order: 'pre',
      handler(html, ctx) {
        const file = relative(root, ctx.filename).split(sep).join('/');
        const url = ctx.originalUrl?.split(/[?#]/)[0];
        const home = HOME_ROUTES.find((route) => route.path === (file.startsWith('en/') ? '/en/' : '/'))!;
        const route: Route = (ctx.server && INNER_ROUTES.find((item) => item.path === url)) || home;
        return fill(html, route.locale, route.render());
      },
    },

    // Dev: serve inner pages through the same HTML pipeline.
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        const path = req.url?.split(/[?#]/)[0] ?? '';
        const target = path.endsWith('/') ? path : `${path}/`;
        if (!INNER_ROUTES.some((route) => route.path === target)) return next();
        try {
          const shell = readFileSync(resolve(root, 'index.html'), 'utf8');
          res.setHeader('Content-Type', 'text/html; charset=utf-8');
          res.end(await server.transformIndexHtml('/index.html', shell, target));
        } catch (error) {
          next(error);
        }
      });
    },

    generateBundle(_, bundle) {
      const shell = bundle['index.html'];
      if (shell?.type !== 'asset') throw new Error('index.html is missing from the bundle');
      const source = String(shell.source);
      if (!HEAD_SLOT.test(source) || !BODY_SLOT.test(source)) throw new Error('page slots were lost during the build');

      for (const route of INNER_ROUTES) {
        this.emitFile({ type: 'asset', fileName: `${route.path.slice(1)}index.html`, source: clean(fill(source, route.locale, route.render())) });
      }
      this.emitFile({ type: 'asset', fileName: '404.html', source: clean(fill(source, 'es', renderNotFoundPage())) });
      this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: renderSitemap() });

      for (const name of ['index.html', 'en/index.html']) {
        const home = bundle[name];
        if (home?.type === 'asset') home.source = clean(String(home.source));
      }
    },
  };
}
