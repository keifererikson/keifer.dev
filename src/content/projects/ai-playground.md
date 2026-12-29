---
title: AI Playground
publishDate: 2025-10-19
order: 3
img: /assets/ai-playground.webp
img_alt: AI Playground with provider, model and temperature settings above a prompt box
description: |
  A Full-Stack, Cloud-Native Showcase of AI Integration and Decoupled Architecture
tags:
  - Full-Stack
  - FastAPI
  - Next.js
  - Google Cloud
links:
  - label: View Live Project
    href: https://aiplayground.keifer.dev
  - label: View Source Code
    href: https://github.com/keifererikson/ai-playground
    icon: github-logo
---

This project is a "clean-room" implementation of the core architecture from a proprietary, NDA-protected commercial project I led. I built the AI Model Playground from first principles to demonstrate my end-to-end capabilities in designing, building, and deploying a modern, cloud-native application.

It is an interactive web application that allows users to select, configure, and test text generation and embedding models from OpenAI, Anthropic and Gemini.

### The Decoupled Architecture

- **Backend:** A containerized **FastAPI (Python)** application deployed on **Google Cloud Run**. It serves a REST API and manages all AI provider logic and abstraction.
- **Frontend:** A modern **Next.js (React)** and **Shadcn/UI** application deployed on **Vercel**. It consumes the backend API and manages all client-side state using **React Context**.
- **Database:** A serverless **PostgreSQL** database stores the default settings each new visitor starts with.

### Key Features & Technical Highlights

- **Dynamic Provider Management:** The backend uses an abstract `LLMProvider` base class, allowing new AI providers to be added in a "plug-and-play" manner.
- **Per-Visitor Settings:** Each visitor's provider, model and temperature are saved in their browser and sent with every request, so visitors never affect each other.
- **Retired Model Handling:** Providers retire models regularly. If a saved model is no longer offered, the app switches to one that is.
- **Live AI Testing:** Users can send test prompts directly to the configured model and receive real-time responses from the selected provider.
- **Embedding Generation:** For supported providers like Gemini, users can generate and view vector embeddings for any given text input.
- **Bot Protection:** Routes that call paid AI services require an hCaptcha check, verified on the server, so anyone can try the demo without leaving it open to bots.
