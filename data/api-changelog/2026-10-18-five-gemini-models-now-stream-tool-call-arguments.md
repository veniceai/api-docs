---
title: Five Gemini models stream tool-call arguments incrementally
date: 2026-10-18
type: fixed
areas: [chat]
---

On five Gemini models, streamed tool-call arguments now arrive incrementally, so long tool calls no longer time out with 504.

The arguments previously arrived all at once when the call completed. The models are `gemini-4-argon`, `gemini-3-8-flash`, `gemini-3-7-flash`, `gemini-3-6-flash` and `gemini-3-5-flash-lite`.
