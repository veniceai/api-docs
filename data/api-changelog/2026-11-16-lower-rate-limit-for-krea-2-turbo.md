---
title: Krea 2 Turbo rate limit drops to 20 requests a minute
date: 2026-11-16
type: changed
areas: [rate-limits, images]
breaking: true
---

Krea 2 Turbo allows 20 image generation requests per minute on paid keys, down from 50.

`GET /api_keys/rate_limits` lists the new limit for `krea-2-turbo`. Partner keys have their own limits.
