import { BufferAttribute, BufferGeometry, Points, ShaderMaterial, Vector2 } from 'three';
import type { Capabilities } from '../../core/capabilities';
import { $$ } from '../../core/dom';
import { Stage } from '../core/stage';
import { onSceneThemeChange, readSceneTheme, type SceneTheme } from '../core/theme';
import { buildShapes, seeded } from './shapes';

const COUNT = { high: 11000, medium: 5000, low: 2500, off: 0 } as const;

const vertex = /* glsl */ `
  attribute vec3 p1; attribute vec3 p2; attribute vec3 p3; attribute vec3 p4;
  attribute float seed;
  uniform float uStage, uTime, uSize;
  uniform vec2 uMouse;
  varying float vSeed; varying float vDepth;

  void main() {
    // Each particle leaves a little earlier or later, so the morph reads as a flow.
    float lag = seed * 0.35;
    #define STEP(i) smoothstep(0.0, 1.0, clamp((uStage - i - lag) / 0.65, 0.0, 1.0))
    vec3 p = mix(position, p1, STEP(0.0));
    p = mix(p, p2, STEP(1.0));
    p = mix(p, p3, STEP(2.0));
    p = mix(p, p4, STEP(3.0));

    p += normalize(p + 0.001) * sin(fract(uStage) * 3.14159) * (seed - 0.3) * 0.9;
    p += 0.035 * vec3(sin(uTime + seed * 40.0), cos(uTime * 0.8 + seed * 70.0), sin(uTime * 0.6 + seed * 20.0));

    vec4 world = modelMatrix * vec4(p, 1.0);
    vec4 view = viewMatrix * world;
    vec4 clip = projectionMatrix * view;

    // The pointer pushes nearby particles away.
    vec2 d = clip.xy / clip.w - uMouse;
    float push = smoothstep(0.28, 0.0, length(d));
    clip.xy += normalize(d + 0.0001) * push * 0.09 * clip.w;

    gl_Position = clip;
    gl_PointSize = uSize * (0.55 + seed * 0.9) * (1.0 + push) / -view.z;
    vSeed = seed; vDepth = world.z;
  }
`;

const fragment = /* glsl */ `
  uniform vec3 uNode, uAccent, uLive;
  uniform float uOpacity;
  varying float vSeed; varying float vDepth;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    if (d > 0.5) discard;
    vec3 color = mix(uAccent, uNode, smoothstep(-0.6, 1.8, vDepth));
    color = mix(color, uLive, step(0.9, vSeed));
    gl_FragColor = vec4(color, smoothstep(0.5, 0.08, d) * uOpacity);
    #include <colorspace_fragment>
  }
`;

/** Particles that morph idea → browser → phone → database → logo as the steps scroll by. */
export class ProcessScene {
  private readonly stage: Stage;
  private readonly points: Points;
  private readonly material: ShaderMaterial;
  private readonly steps: HTMLElement[];
  private readonly pointer = new Vector2(9, 9);
  private readonly cleanups: (() => void)[] = [];
  private still: boolean;
  private offsetX = 0;

  constructor(container: HTMLElement, caps: Capabilities) {
    this.still = caps.reducedMotion || caps.tier === 'low';
    this.steps = $$('[data-step]', container.closest('.process__story') ?? document);
    this.stage = new Stage({ container, maxDpr: Math.min(caps.maxDpr, 1.75), antialias: false, fov: 45 });
    this.stage.camera.position.z = 8;

    const count = COUNT[caps.tier];
    const geometry = new BufferGeometry();
    buildShapes(count).forEach((shape, i) => geometry.setAttribute(i ? `p${i}` : 'position', new BufferAttribute(shape, 3)));
    geometry.setAttribute('seed', new BufferAttribute(Float32Array.from({ length: count }, seeded(23)), 1));

    const theme = readSceneTheme();
    this.material = new ShaderMaterial({
      vertexShader: vertex,
      fragmentShader: fragment,
      transparent: true,
      depthWrite: false,
      uniforms: {
        uStage: { value: this.progress() }, uTime: { value: 0 }, uSize: { value: 1 }, uOpacity: { value: 1 },
        uMouse: { value: new Vector2(9, 9) },
        uNode: { value: theme.node }, uAccent: { value: theme.accent }, uLive: { value: theme.live },
      },
    });
    this.points = new Points(geometry, this.material);
    this.points.frustumCulled = false;
    this.stage.scene.add(this.points);
    this.applyTheme(theme);

    this.stage.onResize = (width, height) => {
      const narrow = width < 1024;
      const halfWidth = Math.tan(Math.PI / 8) * 8 * this.stage.camera.aspect;
      this.offsetX = narrow ? 0 : halfWidth * 0.42;
      this.points.scale.setScalar(Math.min(1, halfWidth / (narrow ? 2.6 : 5)));
      this.points.position.set(this.offsetX, narrow ? 0.9 : 0, 0);
      this.material.uniforms.uSize.value = height * this.stage.renderer.getPixelRatio() * (narrow ? 0.028 : 0.025);
      this.material.uniforms.uOpacity.value = narrow ? 0.6 : 0.95;
    };
    this.stage.onResize(this.stage.size.width, this.stage.size.height);
    this.stage.onFrame = (delta, elapsed) => this.update(delta, elapsed);

    this.cleanups.push(onSceneThemeChange((next) => { this.applyTheme(next); this.stage.renderOnce(); }));

    if (caps.finePointer && !this.still) {
      const move = (event: PointerEvent) => {
        const box = container.getBoundingClientRect();
        this.pointer.set(((event.clientX - box.left) / box.width) * 2 - 1, 1 - ((event.clientY - box.top) / box.height) * 2);
      };
      window.addEventListener('pointermove', move, { passive: true });
      this.cleanups.push(() => window.removeEventListener('pointermove', move));
    }

    container.classList.add('is-live');
    if (this.still) this.freeze();
    else this.stage.start();
  }

  /** Stop the loop; the shape still follows the scroll, one frame at a time. */
  freeze(): void {
    this.still = true;
    this.stage.stop();
    const redraw = () => this.stage.renderOnce();
    window.addEventListener('scroll', redraw, { passive: true });
    this.cleanups.push(() => window.removeEventListener('scroll', redraw));
    redraw();
  }

  dispose(): void {
    this.cleanups.forEach((fn) => fn());
    this.stage.dispose();
  }

  private applyTheme(theme: SceneTheme): void {
    this.material.uniforms.uNode.value = theme.node;
    this.material.uniforms.uAccent.value = theme.accent;
    this.material.uniforms.uLive.value = theme.live;
    this.material.blending = theme.blending;
    this.material.needsUpdate = true;
  }

  /** Continuous step index from the step centres: 0 at the first, 4 at the last. */
  private progress(): number {
    const mid = window.innerHeight / 2;
    const centers = this.steps.map((step) => {
      const box = step.getBoundingClientRect();
      return box.top + box.height / 2;
    });
    let i = 0;
    while (i < centers.length - 1 && centers[i + 1] <= mid) i++;
    if (i >= centers.length - 1) return Math.max(0, i);
    return i + Math.min(1, Math.max(0, (mid - centers[i]) / (centers[i + 1] - centers[i])));
  }

  private update(delta: number, elapsed: number): void {
    const ease = this.still ? 1 : 1 - Math.exp(-delta * 6);
    const u = this.material.uniforms;
    u.uStage.value += (this.progress() - u.uStage.value) * ease;
    u.uTime.value = this.still ? 0 : elapsed;
    u.uMouse.value.lerp(this.pointer, ease);

    // The idea sphere spins freely; later shapes stay near front-on so they read.
    const s: number = u.uStage.value;
    const spin = Math.max(0, 1 - s);
    const look = this.pointer.x > 5 ? 0 : this.pointer.x;
    this.points.rotation.y = this.still ? -0.2 : spin * elapsed * 0.18 + Math.sin(elapsed * 0.35) * 0.35 * (1 - spin) + look * 0.18;
    this.points.rotation.x = 0.12 + (s > 2.4 && s < 3.6 ? 0.22 : 0) - (this.pointer.y > 5 ? 0 : this.pointer.y * 0.1);
  }
}
