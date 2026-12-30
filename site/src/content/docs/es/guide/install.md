---
title: Instalar y actualizar
description: "Pon Pixelado Party 0.2.0 en BananaOS o muOS, mantenla al día y bórrala cuando necesites el espacio."
---

Pixelado Party es un programa para **BananaOS**, en la Anbernic **RG DS** y la **RG DS Plus**, y para **muOS**, en la
Anbernic **RG34XXSP** y la **RG40XXH**. Es una sola app: los cores de emulación van dentro, así que no hay nada más que instalar.

Si tienes la 0.1.2, la 0.2.0 la reemplaza y conserva tu perfil, tus ajustes, tus carátulas y tus partidas.

## Lo que necesitas

- Una consola con BananaOS o muOS.
- Tus juegos en `roms/nds` y `roms/gba` en BananaOS, o en `ROMS/NDS` y `ROMS/GBA` en muOS.
- Solo para **DS Download Play**: tu propia BIOS y firmware de la DS en `bios/`, en la raíz de la tarjeta.

## BananaOS: instalar

Desde la consola, abre la **Store**, busca **Pixelado Party** e instálala.

O con el instalador:

1. Copia [**Install-Pixelado-Party-BananaOS.sh**](https://github.com/pixeladodev/pixelado-party/releases/download/v0.2.0/Install-Pixelado-Party-BananaOS.sh) en `store/tiles` de la carpeta compartida **banana**. Desde una computadora
   en la misma red, esa es la carpeta que comparte BananaOS.
2. Sal de **Apps** y vuelve a entrar, y ejecuta el icono del instalador.

## muOS: instalar el .muxapp

Probado en **muOS 2606 Andromeda**. Todavía no se ha probado en **muOS 2612 Supernova**.

1. Copia el archivo [**pixelado-party-0.2.0-muOS.muxapp**](https://github.com/pixeladodev/pixelado-party/releases/download/v0.2.0/pixelado-party-0.2.0-muOS.muxapp) en **ARCHIVE**, en la tarjeta SD.
2. Abre **Archive Manager** en la consola e instálalo.
3. Abre la app desde el estante de Apps.

Ni un paquete ni el otro incluyen juegos, BIOS ni firmware.

## Actualizar

Abre los Ajustes desde la pantalla de Inicio (el icono de deslizadores, y luego **A**) y elige **Actualizaciones**. La app
busca una versión nueva; cuando hay una, confirma con **Actualizar** y se instala ahí mismo. No se puede actualizar
desde una sala ni con un juego abierto. Tu perfil, los ajustes, las carátulas y los favoritos viven en la carpeta
`userdata` dentro de la app, y ningún paquete la reemplaza. En BananaOS, las partidas guardadas están en `/data/saves`;
en muOS, dentro de `userdata`. Si actualizas desde la 0.1.x, la imagen en Apps sigue siendo la anterior hasta el
próximo reinicio.

## Desinstalar

<figure class="shot-pair">
<figure class="shot shot--single"><img src="/assets/images/guide/0.2.0/settings-uninstall-saves-es.png" alt="La pregunta de desinstalar en muOS: Conservar o Borrar" width="720" height="480" loading="lazy"><figcaption>Una pantalla</figcaption></figure>
<figure class="shot shot--dual"><img src="/assets/images/guide/0.2.0/settings-uninstall-saves-es-dual.png" alt="La pregunta de desinstalar en muOS: Conservar o Borrar" width="640" height="960" loading="lazy"><figcaption>Dos pantallas (RG DS)</figcaption></figure>
</figure>

Abre los Ajustes desde la pantalla de Inicio (el icono de deslizadores, y luego **A**) y elige **Desinstalar**. Antes de borrar nada se abre una confirmación.

- **En BananaOS** el propio **Desinstalar** de la app borra la app, incluido tu perfil y tus ajustes; tus partidas
  guardadas se quedan, en `/data/saves`. La app no pregunta. En la **Store**, **Quitar** lo conserva todo (perfil,
  ajustes y partidas guardadas), y al instalar la app otra vez vuelve.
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
