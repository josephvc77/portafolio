import type { Capabilities } from '../../core/capabilities';
import { ProcessScene } from './ProcessScene';

/** Lazy entry. On failure the steps simply read without a backdrop. */
export function mountProcess(container: HTMLElement, caps: Capabilities): ProcessScene | null {
  try {
    return new ProcessScene(container, caps);
  } catch (error) {
    if (import.meta.env.DEV) console.warn('[process] WebGL unavailable', error);
    return null;
  }
}
