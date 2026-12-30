---
title: Nintendo DS
description: "Multi-card y DS Download Play, las pantallas, los botones y qué juegos funcionan con cada uno."
---

Pixelado Party juega a los juegos de Nintendo DS con su propio core, basado en **BananaDS** y **melonDS**. Hay dos
maneras de jugar juntos.

## Multi-card

Cada consola ejecuta su propia copia del juego, como con las DS reales. Es el modo por defecto y el más compatible:

1. Cada jugador tiene el juego en su tarjeta.
2. Desde la sala, o directamente desde la biblioteca, cada consola abre el mismo juego.
3. El menú multijugador del propio juego hace el resto.

## DS Download Play (Beta)

Multijugador con una sola copia: el anfitrión ejecuta el juego y los demás descargan una copia pequeña por el enlace, sin
segundo cartucho.

Necesita tu propia BIOS y firmware de la DS en la carpeta `bios`, en la raíz de la tarjeta:

| Archivo | Tamaño |
|---|---|
| `bios7.bin` | 16 KB |
| `bios9.bin` | 4 KB |
| `firmware.bin` | 256 KB |

Pixelado Party no incluye estos archivos. Sin ellos, la opción no aparece o no arranca. DS Download Play está en
**beta**: no todos los juegos que lo ofrecen funcionan todavía.

## Idioma del DS

En **Ajustes > Emulación > NDS > Idioma del DS** eliges el idioma en que se muestra el juego de DS. **Igual que
Pixelado Party** sigue el idioma de la app. **Igual que BananaOS** o **Igual que muOS** sigue la consola, e **Igual que
BananaDS** (solo BananaOS) sigue al emulador. Las demás opciones fijan uno de los idiomas de la DS. Un cambio se aplica la
próxima vez que abras un juego de DS.

<figure class="shot-pair">
<figure class="shot shot--single"><img src="/assets/images/guide/0.2.0/ds-language-es.png" alt="La lista de idiomas de la DS, con Igual que BananaOS elegido" width="720" height="480" loading="lazy"><figcaption>Una pantalla</figcaption></figure>
<figure class="shot shot--dual"><img src="/assets/images/guide/0.2.0/ds-language-es-dual.png" alt="La lista de idiomas de la DS en dos pantallas, con Igual que BananaOS elegido" width="640" height="960" loading="lazy"><figcaption>Dos pantallas (RG DS)</figcaption></figure>
</figure>

<div class="only-single">

## Pantallas

<img src="/assets/images/guide/0.2.0/emulators-nds-pantallas-es.png" alt="La elección de Pantallas: una sola pantalla, apiladas, lado a lado y PiP, con lado a lado marcada" width="720" height="480" style="display:block;margin:1rem auto;max-width:100%;height:auto" loading="lazy">

En consolas de una pantalla, **Ajustes > Emulación > NDS > Pantallas** elige cómo se ven las dos:

- **Solo una pantalla**: una pantalla cada vez.
- **Apiladas**: una pantalla encima de la otra.
- **Lado a lado**: las dos pantallas una junto a la otra.
- **PiP** (imagen en imagen): una pantalla pequeña en una esquina de la otra.

Mientras juegas, mantén el botón de **Intercambiar pantallas** y usa la cruceta para mover la pantalla pequeña o cambiar el reparto.

</div>

## Resolución 3D

La **Resolución 3D** puede estar en 1x o 2x. El 2x se ve más nítido y exige más a la consola. En muOS viene en **Automático**: 2x
a solas sin enlace, y 1x en sala, en Descarga DS y mientras el Autodescubrimiento está enlazado con otra consola.

## El HUD

**Ajustes > Emulación > NDS** tiene una fila **HUD**: activa los datos de rendimiento sobre el juego, igual que el HUD del menú del juego. Sustituye al contador de FPS de la 0.1.2.

## Botones

<figure class="shot-pair">
<figure class="shot shot--single"><img src="/assets/images/guide/0.2.0/emulators-nds-swap-es.png" alt="Los ajustes de emulación NDS, con Intercambiar pantallas en L2" width="720" height="480" loading="lazy"><figcaption>Una pantalla</figcaption></figure>
<figure class="shot shot--dual"><img src="/assets/images/guide/0.2.0/emulators-nds-swap-es-dual.png" alt="Los ajustes de emulación NDS, con Intercambiar pantallas en L2" width="640" height="960" loading="lazy"><figcaption>Dos pantallas (RG DS)</figcaption></figure>
</figure>

En **Ajustes > Emulación > NDS** puedes poner las acciones de la DS en los botones que elijas:

- **Intercambiar pantallas**: cambia la pantalla de arriba con la de abajo.
- **Soplar micrófono**: sopla al micrófono mientras mantienes el botón.
- **Avance rápido**: activa o quita el avance rápido. No en una sala.
- **Touch** y **Encender stylus** (solo muOS): los controles táctiles de una consola sin pantalla táctil. En BananaOS
  no aparecen, porque la consola ya tiene pantalla táctil y el stick queda libre para el juego.
- **Ciclar pantallas** (solo muOS): recorre las disposiciones de pantalla.

## Las insignias

En la biblioteca, cada juego muestra lo que admite:

- **Multi-card**: cada consola necesita su propia copia.
- **DS Download Play**: basta una copia; las demás la descargan.

Un juego puede tener las dos. Multi-card sigue siendo lo más seguro para una sesión larga.

## Versiones distintas del mismo juego

Una sala puede tener versiones distintas de la misma familia. La app toma la regla de una tabla de compatibilidad, y no todas las combinaciones están probadas en consola:

- Diamante, Perla y Platino comparten todo el multijugador, y HeartGold y SoulSilver también, así que cada familia se mezcla libremente dentro de sí misma.
- Entre las dos familias, solo funcionan la Sala Unión y el Coliseo.
- Negra con Blanca, y Negra 2 con Blanca 2, comparten su multijugador. Negra/Blanca mezcladas con Negra 2/Blanca 2 solo dejan la Sala Unión, el Coliseo y el Nexo (Entralink).
- La 4.ª y la 5.ª generación no se mezclan.

Una copia que la tabla rechaza sí entra en la sala, pero no puede jugar a ese juego.

<figure class="shot-pair">
<figure class="shot shot--single"><img src="/assets/images/guide/0.2.0/room-compat-es.png" alt="La pantalla del anfitrión: Bomberman Land Touch! 2 elegido, con su carátula, y dos invitados listos, uno de ellos con Bomberman" width="720" height="480" loading="lazy"><figcaption>Una pantalla</figcaption></figure>
<figure class="shot shot--dual"><img src="/assets/images/guide/0.2.0/room-compat-es-dual.png" alt="La misma sala en dos pantallas, desde un invitado con Bomberman: Bomberman Land Touch! 2 elegido, y su copia debajo, en Tu elección" width="640" height="960" loading="lazy"><figcaption>Dos pantallas (RG DS)</figcaption></figure>
</figure>

No es solo Pokémon: aquí el anfitrión juega Bomberman Land Touch! 2 y un invitado se une con Bomberman.

## Si un juego no conecta

- Asegúrate de que todas las consolas tienen el mismo juego o una versión compatible ([versiones distintas](/es/guide/nds/#versiones-distintas-del-mismo-juego)).
- En el juego, abre su menú inalámbrico (normalmente **Multijugador**, **Inalámbrico** o **Download Play**) cuando la sala ya esté en marcha.
- Dale unos segundos: los juegos de DS buscan un enlace un momento antes de rendirse.

## Autodescubrimiento DS

<figure class="shot-pair">
<figure class="shot shot--single"><img src="/assets/images/guide/0.2.0/settings-emulation-es.png" alt="Ajustes de emulación NDS con el Autodescubrimiento DS activado y la resolución 3D en 2x" width="720" height="480" loading="lazy"><figcaption>Una pantalla</figcaption></figure>
<figure class="shot shot--dual"><img src="/assets/images/guide/0.2.0/settings-emulation-es-dual.png" alt="Ajustes de emulación NDS con el Autodescubrimiento DS activado y la resolución 3D en 2x" width="640" height="960" loading="lazy"><figcaption>Dos pantallas (RG DS)</figcaption></figure>
</figure>

Un extra para partidas rápidas: hasta cuatro consolas en la misma Wi-Fi pueden jugar en Multi-card sin una sala. Con **Autodescubrimiento DS** activado,
se encuentran en la red local. Cada consola necesita su propia copia del juego.

1. Cada consola abre el mismo juego, en el orden que quieras.
2. Todos entran en el modo multijugador del juego.
3. Las consolas se encuentran y acuerdan cuál es la anfitriona.

Si no se encuentran, cierra el juego en todas las consolas y prueba otra vez.

Actívalo o desactívalo en **Ajustes > Emulación > NDS**. Es un enlace local entre consolas en tu propia red: no es juego en
línea y no crea una sala.

Para jugar por internet, sin sala, mira [Jugar por internet](/es/guide/online/).
