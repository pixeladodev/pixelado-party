// The strings the rebuilt landing adds to beta-home.ts, in both languages.
import type { Lang } from './home';

export interface BetaV2Copy {
  hero: { choose: string; consoles: Record<'single' | 'dual', string>; slides: string };
  rotator: { pause: string; play: string; previous: string; next: string; pick: string };
  scene: { alt: string; free: string; ready: string; room: string };
  /** The short name of each feature, on its tab. */
  tabs: { room: string; library: string; screens: string; emulation: string; menu: string };
  needs: string;
  install: { pick: string; file: string; closed: string; also: Partial<Record<'muos' | 'bananaos', string>> };
  good: string;
  lineup: { title: string; lede: string; on: string };
}

export const betaV2: Record<Lang, BetaV2Copy> = {
  en: {
    hero: {
      choose: 'Your console',
      consoles: { single: 'RG34XXSP · RG40XXH, with muOS', dual: 'RG DS · RG DS Plus, with BananaOS' },
      slides: 'The app on a console',
    },
    rotator: { pause: 'Pause the animation', play: 'Play the animation', previous: 'Previous', next: 'Next', pick: 'Choose a feature' },
    scene: {
      alt: 'Four players with their consoles: one opens the room, the others join, and all of them play',
      free: 'Free',
      ready: 'Ready',
      room: 'Room',
    },
    tabs: { room: 'Room', library: 'Library', screens: 'Screens', emulation: 'Settings', menu: 'Menu' },
    needs: 'What you need',
    install: {
      pick: 'Choose your system',
      file: 'You will need',
      closed: 'Downloads are not open yet.',
      also: { bananaos: 'Or from the console: open the BananaOS Store, look for Pixelado Party and install it.' },
    },
    good: 'Good to know',
    lineup: { title: 'One room, many consoles', lede: 'They all play together, whichever system they run.', on: 'with' },
  },
  es: {
    hero: {
      choose: 'Tu consola',
      consoles: { single: 'RG34XXSP · RG40XXH, con muOS', dual: 'RG DS · RG DS Plus, con BananaOS' },
      slides: 'La app en una consola',
    },
    rotator: { pause: 'Pausar la animación', play: 'Reproducir la animación', previous: 'Anterior', next: 'Siguiente', pick: 'Elige una característica' },
    scene: {
      alt: 'Cuatro jugadores con sus consolas: uno crea la sala, los demás se unen y todos juegan',
      free: 'Libre',
      ready: 'Listo',
      room: 'Sala',
    },
    tabs: { room: 'Sala', library: 'Biblioteca', screens: 'Pantallas', emulation: 'Ajustes', menu: 'Menú' },
    needs: 'Qué necesitas',
    install: {
      pick: 'Elige tu sistema',
      file: 'Necesitas',
      closed: 'Las descargas todavía no están abiertas.',
      also: { bananaos: 'O desde la consola: abre la Store de BananaOS, busca Pixelado Party e instálala.' },
    },
    good: 'Lo que debes saber',
    lineup: { title: 'Una sala, muchas consolas', lede: 'Todas juegan juntas, tengan el sistema que tengan.', on: 'con' },
  },
};
