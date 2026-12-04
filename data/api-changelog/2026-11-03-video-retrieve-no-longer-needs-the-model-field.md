---
title: Video retrieve no longer needs the model field
date: 2026-11-03
type: deprecated
areas: [video]
---

`POST /video/retrieve` identifies the video by `queue_id` alone; `model` is optional, deprecated and ignored.

Before, `model` was required and validated first, so a request without it returned 400, and a request naming a model that had since been retired failed instead of returning the video. Retrieve now takes the model from the queued job, so a mismatched `model` no longer affects how the job is polled, and a job stays retrievable after its model is retired. `POST /video/complete` made the same change in October.
