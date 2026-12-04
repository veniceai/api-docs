---
title: Send reference audio clips to Seed Audio
date: 2026-11-12
type: new
areas: [audio]
---

`POST /audio/queue` accepts `reference_audio_urls` on `seed-audio-1-0`: up to 3 audio clips, sent as base64 data URLs, that shape the generated voice.

Each clip must be audio without a video track, at most 30 seconds and 10 MB, and all clips together can be at most about 22 MB. http(s) URLs are not accepted. Refer to the clips in the prompt as `@Audio1`, `@Audio2` and `@Audio3`. Clips can't be combined with a preset `voice`: omit `voice` or set it to `Describe in prompt`. Clips are checked before the request is charged, and a clip that fails the checks returns 400 with the reason.

`GET /models` now returns `supports_reference_audios` on music models, and `max_reference_audios` on those that support them. Other models answer `reference_audio_urls` with 400 `This model does not support reference audio`.
