---
title: Choose a game
description: "Everyone picks from the shared library. Search it, filter it, sort it and see which games a room can play."
---

The library is the app's home. It has a tab per system: **All**, **NDS** and **GBA**. Each tab shows how many games it holds.

<figure class="shot-pair">
<figure class="shot shot--single"><img src="/assets/images/guide/0.2.0/library-en.png" alt="The library as covers, DS and GBA together, with Golden Sun focused" width="720" height="480" loading="lazy"><figcaption>Single screen</figcaption></figure>
<figure class="shot shot--dual"><img src="/assets/images/guide/0.2.0/library-en-dual.png" alt="The library as covers, DS and GBA together, with Golden Sun focused" width="640" height="960" loading="lazy"><figcaption>Dual screen (RG DS)</figcaption></figure>
</figure>

## Grid or list

<figure class="shot-pair">
<figure class="shot shot--single"><img src="/assets/images/guide/0.2.0/library-list-en.png" alt="The library as a list, with Golden Sun focused" width="720" height="480" loading="lazy"><figcaption>Single screen</figcaption></figure>
<figure class="shot shot--dual"><img src="/assets/images/guide/0.2.0/library-list-en-dual.png" alt="The library as a list, with Golden Sun focused" width="640" height="960" loading="lazy"><figcaption>Dual screen (RG DS)</figcaption></figure>
</figure>

Press the view button in the library to switch between:

- **Grid** shows the covers.
- **List** lines the titles up, with the system, the favorite heart and the players who picked each game. The badges of the focused game show in its detail strip.

## Search

<figure class="shot-pair">
<figure class="shot shot--single"><img src="/assets/images/guide/0.2.0/library-search-en.png" alt="The search keyboard with CHRONO typed" width="720" height="480" loading="lazy"><figcaption>Single screen</figcaption></figure>
<figure class="shot shot--dual"><img src="/assets/images/guide/0.2.0/library-search-en-dual.png" alt="The search keyboard with CHRONO typed" width="640" height="960" loading="lazy"><figcaption>Dual screen (RG DS)</figcaption></figure>
</figure>

Press **Search** to open the on-screen keyboard and type part of the name. The list shows only the games
that match. Recent searches stay in the list; **Clear history** removes them.

## Filters

<figure class="shot-pair">
<figure class="shot shot--single"><img src="/assets/images/guide/0.2.0/library-side-filter-on-en.png" alt="The library with the Multi-cartridge filter on" width="720" height="480" loading="lazy"><figcaption>Single screen</figcaption></figure>
<figure class="shot shot--dual"><img src="/assets/images/guide/0.2.0/library-side-filter-on-en-dual.png" alt="The library with the Multi-cartridge filter on" width="640" height="960" loading="lazy"><figcaption>Dual screen (RG DS)</figcaption></figure>
</figure>

Press **Filters** to narrow the list:

- **Only available**: hides the games this room cannot play.
- **Favorites**: only the games marked with a heart.
- **Multi-cartridge**: only the games that need a copy on each console.
- **DS Download Play**: only the games that play from a single copy.
- **Online**: only the DS games that Wiimmfi lists. See [Online labels](#online-labels).

**Only available** works in a room; the last three, with the NDS system chosen.

**Clear filters** returns to the full list.

## Sort

Press **Sort** and choose **Recent**, **A-Z** or **Favorites**.

## Turned-off systems

A system you turn off in **Settings > Emulation** leaves the Library and Home. Its games are kept on the card; turn the
system on again to see them. In a guest's room, the room fixes the system: the host's system stays available and the
other systems are greyed out. If that system is turned off on your console, the host's game shows as disabled with the
reason until you turn it on.

## Everyone picks their game

In a room, each console chooses its own copy of the game. The host's pick sets the system for the whole room:

1. Choose your game in the library. The room shows who is ready and who is still choosing.
2. When everyone is ready, the host chooses **Start** on the screen and presses **A**.

If somebody has not picked yet, the room tells you who the app is waiting for. Nobody is left out silently.

## Suggest a game

In a room, press **START** on a game and choose **Suggest to the room**. Everyone sees a notice with your name and the
game. It is only a suggestion: each console still picks its own.

## When the picks do not match

The host chooses the game. A guest can only get ready with a copy that plays it: the same game, a compatible version
(see [Different versions of the same game](/guide/nds/#different-versions-of-the-same-game)), or **DS Download Play**.
**Request** asks the host to send its copy when sharing is on; the guest can pick it once it arrives. Without a copy,
the guest's seat shows **No game**.

If a GBA link cable game finds a different GBA core on a console, the room shows **Different version: update
Pixelado Party**.

## Which mode

The badge on the game tells you what it supports:

- **Multi-card** (green): every console runs its own copy. This is the default and the smoothest option.
- **DS Download Play** (pink): one card, the others download the game from the host. Beta; see [Nintendo DS](/guide/nds/).
- **Wireless** (green): a GBA game that uses the Wireless Adapter. See [Game Boy Advance](/guide/gba/).
- **Link cable** (green, or amber while untested): a GBA game played over the link cable. See [Game Boy Advance](/guide/gba/).

## Online labels

A game with an **Online** label is one that Wiimmfi, the community service that Kaeru signs you in to, lists as playing online:

- **Light blue**: Wiimmfi admits it.
- **Orange**: it is in testing there.

A label says the game is listed, not that it works with Party: only Mario Kart DS has been tested with Party. The **Online** filter in the Filters list shows only these games.

## Games that do not appear

The library reads the ROM folders on the card. If a game is missing, check that the folder is right and that the file
ends in `.nds` or `.gba`; the library also accepts `.dsi` files as NDS, and `.zip` files with one game inside. A game
with no cover still appears, with its initials. To add a cover, see [Box art](/guide/covers/).
