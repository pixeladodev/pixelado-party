---
title: Play online
description: "Playing DS games over the internet with the Nintendo Wi-Fi Connection mode, with no room."
---

Some DS games have a Wi-Fi mode that plays over the internet: the Nintendo Wi-Fi Connection. You do not need a room for
it. Open the game from the library and enter its Wi-Fi mode.

<figure class="shot-pair">
<figure class="shot shot--single"><img src="/assets/images/guide/0.2.0/library-online-en.png" alt="DS games with an online mode in the library; Mario Kart DS has the Online tag" width="720" height="480" loading="lazy"><figcaption>Single screen</figcaption></figure>
<figure class="shot shot--dual"><img src="/assets/images/guide/0.2.0/library-online-en-dual.png" alt="DS games with an online mode in the library; Mario Kart DS has the Online tag" width="640" height="960" loading="lazy"><figcaption>Dual screen (RG DS)</figcaption></figure>
</figure>

## What you need

- Wi-Fi with internet. The room's own network does not reach the internet, so it does not work for this.
- A DS game that has that mode. Not every game that had Wi-Fi works today: check the list of supported games on
  [wiimmfi.de](https://wiimmfi.de/), which is the source of that list.
- To play with friends, each one's friend code. The game itself gives it to you.

So far, with Party, only **Mario Kart DS** has been tested: between an RG DS and an RG34XXSP. Do not expect other
games to work until they are tested.

## How the connection works

The original Nintendo servers have closed. Party connects through **Kaeru**, which is the sign-in gateway to
**Wiimmfi**. Wiimmfi is a community service that keeps the friends, the matchmaking and the games. Neither Kaeru nor
Wiimmfi belongs to Pixelado or to Nintendo. Their availability, and which games work, depend on them.

## Set up

There is nothing to configure on the console. Party already includes the access point and keeps your Nintendo Wi-Fi
identity, so your friend code stays the same between sessions. It can change if you delete the app's data.

## Friends

The library marks DS games with an **Online** label: light blue when Wiimmfi admits them, orange when they are in testing there. Only Mario Kart DS has been tested with Party. See [Games](/0.2.0/guide/games/#online-labels).

1. Each player registers the other's 12-digit friend code.
2. The two consoles connect. A friend is confirmed when both have connected.
3. Check the code digit by digit. One different digit and you will never find each other.

## Finding someone

:::tip[Two consoles in the same house]
Two consoles in the same house can play each other over the internet, and the connection is more stable there. We tested it
with Mario Kart DS: a full race between an RG DS and an RG34XXSP, added as friends.
:::

- **With friends** is the way we have tested: each player registers the other's code.
- **Regional and Worldwide** are Mario Kart DS options; other games may have different ones, or none. We have not checked
  them: Wiimmfi decides who you are matched with, and you may not find anyone.

## In a game

- With the game connected, the Party menu does not pause the game, and fast-forward is off.

:::caution[In Mario Kart DS, 30 seconds without touching the console disconnect you]
It is a rule of the game's online mode, not of Party, and it also counts with Party's menu open. It is the drawback compared
with local multiplayer: in a [room](/0.2.0/guide/party/) you can stop without the game dropping you.
:::

## See also

- [Nintendo DS](/0.2.0/guide/nds/)
- [Problems and FAQ](/0.2.0/guide/troubleshooting/)
