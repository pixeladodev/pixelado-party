# Pixelado Party

<p align="center">
  <img src="assets/brand/logo.png" width="160" height="144" alt="Pixelado Party logo: a pixel gamepad for two under confetti, half blue and half yellow, orange and pink"><br>
  <b>Play together on your handhelds: local wireless multiplayer, DS Download Play and your library, in one app.</b>
</p>

<p align="center">
  <a href="https://party.pixelado.dev"><b>Website, guide and downloads → party.pixelado.dev</b></a><br>
  <sub>Install steps · Requirements · FAQ · Full tour</sub>
</p>

<p align="center">
  <a href="https://github.com/pixeladodev/pixelado-party/releases/download/v0.2.0/Install-Pixelado-Party-BananaOS.sh">BananaOS installer</a> ·
  <a href="https://github.com/pixeladodev/pixelado-party/releases/download/v0.2.0/pixelado-party-0.2.0-muOS.muxapp">muOS .muxapp</a> ·
  <a href="https://github.com/pixeladodev/pixelado-party/releases/tag/v0.2.0">0.2.0 release</a> ·
  <a href="https://ko-fi.com/pixeladodev">Ko-fi</a>
</p>

Pixelado Party turns two or more handhelds on the same Wi-Fi into a party: one console hosts, the others join, and
the games see each other as real consoles do. There are rooms of up to four, a library with covers or a list,
favorites, recents, play time and saves, and an in-game menu.

It plays Nintendo DS and Game Boy Advance games on its own cores, made for multiplayer and based on **BananaDS** and
**melonDS** (DS) and **gpSP** (GBA) ([pixelado-cores](https://github.com/pixeladodev/pixelado-cores), GPLv3,
separate programs that come in the package). It runs on **BananaOS** (Anbernic **RG DS** and **RG DS Plus**) and on
**muOS** (Anbernic **RG34XXSP** and **RG40XXH**). Android is coming very soon and is not in 0.2.0.

## Tour

The full tour, screen by screen, and the guide are at **[party.pixelado.dev](https://party.pixelado.dev)**.

### BananaOS · two screens

<table>
  <tr>
    <td align="center" width="33%">
      <img src="assets/images/guide/0.2.0/room-net-own-en-dual.png" width="220" alt="A Party on its own network on two screens, with the yellow Own network chip and Advance Wars: Days of Ruin chosen"><br>
      <sub><b>Party on its own network</b></sub>
    </td>
    <td align="center" width="33%">
      <img src="assets/images/guide/0.2.0/library-en-dual.png" width="220" alt="The library on two screens, with Advance Wars focused, its Link cable badge and its box art on the top screen"><br>
      <sub><b>The library</b></sub>
    </td>
    <td align="center" width="33%">
      <img src="assets/images/guide/0.2.0/game-menu-party-en-dual.png" width="220" alt="The in-game menu on two screens, with resume, volume, brightness, HUD and NDS emulation"><br>
      <sub><b>In-game menu</b></sub>
    </td>
  </tr>
</table>

### muOS · one screen

<table>
  <tr>
    <td align="center" width="50%">
      <img src="assets/images/guide/0.2.0/room-net-own-en.png" width="380" alt="A Party on its own network on a single screen, with the yellow Own network chip and Advance Wars: Days of Ruin chosen"><br>
      <sub><b>Party on its own network</b></sub>
    </td>
    <td align="center" width="50%">
      <img src="assets/images/guide/0.2.0/library-party-en.png" width="380" alt="The library on a single screen, with Jump Ultimate Stars focused"><br>
      <sub><b>The library</b></sub>
    </td>
  </tr>
</table>

## What it does

- 🎉 **The Party** — host or join on the same Wi-Fi, up to four consoles, each with its own character and the ping to
  each player. The room can move to its own network, with no router, and stays together from one game to the next.
- 🎮 **Play together** — DS Multi-card, DS Download Play (beta, needs your own DS BIOS and firmware), GBA link play,
  and DS online modes through Wiimmfi. The guide covers what is tested and what can still fail to link.
- 📚 **Library** — one catalog per system, grid or list, favorites, recents, play time, saves, box art and badges
  for Multi-card and DS Download Play games.
- 🔁 **In the app** — English or Spanish, menu sounds, and updates from inside the app.

## Install

Runs on **BananaOS** (RG DS, RG DS Plus) and **muOS** (RG34XXSP, RG40XXH). Bring your own games: put them in
`roms/nds` and `roms/gba` on BananaOS, or `ROMS/NDS` and `ROMS/GBA` on muOS. Step-by-step install, requirements and
troubleshooting are on the website: **[party.pixelado.dev](https://party.pixelado.dev)**.

## Feedback and credits

Found a bug or have an idea? Open an [issue](https://github.com/pixeladodev/pixelado-party/issues). This repository
holds the releases and this page; the app's source code is not public.

The DS core is based on **BananaDS** (SuperDrastic) and **melonDS** (GPLv3); the GBA core on **gpSP** (GPLv2+), whose
real-time link cable is Ninoh-FOX's work (gpSP PR 292). The multi-card list comes from
[GameTDB](https://www.gametdb.com). Typefaces: Pixelify Sans and Geist Pixel (OFL). Icons: pixelarticons (MIT). Full
credits are in [NOTICE](NOTICE).

**Pixelado Dev** — built with AI-assisted development and tested on real hardware. The app is free and closed source
under the [EULA](EULA.md). The website (`site/` and `assets/`) is public to read, not free to reuse: all rights
reserved, see [site/LICENSE](site/LICENSE).
