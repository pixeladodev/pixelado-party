---
title: Instalar y actualizar
description: Pon Pixelado Party en tu tarjeta, mantenlo al día y quítalo cuando necesites el espacio.
---

Pixelado Party es un programa para **BananaOS**, en las Anbernic **RG DS** y **RG DS Plus**. Es una sola app: los
cores del emulador vienen dentro, así que no hay nada más que instalar. Una app de Android llega muy pronto: una
app aparte, sin descarga todavía.

## Lo que necesitas

- Una consola portátil con BananaOS.
- Tus juegos en `roms/nds`, y en `roms/gba` para Game Boy Advance.
- Solo para **Descarga DS**: tu propia BIOS y firmware de DS en `bios/`, en la raíz de la tarjeta.

## Instalar con el instalador

Este es el camino corto: un archivo y un reinicio.

1. Descarga [**Install-Pixelado-Party.sh**](https://github.com/pixeladodev/pixelado-party/releases/download/v0.1.2/Install-Pixelado-Party.sh) y cópialo en `store/tiles` de la carpeta compartida **banana**. Desde una
   computadora en la misma red, esa carpeta es la que BananaOS comparte.
2. Reinicia la consola una vez.
3. Abre **Apps** y ejecuta el instalador. Descomprime la app y deja en su lugar el mosaico de **Pixelado Party**.

## Instalar desde el zip

Si prefieres ver qué es lo que queda en la tarjeta:

1. Descarga [`pixelado-party-0.1.2.zip`](https://github.com/pixeladodev/pixelado-party/releases/download/v0.1.2/pixelado-party-0.1.2.zip) desde la [versión 0.1.2](https://github.com/pixeladodev/pixelado-party/releases/tag/v0.1.2).
2. Descomprímelo y copia **pixelado-party** en `store/apps`.
3. Copia **Pixelado Party.sh** en `store/tiles`.
4. Reinicia una vez y abre **Apps**.

El zip también trae un `INSTALL.txt` con los mismos pasos.

## Actualizar

Abre Pixelado Party, pulsa **F** (Menú) para abrir Ajustes y elige **Actualizaciones**. La app busca una versión nueva y
la instala allí mismo: tus ajustes, tu biblioteca y tu perfil se quedan donde están.

## Desinstalar

Abre Pixelado Party, pulsa **F** (Menú), luego **Y** y confirma con **A**. Esto quita la app y su icono. Tus juegos y
los archivos de BIOS no se tocan.

## Dónde está cada cosa en la tarjeta

| Ruta | Qué |
|---|---|
| `store/apps/pixelado-party` | la app |
| `store/tiles/Pixelado Party.sh` | el mosaico en Apps |
| `roms/nds` | juegos de Nintendo DS |
| `roms/gba` | juegos de Game Boy Advance |
| `bios/` | tu BIOS y firmware, solo para Descarga DS |
