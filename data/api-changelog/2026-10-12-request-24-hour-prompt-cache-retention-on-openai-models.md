---
title: Request 24-hour prompt cache retention on OpenAI models
date: 2026-10-12
type: new
areas: [responses, chat]
---

On OpenAI models, a `prompt_cache_retention` of `extended` or `24h` on `/chat/completions` and `/responses` now requests 24-hour retention instead of being ignored.

`/responses` now accepts `prompt_cache_retention` (`in_memory`, `default`, `extended` or `24h`). Models that do not support the field no longer return 400 when it is sent.
