---
title: Nintendo DS
description: "Multi-card y Descarga DS: lo que necesita cada uno y con qué juegos funcionan."
---

Pixelado Party juega a los juegos de Nintendo DS con su propio core, basado en **BananaDS** y **melonDS**. Hay dos
formas de jugar en compañía soportadas.

## Autodescubrimiento DS

Hasta cuatro consolas en la misma Wi-Fi pueden jugar juntas en Multi-card sin crear una Party. Cada una abre el mismo
juego de DS y entra a su multijugador; con **Autodescubrimiento DS** activo, se encuentran en la red local y el
juego muestra a los demás jugadores, como si las consolas estuvieran lado a lado. Cada consola necesita su propia
copia en `roms/nds`.

También funciona con **Descarga DS**: el anfitrión abre el juego y los demás eligen Descarga DS; las consolas se
encuentran y descargan el juego.

Es un enlace local entre consolas de tu red: no es juego online ni crea una Party.

Se activa o desactiva en **Ajustes > Autodescubrimiento DS**. Con el ajuste desactivado, el juego va solo y no
aparece otro jugador. Es un ajuste solo de Nintendo DS: el link de GBA se inicia desde el menú de cada juego.

:::note[Cuándo usar una Party]
Una Party añade la sala, la biblioteca compartida, el ping de cada jugador y cambiar de juego juntos. Úsala cuando
quieras eso, no solo una partida rápida.
:::

## Multi-card

Cada consola corre su propia copia del juego, igual que con las consolas DS de verdad. Es el modo por defecto, el más
compatible y el más fluido:

1. Cada jugador tiene el juego en `roms/nds`.
2. Desde la sala de la Party, o directamente desde la biblioteca, cada consola abre el mismo juego.
3. El propio menú multijugador del juego hace el resto: la mayoría de los juegos de DS buscan otras consolas por el
   enlace inalámbrico local.

## Descarga DS (Beta)

Multijugador de una sola tarjeta: el anfitrión corre el juego y los demás descargan una copia pequeña por el enlace,
sin un segundo cartucho.

Necesita tu propio BIOS y firmware de DS en la carpeta `bios`, en la raíz de la tarjeta:

| Archivo | Tamaño |
|---|---|
| `bios7.bin` | 16 KB |
| `bios9.bin` | 4 KB |
| `firmware.bin` | 256 KB |

Pixelado Party no incluye estos archivos. Sin ellos, la opción está oculta o rechaza empezar.

Descarga DS está en **beta**: todavía no funciona con todos los juegos que la ofrecen. El flujo habitual es:

1. El anfitrión abre el juego y llega a su menú de Descarga DS.
2. Los invitados eligen **Descarga DS** en la sala de la Party.
3. El juego aparece en los invitados como aparecería en una DS de verdad, y lo descargan.

<img src="/assets/images/es/pixelado-party-readme-library-grid-640x480.png" alt="Juegos con sus insignias de Multi-card y Descarga DS" width="640" height="980" loading="lazy">

## Las insignias

En la biblioteca, cada juego muestra lo que admite:

- **Multi-card**: cada consola necesita su propia copia.
- **Descarga DS**: basta una copia; las demás la descargan.

Un juego puede llevar las dos. Multi-card sigue siendo la opción más segura para una sesión larga.

## Si un juego no conecta

- Asegúrate de que todas las consolas corran el mismo juego y la misma región.
- En el juego, abre su menú inalámbrico (normalmente **Multijugador**, **Inalámbrico** o **Descarga**) después de
  que la Party ya esté arriba.
- Dale unos segundos: los juegos de DS buscan un enlace un momento antes de rendirse.
