---
title: St. Albert Rinks
publishDate: 2026-12-06
order: 1
img: /assets/st-albert-rinks.webp
img_alt: Timeline view of one day's ice schedule, with a column for each St. Albert arena and colour-coded games, practices and public skates
description: |
  Every rink schedule in St. Albert, Alberta, in one place: games, practices, public skating and outdoor ice.
tags:
  - Node.js
  - JavaScript
  - PWA
  - Docker
---

Finding out what's on the ice in St. Albert means checking the arena booking site, several league sites and the city's drop-in pages. I built this app to put all of it on one timeline, with a column per rink.

The source code is private, but I'm happy to walk through it.

### Combining the sources

The server collects schedules from eight places, including RinkDB, HockeyTech, FloHockey, TeamLinkt and the City of St. Albert. Some publish JSON, some only HTML, and they often disagree about the same game.

- **Matching duplicates:** Where two sources share an event ID, games are joined on it. Otherwise they are matched by venue, date, age group and start time, then merged into one entry.
- **Handling outages:** Results are cached, so the app keeps showing the last good schedule when a source is down.
- **Getting times right:** Alberta changed its time zone rules in 2026, and one source kept publishing local times an hour early. The app works from UTC and applies the current rules itself.

### What it does

- **Calendar feeds:** Subscribe to your favourite teams from a phone calendar. Feed links are signed with HMAC-SHA256, because calendar apps can't log in.
- **Change tracking:** Each update is compared with the last one, so new, moved and cancelled events are flagged.
- **Offline support:** It installs as an app, and a service worker keeps the last schedule available at rinks with no signal.
- **Outdoor rinks:** A map shows which of the city's park rinks are open.

![Map of St. Albert with a pin for each outdoor rink, green when open and grey when closed](/assets/st-albert-rinks-map.webp)

### How it's built

It runs on plain Node.js with no npm dependencies, and the front end is vanilla JavaScript. The only library is Leaflet, for the map. A suite of 146 tests runs against saved copies of the source pages, and the app is packaged with Docker.
