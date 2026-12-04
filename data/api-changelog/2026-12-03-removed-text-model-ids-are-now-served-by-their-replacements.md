---
title: Removed text model IDs are served by their replacements
date: 2026-12-03
type: changed
areas: [models, chat]
breaking: true
---

Requests that name one of the retired text models below are answered by its replacement and billed at the replacement's price.

These models had already left `GET /models`, but the original model kept answering requests until December 2 or 3.

- `gemma-4-uncensored` now goes to `glm-5-3-flash-uncensored`, since December 2.
- `hy4-preview` now goes to `hy4`.
- `kimi-k2-7-code` now goes to `kimi-k3`.
- `minimax-m25` and `minimax-m27` now go to `minimax-m3-preview`.
- `nvidia-nemotron-3-nano-30b-a3b` now goes to `nvidia-nemotron-3-5-lightning-30b-a3b`.
- `openai-gpt-52-codex` now goes to `openai-gpt-53-codex`.
- `qwen3-235b-a22b-thinking-2507` now goes to `qwen3-235b-a22b-instruct-2507`.
- `xiaomi-mimo-v2-5` now goes to `xiaomi-mimo-v2-6-flash`.
- `zai-org-glm-5` now goes to `zai-org-glm-5-2`.
- `zai-org-glm-5-1` now goes to `z-ai-glm-5-3`.

The replacement's price is higher for `zai-org-glm-5`, `zai-org-glm-5-1`, `minimax-m25` and, slightly, `gemma-4-uncensored`, and five times higher for `kimi-k2-7-code`: `kimi-k3` costs $3.75 input and $18.75 output per 1M tokens, against $0.75 and $3.50. It is lower for `minimax-m27`, `qwen3-235b-a22b-thinking-2507` and `xiaomi-mimo-v2-5`, and the same for `hy4-preview` and `nvidia-nemotron-3-nano-30b-a3b`.

`grok-41-fast` now goes to `grok-4-3`, where it used to return 404 with a message to use `grok-4-3`. `claude-sonnet-4-5` was already answered by `claude-sonnet-5-5` and still is. Remapped requests don't return the `x-venice-deprecated` or `x-venice-model-deprecation-*` headers.
