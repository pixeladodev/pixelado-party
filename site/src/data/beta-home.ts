// Every string of the beta landing (BetaHome.astro), in both languages. UI names are the app's own.
import type { Lang } from './home';

/** A capture in assets/images/guide/<version>/, without the language suffix. */
export interface Shot {
  name: string;
  /** Shown while `name` has not been captured yet. */
  fallback?: string;
  alt: string;
  /** Alternative text for the fallback capture. */
  fallbackAlt?: string;
  /** The dual-screen (RG DS) version of the capture, named `<name>-<lang>-dual.png`. */
  dual?: boolean;
}

export interface Feature {
  title: string;
  text: string;
  points: string[];
  /** Guide page, relative to the version's guide. */
  page: string;
  link: string;
  shot: Shot;
}

export interface BetaCopy {
  meta: { title: string; description: string };
  footerText: string;
  hero: {
    eyebrow: string;
    title: string;
    accent: string;
    lede: string;
    installBananaos: string;
    installMuos: string;
    soon: string;
    guide: string;
    news: string;
    note: string;
    stableLink: string;
    logoAlt: string;
    castLabel: string;
  };
  how: { kicker: string; title: string; lede: string; steps: Array<{ label: string; title: string; text: string; shot: Shot }> };
  news: { kicker: string; title: string; lede: string; items: Feature[] };
  modes: {
    kicker: string;
    title: string;
    lede: string;
    needs: string;
    items: Array<{ title: string; text: string; needs: string[]; page: string; link: string }>;
  };
  consoles: {
    kicker: string;
    title: string;
    lede: string;
    items: Array<{ title: string; names: string; text: string }>;
    together: string;
  };
  install: {
    kicker: string;
    title: string;
    lede: string;
    requirements: string;
    steps: string;
    panels: Array<{ system: 'bananaos' | 'muos'; title: string; requirements: string[]; steps: string[] }>;
    guide: string;
  };
  more: { kicker: string; title: string; items: Array<{ icon: string; title: string; text: string }> };
  limits: { kicker: string; title: string; items: Array<{ title: string; text: string }> };
}

export const betaHome: Record<Lang, BetaCopy> = {
  en: {
    meta: {
      title: 'Pixelado Party 0.2.0 beta — play together on your handhelds',
      description:
        'Multiplayer for Nintendo DS and Game Boy Advance on handhelds with BananaOS or muOS. A Party of up to four consoles, your library and your DS screens in one app. Beta.',
    },
    footerText:
      'Local wireless multiplayer, DS Download Play and your library, in one app for BananaOS and muOS.',
    hero: {
      eyebrow: 'Beta · 0.2.0',
      title: 'Pixelado Party',
      accent: '0.2.0 beta',
      lede: 'An app for handhelds with BananaOS or muOS: put up to four consoles in one room and play Nintendo DS and Game Boy Advance together.',
      installBananaos: 'Install on BananaOS',
      installMuos: 'Install on muOS',
      soon: 'Coming soon',
      guide: 'Read the guide',
      news: "What's new",
      note: 'This is a beta and it can change. The stable version is still 0.1.2.',
      stableLink: 'Go to version 0.1.2',
      logoAlt: 'Pixelado Party: four characters in a ring, each with a gamepad, around a party star',
      castLabel: 'Nilo, Lumi, Tavo, Kira, Rufo, Mina, Gala and Pixo',
    },
    how: {
      kicker: 'How it works',
      title: 'Three steps to play',
      lede: 'One console hosts, the others join, and everyone picks a game.',
      steps: [
        {
          label: 'Step 1',
          title: 'Host the Party',
          text: 'Choose Host a Party. You are P1 and your room appears on the consoles of the same network.',
          shot: { dual: false, name: 'room-new', alt: 'A freshly created room: the host and one guest, waiting for the others' },
        },
        {
          label: 'Step 2',
          title: 'The others join',
          text: 'They choose Join and pick your room. Each one comes in with a nickname, a color and a character.',
          shot: { dual: false,
            name: 'parties-nearby',
            alt: 'The list of Parties on your network',
          },
        },
        {
          label: 'Step 3',
          title: 'Play',
          text: 'Everyone picks a game in the library. When all are ready, the host presses Start.',
          shot: { dual: false,
            name: 'room-ready',
            fallback: 'library',
            alt: 'The room with every player ready to start',
            fallbackAlt: 'The library with its games',
          },
        },
      ],
    },
    news: {
      kicker: "What's new",
      title: 'What changes in 0.2.0',
      lede: 'Compared with 0.1.2: a new Home, a bigger library, more control over the DS screens and muOS support.',
      items: [
        {
          title: 'A Home with the Party',
          text: 'The app opens on your room: who is in it, which game each player picked and which seats are free.',
          points: [
            'Host a Party or Join from Home.',
            'What has focus decides what the screen shows.',
            'Seats and connection change from the room; the code, when you host it.',
            'Menus explain the focused row.',
          ],
          page: 'party/',
          link: 'Guide: host or join a Party',
          shot: { dual: false, name: 'room-net-chip', alt: 'The room with the Wi-Fi chip chosen, between the counter and Leave' },
        },
        {
          title: 'A library you can search',
          text: 'Type part of a name, narrow the list and see it as a grid or a list.',
          points: [
            'On-screen keyboard and recent searches.',
            'Filters such as Only available, Favorites, Multi-cartridge and DS Download Play.',
            'Sort by Recent, A-Z or Favorites.',
            'Download box art when you ask for it.',
          ],
          page: 'games/',
          link: 'Guide: choose a game',
          shot: { dual: true, name: 'library', alt: 'The library as a grid of box art' },
        },
        {
          title: 'DS screens your way',
          text: 'On single-screen consoles, choose how the two DS screens fit. The layout you pick while playing is remembered.',
          points: [
            'Single screen, Stacked, Side by side or PiP.',
            'Swap screens on the button you choose.',
            '3D at 1x or 2x, or automatic on muOS.',
          ],
          page: 'nds/',
          link: 'Guide: Nintendo DS',
          shot: { dual: false, name: 'emulators-nds-pantallas', alt: 'The Screens choice with its four layouts' },
        },
        {
          title: 'Settings per system, and your buttons',
          text: 'Emulation lists each system with its own options and controls.',
          points: [
            'Turn off a system you do not use: it leaves Home and the library.',
            'Put Swap screens and Blow into mic on the buttons you want.',
            'Fast-forward for Game Boy Advance, outside a Party.',
          ],
          page: 'whats-new/',
          link: "Guide: what's new",
          shot: { dual: true,
            name: 'settings-emulation',
            fallback: 'emulators-nds-swap',
            alt: 'The Emulation settings',
            fallbackAlt: 'NDS emulation settings with Swap screens on a button',
          },
        },
        {
          title: 'A menu inside the game',
          text: 'Change what you need without leaving. In a room or online the game keeps running while the menu is open; playing alone, it pauses.',
          points: [
            'Resume, Volume, Brightness and HUD.',
            'Scale: Integer or Fit.',
            'DS screens and buttons without leaving the game.',
            'Close game, and the Party stays together.',
          ],
          page: 'menu/',
          link: 'Guide: the in-game menu',
          shot: { dual: false,
            name: 'game-menu',
            fallback: 'emulators-gba-ff',
            alt: 'The in-game menu',
            fallbackAlt: 'GBA emulation settings with fast-forward on a button',
          },
        },
      ],
    },
    modes: {
      kicker: 'Playing together',
      title: 'Three ways to play',
      lede: 'They are separate: pick the one that fits where you are and what the game offers.',
      needs: 'What you need',
      items: [
        {
          title: 'Party',
          text: 'The app’s room, on the same Wi-Fi. Nintendo DS (Multi-card and DS Download Play) and Game Boy Advance link play.',
          needs: [
            'Two to four consoles with Pixelado Party.',
            'The same Wi-Fi; then, if you like, the room’s own network.',
            'A game that has multiplayer.',
          ],
          page: 'party/',
          link: 'Guide: Party',
        },
        {
          title: 'DS Autodiscovery',
          text: 'No room: each console opens the same DS game, goes to its multiplayer menu and they find each other.',
          needs: [
            'The same Wi-Fi.',
            'DS Autodiscovery turned on.',
            'A copy of the game on each console.',
            'The first player opens the game 10 seconds before the others: that console is the host.',
          ],
          page: 'nds/#ds-autodiscovery',
          link: 'Guide: DS Autodiscovery',
        },
        {
          title: 'Internet',
          text: 'Nintendo WFC through Kaeru and Wiimmfi, community services. No room: you use the game’s own online menu.',
          needs: [
            'A DS game that had Nintendo WFC.',
            'A console on a Wi-Fi with internet.',
            'To play with friends, exchange friend codes in the game.',
          ],
          page: 'online/',
          link: 'Guide: play online',
        },
      ],
    },
    consoles: {
      kicker: 'Consoles and systems',
      title: 'Where it runs',
      lede: 'One app with its emulators inside.',
      items: [
        { title: 'BananaOS', names: 'RG DS · RG DS Plus', text: 'Two screens, like a DS.' },
        { title: 'muOS', names: 'RG34XXSP · RG40XXH', text: 'One screen, with the DS layouts to fit both.' },
        { title: 'Systems', names: 'Nintendo DS · Game Boy Advance', text: 'One library for both.' },
      ],
      together: 'BananaOS and muOS consoles play together in the same room.',
    },
    install: {
      kicker: 'Install',
      title: 'Install the beta',
      lede: 'It installs next to the stable app, with its own settings. The stable app is not touched. Downloads are not open yet.',
      requirements: 'Requirements',
      steps: 'Steps',
      panels: [
        {
          system: 'bananaos',
          title: 'BananaOS',
          requirements: [
            'An RG DS or RG DS Plus with BananaOS.',
            'Your games in roms/nds and roms/gba.',
            'For DS Download Play only: your own DS BIOS and firmware in bios/.',
          ],
          steps: [
            'Copy Install-Pixelado-Party-Beta-BananaOS.sh into store/tiles, in the shared banana folder.',
            'Reboot the console once.',
            'Open Apps and run the installer tile.',
          ],
        },
        {
          system: 'muos',
          title: 'muOS',
          requirements: [
            'An RG34XXSP or RG40XXH with muOS.',
            'Your games in ROMS/NDS and ROMS/GBA.',
            'For DS Download Play only: your own DS BIOS and firmware in bios/.',
          ],
          steps: [
            'Copy the file ending in -muOS.muxapp into ARCHIVE on the SD card.',
            'Open Archive Manager and install it.',
            'Open the app from the Apps shelf.',
          ],
        },
      ],
      guide: 'Full install guide',
    },
    more: {
      kicker: 'Also',
      title: 'What else it brings',
      items: [
        { icon: 'kira', title: 'The room’s own network', text: 'The host moves the room to a network of their console, and back to Wi-Fi at any time.' },
        { icon: 'tavo', title: 'On-screen notices', text: 'Short messages while you play, such as who joined or left.' },
        { icon: 'lumi', title: 'Language and sound', text: 'English and Spanish, interface sounds and the DS language, in Settings.' },
        { icon: 'rufo', title: 'GBA fast-forward', text: 'On the button you choose. Not in a Party.' },
        { icon: 'mina', title: 'Blow with a button', text: 'For the DS games that ask you to blow into the mic.' },
        { icon: 'gala', title: 'Keep or Delete', text: 'When you uninstall on muOS, you decide what happens to your data.' },
        { icon: 'nilo', title: 'Favorites', text: 'They carry a heart and have their own filter.' },
        { icon: 'pixo', title: 'Room control', text: 'Ping in color next to each player, and the host can kick.' },
      ],
    },
    limits: {
      kicker: 'What is missing',
      title: 'Limits of this beta',
      items: [
        { title: 'It is a beta', text: 'Things can fail or change before the final version.' },
        { title: 'DS Download Play is in beta', text: 'It needs your own DS BIOS and firmware, and not every game works.' },
        { title: 'No updates from the app yet', text: 'To update, install the new package over the one you have.' },
        { title: 'Online depends on someone else', text: 'Kaeru and Wiimmfi are not ours and can change or stop. Online play has had little testing.' },
      ],
    },
  },

  es: {
    meta: {
      title: 'Pixelado Party 0.2.0 beta — juega con amigos en tus consolas',
      description:
        'Multijugador para Nintendo DS y Game Boy Advance en consolas con BananaOS o muOS. Una Party de hasta cuatro consolas, tu biblioteca y las pantallas de la DS en una app. Beta.',
    },
    footerText: 'Multijugador inalámbrico local, DS Download Play y tu biblioteca, en una app para BananaOS y muOS.',
    hero: {
      eyebrow: 'Beta · 0.2.0',
      title: 'Pixelado Party',
      accent: '0.2.0 beta',
      lede: 'Una app para consolas con BananaOS o muOS: reúne hasta cuatro jugadores en una sala para jugar Nintendo DS y Game Boy Advance.',
      installBananaos: 'Instalar en BananaOS',
      installMuos: 'Instalar en muOS',
      soon: 'Muy pronto',
      guide: 'Leer la guía',
      news: 'Novedades',
      note: 'Es una beta y puede cambiar. La versión estable sigue siendo la 0.1.2.',
      stableLink: 'Ir a la versión 0.1.2',
      logoAlt: 'Pixelado Party: cuatro personajes en ronda, cada uno con su control, alrededor de una estrella de fiesta',
      castLabel: 'Nilo, Lumi, Tavo, Kira, Rufo, Mina, Gala y Pixo',
    },
    how: {
      kicker: 'Cómo funciona',
      title: 'Tres pasos para jugar',
      lede: 'Una consola crea la sala, las demás se unen y cada uno elige juego.',
      steps: [
        {
          label: 'Paso 1',
          title: 'Crea la Party',
          text: 'Elige Crear sala. Eres P1 y tu sala aparece en las consolas de la misma red.',
          shot: { dual: false, name: 'room-new', alt: 'Una sala recién creada: el anfitrión y un invitado, a la espera de los demás' },
        },
        {
          label: 'Paso 2',
          title: 'Los demás se unen',
          text: 'Eligen Unirse y tu sala. Cada uno entra con su apodo, su color y su personaje.',
          shot: { dual: false,
            name: 'parties-nearby',
            alt: 'La lista de Salas en tu red',
          },
        },
        {
          label: 'Paso 3',
          title: 'A jugar',
          text: 'Cada uno elige su juego en la biblioteca. Cuando todos están listos, el anfitrión pulsa Iniciar.',
          shot: { dual: false,
            name: 'room-ready',
            fallback: 'library',
            alt: 'La sala con todos los jugadores listos para empezar',
            fallbackAlt: 'La biblioteca con sus juegos',
          },
        },
      ],
    },
    news: {
      kicker: 'Novedades',
      title: 'Lo que cambia en la 0.2.0',
      lede: 'Respecto a la 0.1.2: un Inicio nuevo, una biblioteca más completa, más control de las pantallas de la DS y compatibilidad con muOS.',
      items: [
        {
          title: 'Un Inicio con la Party',
          text: 'La app se abre en tu sala: quién está, qué juego ha elegido cada uno y qué asientos quedan libres.',
          points: [
            'Crear sala o Unirse desde el Inicio.',
            'Lo que está enfocado decide lo que muestra la pantalla.',
            'Asientos y conexión se cambian desde la sala; el código, al crearla.',
            'Los menús explican la fila enfocada.',
          ],
          page: 'party/',
          link: 'Guía: crear o unirse a una Party',
          shot: { dual: false, name: 'room-net-chip', alt: 'La sala con el chip Wi-Fi elegido, entre el contador y Salir' },
        },
        {
          title: 'Una biblioteca con buscador',
          text: 'Escribe parte del nombre, acota la lista y mírala en cuadrícula o en lista.',
          points: [
            'Teclado en pantalla y búsquedas recientes.',
            'Filtros como Solo disponibles, Favoritos, Multicartucho y DS Download Play.',
            'Orden por Recientes, A-Z o Favoritos.',
            'Descargar carátulas cuando tú lo pides.',
          ],
          page: 'games/',
          link: 'Guía: elegir un juego',
          shot: { dual: true, name: 'library', alt: 'La biblioteca en cuadrícula con las carátulas' },
        },
        {
          title: 'Las pantallas de la DS a tu gusto',
          text: 'En consolas de una pantalla, elige cómo caben las dos de la DS. La disposición que eliges jugando se recuerda.',
          points: [
            'Solo una pantalla, Apiladas, Lado a lado o PiP.',
            'Intercambiar pantallas en el botón que elijas.',
            '3D a 1x o 2x, o automático en muOS.',
          ],
          page: 'nds/',
          link: 'Guía: Nintendo DS',
          shot: { dual: false, name: 'emulators-nds-pantallas', alt: 'La elección de Pantallas con sus cuatro disposiciones' },
        },
        {
          title: 'Ajustes por sistema y botones',
          text: 'Emulación muestra cada sistema con sus opciones y sus controles.',
          points: [
            'Apaga el sistema que no uses: sale del Inicio y de la biblioteca.',
            'Pon Intercambiar pantallas y Soplar micrófono en los botones que quieras.',
            'Avance rápido para Game Boy Advance, fuera de una Party.',
          ],
          page: 'whats-new/',
          link: 'Guía: novedades',
          shot: { dual: true,
            name: 'settings-emulation',
            fallback: 'emulators-nds-swap',
            alt: 'Los ajustes de Emulación',
            fallbackAlt: 'Los ajustes de emulación NDS con Intercambiar pantallas en un botón',
          },
        },
        {
          title: 'Un menú dentro del juego',
          text: 'Cambia lo que necesites sin salir. En una sala o en internet el juego sigue mientras el menú está abierto; jugando solo, se pausa.',
          points: [
            'Reanudar, Volumen, Brillo y HUD.',
            'Escala: Entera o Ajustar.',
            'Pantallas y botones de la DS sin salir del juego.',
            'Cerrar juego, y la Party sigue junta.',
          ],
          page: 'menu/',
          link: 'Guía: el menú del juego',
          shot: { dual: false,
            name: 'game-menu',
            fallback: 'emulators-gba-ff',
            alt: 'El menú dentro del juego',
            fallbackAlt: 'Los ajustes de emulación de GBA con el avance rápido en un botón',
          },
        },
      ],
    },
    modes: {
      kicker: 'Jugar juntos',
      title: 'Tres formas de jugar',
      lede: 'Son independientes: elige según dónde estés y lo que ofrezca el juego.',
      needs: 'Qué necesitas',
      items: [
        {
          title: 'Party',
          text: 'La sala de la app, en la misma Wi-Fi. Nintendo DS (Multicartucho y DS Download Play) y enlace de Game Boy Advance.',
          needs: [
            'De dos a cuatro consolas con Pixelado Party.',
            'La misma Wi-Fi; después, si quieren, la red propia de la sala.',
            'Un juego con multijugador.',
          ],
          page: 'party/',
          link: 'Guía: Party',
        },
        {
          title: 'Autodescubrimiento DS',
          text: 'Sin sala: cada consola abre el mismo juego de DS, entra en su modo multijugador y se encuentran.',
          needs: [
            'La misma Wi-Fi.',
            'Autodescubrimiento DS activado.',
            'Una copia del juego en cada consola.',
            'El primer jugador abre el juego 10 segundos antes que los demás: su consola es la anfitriona.',
          ],
          page: 'nds/#autodescubrimiento-ds',
          link: 'Guía: Autodescubrimiento DS',
        },
        {
          title: 'Internet',
          text: 'Nintendo WFC por Kaeru y Wiimmfi, servicios de la comunidad. Sin sala: usas el menú en línea del propio juego.',
          needs: [
            'Un juego de DS que tenía Nintendo WFC.',
            'La consola en una Wi-Fi con internet.',
            'Para jugar con amigos, intercambiar los códigos de amigo en el juego.',
          ],
          page: 'online/',
          link: 'Guía: jugar en línea',
        },
      ],
    },
    consoles: {
      kicker: 'Consolas y sistemas',
      title: 'Dónde funciona',
      lede: 'Una sola app, con los emuladores dentro.',
      items: [
        { title: 'BananaOS', names: 'RG DS · RG DS Plus', text: 'Dos pantallas, como una DS.' },
        { title: 'muOS', names: 'RG34XXSP · RG40XXH', text: 'Una pantalla, con disposiciones para ver las dos de la DS.' },
        { title: 'Sistemas', names: 'Nintendo DS · Game Boy Advance', text: 'Una biblioteca para los dos.' },
      ],
      together: 'Las consolas con BananaOS y con muOS juegan juntas en la misma sala.',
    },
    install: {
      kicker: 'Instalar',
      title: 'Instalar la beta',
      lede: 'Se instala junto a la app estable, con sus propios ajustes. La app estable no se toca. Las descargas todavía no están abiertas.',
      requirements: 'Requisitos',
      steps: 'Pasos',
      panels: [
        {
          system: 'bananaos',
          title: 'BananaOS',
          requirements: [
            'Una RG DS o RG DS Plus con BananaOS.',
            'Tus juegos en roms/nds y roms/gba.',
            'Solo para DS Download Play: tu propia BIOS y firmware de DS en bios/.',
          ],
          steps: [
            'Copia Install-Pixelado-Party-Beta-BananaOS.sh en store/tiles, en la carpeta compartida banana.',
            'Reinicia la consola una vez.',
            'Abre Apps y ejecuta el icono del instalador.',
          ],
        },
        {
          system: 'muos',
          title: 'muOS',
          requirements: [
            'Una RG34XXSP o RG40XXH con muOS.',
            'Tus juegos en ROMS/NDS y ROMS/GBA.',
            'Solo para DS Download Play: tu propia BIOS y firmware de DS en bios/.',
          ],
          steps: [
            'Copia el archivo que termina en -muOS.muxapp en ARCHIVE, en la tarjeta SD.',
            'Abre Archive Manager e instálalo.',
            'Abre la app desde el estante de Apps.',
          ],
        },
      ],
      guide: 'Guía de instalación completa',
    },
    more: {
      kicker: 'Además',
      title: 'Qué trae más',
      items: [
        { icon: 'kira', title: 'Red propia de la sala', text: 'El anfitrión pasa la sala a una red de su consola y vuelve a la Wi-Fi cuando quiera.' },
        { icon: 'tavo', title: 'Avisos en pantalla', text: 'Mensajes breves mientras juegas, como quién entra o sale.' },
        { icon: 'lumi', title: 'Idioma y sonido', text: 'Español e inglés, sonidos de la interfaz e idioma del DS, en Ajustes.' },
        { icon: 'rufo', title: 'Avance rápido de GBA', text: 'En el botón que elijas. No en una Party.' },
        { icon: 'mina', title: 'Soplar con un botón', text: 'Para los juegos de DS que piden soplar al micrófono.' },
        { icon: 'gala', title: 'Conservar o Borrar', text: 'Al desinstalar en muOS, tú decides qué pasa con tus datos.' },
        { icon: 'nilo', title: 'Favoritos', text: 'Llevan un corazón y tienen su propio filtro.' },
        { icon: 'pixo', title: 'Control de la sala', text: 'Ping en color junto a cada jugador, y el anfitrión puede expulsar.' },
      ],
    },
    limits: {
      kicker: 'Lo que falta',
      title: 'Límites de esta beta',
      items: [
        { title: 'Es una beta', text: 'Puede fallar o cambiar antes de la versión final.' },
        { title: 'DS Download Play sigue en beta', text: 'Necesita tu propia BIOS y firmware de DS, y no funciona con todos los juegos.' },
        { title: 'Aún no se actualiza desde la app', text: 'Para actualizar, instala el paquete nuevo encima del que tienes.' },
        { title: 'Internet depende de un servicio ajeno', text: 'Kaeru y Wiimmfi no son nuestros y pueden cambiar o cerrar. El juego en línea se ha probado poco.' },
      ],
    },
  },
};
