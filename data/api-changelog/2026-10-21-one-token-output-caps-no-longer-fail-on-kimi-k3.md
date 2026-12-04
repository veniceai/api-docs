---
title: One-token output caps no longer fail on Kimi K3
date: 2026-10-21
type: fixed
areas: [chat, billing]
---

Requests that set `max_tokens` or `max_completion_tokens` to 1 no longer fail with 400 on `kimi-k3`.

On some models a cap of 1 is now raised to 2 tokens, and both tokens are billed.
