---
title: Parties of up to 8 (Experimental)
description: Pixelado Party still opens Parties of 2 to 4 by default. A host can opt in to Parties of up to 8, marked Experimental, for 5 to 8 consoles; the game sets the real limit.
---

A Party is still **2 to 4 consoles** by default. A host can turn on **Parties up to 8**, an Experimental option, to
open a Party of 5 to 8 consoles.

It is the same Party with more seats: the same Wi-Fi, the same code, the same library, the same ping. What changes
is the room: a **2×4 grid**, **n/8** in the header, and a real limit set by the game you pick.

## Turn it on in Settings

On the console that will host, open **Settings** (**F**):

1. Set **Party type** to **New**. The Classic Party stays at 2 to 4.
2. Set **Parties up to 8** to **On**. It is off by default and carries an Experimental label.

If **Parties up to 8** is greyed out, **Party type** is **Classic**. Switch it to **New** first.

<img src="/assets/images/guide/pixelado-party-experimental-settings-640x980.png" alt="Settings with Parties up to 8 set to On and Party type set to New" width="640" height="980" loading="lazy">

The opt-in only affects hosting. It applies to the next Party you open, not to one that is already open.

## Host a Party of 5 to 8

1. With the setting on, choose **Host**.
2. Pick how many consoles the Party takes: **5** to **8**. The selector offers 2 to 8; 2 to 4 work as always.
3. Share the Party [as usual](/guide/party/). If **Party code** is on, guests type the 4-digit code.

The Party is a ceiling, not a promise: it sets how many consoles fit in the room, and the game you pick sets how
many actually play.

<img src="/assets/images/guide/pixelado-party-experimental-slots-640x980.png" alt="The Party size screen with 2 to 8 and 8 selected" width="640" height="980" loading="lazy">

With it on, the host chooses 5 to 8. The selector still offers 2 to 4 for a smaller Party.

<img src="/assets/images/guide/pixelado-party-experimental-room-host-640x980.png" alt="The host's room with eight seats in a 2×4 grid and the count n/8 in the header" width="640" height="980" loading="lazy">

The host's room: the seats in a 2×4 grid, **n/8** in the header and every player with their ping.

## Join a Party of 5 to 8

Guests need no setting. **Parties up to 8** is only for hosting.

1. Choose **Join**. The list shows each Party's seats, like **1/8** or **3/8**. A **1/4** Party is a normal one.
2. Pick the Party and join.
3. Your room adapts: the players sit in a **2×4 grid**, the header counts **n/8**, and the empty seats read like
   **P5 · Free**.

<img src="/assets/images/guide/pixelado-party-experimental-room-list-640x980.png" alt="The Party list with one Party at 1/8 and another at 3/8, next to normal 1/4 Parties" width="640" height="980" loading="lazy">

The list shows the seats before joining.

Your own setting stays as it was. Outside that Party, nothing changes.

<img src="/assets/images/guide/pixelado-party-experimental-room-guest-640x980.png" alt="A guest inside a Party with 5 of 8 seats taken, the setting off and the players in a 2×4 grid" width="640" height="980" loading="lazy">

A guest with the setting off: the room adapts inside, and their setting does not change.

## How many can play

The Party has seats; the game has a real limit. The room shows it as **MAX n** when it is lower than the Party.

| System and mode | Real limit | Where it comes from |
|---|---|---|
| Nintendo DS · Multi-card | 8 at most | The system's ceiling. The game's own lobby can take fewer. |
| Nintendo DS · [DS Download Play](/guide/nds/) | The game's number (Bomberman DS: 8) | Read from the game's data. |
| Game Boy Advance · link | 4 | GBA link play is built for four consoles. |
| A game with no player count | 4 | With no reliable number, the app does not promise more. |

**MAX 4** is the game's number, not the Party's. In a Party of 4 with a 4-player game, there is no badge: nothing
is being limited.

## When there are more ready than seats

If more players are ready than the game takes, **Start** waits. The top screen says how many are ready and what
the game takes:

> This game is for 4 and 6 are ready. Pick another game (B) or ask someone to leave the Party (X).

It is a guardrail, not an error. Nobody is removed. Two ways out:

- **B** returns to the library; pick a game that takes everyone.
- **X** leaves the Party (if the host leaves, the Party closes for everyone). The guest who leaves can join
  another Party later.

Once the ready count fits the game, **Start** works again.

The guest sees the same warning from their side: "The host is picking another game: this one is for 4." They do
nothing.

<img src="/assets/images/guide/pixelado-party-experimental-block-640x980.png" alt="A Party of six with a four-player game: MAX 4, six ready and Start dimmed" width="640" height="980" loading="lazy">

More ready than the game takes: Start waits and nobody is removed.

## What stays the same

- **2 to 4 is still the default.** With the setting off, the selector offers 2 to 4 and the room looks as it
  always did.
- The code, the ping colours, **Kick**, **Close to new players** and reconnecting work the same.
- Every console keeps its own game, character and colour.
- A guest with an older version cannot join a Party of 5 to 8: the app asks them to update instead of cutting the
  roster. Parties of 2 to 4 still accept them.
- DS Autodiscovery and Direct Link are not part of this: they keep their own limits.

<img src="/assets/images/guide/pixelado-party-experimental-library-640x980.png" alt="The library with the Party band on top: eight characters and the player count" width="640" height="980" loading="lazy">

The shared library works as always, with the Party band on top.

:::note[Experimental]
Parties of 5 to 8 are still Experimental: we have not played a full Party of 8 from end to end. For a session that
matters, 2 to 4 is the safe choice; if something goes wrong, open an
[issue](https://github.com/pixeladodev/pixelado-party/issues) with the number of consoles and the game.
:::

## Questions

### Why can't I press Start?

More players are ready than the game takes. Check **MAX n** on the top screen, then press **B** for another game
or ask someone to leave with **X**. It is not an error, and the app removes nobody.

### Why is GBA only 4?

GBA link play is built for four consoles. The 8 seats are for Nintendo DS games. In a Party of 5 to 8, a GBA game
shows **MAX 4**.

### What happens to my normal Party?

Nothing. A Party of 2 to 4 is still the default, and the setting only affects Parties you host with it on. Your
guests do not need it, and joining a Party of 5 to 8 does not change your setting.

### Why is the setting greyed out?

**Party type** is **Classic**. Classic Parties stay at 2 to 4; switch **Party type** to **New**.
