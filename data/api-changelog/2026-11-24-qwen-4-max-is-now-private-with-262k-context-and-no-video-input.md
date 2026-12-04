---
title: Qwen 4 Max is private, with 262K context and no video input
date: 2026-11-24
type: changed
areas: [chat, models]
breaking: true
---

Qwen 4 Max is a private model with a 262,144-token context window, down from 1,000,000, and it rejects video input.

For `qwen-4-max`, `GET /models` now reports `privacy: "private"` instead of `anonymized`, `availableContextTokens: 262144`, `maxCompletionTokens: 65536` and `supportsVideoInput: false`. Its maximum output dropped from 393,216 to 65,536 tokens. Chat completions requests with `video_url` content now get 400 `Video content is not supported by this model. Please use a model that supports video input.`

The model also now reports `supportsReasoningEffort: true`, with `reasoning_effort` values `none`, `low`, `medium`, `high` and `xhigh` and a default of `xhigh`.
