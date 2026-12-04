---
title: Claude tool-calling loops read from the prompt cache
date: 2026-10-26
type: pricing
areas: [chat, billing]
---

On Claude models, earlier conversation history in tool-calling loops is read from the prompt cache, not billed again at the full input rate.

`cache_control` set on assistant and tool messages is now honored instead of dropped. When more than four cache markers are sent, the four most recent are kept.
