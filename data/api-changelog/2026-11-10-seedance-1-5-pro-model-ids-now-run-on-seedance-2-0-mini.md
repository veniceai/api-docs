---
title: Seedance 1.5 Pro model IDs run on Seedance 2.0 Mini
date: 2026-11-10
type: changed
areas: [video, models]
breaking: true
---

Requests to the retired `seedance-1-5-pro-text-to-video-basic` and `seedance-1-5-pro-image-to-video-basic` run on `seedance-2-0-mini-text-to-video-basic` and `seedance-2-0-mini-image-to-video-basic` and are billed at Seedance 2.0 Mini's prices.

The hidden `seedance-1-5-pro-text-to-video` and `seedance-1-5-pro-image-to-video` IDs likewise run on `seedance-2-0-mini-text-to-video` and `seedance-2-0-mini-image-to-video`.

These requests now take Seedance 2.0 Mini's options. `1080p` returns 400 because Mini offers only `720p` and `480p`, an omitted `duration` defaults to 10 seconds instead of 8, and durations up to 15 seconds are accepted.
