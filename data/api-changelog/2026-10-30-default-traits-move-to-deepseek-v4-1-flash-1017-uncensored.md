---
title: Default traits move to DeepSeek V4.1 Flash 1017 Uncensored
date: 2026-10-30
type: changed
areas: [models, chat]
breaking: true
---

Requests that send `default` or `function_calling_default` as `model` now get `deepseek-v4-1-flash-1017-uncensored` instead of `zai-org-glm-5-2`.

Lookups through `GET /models/traits` return the new model for both traits.
