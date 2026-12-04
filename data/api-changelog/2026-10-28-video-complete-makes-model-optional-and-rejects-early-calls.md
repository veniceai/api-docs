---
title: Video complete makes model optional and rejects early calls
date: 2026-10-28
type: changed
areas: [video, errors]
---

`POST /video/complete` no longer requires `model`, and returns 409 when called before the video has finished.

`model` is now deprecated and ignored. The 409 error reads `The media is not ready yet. Retrieve it until it has completed, then call complete.`
