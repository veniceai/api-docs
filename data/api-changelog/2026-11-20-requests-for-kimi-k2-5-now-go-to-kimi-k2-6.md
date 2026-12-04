---
title: Requests for Kimi K2.5 go to Kimi K2.6
date: 2026-11-20
type: changed
areas: [models, chat]
breaking: true
---

The `kimi-k2-5` and `kimi-k2-thinking` model ids resolve to Kimi K2.6 (`kimi-k2-6`), and requests that set `logprobs` return 400.

These requests are billed at Kimi K2.6's prices, and Kimi K2.6 doesn't support `logprobs`. Kimi K2.5 left `GET /models` on November 18 and was still served under these ids until November 20. Ids that normalize to `kimi-k2-5`, such as `kimi-k2.5` and `venice-kimi-k2-5`, resolve the same way. Requests with `logprobs` or `top_logprobs` get 400 `logprobs is not supported by this model` or `top_logprobs is not supported by this model`. Like K2.5, Kimi K2.6 has a 256K context window and supports images, tools and structured output.
