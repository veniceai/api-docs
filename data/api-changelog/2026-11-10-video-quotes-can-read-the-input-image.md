---
title: Video quotes can read the input image
date: 2026-11-10
type: improved
areas: [video, billing]
---

`/video/quote` accepts `image_url` on image-to-video models, so a quote with no aspect ratio or `auto` follows the image's shape, as the charge does.

The quote reads the image's dimensions the same way `/video/queue` billing does. `image_url` takes an http(s) URL or a data URL. Without it, those quotes use the model's default aspect ratio. The quote previously ignored the field.
