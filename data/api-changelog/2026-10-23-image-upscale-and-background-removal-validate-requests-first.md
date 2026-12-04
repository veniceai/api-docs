---
title: Image upscale and background removal validate requests first
date: 2026-10-23
type: changed
areas: [images, errors, rate-limits]
---

Invalid requests to `/image/upscale` and `/image/background-remove` get 400 before the balance and rate-limit checks, so they don't use up rate-limit capacity.

Invalid requests also no longer return 402 first. `/image/background-remove` now answers an image URL it cannot fetch, including private or reserved addresses, with 400 instead of 500.
