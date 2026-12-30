// Every string of the beta landing (BetaHome.astro), in both languages. UI names are the app's own.
import { home, type Copy, type Lang } from './home';

/**
 * The one place for the 0.2.0 presentation video's YouTube id. While it is empty, the landing draws no video
 * section at all. Set it when the video is public; the player then loads from youtube-nocookie.com on click.
 */
export const presentationVideoId = 'LzygW0NULyY';

/**
 * A capture in assets/images/guide/<version>/, without the language suffix. Every capture exists in a single-screen
 * form (`<name>-<lang>.png`, 720x480) and a two-screen form (`<name>-<lang>-dual.png`, 640x960), except a few that
 * exist in only one form. BetaHome resolves both forms at build time and fails the build if neither exists.
 */
export interface Shot {
  name: string;
  /** Shown for a form while `name` has not been captured in that form yet. */
  fallback?: string;
  alt: string;
  /** Alternative text for the fallback capture. */
  fallbackAlt?: string;
}

/** One form of a capture, resolved against the files in the repository by BetaHome. */
export interface ResolvedShot {
  kind: 'single' | 'dual';
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface Feature {
  title: string;
  text: string;
  points: string[];
  /** Guide page, relative to the version's guide. */
  page: string;
  link: string;
  shot: Shot;
  /** The form this feature is made for; its row is hidden when the other form is chosen. */
  only?: 'single' | 'dual';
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
    androidLabel: string;
    androidSoon: string;
    guide: string;
    logoAlt: string;
    castLabel: string;
  };
  screens: {
    kicker: string;
    title: string;
    line: string;
    single: string;
    dual: string;
    singleConsoles: string;
    dualConsoles: string;
    singleSystem: string;
    dualSystem: string;
    switchLabel: string;
    homeAlt: string;
    /** Label under a capture that exists only in the single-screen form. */
    singleOnly: string;
    /** Label under a capture that exists only in the two-screen form. */
    dualOnly: string;
  };
  /** The presentation video: the section's words and the player's (the id is presentationVideoId). */
  video: { title: string; lede: string; player: Copy['video'] };
  how: { kicker: string; title: string; lede: string; steps: Array<{ label: string; title: string; text: string; shot: Shot }> };
  features: { kicker: string; title: string; lede: string; items: Feature[] };
  modes: {
    kicker: string;
    title: string;
    lede: string;
    needs: string;
    items: Array<{ title: string; text: string; needs: string[]; page: string; link: string }>;
  };
  install: {
    kicker: string;
    title: string;
    lede: string;
    requirements: string;
    steps: string;
    panels: Array<{ system: 'bananaos' | 'muos'; title: string; requirements: string[]; steps: string[] }>;
    guide: string;
    androidSoon: string;
  };
  more: { kicker: string; title: string; items: Array<{ icon: string; title: string; text: string }> };
  limits: { kicker: string; title: string; items: Array<{ title: string; text: string }> };
}

export const betaHome: Record<Lang, BetaCopy> = {
  en: {
    meta: {
      title: 'Pixelado Party 0.2.0 — play together on your handhelds',
      description:
        'Multiplayer for Nintendo DS and Game Boy Advance on handhelds with BananaOS or muOS. A room for all your consoles, your library and your DS screens in one app.',
    },
    footerText:
      'Local wireless multiplayer, DS Download Play and your library, in one app for BananaOS and muOS.',
    hero: {
      eyebrow: 'Nintendo DS · Game Boy Advance',
      title: 'Pixelado Party',
      accent: 'Play together on your handhelds',
      lede: 'Put your consoles in one room and play Nintendo DS and Game Boy Advance together. Alone, it is your library.',
      installBananaos: 'Install on BananaOS',
      installMuos: 'Install on muOS',
      androidLabel: 'Android app',
      androidSoon: 'coming very soon',
      guide: 'Read the guide',
      logoAlt: 'Pixelado Party logo: a pixel gamepad for two under confetti, half blue and half yellow, orange and pink',
      castLabel: 'Nilo, Lumi, Tavo, Kira, Rufo, Mina, Gala and Pixo',
    },
    screens: {
      kicker: 'Your console',
      title: 'One app, two layouts',
      line: 'Pixelado Party adapts to your console, with one screen or two. All of them play together in the same room.',
      single: 'One screen',
      dual: 'Two screens',
      singleConsoles: 'RG34XXSP · RG40XXH',
      dualConsoles: 'RG DS · RG DS Plus',
      singleSystem: 'muOS',
      dualSystem: 'BananaOS',
      switchLabel: 'Screen layout on this page',
      homeAlt: 'Home: a four-seat room open, with four players and Bomberman Land Touch! 2 chosen',
      singleOnly: 'Single screen only: RG34XXSP · RG40XXH',
      dualOnly: 'Two screens only: RG DS · RG DS Plus',
    },
    video: {
      title: 'See it in action',
      lede: 'What is new in 0.2.0, in one minute of pixel art.',
      player: {
        ...home.en.video,
        playLabel: 'Play the video: Pixelado Party 0.2, 1 minute 4 seconds',
        posterAlt: 'Pixelado Party 0.2, out now',
        duration: '1:04',
        caption: 'All the games in the video are invented.',
        youtubeLink: 'Watch on YouTube',
        iframeTitle: 'Pixelado Party 0.2: the presentation video',
      },
    },
    how: {
      kicker: 'How it works',
      title: 'Three steps to play',
      lede: 'One console hosts, the others join, and everyone picks a game.',
      steps: [
        {
          label: 'Step 1',
          title: 'Create the room',
          text: 'Choose Create room. You are P1 and your room appears on the consoles of the same network.',
          shot: { name: 'room-new', alt: 'A freshly created room: the host and one guest, waiting for the others' },
        },
        {
          label: 'Step 2',
          title: 'The others join',
          text: 'They choose Join and pick your room. Each one comes in with a nickname, a color and a character.',
          shot: { name: 'parties-nearby',
            alt: 'The list of rooms on your network',
          },
        },
        {
          label: 'Step 3',
          title: 'Play',
          text: 'Everyone picks a game in the library. When all are ready, the host chooses Start on the screen and presses A.',
          shot: { name: 'room-ready',
            fallback: 'library',
            alt: 'The room with every player ready to start',
            fallbackAlt: 'The library with its games',
          },
        },
      ],
    },
    features: {
      kicker: 'Features',
      title: 'Everything it does',
      lede: 'Choose your console: some things are made for one screen and others for two.',
      items: [
        {
          title: 'A room for everyone',
          text: 'Home opens on your room: who is in, what each player chose and which seats are free.',
          points: [
            'Create room or Join from Home.',
            'Seats grow or shrink without closing the room.',
            'An optional 4-digit code, set by the host.',
            'Its own network, with no router in the middle.',
          ],
          page: 'party/',
          link: 'Guide: create or join a room',
          shot: { name: 'home', alt: 'Home: a four-seat room open, with four players and Bomberman Land Touch! 2 chosen' },
        },
        {
          title: 'Your library, DS and GBA together',
          text: 'One library for Nintendo DS and Game Boy Advance, in one place.',
          points: [
            'Search by name, with recent searches on hand.',
            'Filters and sort by Recent, A-Z or Favorites.',
            'Grid or list, your choice.',
            'Box art you can download when you ask for it.',
          ],
          page: 'games/',
          link: 'Guide: choose a game',
          shot: { name: 'library-party', alt: 'The library in a room of three, with Jump Ultimate Stars chosen by two players' },
        },
        {
          title: 'Both DS screens on one',
          text: 'Choose how the two DS screens fit on yours.',
          points: [
            'Single screen, Stacked, Side by side or PiP.',
            'Swap screens with the button you choose.',
            'Move or resize the split while you play.',
            'Your layout is remembered.',
          ],
          page: 'nds/',
          link: 'Guide: Nintendo DS',
          only: 'single',
          shot: { name: 'ds-pip', alt: 'An example scene in PiP: the game fills the screen and its map is small in a corner' },
        },
        {
          title: 'Two real screens',
          text: 'Each DS screen on its own, with touch on the bottom one.',
          points: [
            'The bottom one is touch: your finger is the stylus.',
            'Swap them with a button, while you play.',
            'With a GBA game, it plays above and your room shows below.',
          ],
          page: 'nds/',
          link: 'Guide: Nintendo DS',
          only: 'dual',
          shot: { name: 'ds-two-screens', alt: 'An example scene: the game on the top screen and its map on the bottom one, to touch' },
        },
        {
          title: 'Your buttons, your settings',
          text: 'Each system keeps its own settings and controls.',
          points: [
            '3D resolution at 1x or 2x for Nintendo DS.',
            'Fast-forward on the button you choose, outside a room.',
            'Blow into the mic with a button, for the games that ask.',
            'GBA scale: Fit, Integer or Stretch.',
          ],
          page: 'nds/',
          link: 'Guide: Nintendo DS',
          shot: { name: 'emulators-nds-swap', alt: 'The Emulation settings for NDS, with the button that swaps the screens' },
        },
        {
          title: 'A menu that does not stop the room',
          text: 'Open the menu without leaving. In a room or online, the game goes on.',
          points: [
            'Volume, brightness and HUD.',
            'Save and load states, when you play alone.',
            'DS screens and buttons from inside the game.',
            'Close the game and stay in the room.',
          ],
          page: 'menu/',
          link: 'Guide: the in-game menu',
          shot: { name: 'game-menu-party', alt: 'The menu in a game of Bomberman 2, with a room of three' },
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
          title: 'Room',
          text: 'The app’s room. Nintendo DS (Multi-card and DS Download Play) and Game Boy Advance link play.',
          needs: [
            'Two or more consoles with Pixelado Party.',
            'The same Wi-Fi, or the room’s own network.',
            'A game that has multiplayer.',
          ],
          page: 'party/',
          link: 'Guide: Room',
        },
        {
          title: 'Autodiscovery',
          text: 'No room: each console opens the same DS or GBA game, goes to its multiplayer mode, and they find each other.',
          needs: [
            'The same Wi-Fi.',
            'DS or GBA Autodiscovery turned on, in Settings.',
            'A copy of the game on each console.',
          ],
          page: 'nds/#ds-autodiscovery',
          link: 'Guide: Autodiscovery',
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
    install: {
      kicker: 'Install',
      title: 'Install',
      lede: 'If you have 0.1.2, it is updated and keeps your saves and settings.',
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
            'Copy Install-Pixelado-Party-BananaOS.sh into store/tiles, in the shared banana folder.',
            'Leave Apps and open it again, and run the installer tile.',
          ],
        },
        {
          system: 'muos',
          title: 'muOS',
          requirements: [
            'An RG34XXSP or RG40XXH with muOS 2606 Andromeda (tested; 2612 Supernova not tested yet).',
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
      androidSoon: 'Android: coming very soon.',
    },
    more: {
      kicker: 'Also',
      title: 'What else it brings',
      items: [
        { icon: 'nilo', title: 'Your profile', text: 'Your nickname, your color and one of the eight characters.' },
        { icon: 'tavo', title: 'On-screen notices', text: 'Short messages while you play: who joined or left, and who you linked with.' },
        { icon: 'lumi', title: 'Language and sound', text: 'English and Spanish, interface sounds and the DS language, in Settings.' },
        { icon: 'pixo', title: 'Room control', text: 'Ping in color next to each player, and the host can kick.' },
      ],
    },
    limits: {
      kicker: 'Before you install',
      title: 'Good to know',
      items: [
        { title: 'Bring your own games', text: 'No games, BIOS or firmware are included. They stay on your card.' },
        { title: 'Two consoles is the most tested', text: 'With three or more, some DS games can slow down.' },
        { title: 'DS Download Play is in beta', text: 'It needs your own DS BIOS and firmware, and not every game works.' },
        { title: 'Rooms of 5 to 8 are Experimental', text: 'You turn them on in Settings, and only a few games take that many.' },
      ],
    },
  },

  es: {
    meta: {
      title: 'Pixelado Party 0.2.0 — juega con amigos en tus consolas',
      description:
        'Multijugador para Nintendo DS y Game Boy Advance en consolas con BananaOS o muOS. Una sala para todas tus consolas, tu biblioteca y las pantallas de la DS en una app.',
    },
    footerText: 'Multijugador inalámbrico local, DS Download Play y tu biblioteca, en una app para BananaOS y muOS.',
    hero: {
      eyebrow: 'Nintendo DS · Game Boy Advance',
      title: 'Pixelado Party',
      accent: 'Juega con amigos en tus consolas',
      lede: 'Reúne varias consolas en una sala y juega Nintendo DS y Game Boy Advance con tus amigos. A solas, es tu biblioteca.',
      installBananaos: 'Instalar en BananaOS',
      installMuos: 'Instalar en muOS',
      androidLabel: 'App de Android',
      androidSoon: 'muy pronto',
      guide: 'Leer la guía',
      logoAlt: 'Logo de Pixelado Party: un mando pixelado para dos bajo el confeti, mitad azul y mitad amarillo, naranja y rosa',
      castLabel: 'Nilo, Lumi, Tavo, Kira, Rufo, Mina, Gala y Pixo',
    },
    screens: {
      kicker: 'Tu consola',
      title: 'Una app, dos diseños',
      line: 'Pixelado Party se adapta a tu consola, con una pantalla o con dos. Todas juegan juntas en la misma sala.',
      single: 'Una pantalla',
      dual: 'Dos pantallas',
      singleConsoles: 'RG34XXSP · RG40XXH',
      dualConsoles: 'RG DS · RG DS Plus',
      singleSystem: 'muOS',
      dualSystem: 'BananaOS',
      switchLabel: 'Diseño de pantalla en esta página',
      homeAlt: 'Inicio: una sala de cuatro asientos abierta, con cuatro jugadores y Bomberman Land Touch! 2 elegido',
      singleOnly: 'Solo en una pantalla: RG34XXSP · RG40XXH',
      dualOnly: 'Solo en dos pantallas: RG DS · RG DS Plus',
    },
    video: {
      title: 'Míralo en acción',
      lede: 'Lo nuevo de la 0.2.0, en un minuto de pixel art.',
      player: {
        ...home.es.video,
        playLabel: 'Reproducir el video: Pixelado Party 0.2, 1 minuto y 4 segundos',
        posterAlt: 'Pixelado Party 0.2, ya disponible',
        duration: '1:04',
        caption: 'Todos los juegos del video son inventados.',
        youtubeLink: 'Ver en YouTube',
        iframeTitle: 'Pixelado Party 0.2: el video de presentación',
      },
    },
    how: {
      kicker: 'Cómo funciona',
      title: 'Tres pasos para jugar',
      lede: 'Una consola crea la sala, las demás se unen y cada uno elige juego.',
      steps: [
        {
          label: 'Paso 1',
          title: 'Crea la sala',
          text: 'Elige Crear sala. Eres P1 y tu sala aparece en las consolas de la misma red.',
          shot: { name: 'room-new', alt: 'Una sala recién creada: el anfitrión y un invitado, a la espera de los demás' },
        },
        {
          label: 'Paso 2',
          title: 'Los demás se unen',
          text: 'Eligen Unirse y tu sala. Cada uno entra con su apodo, su color y su personaje.',
          shot: { name: 'parties-nearby',
            alt: 'La lista de Salas en tu red',
          },
        },
        {
          label: 'Paso 3',
          title: 'A jugar',
          text: 'Cada uno elige su juego en la biblioteca. Cuando todos estén listos, el anfitrión elige Iniciar en la pantalla y pulsa A.',
          shot: { name: 'room-ready',
            fallback: 'library',
            alt: 'La sala con todos los jugadores listos para empezar',
            fallbackAlt: 'La biblioteca con sus juegos',
          },
        },
      ],
    },
    features: {
      kicker: 'Características',
      title: 'Todo lo que hace',
      lede: 'Elige tu consola: hay cosas pensadas para una pantalla y otras para dos.',
      items: [
        {
          title: 'Una sala para todos',
          text: 'El Inicio se abre en tu sala: quién está, qué eligió cada uno y qué asientos quedan libres.',
          points: [
            'Crear sala o Unirse desde el Inicio.',
            'Los asientos crecen o se achican sin cerrar la sala.',
            'Un código opcional de 4 dígitos, que pone el anfitrión.',
            'Su red propia, sin router.',
          ],
          page: 'party/',
          link: 'Guía: crear o unirse a una sala',
          shot: { name: 'home', alt: 'Inicio: una sala de cuatro asientos abierta, con cuatro jugadores y Bomberman Land Touch! 2 elegido' },
        },
        {
          title: 'Tu biblioteca, DS y GBA juntas',
          text: 'Una sola biblioteca para Nintendo DS y Game Boy Advance.',
          points: [
            'Busca por nombre, con tus búsquedas recientes a mano.',
            'Filtros y orden por Recientes, A-Z o Favoritos.',
            'Cuadrícula o lista, como prefieras.',
            'Carátulas que puedes descargar cuando tú lo pides.',
          ],
          page: 'games/',
          link: 'Guía: elegir un juego',
          shot: { name: 'library-party', alt: 'La biblioteca en una sala de tres, con Jump Ultimate Stars elegido por dos jugadores' },
        },
        {
          title: 'Las dos pantallas de la DS en una',
          text: 'Elige cómo caben las dos pantallas de la DS en la tuya.',
          points: [
            'Solo una pantalla, Apiladas, Lado a lado o PiP.',
            'Intercambia pantallas con el botón que elijas.',
            'Mueve o cambia el tamaño mientras juegas.',
            'Tu disposición se recuerda.',
          ],
          page: 'nds/',
          link: 'Guía: Nintendo DS',
          only: 'single',
          shot: { name: 'ds-pip', alt: 'Una escena de ejemplo en PiP: el juego llena la pantalla y su mapa va pequeño en una esquina' },
        },
        {
          title: 'Dos pantallas de verdad',
          text: 'Cada pantalla de la DS en la suya, con la de abajo táctil.',
          points: [
            'La de abajo es táctil: tu dedo es el stylus.',
            'Intercámbialas con un botón, mientras juegas.',
            'Con un juego de GBA, el juego va arriba y tu sala, abajo.',
          ],
          page: 'nds/',
          link: 'Guía: Nintendo DS',
          only: 'dual',
          shot: { name: 'ds-two-screens', alt: 'Una escena de ejemplo: el juego en la pantalla de arriba y su mapa en la de abajo, para tocarlo' },
        },
        {
          title: 'Tus botones, tus ajustes',
          text: 'Cada sistema guarda sus propios ajustes y controles.',
          points: [
            'Resolución 3D a 1x o 2x para Nintendo DS.',
            'Avance rápido con el botón que elijas, fuera de una sala.',
            'Sopla al micrófono con un botón, para los juegos que lo piden.',
            'Escala de GBA: Ajustar, Entera o Estirar.',
          ],
          page: 'nds/',
          link: 'Guía: Nintendo DS',
          shot: { name: 'emulators-nds-swap', alt: 'Los ajustes de Emulación de NDS, con el botón que intercambia las pantallas' },
        },
        {
          title: 'Un menú que no detiene la sala',
          text: 'Abre el menú sin salir. En una sala o por internet, el juego sigue.',
          points: [
            'Volumen, brillo y HUD.',
            'Guarda y carga estados, cuando juegas a solas.',
            'Pantallas y botones de la DS desde dentro del juego.',
            'Cierra el juego y quédate en la sala.',
          ],
          page: 'menu/',
          link: 'Guía: el menú del juego',
          shot: { name: 'game-menu-party', alt: 'El menú en una partida de Bomberman 2, con una sala de tres' },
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
          title: 'Sala',
          text: 'La sala de la app. Nintendo DS (Multicartucho y DS Download Play) y enlace de Game Boy Advance.',
          needs: [
            'Dos o más consolas con Pixelado Party.',
            'La misma Wi-Fi o la red propia de la sala.',
            'Un juego con multijugador.',
          ],
          page: 'party/',
          link: 'Guía: Sala',
        },
        {
          title: 'Autodescubrimiento',
          text: 'Sin sala: cada consola abre el mismo juego de DS o de GBA, entra en su modo multijugador y se encuentran.',
          needs: [
            'La misma Wi-Fi.',
            'Autodescubrimiento DS o GBA activado, en Ajustes.',
            'Una copia del juego en cada consola.',
          ],
          page: 'nds/#autodescubrimiento-ds',
          link: 'Guía: Autodescubrimiento',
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
    install: {
      kicker: 'Instalar',
      title: 'Instalar',
      lede: 'Si tienes la 0.1.2, se actualiza y conserva tus partidas y tus ajustes.',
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
            'Copia Install-Pixelado-Party-BananaOS.sh en store/tiles, en la carpeta compartida banana.',
            'Sal de Apps y vuelve a entrar, y ejecuta el icono del instalador.',
          ],
        },
        {
          system: 'muos',
          title: 'muOS',
          requirements: [
            'Una RG34XXSP o RG40XXH con muOS 2606 Andromeda (probado; 2612 Supernova aún no).',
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
      androidSoon: 'Android: muy pronto.',
    },
    more: {
      kicker: 'Además',
      title: 'Qué trae más',
      items: [
        { icon: 'nilo', title: 'Tu perfil', text: 'Tu apodo, tu color y uno de los ocho personajes.' },
        { icon: 'tavo', title: 'Avisos en pantalla', text: 'Mensajes breves mientras juegas: quién entra o sale, y con quién te enlazaste.' },
        { icon: 'lumi', title: 'Idioma y sonido', text: 'Español e inglés, sonidos de la interfaz e idioma del DS, en Ajustes.' },
        { icon: 'pixo', title: 'Control de la sala', text: 'Ping en color junto a cada jugador, y el anfitrión puede expulsar.' },
      ],
    },
    limits: {
      kicker: 'Antes de instalar',
      title: 'Lo que debes saber',
      items: [
        { title: 'Pon tus propios juegos', text: 'No incluye juegos, BIOS ni firmware. Los tuyos se quedan en tu tarjeta.' },
        { title: 'Dos consolas es lo más probado', text: 'Con tres o más, algunos juegos de DS pueden ir lentos.' },
        { title: 'DS Download Play en beta', text: 'Necesita tu propia BIOS y firmware de DS, y no funciona con todos los juegos.' },
        { title: 'Las salas de 5 a 8 son Experimentales', text: 'Se activan en Ajustes, y pocos juegos admiten a tantos.' },
      ],
    },
  },
};
