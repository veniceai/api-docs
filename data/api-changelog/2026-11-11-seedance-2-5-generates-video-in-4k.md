---
title: Generate 4K video with Seedance 2.5
date: 2026-11-11
type: new
areas: [video, models]
---

Seedance 2.5 models accept `resolution: "4k"`, which renders 3840×2160 at 16:9.

The 4K sizes are 3840×2160 for 16:9, 2160×3840 for 9:16, 3326×2494 for 4:3, 2494×3326 for 3:4, 2880×2880 for 1:1 and 4398×1886 for 21:9. Before promotions, a 5-second 16:9 text-to-video clip at 4K costs $5.71.

`seedance-2-5-text-to-video-basic`, `seedance-2-5-image-to-video-basic`, `seedance-2-5-reference-to-video-basic` and `seedance-2-5-edit-video-basic` list `4k` in `model_spec.constraints.resolutions` on `GET /models` and are now in the `ultra_high_resolution` model set.
