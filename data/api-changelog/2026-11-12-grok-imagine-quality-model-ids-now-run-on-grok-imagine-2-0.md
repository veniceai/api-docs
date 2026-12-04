---
title: Grok Imagine Quality model IDs run on Grok Imagine 2.0
date: 2026-11-12
type: changed
areas: [images, models]
breaking: true
---

Requests to the retired `grok-imagine-image-quality`, `grok-imagine-image-quality-latest` and `grok-imagine-image-pro` run on `grok-imagine-image-2-0`, and `grok-imagine-quality-edit` and `grok-imagine-quality-edit-latest` run on `grok-imagine-image-2-0-edit`, at Grok Imagine 2.0's prices.

On `/image/generate` and `/image/multi-edit`, these IDs bill an omitted `quality` as `low`, and `quality: "high"`, which Grok Imagine 2.0 doesn't offer, is treated as `medium` instead of returning 400. Requests that name a Grok Imagine 2.0 model directly keep the `medium` default and still get 400 for `high`.

The API reference no longer lists `grok-imagine-quality-edit` among the edit models.
