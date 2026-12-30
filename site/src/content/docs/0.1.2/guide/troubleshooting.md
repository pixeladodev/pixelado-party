---
title: Problems and FAQ
description: High ping, consoles that suspend, missing games and Parties that do not appear.
---

## The ping is high or the game stutters

Ping is measured between consoles, so it includes your Wi-Fi. A few things help, in this order:

1. Put the consoles closer to the router, and away from microwaves, TVs and metal.
2. Use the 5 GHz band if your router has one. On a busy 2.4 GHz network, everything suffers.
3. Try [Direct Link](/0.1.2/guide/direct-link/): it takes the router out of the picture.
4. Restart both consoles. A long session with many joins and leaves can leave the link tired.

On rare occasions a connection becomes unstable on its own, with pings of 200–400 ms. We are still working out
how to reproduce and fix it; restarting both consoles is the workaround.

## The console suspends in the middle of a game

BananaOS suspends a handheld after about ten minutes without local activity. If you leave a console on a table
while the others play, it may go to sleep. Touch a button now and then, or keep it plugged in and awake with the
lid open.

## A game does not appear in the library

- Check the folder: `roms/nds` for Nintendo DS, `roms/gba` for Game Boy Advance.
- Check the extension: `.nds` and `.gba`.
- A game with a strange name still works; a game with no cover shows a placeholder.

## DS Download Play does not start

- It needs your own `bios7.bin`, `bios9.bin` and `firmware.bin` in the `bios` folder at the root of the card.
- It is in beta: not every game that offers Download Play works yet.
- Some games show the option only after you pass the title screen or load a save. Open the game first, then
  Download Play on the guests.

## The Party does not appear on the other console

- Both consoles must be on the same Wi-Fi. A guest network that isolates clients will not work.
- Turn off any VPN on the router.
- If the host's Party is closed to new players, ask them to open it again.
- Check the app version: a Party from another version refuses to connect. Update both consoles.

## The update fails

Updates download from GitHub, so the console needs internet at that moment. If the link is up (Direct Link), the
consoles have no internet: disconnect first. If it still fails, download the installer again and run it; the
update and the installer do the same thing.

## Does it run on Android?

Not yet. An Android app is coming very soon: a separate app for phones, with its own download when it is ready. Nothing
to install today.

## Where to report

Open an [issue](https://github.com/pixeladodev/pixelado-party/issues) with what you were doing, the consoles, and
the exact message if there is one. Screenshots help.
