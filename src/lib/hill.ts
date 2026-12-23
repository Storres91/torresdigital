/**
 * The hillside at the foot of the blue headers: the barrios of Medellín climbing the valley, with shops on the bottom street.
 * It's generated at build time from a seed, so the pages only carry the finished paths.
 */
export interface Scene {
  width: number;
  height: number;
  layers: { fill: string; d: string }[];
  /** The plot left empty on the front street, when asked for. */
  lot?: { x: number; y: number; w: number; h: number };
}
export interface Options {
  width: number;
  height: number;
  /** How far the houses climb at each point, both from 0 to 1. */
  slope: (x: number) => number;
  seed: number;
  /** Rise from one row to the next: on flat ground, and what a full slope adds. */
  step: number;
  climb: number;
  /** House size multiplier. */
  scale?: number;
  /** Centre of the empty plot, from 0 to 1. */
  lotAt?: number;
}

// Back to front. Far houses are close to the header's blue; near ones are darker and larger.
const rows = [
  { size: 0.55, walls: ['#2a47ff', '#304dff', '#2642f8'], roof: '#435cff', glass: '#1f3bff' },
  { size: 0.66, walls: ['#1b35ee', '#223bf8', '#1932e2'], roof: '#3650ff', glass: '#3450ff' },
  { size: 0.78, walls: ['#172dd4', '#1c34e2', '#1429c2'], roof: '#2b46f2', glass: '#2e49f6' },
  { size: 0.9, walls: ['#1124b2', '#152ac4', '#0f1f9e'], roof: '#243bdc', glass: '#253ddf' },
  { size: 1.1, walls: ['#0c1a86', '#0f1f98', '#0a1672'], roof: '#1d33c6', glass: '#2036c8' },
];
const LIT = '#ffd84d';
const WHITE = '#f4f6ff';
const DOOR = '#0a1355';

function random(seed: number) {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const n = (v: number) => String(Math.round(v * 10) / 10);
const box = (x: number, y: number, w: number, h: number) => `M${n(x)} ${n(y)}h${n(w)}v${n(h)}h${n(-w)}z`;

export function hillside({ width, height, slope, seed, step: rise, climb: extra, scale = 1, lotAt }: Options): Scene {
  const rnd = random(seed);
  const pick = <T,>(list: T[]) => list[Math.floor(rnd() * list.length)]!;
  const between = (a: number, b: number) => a + rnd() * (b - a);
  const layers: Scene['layers'] = [];
  let lot: Scene['lot'];

  rows.forEach((row, r) => {
    const front = r === rows.length - 1;
    const back = rows.length - 1 - r;
    const u = row.size * scale;
    // One path per colour, painted in this order: walls first, then what sits on them.
    const paint = new Map([...row.walls, row.roof, row.glass, DOOR, LIT, WHITE].map((c) => [c, '']));
    const add = (fill: string, d: string) => paint.set(fill, paint.get(fill)! + d);
    let x = -between(5, 40) * u;
    let last = '';

    while (x < width) {
      const isLot = front && !lot && lotAt !== undefined && x + 60 * u > lotAt * width;
      const w = isLot ? 104 * u : between(48, 90) * u;
      const climb = slope(Math.min(1, Math.max(0, (x + w / 2) / width)));
      const ground = height - (7 + back * (rise + climb * extra)) * scale;
      if (isLot) {
        lot = { x: x + 9 * u, y: ground - 72 * u, w: w - 18 * u, h: 72 * u };
        x += w;
        continue;
      }
      const shop = front && w > 56 * u && rnd() < 0.42;
      const floors = front ? pick([1, 2, 2, 3]) : pick([1, 2, 2, 3]);
      const floor = 27 * u;
      const street = shop ? 40 * u : floor;
      const top = ground - (floors - 1) * floor - street - 8 * u;
      let wall = pick(row.walls);
      if (wall === last) wall = row.walls[(row.walls.indexOf(wall) + 1) % row.walls.length]!;
      last = wall;
      add(wall, box(x, top, w, height - top));

      // Roof: flat with a parapet, a zinc slope, or a floor still to be built (bare columns).
      const roof = rnd();
      if (roof < 0.55) {
        add(row.roof, box(x - 1.5 * u, top, w + 3 * u, 3.4 * u));
        if (rnd() < 0.45) {
          // The water tank on every other roof
          const tx = x + between(0.12, 0.66) * w;
          add(row.roof, box(tx, top - 11 * u, 13 * u, 11 * u) + box(tx + 2.5 * u, top - 13.5 * u, 8 * u, 3 * u));
        }
      } else if (roof < 0.78) {
        const peak = rnd() < 0.5 ? x - 3 * u : x + w + 3 * u;
        add(row.roof, `M${n(x - 3 * u)} ${n(top + 2 * u)}L${n(peak)} ${n(top - 11 * u)}L${n(x + w + 3 * u)} ${n(top + 2 * u)}z`);
      } else {
        for (let c = 0; c < 3; c++) add(wall, box(x + 3 * u + (c * (w - 9 * u)) / 2, top - 14 * u, 3 * u, 15 * u));
        add(row.roof, box(x, top, w, 2.6 * u));
      }

      const cols = Math.max(2, Math.round(w / (23 * u)));
      const step = w / cols;
      const upper = shop ? floors - 1 : floors;
      for (let f = 0; f < upper; f++) {
        for (let c = 0; c < cols; c++) {
          if (rnd() < 0.14) continue;
          add(rnd() < 0.04 + r * 0.035 ? LIT : row.glass, box(x + c * step + step / 2 - 4.5 * u, top + 11 * u + f * floor, 9 * u, 12 * u));
        }
      }
      if (shop) {
        // Window, door, and an awning with a scalloped edge
        const sx = x + 5 * u;
        const sw = w - 10 * u;
        const y = ground - 40 * u;
        add(LIT, box(sx + 3 * u, y + 12 * u, sw - 21 * u, 19 * u));
        add(DOOR, box(sx + sw - 14 * u, y + 12 * u, 11 * u, 28 * u));
        const stripes = Math.max(5, Math.round(sw / (9 * u)) | 1);
        const s = sw / stripes;
        for (let i = 0; i < stripes; i++) add(i % 2 ? row.roof : WHITE, `M${n(sx + i * s)} ${n(y)}h${n(s)}v${n(9 * u)}a${n(s / 2)} ${n(s / 2)} 0 0 1 ${n(-s)} 0z`);
      }
      x += w + (rnd() < 0.15 ? between(2, 7) * u : 0);
    }
    paint.forEach((d, fill) => d && layers.push({ fill, d }));
  });
  return { width, height, layers, lot };
}
