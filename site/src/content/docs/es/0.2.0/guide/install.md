---
title: Instalar y actualizar
description: "Pon la beta 0.2.0 de Pixelado Party en BananaOS o muOS, mantenla al día y bórrala cuando necesites el espacio."
---

Pixelado Party es un programa para **BananaOS**, en la Anbernic **RG DS** y la **RG DS Plus**, y para **muOS**, en la
Anbernic **RG34XXSP** y la **RG40XXH**. Es una sola app: los cores de emulación van dentro, así que no hay nada más que instalar.

Esta es la **beta 0.2.0**. Se instala junto a la Pixelado Party estable como **Pixelado Party 0.2.0 Beta**, con sus
propios ajustes, y la estable no se toca.

## Lo que necesitas

- Una consola con BananaOS o muOS.
- Tus juegos en `roms/nds` y `roms/gba` en BananaOS, o en `ROMS/NDS` y `ROMS/GBA` en muOS.
- Solo para **DS Download Play**: tu propia BIOS y firmware de la DS en `bios/`, en la raíz de la tarjeta.

## BananaOS: instalar con el instalador

1. Copia **Install-Pixelado-Party-Beta-BananaOS.sh** en `store/tiles` de la carpeta compartida **banana**. Desde una computadora
   en la misma red, esa es la carpeta que comparte BananaOS.
2. Reinicia la consola una vez.
3. Abre **Apps** y ejecuta el icono del instalador.

## muOS: instalar el .muxapp

1. Copia el archivo **pixelado-party-0.2.0-beta.3-muOS.muxapp** en **ARCHIVE**, en la tarjeta SD.
2. Abre **Archive Manager** en la consola e instálalo.
3. Abre la app desde el estante de Apps.

Ni un paquete ni el otro incluyen juegos, BIOS ni firmware.

## Actualizar

<figure class="shot-pair">
<figure class="shot shot--single"><img src="/assets/images/guide/0.2.0/settings-main-es.png" alt="Ajustes, con la fila Actualizaciones marcada como No disponible" width="720" height="480" loading="lazy"><figcaption>Una pantalla</figcaption></figure>
<figure class="shot shot--dual"><img src="/assets/images/guide/0.2.0/settings-main-es-dual.png" alt="Ajustes, con la fila Actualizaciones marcada como No disponible" width="640" height="960" loading="lazy"><figcaption>Dos pantallas (RG DS)</figcaption></figure>
</figure>

En esta beta la fila **Actualizaciones** de los Ajustes sale como **No disponible** en todas las consolas, así que la app
no se actualiza sola. Para pasar a una versión nueva, instala el paquete nuevo encima del que tienes:

- **En muOS**, copia el **.muxapp** nuevo en **ARCHIVE** e instálalo otra vez con **Archive Manager**, o desde la **Store**.
- **En BananaOS**, ejecuta de nuevo el instalador de la versión nueva, o actualiza desde la **Store**.

Actualizar conserva tus datos. Tu perfil, los ajustes, las carátulas y las partidas guardadas viven en la carpeta `userdata`
dentro de la app, y ningún paquete la reemplaza.

Para abrir los Ajustes, elige el botón de ajustes de la pantalla de Inicio (el icono de deslizadores) y pulsa **A**.

## Desinstalar

<figure class="shot-pair">
<figure class="shot shot--single"><img src="/assets/images/guide/0.2.0/settings-uninstall-saves-es.png" alt="La pregunta de desinstalar en muOS: Conservar o Borrar" width="720" height="480" loading="lazy"><figcaption>Una pantalla</figcaption></figure>
<figure class="shot shot--dual"><img src="/assets/images/guide/0.2.0/settings-uninstall-saves-es-dual.png" alt="La pregunta de desinstalar en muOS: Conservar o Borrar" width="640" height="960" loading="lazy"><figcaption>Dos pantallas (RG DS)</figcaption></figure>
</figure>

Abre los Ajustes desde la pantalla de Inicio (el icono de deslizadores, y luego **A**) y elige **Desinstalar**. Antes de borrar nada se abre una confirmación.

- **En BananaOS** se borra la app y tus partidas guardadas se conservan. La app no pregunta. En la **Store**, **Quitar**
  también conserva tus datos, y al instalar la app otra vez vuelven.
- **En muOS** la app pregunta si quieres **Conservar** tus datos (perfil, favoritos, ajustes, carátulas y partidas) para
  cuando la reinstales, o **Borrar**.

Tus juegos y tus archivos de BIOS nunca se tocan con ninguna de las dos opciones.

## Dónde está cada cosa en la tarjeta

| Ruta | Qué es |
|---|---|
| `store/apps/pixelado-party` | la app en BananaOS |
| `store/tiles/Pixelado Party.sh` | el icono en Apps de BananaOS |
| `roms/nds`, `roms/gba` | juegos de Nintendo DS y Game Boy Advance en BananaOS |
| `ROMS/NDS`, `ROMS/GBA` | juegos de Nintendo DS y Game Boy Advance en muOS |
| `bios/` | tu BIOS y firmware, solo para DS Download Play |
