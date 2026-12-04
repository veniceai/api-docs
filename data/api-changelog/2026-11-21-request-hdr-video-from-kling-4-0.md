---
title: Request HDR video from Kling 4.0
date: 2026-11-21
type: new
areas: [video, models]
---

Set `hdr: true` on `/video/queue` and `/video/quote` for HDR video from Kling 4.0 text-to-video, image-to-video and reference-to-video at 1080p or 4K.

`hdr` is optional and defaults to false. Sending `hdr: true` returns 400 when the model doesn't support HDR (`This model does not support hdr`) or the resolution isn't one it offers HDR at (`hdr is not available at resolution 720p`). Without `resolution`, the model's default applies, which is 1080p for Kling 4.0.

`GET /models` marks these models with `model_spec.constraints.supportsHdr: true` and lists `model_spec.constraints.hdrResolutions` (`["1080p", "4k"]`). Video models that support HDR also carry `capabilities.supportsHdr` and `settings.hdrResolutions` at the top level of their entry.

HDR adds a surcharge for each output second. The surcharge applies to output seconds only, not to the seconds of an input video. `GET /models` doesn't list it; get the price from `POST /video/quote` with `hdr: true`.
