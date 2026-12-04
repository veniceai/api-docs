---
title: Ten text models list higher output token limits
date: 2026-11-03
type: improved
areas: [models, chat]
---

`GET /models` lists higher `maxCompletionTokens` for ten text models, up to 262,144 tokens for the DeepSeek V4 models.

The new values are 262,144 for `deepseek-v4-flash`, `deepseek-v4-flash-0731`, `deepseek-v4-pro` and `deepseek-v4-pro-0813` (up from 32,768) and for `deepseek-v4-1-flash` and `deepseek-v4-1-flash-1017` (up from 131,072); 131,072 for `minimax-m3-preview` (up from 65,536); 102,400 for `nvidia-nemotron-3-5-super-vl-120b-a12b` (up from 32,768); and 16,384 for `google-gemma-4-26b-a4b-it` and `google-gemma-4-31b-it` (up from 8,192).

The API did not reject a larger `max_tokens` or `max_completion_tokens` on these models before, so only the listed limit changed. The new values are what these models accept.
