---
title: Generate 4K video with Kling 4.0
date: 2026-11-21
type: new
areas: [video]
---

Kling 4.0 text-to-video, image-to-video and reference-to-video accept `resolution: "4k"` alongside `720p` and `1080p`, which stays the default.

The models are `kling-v4-text-to-video`, `kling-v4-image-to-video` and `kling-v4-reference-to-video`, and `GET /models` lists `4k` in their `model_spec.constraints.resolutions`. Get the 4K price from `POST /video/quote`. The Kling 4.0 Flash models stay at 720p.
