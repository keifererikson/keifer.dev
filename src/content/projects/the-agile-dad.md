---
title: The Agile Dad (In Progress)
publishDate: 2025-10-20
order: 5
img: /assets/the-agile-dad.png
img_alt: A Kanban board showing the agile development process for the fitness tracker.
description: |
  A full-stack, cloud-native Progressive Web App (PWA) designed for simple, effective workout and body-weight logging.
tags:
  - Full-Stack
  - .NET
  - Next.js
  - PostgreSQL
  - PWA
links:
  - label: View Source Code
    href: https://github.com/keifererikson/the-agile-dad
    icon: github-logo
---

This project is my personal fitness logger, built from scratch to solve my own needs. It's designed as a Progressive Web App (PWA) to be fast, reliable, and installable on any device.

It's an early work in progress, currently on hold. This page documents my approach to product definition, system architecture, and agile execution.

### The Architecture

The system is designed as a decoupled, full-stack application:

- **Frontend:** A **React PWA** (built with Next.js) that can be installed on a mobile device.
- **Backend API:** A **.NET** application serving a REST API to manage users and workout data.
- **Database:** A **PostgreSQL** database to persist all user and workout information.

### The Plan (MVP)

The Minimum Viable Product (MVP) is defined by a small, focused set of user stories that deliver the core value:

- **US-01:** As a new user, I want to create an account with my email and a password.
- **US-02:** As a user, I want to be able to log my cardio workouts.
- **US-03:** As a user, I want to be able to log my weight machine workouts.
- **US-04:** As a user, I want to be able to log my body weight.

### Current Status

Work is tracked on a GitHub Project Kanban board. As of October 2025, the initial backend and frontend structures are in place, and most of the MVP features above are still to be built.
