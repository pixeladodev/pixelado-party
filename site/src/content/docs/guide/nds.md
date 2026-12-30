---
title: Nintendo DS
description: "Multi-card and DS Download Play, the screen layouts, the buttons and which games work with them."
---

Pixelado Party plays Nintendo DS games on its own core, based on **BananaDS** and **melonDS**. Two ways to play
together are supported.

## Multi-card

Every console runs its own copy of the game, as with real DS consoles. It is the default and the most compatible mode:

1. Every player has the game on their card.
2. From the room, or straight from the library, each console opens the same game.
3. The game's own multiplayer menu does the rest.

## DS Download Play (Beta)

Single-card multiplayer: the host runs the game and the others download a small copy over the link, with no second
cartridge.

It needs your own DS BIOS and firmware in the `bios` folder at the root of the card:

| File | Size |
|---|---|
| `bios7.bin` | 16 KB |
| `bios9.bin` | 4 KB |
| `firmware.bin` | 256 KB |

Pixelado Party does not include these files. Without them the option is hidden or refuses to start. Download Play is in
**beta**: not every game that offers it works yet.

## DS language

**Settings > Emulation > NDS > DS language** chooses the language the DS game shows. **Same as Pixelado Party** follows the
app's language. **Same as BananaOS** or **Same as muOS** follows the console, and **Same as BananaDS** (BananaOS only)
follows the emulator. The other entries fix one of the DS languages. A change applies the next time you start a DS game.

<figure class="shot-pair">
<figure class="shot shot--single"><img src="/assets/images/guide/0.2.0/ds-language-en.png" alt="The DS language list, with Same as BananaOS selected" width="720" height="480" loading="lazy"><figcaption>Single screen</figcaption></figure>
<figure class="shot shot--dual"><img src="/assets/images/guide/0.2.0/ds-language-en-dual.png" alt="The DS language list on two screens, with Same as BananaOS selected" width="640" height="960" loading="lazy"><figcaption>Dual screen (RG DS)</figcaption></figure>
</figure>

<div class="only-single">

## Screens

<img src="/assets/images/guide/0.2.0/emulators-nds-pantallas-en.png" alt="The Screens choice: single screen, stacked, side by side and picture in picture, with side by side selected" width="720" height="480" style="display:block;margin:1rem auto;max-width:100%;height:auto" loading="lazy">

On single-screen consoles, **Settings > Emulation > NDS > Screens** chooses how the two screens are shown:

- **Single screen**: one screen at a time.
- **Stacked**: one screen above the other.
- **Side by side**: both screens next to each other.
- **PiP** (picture in picture): one screen small in a corner of the other.

While you play, hold the **Swap screens** button and use the D-pad to move the small screen or resize the split.

**3D** can run at 1x or 2x. 2x is sharper and asks more of the console. On muOS it comes in **Automatic**: 2x alone with no link, and 1x in a room, during DS Download Play and while Autodiscovery is linked to another console.

## The HUD

**Settings > Emulation > NDS** has a **HUD** row: it turns on the performance data over the game, the same as the HUD in the in-game menu. It replaces the FPS counter of 0.1.2.

## Buttons

<figure class="shot-pair">
<figure class="shot shot--single"><img src="/assets/images/guide/0.2.0/emulators-nds-swap-en.png" alt="The NDS emulation settings, with Swap screens on L2" width="720" height="480" loading="lazy"><figcaption>Single screen</figcaption></figure>
<figure class="shot shot--dual"><img src="/assets/images/guide/0.2.0/emulators-nds-swap-en-dual.png" alt="The NDS emulation settings, with Swap screens on L2" width="640" height="960" loading="lazy"><figcaption>Dual screen (RG DS)</figcaption></figure>
</figure>

In **Settings > Emulation > NDS**, the DS actions can sit on buttons you choose:

- **Swap screens**: swaps the top and bottom screens.
- **Blow into mic**: blows into the microphone while the button is held.
- **Fast-forward**: turns fast-forward on or off. Not in a room.
- **Touch** and **Stylus toggle** (muOS only): the touch controls of a handheld without a touch screen. On BananaOS
  they do not appear, because the console already has one, and the stick stays free for the game.
- **Cycle screens** (muOS only): cycles through the screen layouts.

## The badges

In the library, each game shows what it supports:

- **Multi-card**: every console needs its own copy.
- **DS Download Play**: one copy is enough; the others download it.

A game can carry both. Multi-card is still the safer choice for a long session.

## Different versions of the same game

A room can hold different versions of the same family. The app takes the rule from a compatibility table, and not every combination is tested on a console:

- Diamond, Pearl and Platinum share all their multiplayer, and so do HeartGold and SoulSilver, so each family mixes freely within itself.
- Between the two families, only the Union Room and the Colosseum work.
- Black with White, and Black 2 with White 2, share their multiplayer. Black/White mixed with Black 2/White 2 leaves only the Union Room, the Colosseum and the Nexo (Entralink).
- The fourth and fifth generations do not mix.

A copy the table refuses still joins the room, but it cannot play that game.

<figure class="shot-pair">
<figure class="shot shot--single"><img src="/assets/images/guide/0.2.0/room-compat-en.png" alt="The host's screen: Bomberman Land Touch! 2 chosen, with its box art, and two guests ready, one of them on Bomberman" width="720" height="480" loading="lazy"><figcaption>Single screen</figcaption></figure>
<figure class="shot shot--dual"><img src="/assets/images/guide/0.2.0/room-compat-en-dual.png" alt="Same room on two screens, from a guest on Bomberman: Bomberman Land Touch! 2 chosen, and the guest's own copy under Your choice" width="640" height="960" loading="lazy"><figcaption>Dual screen (RG DS)</figcaption></figure>
</figure>

It is not only Pokémon: here the host plays Bomberman Land Touch! 2 and a guest joins with Bomberman.

## If a game does not connect

- Make sure every console runs the same game or a compatible version ([different versions](/guide/nds/#different-versions-of-the-same-game)).
- In the game, open its wireless menu (usually **Multiplayer**, **Wireless** or **Download Play**) after the room
  is already up.
- Give it a few seconds: DS games search for a link for a moment before giving up.

## DS Autodiscovery

</div>

## 3D resolution

<figure class="shot-pair">
<figure class="shot shot--single"><img src="/assets/images/guide/0.2.0/settings-emulation-en.png" alt="NDS emulation settings with DS Autodiscovery on and the 3D resolution at 2x" width="720" height="480" loading="lazy"><figcaption>Single screen</figcaption></figure>
<figure class="shot shot--dual"><img src="/assets/images/guide/0.2.0/settings-emulation-en-dual.png" alt="NDS emulation settings with DS Autodiscovery on and the 3D resolution at 2x" width="640" height="960" loading="lazy"><figcaption>Dual screen (RG DS)</figcaption></figure>
</figure>

An extra for quick games: up to four consoles on the same Wi-Fi can play Multi-card without a room. With **DS Autodiscovery** on, they
find each other on the local network. Each console needs its own copy of the game.

1. Every console opens the same game, in any order.
2. Everyone enters the game's multiplayer mode.
3. They find each other; the consoles agree which one is the host.

If you do not find each other, close the game on every console and try again.

Turn it on or off in **Settings > Emulation > NDS**. It is a local link between consoles on your own network: not online
play, and it does not create a room.

For play over the internet, without a room, see [Play online](/guide/online/).
