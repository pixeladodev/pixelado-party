---
title: Problems and FAQ
description: "High ping, consoles that suspend, missing games, rooms that do not appear and autodiscovery."
---

## The ping is high or the game stutters

Ping is measured between consoles, so it includes your Wi-Fi. A few things help, in this order:

1. Put the consoles closer to the router, and away from microwaves, TVs and metal.
2. Use the 5 GHz band if your router has one. On a busy 2.4 GHz network, everything suffers.
3. Move the room to [its own network](/guide/party/#the-rooms-own-network): the consoles connect to each other, without the router.
4. Restart the consoles.
5. Between two consoles on BananaOS, you can also try [Direct Link](/guide/direct-link/), a separate app.

## The console suspends in the middle of a game

While a game is open, Party keeps the console from going idle on muOS and tells BananaOS a game is running, so it
should not suspend from inactivity. If it still does, check the system's sleep settings or keep it plugged in; do not
press buttons in a game just to keep it awake.

## A game does not appear in the library

- Check the folder: `roms/nds` or `roms/gba` on BananaOS, `ROMS/NDS` or `ROMS/GBA` on muOS.
- Check the extension: `.nds` or `.gba`. A `.dsi` file counts as NDS, and a `.zip` with one game inside also appears.
- Check that its system is turned on in **Settings > Emulation**.

## DS Download Play does not start

- It needs your own `bios7.bin`, `bios9.bin` and `firmware.bin` in the `bios` folder at the root of the card.
- It is in beta: not every game that offers Download Play works yet.
- Some games show the option only after you pass the title screen or load a save.

## Autodiscovery does not find the other consoles

- Every console has the setting on: **DS Autodiscovery** in **Settings > Emulation > NDS**, or **GBA Autodiscovery**
  in **Settings > Emulation > GBA**.
- All consoles are on the same Wi-Fi.
- All have the same game (for GBA, the same game or a compatible family).
- None is in a room.

Open the game and enter its multiplayer mode. See [DS Autodiscovery](/guide/nds/#ds-autodiscovery) and
[GBA Autodiscovery](/guide/gba/#gba-autodiscovery).

## The room does not appear on the other console

<figure class="shot-pair">
<figure class="shot shot--single"><img src="/assets/images/guide/0.2.0/join-own-off-en.png" alt="Join: the rooms on the Wi-Fi and the Own networks chip set to No" width="720" height="480" loading="lazy"><figcaption>Single screen</figcaption></figure>
<figure class="shot shot--dual"><img src="/assets/images/guide/0.2.0/join-own-off-en-dual.png" alt="Join on two screens, with the Own networks chip set to No" width="640" height="960" loading="lazy"><figcaption>Dual screen (RG DS)</figcaption></figure>
</figure>

- Both consoles must be on the same Wi-Fi to find each other. A guest network that
  isolates clients will not work.
- If the room is on its **own network**, turn on **Own networks** in Join, or ask the host to go back to Wi-Fi.
- Turn off any VPN on the router.
- Update both consoles if one has an older Pixelado Party: a room with more than four seats or a newer room protocol
  refuses the old connection, and a GBA link cable game needs the same GBA core on every console.

## My friend does not appear over the internet

- Check that both consoles have Wi-Fi with internet. The room's own network has no internet.
- Compare the 12-digit friend code on each console, digit by digit. One different digit and you will never find each
  other. Register the code again if it changed.
- Both players must connect for the friend to be confirmed.
- Add each other as friends: that is the way we have tested. Regional and Worldwide, in Mario Kart DS, are unchecked. See [Play online](/guide/online/).

## Mario Kart DS disconnects me after 30 seconds

It is a rule of the game: a console that goes 30 seconds without a touch is disconnected. See
[Play online](/guide/online/).

## Does it run on Android?

Not yet. An Android app is coming very soon: a separate app, with its own download when it is ready.
Nothing to install today.

## Where to report

Open an [issue](https://github.com/pixeladodev/pixelado-party/issues) with what you were doing, the consoles, and the
exact message if there is one. Screenshots help.
