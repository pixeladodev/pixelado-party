export type Lang = 'en' | 'es';

export interface Copy {
  meta: { title: string; description: string };
  nav: { features: string; tour: string; systems: string; guide: string; support: string; download: string };
  hero: {
    eyebrow: string;
    titleStart: string;
    titleAccent: string;
    lede: string;
    download: string;
    howto: string;
    note: string;
    androidLabel: string;
    androidSoon: string;
    castLabel: string;
    logoAlt: string;
  };
  video: {
    kicker: string;
    title: string;
    lede: string;
    playLabel: string;
    posterAlt: string;
    duration: string;
    caption: string;
    youtubeLink: string;
    watchUrl: string;
    embedSrc: string;
    iframeTitle: string;
  };
  steps: {
    kicker: string;
    title: string;
    lede: string;
    items: Array<{ number: string; title: string; text: string; image: string; alt: string }>;
  };
  features: {
    kicker: string;
    title: string;
    lede: string;
    items: Array<{ icon: string; title: string; text: string }>;
  };
  tour: {
    kicker: string;
    title: string;
    lede: string;
    hint: string;
    shots: Array<{ image: string; alt: string; caption: string }>;
  };
  systems: {
    kicker: string;
    title: string;
    lede: string;
    available: string;
    beta: string;
    soon: string;
    items: Array<{ title: string; tag: 'available' | 'beta' | 'soon'; text: string }>;
    cores: string;
    coresLink: string;
  };
  directLink: {
    kicker: string;
    title: string;
    text: string;
    link: string;
    logoAlt: string;
  };
  install: {
    kicker: string;
    title: string;
    requirementsTitle: string;
    requirements: string[];
    stepsTitle: string;
    steps: string[];
    zip: string;
    guideLink: string;
    zipLink: string;
    android: string;
  };
  issues: {
    kicker: string;
    title: string;
    items: string[];
  };
  support: {
    kicker: string;
    title: string;
    text: string;
    alt: string;
    button: string;
  };
  footer: {
    product: string;
    install: string;
    project: string;
    legal: string;
    download: string;
    guide: string;
    release: string;
    issues: string;
    github: string;
    directLink: string;
    eula: string;
    notice: string;
    cores: string;
    brand: string;
    brandText: string;
    privacy: string;
    rights: string;
  };
}

const shot = (name: string) => `/assets/images/pixelado-party-readme-${name}-640x480.png`;
const shotEs = (name: string) => `/assets/images/es/pixelado-party-readme-${name}-640x480.png`;

export const home: Record<Lang, Copy> = {
  en: {
    meta: {
      title: 'Pixelado Party — play together on your handhelds',
      description:
        'Local wireless multiplayer for Nintendo DS and Game Boy Advance on BananaOS. Host a Party with up to four consoles, DS Download Play, GBA link play and your whole library, in one app.',
    },
    nav: {
      features: 'Features',
      tour: 'Tour',
      systems: 'Systems',
      guide: 'Guide',
      support: 'Support',
      download: 'Download',
    },
    hero: {
      eyebrow: 'For RG DS and RG DS Plus · BananaOS',
      titleStart: 'Play together on your ',
      titleAccent: 'handhelds',
      lede:
        'Pixelado Party turns two to four consoles on the same Wi-Fi into one Party. Host a room, invite your friends and play Nintendo DS and Game Boy Advance games as if you were side by side.',
      download: 'Download for BananaOS',
      howto: 'How to install',
      note: 'Free · No cookies · Your games stay on your card',
      androidLabel: 'Android app',
      androidSoon: 'coming very soon',
      castLabel: 'Nilo, Lumi, Tavo, Kira, Rufo, Mina, Gala and Pixo',
      logoAlt: 'Pixelado Party logo: a pixel gamepad for two under confetti, half blue and half yellow, orange and pink',
    },
    video: {
      kicker: 'Video',
      title: 'A whole session in a taxi',
      lede:
        'An RG DS and an RG DS Plus, one taxi, no router: Direct Link joins the consoles, DS Download Play sends Mario Party DS to the guest, and New Super Mario Bros. and Mario Kart DS are then played Multi-card, with a copy on each console.',
      playLabel: 'Play the video: a whole session in a taxi, 3 minutes 41 seconds',
      posterAlt:
        'An RG DS and an RG DS Plus in a taxi: one says Mario lost, the other says Luigi won, in the same Mario Party DS minigame',
      duration: '3:41',
      caption: 'Spanish audio, with automatic English dubbing and captions.',
      youtubeLink: 'Watch on YouTube',
      watchUrl: 'https://youtu.be/lRpqvAPYYg4',
      embedSrc: 'https://www.youtube-nocookie.com/embed/lRpqvAPYYg4?hl=en&cc_lang_pref=en&cc_load_policy=1',
      iframeTitle: 'Local multiplayer on two RG DS outside home: in a taxi',
    },
    steps: {
      kicker: 'In three steps',
      title: 'Host, join, play',
      lede: 'No setup beyond your usual Wi-Fi. The Party is the first thing the app asks you to pick.',
      items: [
        {
          number: 'Step 1',
          title: 'Host the Party',
          text: 'Open Pixelado Party and choose Host. Your Party appears to everyone on the same Wi-Fi, with P1 ready and a code to share.',
          image: shot('choose'),
          alt: 'The app asks whether to host a Party or join one',
        },
        {
          number: 'Step 2',
          title: 'Join from your console',
          text: 'Friends open the app, find your Party and land in the room as P2 to P4, each with their own character and colour.',
          image: shot('join'),
          alt: 'A list of Parties available on the local network',
        },
        {
          number: 'Step 3',
          title: 'Pick a game and play',
          text: 'Everyone chooses the game they want. Multi-card, DS Download Play or GBA link: your Party stays together from one game to the next.',
          image: shot('room-host'),
          alt: 'The Party room with P1 to P4 and their characters',
        },
      ],
    },
    features: {
      kicker: 'What it brings',
      title: 'A party, not a menu',
      lede: 'Everything the app does is there to get four consoles playing the same game with as little fuss as possible.',
      items: [
        {
          icon: 'tavo',
          title: 'Two to four players',
          text: 'One console hosts and up to three join, each with a character, a colour and their own controller.',
        },
        {
          icon: 'lumi',
          title: 'Each one picks',
          text: 'Everyone chooses their own game from the shared library. No waiting for the host to decide.',
        },
        {
          icon: 'kira',
          title: 'Ping in colour',
          text: 'Green, amber or red next to every player, so you know how the link is doing at a glance.',
        },
        {
          icon: 'nilo',
          title: 'Your character',
          text: 'Eight chibis to choose from, plus your nickname and colour. One screen away from any game.',
        },
        {
          icon: 'mina',
          title: 'A menu for everyone',
          text: 'Pause reaches the whole Party at once, so no console is left wandering alone.',
        },
        {
          icon: 'rufo',
          title: 'Multi-card',
          text: 'Every console runs its own copy, like real DS consoles. The smoothest way to play together.',
        },
        {
          icon: 'gala',
          title: 'DS Download Play',
          text: 'Single-card multiplayer: the others download the game from the host. Beta, with your own BIOS and firmware.',
        },
        {
          icon: 'pixo',
          title: 'GBA over Wi-Fi',
          text: 'FireRed, LeafGreen, Emerald, Ruby, Sapphire and Advance Wars link up as if cabled.',
        },
        {
          icon: 'tavo',
          title: 'A real library',
          text: 'One catalogue per system, covers or list, favourites, recents, play time and saves.',
        },
        {
          icon: 'lumi',
          title: 'It holds on',
          text: 'A console that drops off the network finds its Party again when it comes back.',
        },
        {
          icon: 'kira',
          title: 'English and Spanish',
          text: 'The whole app follows the language of BananaOS; English if yours is not there.',
        },
        {
          icon: 'nilo',
          title: 'Updates in the app',
          text: 'Settings › Updates checks for a new version and installs it, no card reader needed.',
        },
      ],
    },
    tour: {
      kicker: 'Tour',
      title: 'The whole app',
      lede: 'Covers or a list, the Party on the top screen while you choose, and your profile one button away.',
      hint: 'Swipe to see the rest ›',
      shots: [
        { image: shot('choose'), alt: 'Host or join the Party', caption: 'Host or join' },
        { image: shot('join'), alt: 'Parties on the local network', caption: 'Find a Party' },
        { image: shot('room-host'), alt: 'Your Party with P1 to P4 and their characters', caption: 'Your Party' },
        { image: shot('room-guest'), alt: 'A guest in the Party', caption: 'Joined' },
        { image: shot('library-grid'), alt: 'The library as covers, with the Party on top', caption: 'The library' },
        { image: shot('library-list'), alt: 'The library as a list', caption: 'As a list' },
        { image: shot('keyboard'), alt: 'Profile name with the on-screen keyboard', caption: 'Your profile' },
        { image: shot('settings'), alt: 'Settings', caption: 'Settings' },
      ],
    },
    systems: {
      kicker: 'Systems',
      title: 'Two today, one on the way',
      lede: 'Pixelado Party runs each system on its own core, built for playing together.',
      available: 'Available',
      beta: 'Beta',
      soon: 'Coming soon',
      items: [
        {
          title: 'Nintendo DS',
          tag: 'available',
          text: 'Multi-card and DS Download Play on Pixelado’s own core, based on BananaDS and melonDS.',
        },
        { title: 'Game Boy Advance', tag: 'available', text: 'gpSP, with link play over the local Wi-Fi for the games that support it.' },
        { title: 'Super Nintendo', tag: 'soon', text: 'On the way. It will join the same Party and the same library.' },
      ],
      cores: 'The cores are GPL-3 programs and their source lives in',
      coresLink: 'pixelado-cores',
    },
    directLink: {
      kicker: 'No router',
      title: 'Direct Link, when the Wi-Fi is not enough',
      text: 'Direct Link joins two consoles directly, with no router in the middle: a better link at home and play away from home too. It is a separate app, also free.',
      link: 'See Direct Link',
      logoAlt: 'Direct Link: two handhelds joined by a spark',
    },
    install: {
      kicker: 'Get started',
      title: 'What you need and how to install it',
      requirementsTitle: 'Requirements',
      requirements: [
        'A handheld running <strong>BananaOS</strong>: Anbernic <strong>RG DS</strong> or <strong>RG DS Plus</strong>.',
        'Your games in <code class="code-inline">roms/nds</code>, and in <code class="code-inline">roms/gba</code> for Game Boy Advance.',
        'Optional, for DS Download Play: your own DS BIOS and firmware in <code class="code-inline">bios/</code> (<code class="code-inline">bios7.bin</code>, <code class="code-inline">bios9.bin</code>, <code class="code-inline">firmware.bin</code>). Pixelado Party does not include them.',
      ],
      stepsTitle: 'Install in three steps',
      steps: [
        'Download <strong><a href="https://github.com/pixeladodev/pixelado-party/releases/download/v0.1.2/Install-Pixelado-Party.sh">Install-Pixelado-Party.sh</a></strong> and copy it to <code class="code-inline">store/tiles</code> on the shared <strong>banana</strong> folder.',
        'Reboot the console once.',
        'Open <strong>Apps</strong> and run the installer. From then on, updates come from inside the app.',
      ],
      zip: 'Prefer the zip? Unpack it, copy <code class="code-inline">pixelado-party</code> to <code class="code-inline">store/apps</code> and <code class="code-inline">Pixelado Party.sh</code> to <code class="code-inline">store/tiles</code>, then reboot.',
      guideLink: 'Open the full guide',
      zipLink: 'Installer and zip on GitHub',
      android: 'Android: coming very soon. A separate app.'
    },
    issues: {
      kicker: 'Known issues',
      title: 'What we are still working on',
      items: [
        'On very rare occasions a connection becomes unstable, with pings of 200–400 ms. Restarting both consoles helps; we are still working out how to reproduce and fix it.',
        'DS Download Play is in beta and needs your own DS BIOS and firmware. Not every game that offers it works yet.',
        'The generic GBA link-cable multiplayer some games use (like Mario Kart: Super Circuit) is not supported yet.',
      ],
    },
    support: {
      kicker: 'Support',
      title: 'It is free, and it stays free',
      text: 'Pixelado Party is made by one person and tested on real consoles. The emulators that make it possible are the work of the authors of melonDS, BananaDS and gpSP. If you enjoy Party, your support helps get consoles for testing and gives it more time.',
      alt: 'Pixelado Dev: pixel-art apps that let handhelds play together. Support me on Ko-fi.',
      button: 'Support on Ko-fi',
    },
    footer: {
      product: 'Product',
      install: 'Install',
      project: 'Project',
      legal: 'Legal',
      download: 'Home',
      guide: 'Guide',
      release: 'Latest release',
      issues: 'Issues and feedback',
      github: 'GitHub',
      directLink: 'Direct Link',
      eula: 'EULA',
      notice: 'Credits and notices',
      cores: 'Core source (GPL-3)',
      brand: 'Pixelado Party',
      brandText: 'Local wireless multiplayer, DS Download Play and your library, in one app for BananaOS. An Android app is coming very soon.',
      privacy: 'This site uses no cookies and no trackers. The app works on your local network.',
      rights: 'All rights reserved',
    },
  },

  es: {
    meta: {
      title: 'Pixelado Party — juega con amigos en tus consolas',
      description:
        'Multijugador inalámbrico local para Nintendo DS y Game Boy Advance en BananaOS. Crea una Party de hasta cuatro consolas, Descarga DS, link de GBA y toda tu biblioteca, en una app.',
    },
    nav: {
      features: 'Funciones',
      tour: 'Tour',
      systems: 'Sistemas',
      guide: 'Guía',
      support: 'Apoyo',
      download: 'Descargar',
    },
    hero: {
      eyebrow: 'Para RG DS y RG DS Plus · BananaOS',
      titleStart: 'Juega con amigos en tus ',
      titleAccent: 'consolas',
      lede:
        'Pixelado Party convierte de dos a cuatro consolas en la misma Wi-Fi en una sola Party. Crea una sala, invita a tus amigos y juega a Nintendo DS y Game Boy Advance como si estuvieran lado a lado.',
      download: 'Descargar para BananaOS',
      howto: 'Cómo instalar',
      note: 'Gratis · Sin cookies · Tus juegos se quedan en tu tarjeta',
      androidLabel: 'App de Android',
      androidSoon: 'muy pronto',
      castLabel: 'Nilo, Lumi, Tavo, Kira, Rufo, Mina, Gala y Pixo',
      logoAlt: 'Logo de Pixelado Party: un mando pixelado para dos bajo el confeti, mitad azul y mitad amarillo, naranja y rosa',
    },
    video: {
      kicker: 'Vídeo',
      title: 'Una sesión entera en un taxi',
      lede:
        'Una RG DS y una RG DS Plus, un taxi y ningún router: Direct Link une las consolas, la Descarga DS le manda Mario Party DS al invitado; New Super Mario Bros. y Mario Kart DS se juegan en Multi-card, con una copia en cada consola.',
      playLabel: 'Reproducir el vídeo: una sesión entera en un taxi, 3 minutos 41 segundos',
      posterAlt:
        'Una RG DS y una RG DS Plus en un taxi: una dice que Mario perdió y la otra que ganó Luigi, en el mismo minijuego de Mario Party DS',
      duration: '3:41',
      caption: 'Audio en español, con doblaje automático al inglés.',
      youtubeLink: 'Ver en YouTube',
      watchUrl: 'https://youtu.be/lRpqvAPYYg4',
      embedSrc: 'https://www.youtube-nocookie.com/embed/lRpqvAPYYg4?hl=es&cc_lang_pref=es',
      iframeTitle: 'Multijugador local en dos RG DS fuera de casa: en un taxi',
    },
    steps: {
      kicker: 'En tres pasos',
      title: 'Crea, únete, juega',
      lede: 'Nada que configurar más allá de tu Wi-Fi de siempre. La Party es lo primero que te pide la app.',
      items: [
        {
          number: 'Paso 1',
          title: 'Crea la Party',
          text: 'Abre Pixelado Party y elige Crear. Tu Party aparece para todos en la misma Wi-Fi, con P1 listo y un código para compartir.',
          image: shotEs('choose'),
          alt: 'La app pregunta si crear una Party o unirse a una',
        },
        {
          number: 'Paso 2',
          title: 'Únete desde tu consola',
          text: 'Tus amigos abren la app, encuentran tu Party y entran a la sala como P2 a P4, cada uno con su personaje y su color.',
          image: shotEs('join'),
          alt: 'Una lista de Parties disponibles en la red local',
        },
        {
          number: 'Paso 3',
          title: 'Elige un juego y a jugar',
          text: 'Cada uno elige el juego que quiere. Multi-card, Descarga DS o link de GBA: la Party sigue junta de un juego al siguiente.',
          image: shotEs('room-host'),
          alt: 'La sala de la Party con P1 a P4 y sus personajes',
        },
      ],
    },
    features: {
      kicker: 'Lo que trae',
      title: 'Una Party, no un menú',
      lede: 'Todo lo que hace la app está pensado para que cuatro consolas jueguen al mismo juego con las menores molestias posibles.',
      items: [
        {
          icon: 'tavo',
          title: 'De dos a cuatro jugadores',
          text: 'Una consola crea la Party y hasta tres se unen, cada una con su personaje, su color y su control.',
        },
        {
          icon: 'lumi',
          title: 'Cada uno elige',
          text: 'Cada jugador escoge su juego en la biblioteca compartida. Nadie espera a que decida el anfitrión.',
        },
        {
          icon: 'kira',
          title: 'Ping en color',
          text: 'Verde, ámbar o rojo junto a cada jugador, para saber cómo va el enlace de un vistazo.',
        },
        {
          icon: 'nilo',
          title: 'Tu personaje',
          text: 'Ocho chibis para elegir, más tu apodo y tu color. A una pantalla de cualquier juego.',
        },
        {
          icon: 'mina',
          title: 'Un menú para todos',
          text: 'La pausa llega a toda la Party a la vez, sin dejar a ninguna consola dando vueltas sola.',
        },
        {
          icon: 'rufo',
          title: 'Multi-card',
          text: 'Cada consola corre su propia copia, como en las DS de verdad. La forma más fluida de jugar juntos.',
        },
        {
          icon: 'gala',
          title: 'Descarga DS',
          text: 'Multijugador de una sola tarjeta: los demás descargan el juego del anfitrión. Beta, con tu propio BIOS y firmware.',
        },
        {
          icon: 'pixo',
          title: 'GBA por Wi-Fi',
          text: 'FireRed, LeafGreen, Emerald, Ruby, Sapphire y Advance Wars se enlazan como si tuvieran cable.',
        },
        {
          icon: 'tavo',
          title: 'Una biblioteca de verdad',
          text: 'Un catálogo por sistema, carátulas o lista, favoritos, recientes, tiempo de juego y partidas guardadas.',
        },
        {
          icon: 'lumi',
          title: 'No se pierde',
          text: 'Una consola que se cae de la red vuelve a encontrar su Party cuando regresa.',
        },
        {
          icon: 'kira',
          title: 'Inglés y español',
          text: 'Toda la app sigue el idioma de BananaOS; si no está, inglés.',
        },
        {
          icon: 'nilo',
          title: 'Actualizaciones en la app',
          text: 'Ajustes › Actualizaciones busca una versión nueva y la instala, sin sacar la tarjeta.',
        },
      ],
    },
    tour: {
      kicker: 'Tour',
      title: 'La app entera',
      lede: 'Carátulas o lista, la Party en la pantalla de arriba mientras eliges, y tu perfil a un botón.',
      hint: 'Desliza para ver el resto ›',
      shots: [
        { image: shotEs('choose'), alt: 'Crear o unirse a la Party', caption: 'Crear o unirse' },
        { image: shotEs('join'), alt: 'Parties en la red local', caption: 'Encontrar una Party' },
        { image: shotEs('room-host'), alt: 'Tu Party con P1 a P4 y sus personajes', caption: 'Tu Party' },
        { image: shotEs('room-guest'), alt: 'Un invitado en la Party', caption: 'Ya dentro' },
        { image: shotEs('library-grid'), alt: 'La biblioteca en carátulas, con la Party arriba', caption: 'La biblioteca' },
        { image: shotEs('library-list'), alt: 'La biblioteca en lista', caption: 'En lista' },
        { image: shotEs('keyboard'), alt: 'El nombre del perfil con el teclado en pantalla', caption: 'Tu perfil' },
        { image: shotEs('settings'), alt: 'Ajustes', caption: 'Ajustes' },
      ],
    },
    systems: {
      kicker: 'Sistemas',
      title: 'Dos hoy, una en camino',
      lede: 'Pixelado Party corre cada sistema en su propio core, hecho para jugar juntos.',
      available: 'Disponible',
      beta: 'Beta',
      soon: 'Próximamente',
      items: [
        {
          title: 'Nintendo DS',
          tag: 'available',
          text: 'Multi-card y Descarga DS en el core propio de Pixelado, basado en BananaDS y melonDS.',
        },
        { title: 'Game Boy Advance', tag: 'available', text: 'gpSP, con link por la Wi-Fi local para los juegos que lo soportan.' },
        { title: 'Super Nintendo', tag: 'soon', text: 'En camino. Se sumará a la misma Party y a la misma biblioteca.' },
      ],
      cores: 'Los cores son programas GPL-3 y su código está en',
      coresLink: 'pixelado-cores',
    },
    directLink: {
      kicker: 'Sin router',
      title: 'Direct Link, cuando la Wi-Fi no alcanza',
      text: 'Direct Link une dos consolas directamente, sin router en medio: mejor enlace en casa y también fuera de casa. Es una app aparte, también gratis.',
      link: 'Ver Direct Link',
      logoAlt: 'Direct Link: dos consolas unidas por una chispa',
    },
    install: {
      kicker: 'Primeros pasos',
      title: 'Qué necesitas y cómo instalarlo',
      requirementsTitle: 'Requisitos',
      requirements: [
        'Una consola con <strong>BananaOS</strong>: Anbernic <strong>RG DS</strong> o <strong>RG DS Plus</strong>.',
        'Tus juegos en <code class="code-inline">roms/nds</code>, y en <code class="code-inline">roms/gba</code> para Game Boy Advance.',
        'Opcional, para Descarga DS: tu propio BIOS y firmware de DS en <code class="code-inline">bios/</code> (<code class="code-inline">bios7.bin</code>, <code class="code-inline">bios9.bin</code>, <code class="code-inline">firmware.bin</code>). Pixelado Party no los incluye.',
      ],
      stepsTitle: 'Instalar en tres pasos',
      steps: [
        'Descarga <strong><a href="https://github.com/pixeladodev/pixelado-party/releases/download/v0.1.2/Install-Pixelado-Party.sh">Install-Pixelado-Party.sh</a></strong> y cópialo en <code class="code-inline">store/tiles</code>, en la carpeta compartida <strong>banana</strong>.',
        'Reinicia la consola una vez.',
        'Abre <strong>Apps</strong> y ejecuta el instalador. A partir de ahí, las actualizaciones salen de la propia app.',
      ],
      zip: '¿Prefieres el zip? Descomprímelo, copia <code class="code-inline">pixelado-party</code> en <code class="code-inline">store/apps</code> y <code class="code-inline">Pixelado Party.sh</code> en <code class="code-inline">store/tiles</code>, y reinicia.',
      guideLink: 'Abrir la guía completa',
      zipLink: 'Instalador y zip en GitHub',
      android: 'Android: muy pronto. Una app aparte.'
    },
    issues: {
      kicker: 'Problemas conocidos',
      title: 'En lo que seguimos trabajando',
      items: [
        'En muy raras ocasiones una conexión se vuelve inestable, con pings de 200–400 ms. Reiniciar las dos consolas ayuda; seguimos buscando cómo reproducirlo y arreglarlo.',
        'Descarga DS está en beta y necesita tu propio BIOS y firmware de DS. Todavía no funciona con todos los juegos que lo ofrecen.',
        'El multijugador genérico por cable de enlace de GBA que usan algunos juegos (como Mario Kart: Super Circuit) aún no está soportado.',
      ],
    },
    support: {
      kicker: 'Apoyo',
      title: 'Es gratis, y sigue siéndolo',
      text: 'Pixelado Party lo hace una persona y se prueba en consolas reales. Los emuladores que lo hacen posible son obra de los autores de melonDS, BananaDS y gpSP. Si te gusta Party, tu apoyo ayuda a conseguir consolas para probar y a dedicarle más tiempo.',
      alt: 'Pixelado Dev: apps de pixel art para que las consolas jueguen juntas. Apóyame en Ko-fi.',
      button: 'Apoyar en Ko-fi',
    },
    footer: {
      product: 'Producto',
      install: 'Instalación',
      project: 'Proyecto',
      legal: 'Legal',
      download: 'Inicio',
      guide: 'Guía',
      release: 'Última versión',
      issues: 'Problemas y sugerencias',
      github: 'GitHub',
      directLink: 'Direct Link',
      eula: 'EULA',
      notice: 'Créditos y avisos',
      cores: 'Código de los cores (GPL-3)',
      brand: 'Pixelado Party',
      brandText: 'Multijugador inalámbrico local, Descarga DS y tu biblioteca, en una app para BananaOS. Una app de Android llega muy pronto.',
      privacy: 'Este sitio no usa cookies ni rastreadores. La app funciona en tu red local.',
      rights: 'Todos los derechos reservados',
    },
  },
};
