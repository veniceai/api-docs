---
title: Generate and edit images in more aspect ratios
date: 2026-11-09
type: new
areas: [images, models]
---

GPT Image 2, Nano Banana, Grok Imagine and other image models support more aspect ratios, such as 4:1 and 1:8 on Nano Banana.

`GET /models` lists each model's ratios in `model_spec.constraints.aspectRatios`. The added ratios are:

- 5:4, 4:3 and 9:21 on `firered-image-edit`, `qwen-edit-uncensored`, `krea-2-turbo`, `gpt-image-2`, `gpt-image-2-5-flare`, `gpt-image-2-5-sunburst`, `gpt-image-2-6-flare`, `gpt-image-2-6-sunburst` and the `-edit` models of those GPT Image 2 models.
- 5:4, 21:9, 4:5 and 9:21 on `seedream-v5-pro` and `seedream-v5-pro-edit`.
- 5:4, 4:3, 4:1, 8:1, 1:4 and 1:8 on `nano-banana-2`, `nano-banana-2-1`, `nano-banana-2-lite`, `nano-banana-pro` and their `-edit` models.
- 4:3, 2:1, 19.5:9 and 20:9, with their portrait versions 1:2, 9:19.5 and 9:20, on `grok-imagine-image`, `grok-imagine-edit`, `grok-imagine-image-2-0` and `grok-imagine-image-2-0-edit`. The two Grok Imagine 2.0 models also add 21:9 and 5:2.

`aspect_ratio` on `/image/edit` and `/image/multi-edit` now takes `auto` or any `width:height` value, including decimals such as `19.5:9`, and is checked against the model's list. A ratio the model doesn't list returns 400 `Aspect ratio '<ratio>' is not supported by model '<model>'. Supported options: ...`. These endpoints previously rejected any value other than `auto`, `1:1`, `3:2`, `16:9`, `21:9`, `9:16`, `2:3`, `3:4`, `4:3` and `4:5` before checking the model.
