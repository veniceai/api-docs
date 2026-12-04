---
title: xAI speech and transcription models become private
date: 2026-11-06
type: changed
areas: [audio, models, api-keys]
---

API keys set to `PRIVATE_ONLY` can use `tts-xai-v1` and `stt-xai-v1`, which `GET /models` lists with `model_spec.privacy: "private"`.

Both are now classified as private: `tts-xai-v1` on `/audio/speech` and `stt-xai-v1` on `/audio/transcriptions`. `PRIVATE_ONLY` keys used to get 403 for these models. `PRIVATE_TEXT` and `ALL` keys were never restricted on audio models.
