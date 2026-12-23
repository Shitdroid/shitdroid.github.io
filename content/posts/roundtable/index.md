---
title: "Roundtable: A Game Night in My Pocket"
author: Wasif Hamid
date: 2026-12-23
description: "Building Roundtable, an offline-first party game app that turns one Android phone into a game server for everyone at the table."
tags: [android, party-games, offline-first]
---

{{< figure src="roundtable-cover.webp" alt="Roundtable running across three phones, showing the Android connector, room lobby and a game of Love Letter." >}}

Some of my favourite things about going on a trip have very little to do with the destination. I love the evenings when everyone is sitting around, there's nowhere else to be, and someone suggests playing a game. One round turns into another, and suddenly it's much later than anyone intended to stay up.

These also happen to be the places where I can least rely on an internet connection.

I've always liked the simplicity of bringing a deck of cards on a trip. You take it out when people feel like playing, explain the rules, and get started. I wanted something similar for party games on our phones. Something I could install before leaving home and have with me wherever I ended up, without needing everyone else to download an app or depend on a working internet connection.

That's what got me started on Roundtable.

{{< inline-toc >}}

## Bringing the server along

The idea behind Roundtable is that one phone should be enough to bring an entire collection of games to a group of people.

I install the app on my Android phone, start a room, and pass the phone around for everyone to scan a QR code. They choose a name, pick an avatar, and they're in. Everything from that point happens in their browsers.

<figure style="margin: 1.8rem 0;">
  <div style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: .8rem; max-width: 540px; margin: 0 auto; align-items: start;">
    <img src="connector.webp" alt="Roundtable’s Android connector showing an open room and the invite QR code" width="540" height="1120" loading="lazy" style="width: 100%; height: auto; margin: 0; border-radius: .65rem;">
    <img src="join.webp" alt="Roundtable’s mobile browser screen where a guest chooses an avatar and enters a name" width="428" height="890" loading="lazy" style="width: 100%; height: auto; margin: 0; border-radius: .65rem;">
  </div>
  <figcaption style="max-width: 540px; margin: .7rem auto 0;">Getting everyone into a room only takes a QR code.</figcaption>
</figure>

My phone is doing a little more work than everyone else's. Roundtable calls it the **connector**, and underneath the Android app is a small server that serves the game pages, manages the rooms, and runs the games themselves.

As long as the phones can reach each other over a local network, we can play. That could be the Wi-Fi at wherever we're staying, even if its internet connection is down, or a hotspot created by one of our phones.

There are some limitations. Certain guest Wi-Fi networks prevent connected devices from talking to each other. In those situations, a hotspot is a useful alternative. The important thing for Roundtable is that the phones can talk to one another, not that they can reach the internet.

{{< figure src="local-table.webp" alt="Guest browsers connect over local Wi-Fi or a hotspot to the Android connector, which serves the guest page and runs the game." caption="Everything the game needs lives within the local network." >}}

I also realised there was no particular reason to tie a game to the person running the connector. I might want to play Love Letter with a few friends while everyone else plays Werewolf. Having my phone run both games seemed perfectly reasonable.

So rooms have their own hosts, independent of the connector. Each group can decide what to play, start new rounds, or move on to another game whenever they feel like it. My phone can sit somewhere with its screen off while all of this happens.

## Leaving the fun parts to the people

Being able to play offline was what got me interested in building Roundtable, but having control over the games themselves was another big part of it.

There are quite a few things that need to happen behind the scenes to keep a party game going. Someone has to remember whose turn it is, hand out cards, collect everyone's choices, explain what happens next, and occasionally settle a disagreement about the rules.

I like the idea of letting our phones handle some of that work so we can spend more time actually playing.

Roundtable currently has Secret Number, Love Letter, and One-night Werewolf. They're quite different games, but they all have things that are worth handing over to software. The app knows what everyone is allowed to see, when information should be revealed, and how the game should progress based on the decisions people make.

<figure style="margin: 1.8rem 0;">
  <div style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: .8rem; max-width: 540px; margin: 0 auto; align-items: start;">
    <img src="love-letter.webp" alt="Love Letter shows a shared last move alongside a private hand and Priest note" width="428" height="890" loading="lazy" style="width: 100%; height: auto; margin: 0; border-radius: .65rem;">
    <img src="werewolf.webp" alt="Werewolf privately prompts the Seer to choose a player’s card or two centre cards" width="428" height="890" loading="lazy" style="width: 100%; height: auto; margin: 0; border-radius: .65rem;">
  </div>
  <figcaption style="max-width: 540px; margin: .7rem auto 0;">Each player's phone gives them the information they need without giving anything away to the rest of the table.</figcaption>
</figure>

I wanted some freedom in how we play, too. Introducing someone to Werewolf for the first time is a very different experience from playing with people who already know every role and have developed their own strategies. Being able to choose which roles go into a game means we can make it as approachable or as chaotic as we want.

That's a direction I'd like to take further with Roundtable. Part of the appeal of building my own collection of games is being able to change things to suit the people I'm playing with.

And with games like Werewolf, most of the fun happens away from the screen anyway. It's in the arguments, the suspicious looks, the badly constructed lies, and the attempts to convince everyone else that you're telling the truth. I want Roundtable to facilitate those moments rather than compete with them for everyone's attention.

## A disconnect shouldn't ruin a game

One of the more interesting problems I ran into while building Roundtable was figuring out what it actually means for someone to be in a room.

People aren't going to keep their browsers open the entire evening. Someone will switch apps to reply to a message, accidentally close a tab, or briefly lose their connection. None of those things should mean losing their hand halfway through a game of Love Letter.

I ended up treating a player's seat and their WebSocket connection as separate things. The connection can come and go, but the seat belongs to the player.

When someone joins a room, their browser saves a token that identifies their seat. If the connection drops, the browser can send another `JOIN` message using that token. The server recognises the returning player, attaches their new connection to the existing seat, and sends them a fresh view of the game, including whatever private information they're entitled to see.

The game itself doesn't need to stop while they're away. If their turn has already timed out by the time they return, they'll simply see what has happened since.

{{< figure src="seat-reconnect.webp" alt="The browser sends JOIN with its saved token, and the server replies with JOINED for the same seat and a fresh view of the round." caption="A new connection doesn't have to mean a new player." >}}

Keeping the connector alive is the other side of this problem. The server runs in an Android foreground service so that my phone doesn't need to stay awake with its screen on throughout the evening. Room snapshots are also saved locally, allowing Roundtable to recover from its last saved state if the service restarts.

There are still things I haven't quite solved. If the connector's local IP address changes, for instance, everyone needs a new invite. The browser has also stored its reconnect token under the old address, which makes recovering the player's seat less straightforward.

Building something offline-first turns out to involve quite a bit more than just getting rid of the internet dependency.

## Something to bring on the next trip

I'd love for Roundtable to eventually become the sort of app I install on my phone and keep around without thinking much about it until someone suggests a game.

Naturally, I want to add more games. I'm particularly interested in games that involve guessing, bluffing, creativity, and conversation, where a little help from software can make them easier to organise without changing what makes them fun.

I also want to explore custom content packs. It would be nice to bring our own ideas, prompts, and variations into a room and have everyone access them through the same invite. There is something particularly entertaining about playing a party game with content that only your group of friends would understand.

Another thing I'd like to improve is the initial network setup. At the moment, creating a hotspot is something we have to do outside the app. I'd like Roundtable to be able to help with that directly, bringing it a little closer to the experience of taking out a board game and putting it on the table.

Ultimately, I built Roundtable because I wanted more opportunities to play games with my friends. The local server, browser clients, independent rooms, and reconnect mechanisms are all in service of that rather simple idea.

The next time we're somewhere with terrible Wi-Fi and an entire evening to ourselves, I want to have something fun in my pocket.

[Roundtable source and setup instructions](https://github.com/Shitdroid/Roundtable)
