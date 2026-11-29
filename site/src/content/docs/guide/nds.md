---
title: Nintendo DS
description: Multi-card and DS Download Play, what each one needs and which games work with them.
---

Pixelado Party plays Nintendo DS games on its own core, based on **BananaDS** and **melonDS**. Two ways to play
together are supported.

## DS Autodiscovery

Up to four consoles on the same Wi-Fi can play Multi-card together without a Party. Each one opens the same DS game and
goes into its multiplayer mode; with **DS Autodiscovery** on, they find each other on the local network and the game
shows the other players, as if the consoles were side by side. Each console needs its own copy in `roms/nds`.

It also works with **DS Download Play**: the host opens the game and the others choose DS Download Play; the consoles
find each other and download the game.

It is a local link between consoles on your own network: not online play, and it does not create a Party.

Turn it on or off in **Settings > DS Autodiscovery**. With it off, the game plays alone and no other player appears.
It is a Nintendo DS setting only: GBA link play starts from each game's own menu.

:::note[When to use a Party]
A Party adds the room, the shared library, each player's ping and changing games together. Use it when you want
those, not just a quick match.
:::

## Multi-card

Every console runs its own copy of the game, exactly as with real DS consoles. It is the default, the most
compatible and the smoothest mode:

1. Every player has the game in `roms/nds`.
2. From the Party room, or straight from the library, each console opens the same game.
3. The game's own multiplayer menu does the rest: most DS games look for other consoles on the local wireless link.

## DS Download Play (Beta)

Single-card multiplayer: the host runs the game and the others download a small copy over the link, with no second
cartridge.

It needs your own DS BIOS and firmware in the `bios` folder at the root of the card:

| File | Size |
|---|---|
| `bios7.bin` | 16 KB |
| `bios9.bin` | 4 KB |
| `firmware.bin` | 256 KB |

Pixelado Party does not include these files. Without them the option is hidden or refuses to start.

Download Play is in **beta**: not every game that offers it works yet. The usual flow is:

1. The host opens the game and reaches its Download Play menu.
2. The guests choose **DS Download Play** in the Party room.
3. The game appears on the guests as it would on a real DS, and they download it.

<img src="/assets/images/pixelado-party-readme-library-grid-640x480.png" alt="Games with their Multi-card and DS Download Play badges" width="640" height="980" loading="lazy">

## The badges

In the library, each game shows what it supports:

- **Multi-card**: every console needs its own copy.
- **DS Download Play**: one copy is enough; the others download it.

A game can carry both. Multi-card is still the safer choice for a long session.

## If a game does not connect

- Make sure every console runs the same game and the same region.
- In the game, open its wireless menu (usually **Multiplayer**, **Wireless** or **Download Play**) after the Party
  is already up.
- Give it a few seconds: DS games search for a link for a moment before giving up.
