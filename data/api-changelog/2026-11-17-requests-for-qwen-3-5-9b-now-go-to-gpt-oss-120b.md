---
title: Requests for Qwen 3.5 9B go to GPT OSS 120B
date: 2026-11-17
type: changed
areas: [models, chat]
breaking: true
---

The `qwen3-5-9b` and `qwen3-4b` model ids resolve to GPT OSS 120B (`openai-gpt-oss-120b`), and requests using features it lacks return 400.

These requests are billed and rate limited as GPT OSS 120B. Qwen 3.5 9B left `GET /models` on October 21 but stayed callable under these ids until this change. GPT OSS 120B has a 128K-token context window instead of 256K, and doesn't support image input, `logprobs` or `response_format`. Requests with images, `logprobs` or `top_logprobs`, or a `response_format` other than `text` now fail with 400, for example `Image content is not supported by this model. Please use a model that supports vision.` Prompts also have to fit the smaller context window.
