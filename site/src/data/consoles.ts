// The consoles of the landing (components/v2/Console.astro), drawn by scripts/make-consoles.py, which prints each sprite's
// size and its screens, in sprite pixels, top first. Every screen is exactly 4:3, so a slide fits with no margin.
export interface ScreenHole {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface ConsoleSprite {
  src: string;
  width: number;
  height: number;
  screens: ScreenHole[];
}

/** RG DS, white: the hero's two-screen console. */
export const dsSprite: ConsoleSprite = {
  src: '/assets/consoles/rg-ds-blank.webp',
  width: 832,
  height: 872,
  screens: [
    { x: 200, y: 52, width: 432, height: 324 },
    { x: 200, y: 500, width: 432, height: 324 },
  ],
};

/** RG DS Plus in blue, drawn by scripts/make-consoles.py: the features section's console. */
export const dsPlusBlueSprite: ConsoleSprite = {
  src: '/assets/consoles/rg-ds-plus-blue-blank.webp',
  width: 888,
  height: 944,
  screens: [
    { x: 188, y: 28, width: 512, height: 384 },
    { x: 188, y: 512, width: 512, height: 384 },
  ],
};

/** RG40XXH: one 4:3 glass. */
export const h40Sprite: ConsoleSprite = {
  src: '/assets/consoles/rg40xxh-blank.webp',
  width: 816,
  height: 416,
  screens: [{ x: 192, y: 52, width: 432, height: 324 }],
};

/** Which two-screen console a Console shows: the hero's white RG DS, or the Plus. */
export type DualModel = 'ds' | 'plus-blue';
export const dualSprites: Record<DualModel, ConsoleSprite> = {
  ds: dsSprite,
  'plus-blue': dsPlusBlueSprite,
};
