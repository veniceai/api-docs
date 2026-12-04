---
title: Wan 2.7 video models accept images smaller than 240 pixels
date: 2026-11-23
type: fixed
areas: [video, models]
---

Wan 2.7 video models scale up images with a shorter side under 240 pixels instead of queuing a job that fails on retrieve.

`GET /models` now reports `constraints.reference_image_min_short_side_pixels: 240` for `wan-2-7-image-to-video`, `wan-2-7-reference-to-video` and `wan-2-7-video-to-video`. Start and end frames, reference images and the edit reference image below that size are upscaled to a 240-pixel short side. Before, these jobs were queued and charged, then failed on retrieve with `One or more images are too small or below the minimum resolution.` and were refunded.
