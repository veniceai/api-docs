---
title: The gpt-4.1 compatibility name maps to Qwen3 235B Instruct
date: 2026-12-03
type: changed
areas: [models, chat]
breaking: true
---

The compatibility names `gpt-4.1`, `venice-large-1.1` and `qwen3-235b` resolve to `qwen3-235b-a22b-instruct-2507` instead of `qwen3-235b-a22b-thinking-2507`, which was removed.

`GET /models/compatibility_mapping` returns the new target for all three names, and requests that send any of them as `model` are answered by Qwen3 235B Instruct.
