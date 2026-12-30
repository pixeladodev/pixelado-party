---
title: Install and update
description: Put Pixelado Party on your card, keep it up to date and remove it when you need the space.
---

Pixelado Party is a program for **BananaOS**, on the Anbernic **RG DS** and **RG DS Plus**. It is one app: the
emulator cores come inside it, so there is nothing else to install. An Android app is coming very soon: a separate app,
with nothing to download yet.

## What you need

- A handheld running BananaOS.
- Your games in `roms/nds`, and in `roms/gba` for Game Boy Advance.
- For **DS Download Play** only: your own DS BIOS and firmware in `bios/` at the root of the card.

## Install with the installer

This is the short way: one file and a reboot.

1. Download [**Install-Pixelado-Party.sh**](https://github.com/pixeladodev/pixelado-party/releases/download/v0.1.2/Install-Pixelado-Party.sh) and copy it into `store/tiles` on the shared **banana** folder. From a
   computer on the same network, that folder is the one BananaOS shares.
2. Reboot the console once.
3. Open **Apps** and run the installer. It unpacks the app and leaves the **Pixelado Party** tile in place.

## Install from the zip

If you prefer to see what lands on the card:

1. Download [`pixelado-party-0.1.2.zip`](https://github.com/pixeladodev/pixelado-party/releases/download/v0.1.2/pixelado-party-0.1.2.zip) from the [0.1.2 release](https://github.com/pixeladodev/pixelado-party/releases/tag/v0.1.2).
2. Unpack it and copy **pixelado-party** into `store/apps`.
3. Copy **Pixelado Party.sh** into `store/tiles`.
4. Reboot once and open **Apps**.

The zip also carries an `INSTALL.txt` with the same steps.

## Update

Open Pixelado Party, press **F** (Menu) to open Settings and choose **Updates**. The app checks for a new release and
installs it in place: your settings, library and profile stay where they are.

## Uninstall

Open Pixelado Party, press **F** (Menu), then **Y** and confirm with **A**. This removes the app and its tile. Your
games and BIOS files are not touched.

## Where things live on the card

| Path | What |
|---|---|
| `store/apps/pixelado-party` | the app |
| `store/tiles/Pixelado Party.sh` | the tile in Apps |
| `roms/nds` | Nintendo DS games |
| `roms/gba` | Game Boy Advance games |
| `bios/` | your BIOS and firmware, only for DS Download Play |
