---
title: Model refusals return a content policy error instead of 500
date: 2026-11-13
type: fixed
areas: [chat, responses, errors]
---

When a model refuses a prompt, `/chat/completions` and `/responses` return the 422 content policy error instead of 500.

Grok and Abliterated models can refuse prompts this way. The error is 422 `Your prompt violates the content policy of Venice.ai or the model provider`, where it used to be 500 `Inference processing failed`. Clients and SDKs that retry server errors no longer retry these refusals, and the refusals don't count toward the key's failed-request budget.
