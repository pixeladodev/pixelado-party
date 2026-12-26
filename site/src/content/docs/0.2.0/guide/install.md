---
title: Install and update
description: "Put the Pixelado Party 0.2.0 beta on BananaOS or muOS, keep it up to date and remove it when you need the space."
---

Pixelado Party is a program for **BananaOS**, on the Anbernic **RG DS** and **RG DS Plus**, and for **muOS**, on the
Anbernic **RG34XXSP** and **RG40XXH**. It is one app: the emulator cores come inside it, so there is nothing else to install.

This is the **0.2.0 beta**. It installs next to the stable Pixelado Party as **Pixelado Party 0.2.0 Beta**, with its own
settings, and the stable app is not touched.

## What you need

- A handheld running BananaOS or muOS.
- Your games in `roms/nds` and `roms/gba` on BananaOS, or in `ROMS/NDS` and `ROMS/GBA` on muOS.
- For **DS Download Play** only: your own DS BIOS and firmware in `bios/` at the root of the card.

## BananaOS: install with the installer

1. Copy **Install-Pixelado-Party-Beta-BananaOS.sh** into `store/tiles` on the shared **banana** folder. From a computer on the
   same network, that folder is the one BananaOS shares.
2. Reboot the console once.
3. Open **Apps** and run the installer tile.

## muOS: install the .muxapp

1. Copy the **pixelado-party-0.2.0-beta.3-muOS.muxapp** file into **ARCHIVE** on the SD card.
2. Open **Archive Manager** on the console and install it.
3. Open the app from the Apps shelf.

No games, BIOS or firmware are included in either package.

## Update

<figure class="shot-pair">
<figure class="shot shot--single"><img src="/assets/images/guide/0.2.0/settings-main-en.png" alt="Settings, with the Updates row marked Not available" width="720" height="480" loading="lazy"><figcaption>Single screen</figcaption></figure>
<figure class="shot shot--dual"><img src="/assets/images/guide/0.2.0/settings-main-en-dual.png" alt="Settings, with the Updates row marked Not available" width="640" height="960" loading="lazy"><figcaption>Dual screen (RG DS)</figcaption></figure>
</figure>

In this beta the **Updates** row in Settings shows **Not available** on every console, so the app does not update
itself. To move to a newer release, install the new package over the one you have:

- **On muOS**, copy the new **.muxapp** into **ARCHIVE** and install it again with **Archive Manager**, or from the **Store**.
- **On BananaOS**, run the installer of the new version again, or update it from the **Store**.

Updating keeps your data. Your profile, settings, box art and saved games live in the `userdata` folder inside the app,
and no package replaces it.

To open Settings, choose the settings button on the Home screen (the sliders icon) and press **A**.

## Uninstall

<figure class="shot-pair">
<figure class="shot shot--single"><img src="/assets/images/guide/0.2.0/settings-uninstall-saves-en.png" alt="The uninstall question on muOS: Keep or Delete" width="720" height="480" loading="lazy"><figcaption>Single screen</figcaption></figure>
<figure class="shot shot--dual"><img src="/assets/images/guide/0.2.0/settings-uninstall-saves-en-dual.png" alt="The uninstall question on muOS: Keep or Delete" width="640" height="960" loading="lazy"><figcaption>Dual screen (RG DS)</figcaption></figure>
</figure>

Open Settings from the Home screen (the sliders icon, then **A**) and choose **Uninstall**. A confirmation opens before anything is removed.

- **On BananaOS** the app is removed and your saved games are kept. The app does not ask. In the **Store**, **Remove**
  keeps your data too, and installing the app again brings it back.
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
