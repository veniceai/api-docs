---
title: Claude adds leading developer messages to the system prompt
date: 2026-11-19
type: fixed
areas: [chat]
---

On Claude models, `developer` messages before the first user or assistant message join the system prompt and are cached with it.

They used to be sent as user turns and were never cached. They follow any `system` text, including the Venice system prompt. `developer` messages later in the conversation stay where they are, so adding one doesn't invalidate the cached system prompt. Other models already treated `developer` messages as system content.
