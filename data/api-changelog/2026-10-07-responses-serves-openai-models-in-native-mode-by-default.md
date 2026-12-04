---
title: Responses follows OpenAI's format exactly for OpenAI models
date: 2026-10-07
type: changed
areas: [responses]
breaking: true
---

`/responses` serves OpenAI models in OpenAI's exact Responses format by default; send `x-venice-responses-mode: compat` to keep the previous behavior.

In native mode, the new default for OpenAI models, `instructions` and `text.format` are applied, and an invalid `text.format` now returns 400 instead of being ignored. Output items, IDs and stream events follow the OpenAI Responses format exactly, and the Venice system prompt is off unless `venice_parameters.include_venice_system_prompt` is `true`.

Set the header to `native` to require native mode, and read the `x-venice-responses-lane` response header to see which mode served a request.
