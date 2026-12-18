import { STEPS } from '../../content';
import type { RenderContext } from '../context';
import { html } from '../html';
import { sectionHead } from './section-head';

/** Sticky 3D stage behind five scroll steps; the copy stands on its own without WebGL. */
export function renderProcess(ctx: RenderContext) {
  return html`
    <section class="section process" id="process" aria-labelledby="process-title">
      <div class="container">${sectionHead(ctx, 'process')}</div>
      <div class="process__story">
        <div class="process__backdrop" aria-hidden="true"><div class="process__stage" data-scene="process"></div></div>
        <ol class="process__steps container" role="list">
          ${STEPS.map(
            (step, i) => html`
              <li class="process__step" data-step>
                <div class="process__card glass glass--panel">
                  <span class="t-mono process__index">${String(i + 1).padStart(2, '0')}</span>
                  <h3 class="t-h3">${ctx.t(step.title)}</h3>
                  <p class="t-muted">${ctx.t(step.body)}</p>
                </div>
              </li>`,
          )}
        </ol>
      </div>
    </section>
  `;
}
