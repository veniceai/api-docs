---
title: Image generation accepts width and height up to 4096 pixels
date: 2026-11-21
type: improved
areas: [images]
---

`POST /image/generate` accepts `width` and `height` up to 4096, up from 1280.

For models that list `constraints.aspectRatios` in `GET /models`, `width` and `height` select the nearest `aspect_ratio` and a resolution tier from the longer side: above 1536 pixels selects 2K and above 3072 selects 4K. The image is billed at that tier. A model without that tier gets the highest tier it offers below it, or its default. An explicit `aspect_ratio` or `resolution` overrides only its own value, so 2560×1440 with `resolution: "1K"` renders 16:9 at 1K. These models used to ignore `width` and `height`, and the Qwen Image models rejected them with a 400 saying to use `aspect_ratio` instead.

Models that render an exact pixel size, such as `z-image-turbo`, keep the limit of 1280 per side. A larger value returns 400 `INVALID_REQUEST` with `width and height for the <model> model must each be at most 1280.`

On `POST /images/generations`, `size` now selects the nearest aspect ratio on aspect-ratio models, at the model's default resolution tier, so `1792x1024` renders 16:9 instead of the model's default aspect ratio.
