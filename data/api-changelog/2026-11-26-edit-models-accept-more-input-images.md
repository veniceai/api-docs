---
title: Edit models accept more input images
date: 2026-11-26
type: improved
areas: [images]
---

Twenty image editing models accept more input images on `/image/multi-edit`, up to 16 for the GPT Image 2 family.

Each model's limit is reported as `model_spec.constraints.maxInputImages` in `GET /models`:

- 16, up from 6: `gpt-image-2-edit`, `gpt-image-2-5-flare-edit`, `gpt-image-2-5-sunburst-edit`, `gpt-image-2-6-flare-edit` and `gpt-image-2-6-sunburst-edit`.
- 14, up from 6: `nano-banana-2-edit`, `nano-banana-2-1-edit`, `nano-banana-pro-edit`, `nano-banana-2-lite-edit`, `seedream-v4-edit` and `seedream-v5-lite-edit`.
- 10, up from 6: `gpt-image-1-5-edit`, `flux-3-image-edit`, `muse-image-edit`, `qwen-image-2-1-turbo-edit` and `seedream-v5-pro-edit`.
- 9, up from 6: `wan-2-7-pro-edit`.
- 8, up from 6: `flux-2-max-edit`.
- 5, up from 3: `grok-imagine-edit` and `grok-imagine-image-2-0-edit`, which now report `maxInputImages` where they used to omit it.

A request over a model's limit gets 400 `Model '<id>' supports a maximum of <n> input images`. Where `GET /models` lists `pricing.inputImages`, each image beyond the included count adds that price. The whole request must stay under 32 MiB; larger requests get a 413 before they reach the API.
