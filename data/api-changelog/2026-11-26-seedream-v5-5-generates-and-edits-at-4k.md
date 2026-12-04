---
title: Generate and edit 4K images with Seedream V5.5
date: 2026-11-26
type: new
areas: [images]
---

`seedream-v5-5` and `seedream-v5-5-edit` accept `resolution: "4K"`, at $0.12 per image, or $0.102 during the launch discount that runs until 2026-12-10 00:00 UTC.

4K works on `/image/generate`, `/image/edit` and `/image/multi-edit`. Output is 3840×2160 at 16:9 and 2880×2880 at 1:1, and every 4K size stays at or under 8,294,400 pixels. `GET /models` lists `4K` in each model's `resolutions` constraint and its price under `pricing.resolutions`. The default stays 1K, and the 1K, 1.5K and 2K prices are unchanged.
