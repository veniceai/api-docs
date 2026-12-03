---
title: OpenAI-style image generation treats null moderation as auto
date: 2026-10-09
type: changed
areas: [images]
breaking: true
---

`POST /images/generations` now treats `moderation: null` like the default `auto` and blurs adult images.

These requests previously returned adult images unblurred, as with `low`.
