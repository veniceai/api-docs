---
title: Video retrieve reports a still-uploading video as processing
date: 2026-11-04
type: changed
areas: [video, billing]
---

`/video/retrieve` returns 200 with `status: "PROCESSING"` instead of 409 while a generated video is still uploading.

The 409 carried the message `Media is still uploading. Please retry.` Keep polling; a later call returns the video. The 409 used to come with a refund even though the video was delivered on a later poll, and the charge now stands.
