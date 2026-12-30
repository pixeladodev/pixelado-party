---
title: Jugar por internet
description: "Jugar a juegos de DS por internet con el modo Nintendo Wi-Fi Connection, sin sala."
---

Algunos juegos de DS tienen un modo Wi-Fi que juega por internet: la Nintendo Wi-Fi Connection. Para eso no hace falta
una sala. Abre el juego desde la biblioteca y entra en su modo Wi-Fi.

<figure class="shot-pair">
<figure class="shot shot--single"><img src="/assets/images/guide/0.2.0/library-online-es.png" alt="Juegos de DS con modo online en la biblioteca; Mario Kart DS lleva la etiqueta Online" width="720" height="480" loading="lazy"><figcaption>Una pantalla</figcaption></figure>
<figure class="shot shot--dual"><img src="/assets/images/guide/0.2.0/library-online-es-dual.png" alt="Juegos de DS con modo online en la biblioteca; Mario Kart DS lleva la etiqueta Online" width="640" height="960" loading="lazy"><figcaption>Dos pantallas (RG DS)</figcaption></figure>
</figure>

## Lo que necesitas

- Wi-Fi con internet. La red propia de la sala no tiene internet, así que no sirve para esto.
- Un juego de DS que tenga ese modo. No todos los juegos que tenían Wi-Fi funcionan hoy: mira la lista de juegos
  admitidos en [wiimmfi.de](https://wiimmfi.de/), que es la fuente de esa lista.
- Para jugar con amigos, el código de amigo de cada uno. Lo da el propio juego.

Hasta ahora, con Party, solo está probado **Mario Kart DS**: entre una RG DS y una RG34XXSP. No des por hecho que otros
juegos funcionan hasta que se prueben.

## Cómo funciona la conexión

Los servidores originales de Nintendo cerraron. Party se conecta a través de **Kaeru**, que es la puerta de entrada
(el inicio de sesión) hacia **Wiimmfi**. Wiimmfi es un servicio de la comunidad que lleva los amigos, el emparejamiento
y las partidas. Ni Kaeru ni Wiimmfi son de Pixelado ni de Nintendo. De ellos depende la disponibilidad y qué juegos
funcionan.

## Configuración

No hay que configurar nada en la consola. Party ya trae el punto de acceso y guarda tu identidad de Nintendo Wi-Fi, así
que tu código de amigo se mantiene entre sesiones. Puede cambiar si borras los datos de la app.

## Amigos

La biblioteca marca los juegos de DS con la etiqueta **Online**: azul celeste cuando Wiimmfi los admite, naranja cuando están en pruebas allí. Solo Mario Kart DS se ha probado con Party. Ver [Juegos](/es/0.2.0/guide/games/#etiquetas-de-online).

1. Cada jugador registra el código de amigo de 12 cifras del otro.
2. Las dos consolas se conectan. El amigo queda confirmado cuando ambos se han conectado.
3. Revisa el código cifra a cifra. Un solo número distinto y nunca se van a encontrar.

## Encontrar a alguien

:::tip[Dos consolas en la misma casa]
Dos consolas en la misma casa pueden jugar entre sí por internet, y ahí la conexión es más estable. Lo hemos probado con
Mario Kart DS: una carrera completa entre una RG DS y una RG34XXSP, agregadas como amigos.
:::

- **Con amigos** es la forma que hemos probado: cada uno registra el código del otro.
- **Regional y Mundial** son opciones de Mario Kart DS; otros juegos pueden tener otras, o ninguna. No las hemos comprobado:
  Wiimmfi decide con quién te empareja, y puede que no encuentres a nadie.

## En el juego

- Con el juego conectado, el menú de Party no pausa la partida, y el avance rápido está desactivado.

:::caution[En Mario Kart DS, 30 segundos sin tocar la consola te desconectan]
Es una regla del juego por internet, no de Party, y también cuenta con el menú de Party abierto. Es la desventaja frente al
multijugador local: en una [sala](/es/0.2.0/guide/party/) puedes parar sin que el juego te eche.
:::

## Ver también

- [Nintendo DS](/es/0.2.0/guide/nds/)
- [Problemas y preguntas](/es/0.2.0/guide/troubleshooting/)
