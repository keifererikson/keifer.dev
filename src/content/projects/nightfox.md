---
title: Nightfox for VS Code
publishDate: 2022-04-27
order: 2
img: /assets/nightfox.webp
img_alt: VS Code showing a Rust file in the dark blue Nightfox theme
description: |
  A VS Code port of the Nightfox colour theme, with more than 19,500 installs.
tags:
  - VS Code
  - Open Source
  - Theming
links:
  - label: View on Marketplace
    href: https://marketplace.visualstudio.com/items?itemName=keifererikson.nightfox
  - label: View Source Code
    href: https://github.com/keifererikson/vscode-nightfox
    icon: github-logo
---

Nightfox is a popular Neovim theme by [EdenEast](https://github.com/EdenEast/nightfox.nvim). I wanted the same colours in VS Code, so I ported it and published it to the Marketplace in 2022. As of December 2026 it has more than 19,500 installs.

### The port

Neovim and VS Code describe colours differently, so the palette couldn't be copied straight across. I mapped it by hand onto VS Code's editor interface and syntax scopes, then refined it over several releases.

### Working with a contributor

The extension started with one variant, Nightfox. In 2023, [Andrew Jorgensen](https://github.com/ajorgensen) contributed a pull request that generated more variants from my original theme file. I merged and published it, which added Duskfox, Nordfox, Carbonfox and Terafox.
