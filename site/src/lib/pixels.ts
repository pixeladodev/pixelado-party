// Shapes drawn on a pixel grid: a test says which points are inside, and the shape comes back as two SVG paths, its
// one-cell edge and its face. The consoles are drawn with it, so their curves are steps and never smooth.
export interface PixelShape { edge: string; face: string }
type Inside = (x: number, y: number) => boolean;

export function pixelate(inside: Inside, width: number, height: number, cell = 3): PixelShape {
  const cols = Math.ceil(width / cell);
  const rows = Math.ceil(height / cell);
  const at = (c: number, r: number) => c >= 0 && r >= 0 && c < cols && r < rows && inside((c + 0.5) * cell, (r + 0.5) * cell);
  let edge = '';
  let face = '';
  for (let r = 0; r < rows; r += 1) {
    let run = 0;
    let kind = '';
    for (let c = 0; c <= cols; c += 1) {
      const here = !at(c, r) ? '' : at(c - 1, r) && at(c + 1, r) && at(c, r - 1) && at(c, r + 1) ? 'face' : 'edge';
      if (here !== kind) {
        const path = `M${(c - run) * cell} ${r * cell}h${run * cell}v${cell}h-${run * cell}z`;
        if (kind === 'edge') edge += path;
        if (kind === 'face') face += path;
        kind = here;
        run = 0;
      }
      run += 1;
    }
  }
  return { edge, face };
}

/** A rectangle with its corners rounded: one radius, or top-left, top-right, bottom-right, bottom-left. */
export const box = (x: number, y: number, w: number, h: number, radius: number | [number, number, number, number] = 0): Inside => {
  const [tl, tr, br, bl] = typeof radius === 'number' ? [radius, radius, radius, radius] : radius;
  return (px, py) => {
    if (px < x || py < y || px >= x + w || py >= y + h) return false;
    const left = px < x + w / 2;
    const top = py < y + h / 2;
    const rad = top ? (left ? tl : tr) : left ? bl : br;
    const cx = left ? x + rad : x + w - rad;
    const cy = top ? y + rad : y + h - rad;
    const dx = left ? cx - px : px - cx;
    const dy = top ? cy - py : py - cy;
    return dx <= 0 || dy <= 0 || dx * dx + dy * dy <= rad * rad;
  };
};
export const disc = (cx: number, cy: number, r: number): Inside => (x, y) => (x - cx) ** 2 + (y - cy) ** 2 <= r * r;
export const cross = (cx: number, cy: number, arm: number, half: number): Inside => (x, y) =>
  (Math.abs(x - cx) <= half && Math.abs(y - cy) <= arm) || (Math.abs(y - cy) <= half && Math.abs(x - cx) <= arm);

/** Every console is drawn in the same box. The parts carry the ids the controls use (data/controls.ts). */
export const BOX = { width: 480, height: 540 };
export interface Drawn extends PixelShape { part?: string; label?: string; x?: number; y?: number; small?: boolean; below?: boolean; cls?: string }
export interface Handheld {
  id: string;
  shapes: Drawn[];
  /** Where the captures go: x, y, width, height. */
  screens: Array<[number, number, number, number]>;
}
const draw = (inside: Inside, more: Partial<Drawn> = {}, cell = 3): Drawn => ({ ...pixelate(inside, BOX.width, BOX.height, cell), ...more });
const button = (part: string, label: string, x: number, y: number, r = 14): Drawn => draw(disc(x, y, r), { part, label, x, y: y + 5, cls: 'key' });
const stick = (side: 'l' | 'r', x: number, y: number, r = 27): Drawn[] => [
  draw(disc(x, y, r), { part: `${side}stick`, cls: 'key' }),
  draw(disc(x, y, r * 0.56), { part: `${side}3`, label: side === 'l' ? 'L3' : 'R3', x, y: y + 5, cls: 'key cap' }),
];
const small = (part: string, label: string, x: number, y: number, dy = 20): Drawn => draw(box(x - 9, y - 9, 18, 18, 7), { part, label, x, y: y + dy, small: true, cls: 'key' });
const pad = (x: number, y: number, arm = 32, half = 11): Drawn => draw(cross(x, y, arm, half), { part: 'dpad', cls: 'key' });
const abxy = (x: number, y: number, gap = 25, r = 14): Drawn[] => [
  button('x abxy', 'X', x, y - gap, r), button('y abxy', 'Y', x - gap, y, r), button('ab abxy', 'A', x + gap, y, r), button('b ab abxy', 'B', x, y + gap, r),
];
const dots = (x: number, y: number, cols: number, rows: number, gap: number): Drawn => ({
  edge: Array.from({ length: cols * rows }, (_, i) => `M${x + (i % cols) * gap} ${y + Math.floor(i / cols) * gap}h3v3h-3z`).join(''),
  face: '', cls: 'dots',
});
const shoulder = (part: string, x: number, y: number, w: number, h: number, r: [number, number, number, number]): Drawn =>
  draw(box(x, y, w, h, r), { part, label: part.toUpperCase(), x: x + w / 2, y: y + h / 2 + 5, cls: 'key' });

// RG DS Plus (one stick) and RG DS (two, over the small keys): two 4:3 screens of the same size, one over the other.
const under = (part: string, label: string, x: number, y: number): Drawn => ({ ...small(part, label, x, y, 0), below: true });
const ds = (sticks: 1 | 2): Handheld => ({
  id: sticks === 1 ? 'rgdsplus' : 'rgds',
  shapes: [
    shoulder('l2', 9, 243, 57, 18, [6, 0, 0, 0]), shoulder('r2', 414, 243, 57, 18, [0, 6, 0, 0]),
    draw(box(6, 6, 468, 240, [24, 24, 6, 6]), { cls: 'body' }),
    draw(box(6, 273, 468, 261, [6, 6, 24, 24]), { cls: 'body' }),
    shoulder('l', 3, 261, 63, 18, [6, 0, 0, 3]), shoulder('r', 414, 261, 63, 18, [0, 6, 3, 0]),
    draw(box(69, 243, 342, 33, 3), { cls: 'body hinge' }),
    dots(36, 114, 3, 3, 12), dots(417, 114, 3, 3, 12),
    pad(57, 327, 30, 10), ...abxy(423, 327, 24, 13),
    ...(sticks === 2
      ? [
          draw(disc(57, 414, 36), { cls: 'dish' }), draw(disc(423, 414, 36), { cls: 'dish' }),
          ...stick('l', 57, 414, 25), ...stick('r', 423, 414, 25),
          under('home menu', 'HOME', 39, 480), under('', '', 75, 480), under('select', 'SEL', 405, 480), under('start', 'START', 441, 480),
        ]
      : [
          ...stick('l', 60, 417, 28),
          small('select', 'SELECT', 399, 480, 0), small('start', 'START', 399, 507, 0), small('home menu', 'HOME', 39, 492, 0),
        ]),
  ],
  screens: [[110, 24, 260, 195], [110, 291, 260, 195]],
});

// RG40XXH: a pill with a 4:3 screen; on each side the pad or the buttons over a stick, and the small keys at the foot.
const h40: Handheld = {
  id: 'rg40xxh',
  shapes: [
    shoulder('l2', 45, 126, 66, 18, [9, 0, 0, 0]), shoulder('r2', 369, 126, 66, 18, [0, 9, 0, 0]),
    shoulder('l', 27, 144, 96, 21, [12, 0, 0, 0]), shoulder('r', 357, 144, 96, 21, [0, 12, 0, 0]),
    draw(box(3, 162, 474, 240, 84), { cls: 'body' }),
    pad(60, 234, 30, 10), ...abxy(420, 234, 24, 13),
    ...stick('l', 60, 309, 27), ...stick('r', 420, 309, 27),
    small('menu', 'MENU', 72, 363, 0), small('select', 'SEL', 384, 354, 0), small('start', 'START', 384, 378, 0),
  ],
  screens: [[118, 180, 244, 183]],
};

// RG40XXV: upright, a 4:3 screen over the pad and the buttons, and one stick under the pad.
const v40: Handheld = {
  id: 'rg40xxv',
  shapes: [
    shoulder('l2', 96, 0, 66, 18, [9, 0, 0, 0]), shoulder('r2', 318, 0, 66, 18, [0, 9, 0, 0]),
    shoulder('l', 87, 18, 96, 21, [9, 0, 0, 0]), shoulder('r', 297, 18, 96, 21, [0, 9, 0, 0]),
    draw(box(81, 36, 318, 501, [21, 21, 36, 36]), { cls: 'body' }),
    draw(box(93, 48, 294, 231, 12), { cls: 'glass' }),
    pad(141, 339, 33, 11), ...abxy(336, 339, 27, 15),
    ...stick('l', 141, 438, 29),
    small('select', 'SEL', 222, 402, 0), small('start', 'START', 222, 429, 0), small('menu', 'MENU', 222, 456, 0),
    dots(309, 465, 5, 3, 12),
  ],
  screens: [[104, 60, 272, 204]],
};

// RG34XX: the shape of the first Game Boy Advance, with a 3:2 screen, no stick, and the buttons on a slant.
const gbaBody: Inside = (x, y) => {
  const t = Math.abs(x - 240) / 237;   // 0 in the middle, 1 at the sides
  if (t > 1) return false;
  const top = t < 0.42 ? 150 : t < 0.56 ? 150 + ((t - 0.42) / 0.14) * 15 : 165 + Math.max(0, (t - 0.9) / 0.1) ** 2 * 45;
  const bottom = 402 - Math.max(0, t - 0.25) * 36 - Math.max(0, (t - 0.86) / 0.14) ** 2 * 66;
  return y >= top && y <= bottom;
};
const xx34: Handheld = {
  id: 'rg34xx',
  shapes: [
    shoulder('l2', 48, 126, 57, 18, [9, 0, 0, 0]), shoulder('r2', 375, 126, 57, 18, [0, 9, 0, 0]),
    shoulder('l', 15, 144, 96, 30, [18, 0, 0, 0]), shoulder('r', 369, 144, 96, 30, [0, 18, 0, 0]),
    draw(gbaBody, { cls: 'body' }),
    draw(box(105, 180, 270, 192, 9), { cls: 'glass' }),
    pad(57, 243, 30, 10),
    button('x abxy', 'X', 438, 213, 14), button('y abxy', 'Y', 399, 225, 14), button('ab abxy', 'A', 441, 252, 14), button('b ab abxy', 'B', 402, 264, 14),
    small('select', 'SEL', 45, 300, 0), small('start', 'START', 45, 324, 0), small('menu', 'MENU', 45, 348, 0),
    { edge: [0, 1, 2, 3].map((i) => `M396 ${303 + i * 12}h48v3h-48z`).join(''), face: '', cls: 'dots' },
  ],
  screens: [[114, 189, 252, 168]],
};

export const handhelds = { dsPlus: ds(1), ds: ds(2), h40, v40, xx34 };
