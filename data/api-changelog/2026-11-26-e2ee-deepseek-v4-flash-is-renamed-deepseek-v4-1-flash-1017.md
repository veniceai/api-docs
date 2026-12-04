---
title: E2EE DeepSeek V4 Flash is renamed DeepSeek V4.1 Flash 1017
date: 2026-11-26
type: changed
areas: [models, chat]
---

`e2ee-deepseek-v4-flash` is now `e2ee-deepseek-v4-1-flash-1017`, and the old id keeps working as an alias.

Requests that send `e2ee-deepseek-v4-flash` resolve to `e2ee-deepseek-v4-1-flash-1017`, responses report `model: e2ee-deepseek-v4-1-flash-1017`, and `GET /models` lists only the new id. Context and output limits are unchanged.

The price changed the same day to $0.30 per million input tokens, $1.20 per million output tokens and $0.006 per million cached input tokens, from $0.182, $0.373 and $0.038.
