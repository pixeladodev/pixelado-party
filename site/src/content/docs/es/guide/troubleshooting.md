---
title: Problemas y preguntas
description: "Ping alto, consolas que se suspenden, juegos que no aparecen, salas que no salen y el autodescubrimiento."
---

## El ping es alto o el juego va a tirones

El ping se mide entre consolas, así que incluye tu Wi-Fi. Estas cosas ayudan, por este orden:

1. Acerca las consolas al router, y aléjalas de microondas, televisores y metal.
2. Usa la banda de 5 GHz si tu router la tiene. En una red de 2,4 GHz saturada, todo sufre.
3. Pasa la sala a su [red propia](/es/guide/party/#red-propia-de-la-sala): las consolas se conectan entre sí, sin el router.
4. Reinicia las consolas.
5. Entre dos consolas con BananaOS, también puedes probar [Direct Link](/es/guide/direct-link/), una app aparte.

## La consola se suspende en mitad de un juego

Mientras hay un juego abierto, Party impide que la consola entre en reposo en muOS y avisa a BananaOS de que hay un
juego en marcha, así que no debería suspenderse por inactividad. Si aun así lo hace, revisa los ajustes de reposo del
sistema o déjala conectada; no pulses botones dentro del juego solo para mantenerla despierta.

## Un juego no aparece en la biblioteca

- Comprueba la carpeta: `roms/nds` o `roms/gba` en BananaOS, `ROMS/NDS` o `ROMS/GBA` en muOS.
- Comprueba la extensión: `.nds` o `.gba`. Un archivo `.dsi` cuenta como NDS, y un `.zip` con un juego dentro también aparece.
- Comprueba que su sistema está encendido en **Ajustes > Emulación**.

## DS Download Play no arranca

- Necesita tus `bios7.bin`, `bios9.bin` y `firmware.bin` en la carpeta `bios`, en la raíz de la tarjeta.
- Está en beta: no todos los juegos que ofrecen Download Play funcionan todavía.
- Algunos juegos muestran la opción solo después de pasar la pantalla de título o cargar una partida.

## El autodescubrimiento no encuentra las otras consolas

- El ajuste está activado en todas: **Autodescubrimiento DS** en **Ajustes > Emulación > NDS**, o **Autodescubrimiento
  GBA** en **Ajustes > Emulación > GBA**.
- Todas están en la misma Wi-Fi.
- Todas tienen el mismo juego (en GBA, el mismo juego o una familia compatible).
- Ninguna está en una sala.

Ver [Autodescubrimiento DS](/es/guide/nds/#autodescubrimiento-ds) y
[Autodescubrimiento GBA](/es/guide/gba/#autodescubrimiento-gba).

## La sala no aparece en la otra consola

<figure class="shot-pair">
<figure class="shot shot--single"><img src="/assets/images/guide/0.2.0/join-own-off-es.png" alt="Unirse: las salas de la Wi-Fi y el chip Redes propias en No" width="720" height="480" loading="lazy"><figcaption>Una pantalla</figcaption></figure>
<figure class="shot shot--dual"><img src="/assets/images/guide/0.2.0/join-own-off-es-dual.png" alt="Unirse en dos pantallas, con el chip Redes propias en No" width="640" height="960" loading="lazy"><figcaption>Dos pantallas (RG DS)</figcaption></figure>
</figure>

- Las dos consolas deben estar en la misma Wi-Fi para encontrarse. Una red de invitados
  que aísla a los clientes no funciona.
- Si la sala está en su **red propia**, activa **Redes propias** en Unirse, o pide al anfitrión que vuelva a Wi-Fi.
- Apaga cualquier VPN del router.
- Actualiza las dos consolas si una tiene un Pixelado Party más antiguo: una sala de más de cuatro asientos o con un
  protocolo más nuevo rechaza la conexión antigua, y un juego de GBA por cable necesita el mismo núcleo de GBA en todas las consolas.

## Mi amigo no aparece por internet

- Comprueba que las dos consolas tienen Wi-Fi con internet. La red propia de la sala no tiene internet.
- Compara el código de amigo de 12 cifras de cada consola, cifra a cifra. Un solo número distinto y nunca se van a
  encontrar. Regístralo otra vez si cambió.
- Los dos jugadores deben conectarse para que el amigo quede confirmado.
- Agrega a la otra persona como amiga: es la forma que hemos probado. Regional y Mundial, en Mario Kart DS, están sin comprobar. Ver [Jugar por internet](/es/guide/online/).

## Me desconecta a los 30 segundos

Es una regla del juego: una consola que pasa 30 segundos sin tocarse se desconecta. Ver
[Jugar por internet](/es/guide/online/).

## ¿Se puede jugar en Android?

Todavía no. Una app de Android llegará muy pronto: una app aparte, con su propia descarga cuando esté
lista. Hoy no hay nada que instalar.

## Dónde informar

Abre una [incidencia](https://github.com/pixeladodev/pixelado-party/issues) con lo que estabas haciendo, las consolas y el
mensaje exacto si lo hay. Las capturas ayudan.
