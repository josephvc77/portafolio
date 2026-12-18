/** Nubes de puntos para la escena 3D. Cada forma devuelve `n` puntos (x, y, z). */
type V = [number, number, number];
type Sampler = (t: () => number) => V;

/** Aleatorio con semilla: la escena se ve igual en cada visita. */
export function seeded(seed = 7) {
  return () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
}

/** Reparte los puntos entre varias piezas según su peso. */
function compose(n: number, parts: [number, Sampler][], seed: number) {
  const r = seeded(seed);
  const total = parts.reduce((s, [w]) => s + w, 0);
  const out = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    let pick = r() * total;
    const part = parts.find(([w]) => (pick -= w) <= 0) ?? parts[parts.length - 1];
    out.set(part[1](r), i * 3);
  }
  return out;
}

const jitter = (r: () => number, a = 0.03) => (r() - 0.5) * a;
const line = (a: V, b: V): Sampler => (r) => {
  const t = r();
  return [a[0] + (b[0] - a[0]) * t + jitter(r), a[1] + (b[1] - a[1]) * t + jitter(r), a[2] + (b[2] - a[2]) * t + jitter(r)];
};
const area = (x: number, y: number, w: number, h: number, z = 0): Sampler => (r) => [x + r() * w, y + r() * h, z + jitter(r)];
const frame = (w: number, h: number, z: number, weight: number): [number, Sampler][] => [
  [weight * w, line([-w / 2, h / 2, z], [w / 2, h / 2, z])],
  [weight * w, line([-w / 2, -h / 2, z], [w / 2, -h / 2, z])],
  [weight * h, line([-w / 2, -h / 2, z], [-w / 2, h / 2, z])],
  [weight * h, line([w / 2, -h / 2, z], [w / 2, h / 2, z])],
];
const sphere = (radius: number): Sampler => (r) => {
  const y = r() * 2 - 1, a = r() * Math.PI * 2, s = Math.sqrt(1 - y * y);
  return [Math.cos(a) * s * radius, y * radius, Math.sin(a) * s * radius];
};
const ring = (radius: number, tilt: number): Sampler => (r) => {
  const a = r() * Math.PI * 2, x = Math.cos(a) * radius, z = Math.sin(a) * radius;
  return [x + jitter(r), z * Math.sin(tilt) + jitter(r), z * Math.cos(tilt) + jitter(r)];
};
const disc = (radius: number, y: number): Sampler => (r) => {
  const a = r() * Math.PI * 2, d = Math.sqrt(r()) * radius;
  return [Math.cos(a) * d, y, Math.sin(a) * d];
};
const wall = (radius: number, y: number, h: number): Sampler => (r) => {
  const a = r() * Math.PI * 2;
  return [Math.cos(a) * radius, y + r() * h, Math.sin(a) * radius];
};
const hoop = (radius: number, y: number): Sampler => (r) => {
  const a = r() * Math.PI * 2;
  return [Math.cos(a) * radius, y, Math.sin(a) * radius];
};

export function buildShapes(n: number) {
  const nexus = compose(n, [[60, sphere(1.45)], [14, ring(2.15, 0.35)], [12, ring(2.45, -0.6)], [8, sphere(0.45)]], 3);

  const browser = compose(n, [
    ...frame(4.2, 2.9, 0, 4),
    [12, line([-2.1, 0.95, 0], [2.1, 0.95, 0])],
    ...[-1.85, -1.6, -1.35].map((x): [number, Sampler] => [2, (r) => [x + jitter(r, 0.11), 1.2 + jitter(r, 0.11), 0]]),
    [16, area(-1.8, 0.25, 2.1, 0.35, 0.35)],
    [6, area(-1.8, -0.15, 1.6, 0.14, 0.35)],
    [5, area(-1.8, -0.55, 0.8, 0.24, 0.55)],
    [10, area(0.65, -0.55, 1.15, 1.2, 0.2)],
    ...[-1.8, -0.55, 0.7].map((x): [number, Sampler] => [6, area(x, -1.2, 1.1, 0.45, 0.1)]),
  ], 5);

  const phone = compose(n, [
    ...frame(1.75, 3.4, 0.14, 8), ...frame(1.75, 3.4, -0.14, 5),
    [4, area(-0.28, 1.45, 0.56, 0.11, 0.16)],
    [14, area(-0.68, 0.45, 1.36, 0.75, 0.3)],
    ...[0.05, -0.35, -0.75].map((y): [number, Sampler] => [6, area(-0.68, y, 1.36, 0.24, 0.3)]),
    [6, area(-0.45, -1.35, 0.9, 0.28, 0.45)],
    [9, ring(2.1, 0.25)],
  ], 11);

  // Base de datos: tres discos apilados.
  const server = compose(n, [-1.35, -0.3, 0.75].flatMap((y): [number, Sampler][] => [
    [14, wall(1.35, y, 0.65)], [5, disc(1.35, y + 0.65)], [5, hoop(1.37, y + 0.65)],
  ]), 13);

  // La «N» del logotipo, con volumen.
  const stroke = (a: V, b: V): Sampler => (r) => {
    const p = line(a, b)(r);
    return [p[0] + jitter(r, 0.34), p[1] + jitter(r, 0.34), jitter(r, 0.5)];
  };
  const logo = compose(n, [
    [30, stroke([-1.2, -1.4, 0], [-1.2, 1.4, 0])],
    [36, stroke([-1.2, 1.4, 0], [1.2, -1.4, 0])],
    [30, stroke([1.2, -1.4, 0], [1.2, 1.4, 0])],
    [10, ring(2.4, 0.2)],
  ], 17);

  return [nexus, browser, phone, server, logo];
}
