---
title: Video checks source clip length before billing
date: 2026-11-23
type: fixed
areas: [video, errors]
---

`/video/queue` and `/video/quote` return 422 as soon as a source video is longer or shorter than the model allows.

The response is 422 `VIDEO_DURATION_TOO_LONG` with a message such as `Video duration (31.0s) exceeds maximum allowed (30s).`, or 422 `VIDEO_DURATION_TOO_SHORT` with a message such as `Video duration (3.0s) is below minimum required (5s).` Before, both endpoints priced the clip first; on queue, a caller whose balance could not cover the clip's price got 402 insufficient balance, and any other caller had the price reserved and a job queued that then failed.

This applies to video-to-video models that take a source `video_url` and declare length limits. Upscale models keep their own duration checks.
