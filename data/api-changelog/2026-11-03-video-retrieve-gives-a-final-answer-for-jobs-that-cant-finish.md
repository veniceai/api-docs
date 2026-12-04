---
title: Video retrieve returns an error for jobs that can't finish
date: 2026-11-03
type: fixed
areas: [video, billing]
---

Jobs that will never finish return an error, refunded when they failed, instead of `PROCESSING` on every poll.

On `POST /video/retrieve`, a job that finishes without a video, and a Seedance job that expires before it finishes, now return 422 `Video generation failed due to a provider-side error. Credits have been refunded.` with `credits_refunded: true`.

A Grok Imagine video blocked by the model's moderation now returns the 422 content policy error and is refunded. It used to be reported as completed with an empty video, and the charge was kept.

A HappyHorse or Wan 2.7 job that no longer exists, for example after its 24-hour retention, now returns 404. Its charge is kept, as before.
