---
title: Wide or tall reference images no longer fail video requests
date: 2026-11-12
type: fixed
areas: [video]
---

On Seedance, MiniMax H3 and Kling 4.0, images in `reference_image_urls` with width-to-height ratios outside 0.4 to 2.5 are padded to fit instead of failing.

The image is extended by repeating its edge pixels, not with black bars. Such images used to fail after queueing with a generic error or, when they showed a face, with 422 `IMAGE_ASPECT_RATIO_OUT_OF_BOUNDS`.

Start and end frames (`image_url` and `end_image_url`) are not padded. `GET /models` still reports the range as `reference_image_min_aspect_ratio` and `reference_image_max_aspect_ratio`.
