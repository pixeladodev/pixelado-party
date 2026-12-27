// The default controls by system and kind of console (rules PA-EMU-017 and PA-EMU-024 of the app). One function answers
// what every button does; the explorer (ControlsExplorer.astro) draws it. When a default changes in the app, change it here.
import type { Lang } from './home';

export type Screens = 'single' | 'dual';
export type Sticks = 0 | 1 | 2;
export type System = 'nds' | 'gba';
export interface Setup {
  system: System;
  screens: Screens;
  sticks: Sticks;
  /** The stylus mode, only without a touch screen. */
  stylus: boolean;
}
/** Ids of the parts of the drawing. */
export type Part =
  | 'dpad' | 'abxy' | 'ab' | 'lstick' | 'rstick' | 'l' | 'r' | 'l2' | 'r2' | 'l3' | 'r3' | 'b' | 'x' | 'y' | 'start' | 'select' | 'menu' | 'home' | 'touch';
export type Action =
  | 'move' | 'buttons' | 'point' | 'tap' | 'touch' | 'stylusOn' | 'stylusOff' | 'swap' | 'layout' | 'turbo' | 'ff' | 'blow' | 'menu';
export type Tone = 'game' | 'stylus' | 'screens' | 'extra';
export interface Row {
  action: Action;
  tone: Tone;
  /** Alternatives; each one is a button, or a chord of two pressed together. */
  keys: Part[][];
}

export const tones: Record<Action, Tone> = {
  move: 'game', buttons: 'game', point: 'stylus', tap: 'stylus', touch: 'stylus', stylusOn: 'stylus', stylusOff: 'stylus',
  turbo: 'game', swap: 'screens', layout: 'screens', ff: 'extra', blow: 'extra', menu: 'extra',
};

/** Which stick counts there are for each kind of console. */
export const sticksFor: Record<Screens, Sticks[]> = { single: [0, 1, 2], dual: [1, 2] };

/** Whether the stylus mode exists: Nintendo DS on a console with no touch screen. */
export const hasStylus = (system: System, screens: Screens) => system === 'nds' && screens === 'single';

export function controlsFor({ system, screens, sticks, stylus }: Setup): Row[] {
  const rows: Array<[Action, Part[][]]> = [];
  if (system === 'gba') {
    rows.push(
      ['move', sticks === 0 ? [['dpad']] : [['dpad'], ['lstick']]],
      ['buttons', [['ab'], ['l'], ['r']]],
      ['turbo', [['x'], ['y']]],
      ['ff', [['r2']]],
    );
  } else if (screens === 'dual') {
    rows.push(
      ['move', [['dpad'], ['lstick']]],
      ['buttons', [['abxy'], ['l'], ['r']]],
      ['touch', [['touch']]],
      ['swap', [['l2']]],
      ['ff', [['r2']]],
      ['blow', [['l3']]],
    );
  } else {
    // One screen. With no right stick there is no R3; with no stick at all there is no L3.
    const layout: Part[][] = sticks === 2 ? [['r3']] : [['menu', 'l2']];
    const blow: Part[][] = sticks === 0 ? [['menu', 'b']] : [['l3']];
    if (stylus) {
      const point: Part[][] = sticks === 2 ? [['lstick'], ['rstick']] : sticks === 1 ? [['lstick'], ['abxy']] : [['abxy']];
      rows.push(
        ['point', point],
        ['tap', [['r']]],
        ['move', [['dpad']]],
        ['buttons', sticks === 2 ? [['abxy'], ['l']] : [['l']]],
        ['stylusOff', [['menu', 'r2']]],
        ['swap', [['l2']]],
        ['layout', layout],
        ['ff', [['r2']]],
        ['blow', blow],
      );
    } else {
      rows.push(
        ['move', sticks === 0 ? [['dpad']] : [['dpad'], ['lstick']]],
        ['buttons', [['abxy'], ['l'], ['r']]],
        ['stylusOn', [['menu', 'r2']]],
        ['swap', [['l2']]],
        ['layout', layout],
        ['ff', [['r2']]],
        ['blow', blow],
      );
    }
  }
  rows.push(['menu', [[screens === 'dual' ? 'home' : 'menu']]]);
  return rows.map(([action, keys]) => ({ action, keys, tone: tones[action] }));
}

export interface ControlsCopy {
  kicker: string;
  title: string;
  line: string;
  system: string;
  systems: Record<System, string>;
  screens: string;
  touch: string;
  sticks: string;
  stylus: string;
  yes: string;
  no: string;
  off: string;
  on: string;
  touchLocked: Record<Screens, string>;
  or: string;
  listLabel: string;
  drawing: string;
  actions: Record<Action, string>;
  hints: Partial<Record<Action, string>>;
  parts: Record<Part, string>;
  /** Consoles of each kind: tested ones first. */
  consoles: Record<Screens, Record<Sticks, string>>;
  note: Record<System, string>;
  guide: Record<System, string>;
}

export const controls: Record<Lang, ControlsCopy> = {
  en: {
    kicker: 'Controls',
    title: 'Your buttons',
    line: 'Choose the system and what your console has to see its default controls.',
    system: 'System',
    systems: { nds: 'NDS', gba: 'GBA' },
    screens: 'Screens',
    touch: 'Touch',
    sticks: 'Sticks',
    stylus: 'Stylus',
    yes: 'Yes',
    no: 'No',
    off: 'Off',
    on: 'On',
    touchLocked: {
      single: 'One touch screen: later on, with Android.',
      dual: 'The bottom screen is always a touch screen.',
    },
    or: 'or',
    listLabel: 'What each button does',
    drawing: 'Drawing of the console with its buttons',
    actions: {
      move: 'Move',
      buttons: 'Game buttons',
      point: 'Move the stylus',
      tap: 'Touch',
      touch: 'Stylus',
      stylusOn: 'Turn the stylus on',
      stylusOff: 'Turn the stylus off',
      swap: 'Swap screens',
      layout: 'Change the layout',
      turbo: 'Turbo A and turbo B',
      ff: 'Fast-forward',
      blow: 'Blow into the mic',
      menu: 'In-game menu',
    },
    hints: {
      tap: 'Hold it to drag.',
      touch: 'Your finger, on the bottom screen.',
      stylusOn: 'The game remembers it.',
      turbo: 'Hold it: it presses the button over and over.',
      ff: 'Not in a room.',
      blow: 'Hold it.',
    },
    parts: {
      dpad: 'D-pad', abxy: 'A B X Y', ab: 'A B', lstick: 'Left stick', rstick: 'Right stick', l: 'L', r: 'R', l2: 'L2', r2: 'R2', l3: 'L3', r3: 'R3',
      b: 'B', x: 'X', y: 'Y', start: 'START', select: 'SELECT', menu: 'MENU', home: 'HOME', touch: 'Bottom screen',
    },
    consoles: {
      single: {
        0: 'For example RG34XX or RG35XXSP. We have not tested them yet.',
        1: 'For example RG40XXV. We have not tested it yet.',
        2: 'RG34XXSP and RG40XXH.',
      },
      dual: { 0: '', 1: 'RG DS Plus.', 2: 'RG DS.' },
    },
    note: {
      nds: 'Change them in Settings > Emulation > NDS, or from the in-game menu.',
      gba: 'Change fast-forward in Settings > Emulation > GBA, or from the in-game menu.',
    },
    guide: { nds: 'Guide: Nintendo DS', gba: 'Guide: Game Boy Advance' },
  },
  es: {
    kicker: 'Controles',
    title: 'Tus botones',
    line: 'Elige el sistema y qué tiene tu consola para ver sus controles por defecto.',
    system: 'Sistema',
    systems: { nds: 'NDS', gba: 'GBA' },
    screens: 'Pantallas',
    touch: 'Táctil',
    sticks: 'Joysticks',
    stylus: 'Stylus',
    yes: 'Sí',
    no: 'No',
    off: 'Apagado',
    on: 'Encendido',
    touchLocked: {
      single: 'Una sola pantalla táctil: más adelante, con Android.',
      dual: 'La pantalla de abajo siempre es táctil.',
    },
    or: 'o',
    listLabel: 'Qué hace cada botón',
    drawing: 'Dibujo de la consola con sus botones',
    actions: {
      move: 'Moverse',
      buttons: 'Botones del juego',
      point: 'Mover el stylus',
      tap: 'Tocar',
      touch: 'Stylus',
      stylusOn: 'Encender el stylus',
      stylusOff: 'Apagar el stylus',
      swap: 'Intercambiar pantallas',
      layout: 'Cambiar disposición',
      turbo: 'A y B en turbo',
      ff: 'Avance rápido',
      blow: 'Soplar al micrófono',
      menu: 'Menú del juego',
    },
    hints: {
      tap: 'Mantenlo para arrastrar.',
      touch: 'Tu dedo, en la pantalla de abajo.',
      stylusOn: 'Se recuerda en cada juego.',
      turbo: 'Mantenlo: pulsa el botón sin parar.',
      ff: 'No en una sala.',
      blow: 'Mantenlo.',
    },
    parts: {
      dpad: 'Cruceta', abxy: 'A B X Y', ab: 'A B', lstick: 'Stick izquierdo', rstick: 'Stick derecho', l: 'L', r: 'R', l2: 'L2', r2: 'R2', l3: 'L3', r3: 'R3',
      b: 'B', x: 'X', y: 'Y', start: 'START', select: 'SELECT', menu: 'MENU', home: 'HOME', touch: 'Pantalla de abajo',
    },
    consoles: {
      single: {
        0: 'Por ejemplo, RG34XX o RG35XXSP. Aún no las hemos probado.',
        1: 'Por ejemplo, RG40XXV. Aún no la hemos probado.',
        2: 'RG34XXSP y RG40XXH.',
      },
      dual: { 0: '', 1: 'RG DS Plus.', 2: 'RG DS.' },
    },
    note: {
      nds: 'Cámbialos en Ajustes > Emulación > NDS o desde el menú del juego.',
      gba: 'Cambia el avance rápido en Ajustes > Emulación > GBA o desde el menú del juego.',
    },
    guide: { nds: 'Guía: Nintendo DS', gba: 'Guía: Game Boy Advance' },
  },
};
