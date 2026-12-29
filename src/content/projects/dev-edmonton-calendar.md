---
title: Dev Edmonton Calendar
publishDate: 2024-06-16
order: 4
img: /assets/dev-edmonton-calendar.webp
img_alt: The Dev Edmonton Society website showing a month of community tech events
description: |
  An open source contribution: the community events calendar on the Dev Edmonton Society website.
tags:
  - Open Source
  - Vue
  - Nuxt
  - TypeScript
links:
  - label: View Live Calendar
    href: https://devedmonton.com/calendar
  - label: View Pull Request
    href: https://github.com/devedmonton/DES-Website/pull/346
    icon: github-logo
---

The Dev Edmonton Society supports Edmonton's developer community, and its website is open source. As a member of the NAIT Open Source Club, I picked up an open issue asking for an events calendar and built the first version.

### What I built

- **Calendar:** Month and week views built on the `vue-cal` library, filled from the society's events API.
- **Event details:** Clicking an event opens its description and times in a reusable modal component.
- **Readable descriptions:** Event text arrives with raw links and basic Markdown, so I convert both to HTML for display.

The pull request was merged in June 2024. I followed up that October by starting the week on Sunday, once a bug in `vue-cal` that had blocked it was fixed.

### Since then

The calendar is still on the site, and other contributors have built on it with features such as a list view.
