---
title: Generate and edit images with transparent backgrounds
date: 2026-10-15
type: new
areas: [images, models]
breaking: true
---

Image generation and editing can now produce images with a transparent background on `gpt-image-1-5`, `gpt-image-2-5-flare`, `gpt-image-2-5-sunburst` and their `-edit` variants.

`/image/generate`, `/image/edit` and `/image/multi-edit` accept `transparent_background: true`, and `/images/generations` now honors `background: "transparent"`. `GET /models` reports support in `model_spec.constraints.supportsTransparentBackground`, and requests for other models or for JPEG output return 400.
