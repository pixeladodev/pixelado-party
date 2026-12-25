---
title: Direct Link
description: "A direct Wi-Fi link between two consoles, with no router in the middle."
---

<img src="/assets/brand/direct-link-4x.png" alt="The Direct Link logo" width="160" height="144" style="display:block;margin:1rem auto" loading="lazy">

**Direct Link** is a separate app that joins two BananaOS handhelds directly over Wi-Fi. There is no router in the
middle, no password and no fixed addresses to set: one console hosts, the other joins, and the link stays up while
you play.

It is free too, and it lives in its own repository: [github.com/pixeladodev/direct-link](https://github.com/pixeladodev/direct-link).

## When to use it

- **At home**, when the router is busy, far away or gives you high pings.
- **Away from home**, where there is no Wi-Fi to join at all.
- When you want the two consoles as close as possible, with nothing else in the way.

Direct Link and the app's own Party both use the local network; you do not need both. Use Direct Link when the
network you have is not good enough.

## How it works

1. Install Direct Link on both consoles, next to Pixelado Party.
2. Open Direct Link on both.
3. On one, choose **Host**; on the other, **Join**. The guest picks the host when it appears.
4. When the link is up, open Pixelado Party as usual and create or join a Party. The consoles find each other on
   the direct link.

The link stays up when you leave Direct Link to open the game, and while you change games. **Disconnect** brings
back your normal Wi-Fi. While the link is up there is no internet on either console, so the app cannot check for
updates at that moment.

## It is not a bridge

Direct Link connects two consoles, and it is made for LAN play. It does not give the handhelds internet, and it
does not work through a VPN or a tunnel: those add latency, and the games need it low.
