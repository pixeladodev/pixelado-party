# Pixelado Party

<p align="center">
  <img src="assets/brand/logo.png" width="160" height="144" alt="Pixelado Party logo: a pixel gamepad for two under confetti, half blue and half yellow, orange and pink"><br>
  <b>Play together on your handhelds: local wireless multiplayer, DS Download Play and your library, in one app.</b>
</p>

<p align="center">
  <a href="https://party.pixelado.dev"><b>Website and guide</b></a> ·
  <a href="https://github.com/pixeladodev/pixelado-party/releases/download/v0.2.0/Install-Pixelado-Party-BananaOS.sh"><b>Download the installer</b></a> ·
  <a href="https://github.com/pixeladodev/pixelado-party/releases/tag/v0.2.0">0.2.0 release</a> ·
  <a href="https://ko-fi.com/pixeladodev">Support on Ko-fi</a>
</p>

Pixelado Party turns two or more handhelds on the same Wi-Fi into a party: one console hosts, the others join, and
the games see each other as real consoles do. The library is the app's home: covers or a list, favorites, recents,
play time and saves.

The website and the guide live at **[party.pixelado.dev](https://party.pixelado.dev)**: how to install it, how to
play together and what each version brings.

Today it plays Nintendo DS and Game Boy Advance games on its cores, made for multiplayer and based on **BananaDS** and
**melonDS** (DS) and **gpSP** (GBA)
([pixelado-cores](https://github.com/pixeladodev/pixelado-cores), GPLv3, separate programs that come
in the package). It runs on **BananaOS** (Anbernic **RG DS** and **RG DS Plus**) and on **muOS**
(Anbernic **RG34XXSP** and **RG40XXH**). Android is coming very soon and is not in 0.2.0.

## Tour

You open Pixelado Party and the first decision is the Party. This console can host one, or it can join a Party that is already on the same Wi-Fi.

Hosting opens the Party: you are P1, and friends on the network see it. A guest looks, picks a Party and lands in the room, as P2 to P4, each with their own character and colour, and the ping to each player. The library is right there, one catalog per system (L2 and R2 switch between them): covers when you want the shelf, a list when you want the titles lined up, with the Party on the top screen while you choose what to play. Your nickname, colour and character are one screen away. English or Spanish.

<table>
  <tr>
    <td align="center" width="25%">
      <img src="assets/images/pixelado-party-readme-choose-640x480.png" alt="Host or join the Party"><br>
      <sub><b>Host or join</b></sub>
    </td>
    <td align="center" width="25%">
      <img src="assets/images/pixelado-party-readme-join-640x480.png" alt="Parties on your network"><br>
      <sub><b>Find a Party</b></sub>
    </td>
    <td align="center" width="25%">
      <img src="assets/images/pixelado-party-readme-room-host-640x480.png" alt="Your Party, with P1 to P4 and their characters"><br>
      <sub><b>Your Party</b></sub>
    </td>
    <td align="center" width="25%">
      <img src="assets/images/pixelado-party-readme-room-guest-640x480.png" alt="A guest in the Party"><br>
      <sub><b>Joined</b></sub>
    </td>
  </tr>
  <tr>
    <td align="center" width="25%">
      <img src="assets/images/pixelado-party-readme-library-grid-640x480.png" alt="Library as covers, with the Party on top"><br>
      <sub><b>The library</b></sub>
    </td>
    <td align="center" width="25%">
      <img src="assets/images/pixelado-party-readme-library-list-640x480.png" alt="Library as a list"><br>
      <sub><b>As a list</b></sub>
    </td>
    <td align="center" width="25%">
      <img src="assets/images/pixelado-party-readme-keyboard-640x480.png" alt="Profile name with the on-screen keyboard"><br>
      <sub><b>Your profile</b></sub>
    </td>
    <td align="center" width="25%">
      <img src="assets/images/pixelado-party-readme-settings-640x480.png" alt="Settings"><br>
      <sub><b>Settings</b></sub>
    </td>
  </tr>
</table>

## At a glance

- 🎉 **The Party** — host or join from the app; up to four consoles, each with its own character and the ping to
  each player, in colour. The Party stays together from one game to the next.
- 🎮 **Multi-card** — every console runs its own copy of the game, as on real DS consoles: the smoothest way to
  play together.
- 📡 **DS Download Play (Beta)** — single-card multiplayer: the others download the game from the host, with no
  second copy. Several games only offer this mode. It needs your own DS BIOS and firmware (see Requirements).
- 👾 **GBA** — Game Boy Advance games too, alone or in a room. Any GBA game can be picked in a room and tried
  over the real-time link cable, including the Wireless Adapter games (Pokémon FireRed, LeafGreen and Emerald:
  the Union Room; Ruby and Sapphire) and Advance Wars; some games can still be slow or fail to link.
- 📚 **Library** — one catalog per system, grid or list, favorites, recents, play time, saves, covers, and badges
  for **Multi-card** and **DS Download Play** games.
- 🔗 **[Direct Link](https://github.com/pixeladodev/direct-link)** — a direct link between the consoles with no
  router: a better experience at home, and play away from home too.
- 🔁 **It holds on** — a console that drops off the network finds its Party again.
- 🔊 Menu sounds and touch-friendly rails, in **English** or **Spanish**. 🔄 Updates from inside the app.

## Known issues

- On very rare occasions a connection becomes very unstable, with pings of 200–400 ms. We are still working out
  how to reproduce and fix it; restarting both consoles helps.

## Requirements

- A handheld running **BananaOS** (RG DS or RG DS Plus) or **muOS** (RG34XXSP or RG40XXH).
- Your games in **roms/nds** (and **roms/gba**) on the card; on muOS, in **ROMS/NDS** (and **ROMS/GBA**).
- **Optional, for DS Download Play:** your own DS BIOS and firmware in the **bios** folder at the root of the
  card: `bios7.bin` (16 KB), `bios9.bin` (4 KB), `firmware.bin` (256 KB). Pixelado Party doesn't include them.

## Get it on your card

**Option A — one installer file:** copy
**[Install-Pixelado-Party-BananaOS.sh](https://github.com/pixeladodev/pixelado-party/releases/download/v0.2.0/Install-Pixelado-Party-BananaOS.sh)** from the release into **store/tiles**
on the shared **banana** folder, leave **Apps** and open it again, and run it.

**Option B — the zip:** from the [0.2.0 release](https://github.com/pixeladodev/pixelado-party/releases/tag/v0.2.0), unpack [`pixelado-party-0.2.0.zip`](https://github.com/pixeladodev/pixelado-party/releases/download/v0.2.0/pixelado-party-0.2.0.zip), copy
**pixelado-party** into **store/apps** and **Pixelado Party.sh** into **store/tiles**, then leave **Apps** and open
it again.

**On muOS:** copy **[pixelado-party-0.2.0-muOS.muxapp](https://github.com/pixeladodev/pixelado-party/releases/download/v0.2.0/pixelado-party-0.2.0-muOS.muxapp)** into **ARCHIVE** on the SD card and install it from
**Archive Manager**.

More steps in `INSTALL.txt`, inside the zip.

Updates come from inside the app (Settings > Updates). To remove it: open Settings from Home (the sliders icon, then **A**)
and choose **Uninstall**.

## Feedback

Found a bug or have an idea? Open an [issue](https://github.com/pixeladodev/pixelado-party/issues). This repository
holds the releases and this page; the app's source code is not public.

## Credits

The DS core is based on **BananaDS** (SuperDrastic) and **melonDS** (GPLv3); the GBA core on **gpSP** (GPLv2+), whose
real-time link cable is Ninoh-FOX's work (gpSP PR 292). The look is Pixelado's design system, built on a renderer ported from **BananaOS** (MIT). The multi-card list comes from [GameTDB](https://www.gametdb.com). Typefaces: Pixelify Sans and Geist Pixel (OFL). Icons: pixelarticons (MIT).

**Pixelado Dev** — built with AI-assisted development and tested on real hardware. The app is free and closed
source: it is licensed to you under the [EULA](EULA.md); [NOTICE](NOTICE) lists the credits, the trademarks and the
permission to redistribute the unmodified official releases.

The website (`site/` and `assets/`) is public to read, not free to reuse: all rights reserved, see [site/LICENSE](site/LICENSE).

## Support

<a href="https://ko-fi.com/pixeladodev"><img src="assets/images/support-kofi.png" width="800" alt="Pixelado Dev: pixel-art apps that let handhelds play together. Support me on Ko-fi."></a>
