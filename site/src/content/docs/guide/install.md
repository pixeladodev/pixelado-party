---
title: Install and update
description: "Put Pixelado Party 0.2.0 on BananaOS or muOS, keep it up to date and remove it when you need the space."
---

Pixelado Party is a program for **BananaOS**, on the Anbernic **RG DS** and **RG DS Plus**, and for **muOS**, on the
Anbernic **RG34XXSP** and **RG40XXH**. It is one app: the emulator cores come inside it, so there is nothing else to install.

Version 0.2.0 is the normal **Pixelado Party** app. It replaces 0.1.2 when you update it and keeps your profile,
settings, box art and saved games. It is not installed next to the stable app.

## What you need

- A handheld running BananaOS or muOS.
- Your games in `roms/nds` and `roms/gba` on BananaOS, or in `ROMS/NDS` and `ROMS/GBA` on muOS.
- For **DS Download Play** only: your own DS BIOS and firmware in `bios/` at the root of the card.

## BananaOS: install

From the **Store**:

1. Open the **Store**, search **Pixelado Party** and install it.

Or with the installer:

1. Copy [**Install-Pixelado-Party-BananaOS.sh**](https://github.com/pixeladodev/pixelado-party/releases/download/v0.2.0/Install-Pixelado-Party-BananaOS.sh) into `store/tiles` on the shared **banana** folder. From a computer on the
   same network, that folder is the one BananaOS shares.
2. Leave **Apps** and open it again, and run the installer icon.

## muOS: install the .muxapp

Tested on **muOS 2606 Andromeda**. Not yet tested on **muOS 2612 Supernova**.

1. Copy the [**pixelado-party-0.2.0-muOS.muxapp**](https://github.com/pixeladodev/pixelado-party/releases/download/v0.2.0/pixelado-party-0.2.0-muOS.muxapp) file into **ARCHIVE** on the SD card.
2. Open **Archive Manager** on the console and install it.
3. Open the app from the Apps shelf.

No games, BIOS or firmware are included in either package.

## Update

Open Settings from the Home screen (the sliders icon, then **A**) and choose **Updates**. The app checks for a new
release; when there is one, confirm with **Update** and it installs in place. You cannot update while in a room or
with a game open. Your profile, settings, box art and favorites live in the `userdata` folder inside the app, and no
update or package replaces it. On BananaOS, saved games live in `/data/saves`; on muOS, inside `userdata`. If you
update from 0.1.x, the picture in Apps stays the old one until the next restart.

## Uninstall

<figure class="shot-pair">
<figure class="shot shot--single"><img src="/assets/images/guide/0.2.0/settings-uninstall-saves-en.png" alt="The uninstall question on muOS: Keep or Delete" width="720" height="480" loading="lazy"><figcaption>Single screen</figcaption></figure>
<figure class="shot shot--dual"><img src="/assets/images/guide/0.2.0/settings-uninstall-saves-en-dual.png" alt="The uninstall question on muOS: Keep or Delete" width="640" height="960" loading="lazy"><figcaption>Dual screen (RG DS)</figcaption></figure>
</figure>

Open Settings from the Home screen (the sliders icon, then **A**) and choose **Uninstall**. A confirmation opens before anything is removed.

- **On BananaOS** the app's own **Uninstall** deletes the app, including your profile and settings; your saved games
  stay, in `/data/saves`. The app does not ask. In the **Store**, **Remove** keeps everything (profile, settings and
  saved games), and installing the app again brings it back.
- **On muOS** the app asks whether to **Keep** your data (profile, favorites, settings, box art and saved games) for the
  next install, or **Delete** it.

Your games and BIOS files are never touched by either choice.

## Where things live on the card

| Path | What |
|---|---|
| `store/apps/pixelado-party` | the app on BananaOS |
| `store/tiles/Pixelado Party.sh` | the tile in Apps on BananaOS |
| `roms/nds`, `roms/gba` | Nintendo DS and Game Boy Advance games on BananaOS |
| `ROMS/NDS`, `ROMS/GBA` | Nintendo DS and Game Boy Advance games on muOS |
| `bios/` | your BIOS and firmware, only for DS Download Play |
