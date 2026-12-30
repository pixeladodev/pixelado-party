---
title: Problemas y preguntas frecuentes
description: Ping alto, consolas que se suspenden, juegos que faltan y Parties que no aparecen.
---

## El ping es alto o el juego va a tirones

El ping se mide entre consolas, así que incluye tu Wi-Fi. Unas cuantas cosas ayudan, en este orden:

1. Acerca las consolas al router, y aléjalas de microondas, televisores y metal.
2. Usa la banda de 5 GHz si tu router la tiene. En una red de 2,4 GHz saturada, todo sufre.
3. Prueba [Direct Link](/es/0.1.2/guide/direct-link/): saca al router de la ecuación.
4. Reinicia las dos consolas. Una sesión larga con muchas entradas y salidas puede dejar el enlace cansado.

En raras ocasiones una conexión se vuelve inestable por sí sola, con pings de 200–400 ms. Seguimos buscando cómo
reproducirlo y arreglarlo; reiniciar las dos consolas es la solución provisional.

## La consola se suspende en medio de una partida

BananaOS pone la consola portátil en suspensión después de unos diez minutos sin actividad local. Si dejas una
consola en una mesa mientras los demás juegan, puede dormirse. Toca un botón de vez en cuando, o déjala conectada y
despierta con la tapa abierta.

## Un juego no aparece en la biblioteca

- Revisa la carpeta: `roms/nds` para Nintendo DS, `roms/gba` para Game Boy Advance.
- Revisa la extensión: `.nds` y `.gba`.
- Un juego con un nombre raro igual funciona; un juego sin portada muestra una imagen provisional.

## Descarga DS no arranca

- Necesita tus propios `bios7.bin`, `bios9.bin` y `firmware.bin` en la carpeta `bios`, en la raíz de la tarjeta.
- Está en beta: todavía no funciona con todos los juegos que ofrecen Descarga DS.
- Algunos juegos muestran la opción solo después de pasar la pantalla de título o cargar una partida guardada. Abre
  el juego primero y luego Descarga DS en los invitados.

## La Party no aparece en la otra consola

- Las dos consolas deben estar en la misma Wi-Fi. Una red de invitados que aísla a los clientes no sirve.
- Apaga cualquier VPN del router.
- Si la Party del anfitrión está cerrada a nuevos jugadores, pídele que la abra de nuevo.
- Revisa la versión de la app: una Party de otra versión se niega a conectar. Actualiza las dos consolas.

## La actualización falla

Las actualizaciones se descargan de GitHub, así que la consola necesita internet en ese momento. Si el enlace está
activo (Direct Link), las consolas no tienen internet: desconecta primero. Si sigue fallando, descarga el instalador
otra vez y ejecútalo; la actualización y el instalador hacen lo mismo.

## ¿Se puede jugar en Android?

Todavía no. Una app de Android llega muy pronto: una app aparte para teléfonos, con su propia descarga cuando esté
lista. Hoy no hay nada que instalar.

## Dónde reportar

Abre un [issue](https://github.com/pixeladodev/pixelado-party/issues) con lo que estabas haciendo, las consolas y el
mensaje exacto si hay uno. Las capturas de pantalla ayudan.
