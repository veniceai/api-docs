---
title: Seedance reference videos can be up to 200 MB each
date: 2026-12-02
type: improved
areas: [video]
---

Seedance reference-to-video and edit models accept reference videos of up to 200 MB each, up from 50 MB.

The 200 MB per-clip limit applies to `reference_video_urls` on `POST /video/queue` for `seedance-2-0-reference-to-video-basic`, `seedance-2-0-fast-reference-to-video-basic`, `seedance-2-0-mini-reference-to-video-basic`, `seedance-2-5-reference-to-video-basic`, `seedance-2-5-flash-reference-to-video-basic`, `seedance-2-5-edit-video-basic` and `seedance-2-5-flash-edit-video-basic`. The combined limit for all reference videos in one request rises from 256 MB to 380 MB on every model. Other limits per clip are unchanged, such as 300 MB on Kling V4 and 100 MB on Wan 2.7 and Wan 3.0. Because of the higher combined limit, a Kling V4 reference clip between 256 MB and 300 MB is now accepted. Videos over a limit still get a 400.
