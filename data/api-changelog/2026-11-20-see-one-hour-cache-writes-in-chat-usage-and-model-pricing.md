---
title: See one-hour cache writes in chat usage and model pricing
date: 2026-11-20
type: new
areas: [chat, models]
---

Chat completion usage reports cache writes in `cache_write_tokens` and splits them by cache lifetime, and `GET /models` lists `cache_write_1h`, the one-hour write price.

`usage.prompt_tokens_details` gains three fields, in streaming and non-streaming responses. `cache_write_tokens` carries the same value as `cache_creation_input_tokens`. `cache_creation_5m_input_tokens` and `cache_creation_1h_input_tokens` appear on models that report writes by lifetime, such as Claude.

`model_spec.pricing.cache_write_1h`, and `extended.cache_write_1h` on models with extended-context pricing, appear on models that price one-hour writes separately, such as the Claude models and Qwen 4 Max. On those models `cache_write` is the five-minute write price. One-hour writes were already billed at this rate; it just wasn't listed. Billing is unchanged.

The `cache_control.ttl` description now lists the accepted values, `5m` (the default) and `1h`, instead of saying a special header is required.
