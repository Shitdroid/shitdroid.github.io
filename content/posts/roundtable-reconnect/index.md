---
title: "Roundtable: surviving a dropped connection in a local-Wi-Fi party game"
date: 2026-12-21
draft: true
description: "How Roundtable keeps a game alive when a phone sleeps or Wi-Fi blips."
tags: [android, kotlin, ktor, websockets, build-log]
series: ["Build logs"]
---

<!-- Draft outline. Fill in from your own implementation; remove this comment when publishing. -->

## The problem
What happens to a room when a guest's browser tab sleeps or the host switches apps?

## How sessions are identified
(Session token, where it is stored, what the server remembers.)

## Reconnect flow
(Sequence diagram or short step list. What state is replayed to the returning player?)

## Server-authoritative state and private views
(How each player only receives what they are allowed to see.)

## What I'd change
(Honest list: edge cases, things that still break.)

Code: [Shitdroid/Roundtable](https://github.com/Shitdroid/Roundtable)
