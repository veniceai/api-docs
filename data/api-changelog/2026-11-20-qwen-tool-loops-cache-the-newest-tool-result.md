---
title: Qwen tool loops cache the newest tool result
date: 2026-11-20
type: fixed
areas: [chat, billing]
---

On Qwen 3.7 Plus and Qwen 4 Max, earlier tool loop rounds are read from cache, not just the system prompt.

Automatic prompt caching marks the newest tool result when a request ends with one. Before, the automatic marker sat on the message before the last user message, which during a tool loop is the user's opening question. Plain chat turns keep that placement.
