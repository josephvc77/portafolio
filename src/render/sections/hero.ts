import { PROFILE, UI } from '../../content';
import type { RenderContext } from '../context';
import { html } from '../html';
import { icon } from '../icons';

export function renderHero(ctx: RenderContext) {
  return html`
    <section class="hero" id="top" aria-labelledby="hero-title">
      <!-- Decorative 3D stage: everything it shows is also in the HTML. -->
      <div class="hero__stage" data-scene="hero" aria-hidden="true">
        <div class="hero__fallback"></div>
      </div>

      <div class="container hero__inner">
        <p class="hero__status t-label" data-intro style="--i:0">
          <span class="live-dot" aria-hidden="true"></span>${ctx.t(UI.availability)}
        </p>

        <h1 class="hero__title" id="hero-title">
          <span class="hero__name t-label" data-intro style="--i:1">${PROFILE.company.name} · ${ctx.t(UI.studio)}</span>
          <span class="hero__role t-display"><span class="hero__role-line" data-intro="rise" style="--i:1">${ctx.t(UI.headline)} <em class="hero__accent">${ctx.t(UI.headlineAccent)}</em></span></span>
        </h1>

        <p class="hero__pitch t-lede" data-intro style="--i:3">${ctx.t(PROFILE.pitch)}</p>

        <div class="hero__ctas" data-intro style="--i:4">
          <a class="btn btn--primary" href="#contact" data-magnetic>${ctx.t(UI.ctaContact)}</a>
          <a class="btn btn--ghost" href="#projects" data-magnetic>${ctx.t(UI.ctaProjects)} ${icon('arrow-down')}</a>
        </div>

        <dl class="hero__meta t-mono" data-intro style="--i:5">
          <div><dt class="t-label">${ctx.t(UI.basedIn)}</dt><dd>${ctx.t(PROFILE.location)}</dd></div>
          <div><dt class="t-label">${ctx.t(UI.core)}</dt><dd>Angular · React · NestJS · PostgreSQL</dd></div>
          <div>
            <dt class="t-label">${ctx.t(UI.inProduction)}</dt>
            <dd><a class="link" href="https://holapupitre.com.mx/" target="_blank" rel="noopener noreferrer">holapupitre.com.mx ${icon('arrow-up-right')}<span class="sr-only">${ctx.t(UI.opensInNewTab)}</span></a></dd>
          </div>
        </dl>
      </div>
    </section>
  `;
}
