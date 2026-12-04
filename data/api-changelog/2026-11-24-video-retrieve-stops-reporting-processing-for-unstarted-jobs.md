---
title: Video retrieve returns an error for jobs that never started
date: 2026-11-24
type: fixed
areas: [video, errors]
---

`/video/retrieve` returns 500 for a job that hasn't started within 10 minutes of being queued, instead of answering `PROCESSING` indefinitely.

This covers jobs that were lost before they started, after `POST /video/queue` returned. The response is `INFERENCE_FAILED` with `Inference processing failed`, which matches how the web app answers the same job.
