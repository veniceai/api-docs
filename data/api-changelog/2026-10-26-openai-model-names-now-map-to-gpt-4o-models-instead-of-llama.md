---
title: OpenAI model names map to GPT-4o models instead of Llama
date: 2026-10-26
type: changed
areas: [models, chat, billing]
breaking: true
---

OpenAI model names such as `gpt-4o` now resolve to GPT-4o models instead of `llama-3.3-70b`, and are billed at the resolved model's price.

`gpt-4o`, `gpt-4o-2024-05-13`, `gpt-4o-2024-08-06`, `gpt-4o-2024-11-20` and `chatgpt-4o-latest` resolve to `openai-gpt-4o-2024-11-20`, and `gpt-4o-mini`, `gpt-4o-mini-2024-07-18` and the `gpt-3.5-turbo` names resolve to `openai-gpt-4o-mini-2024-07-18`. Keys restricted to private models still get `llama-3.3-70b`.
