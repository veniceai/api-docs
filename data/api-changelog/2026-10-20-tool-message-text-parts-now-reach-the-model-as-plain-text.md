---
title: Tool message text parts reach the model as plain text
date: 2026-10-20
type: fixed
areas: [chat]
---

`/chat/completions` tool messages whose `content` is an array of text parts now reach the model as plain text instead of serialized JSON.

This lowers prompt tokens and stops `cache_control` values from leaking into the model's input.
