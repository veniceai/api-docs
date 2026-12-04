---
title: API reference documents image and video references
date: 2026-11-10
type: fixed
areas: [video, models]
---

The API reference documents `image_references` and `video_references` on `POST /video/queue` and `constraints.per_reference_audio` in `GET /models`, which the API already accepted and returned.

`image_references` takes as many objects as the model's reference image limit allows, at most 30. Each has a required `image_url`, an optional `type` (`subject` or `background`) and `ref_name`, which PixVerse C1 reference-to-video uses, and an optional `audio_url`: a WAV or MP3 voice for the person or character in the image.

`video_references` takes up to 5 objects, each with a required `video_url` and an optional `ref_name` and `audio_url`.

`audio_url` applies on models whose `per_reference_audio` is true, which today is only `wan-2-7-reference-to-video`. That model takes at most 5 reference images and videos combined.
