---
title: Video retrieve no longer refunds videos already delivered
date: 2026-10-09
type: fixed
areas: [video, billing]
---

`POST /video/retrieve` no longer refunds a video's credits when a later retrieve call fails after the video has already been delivered.
