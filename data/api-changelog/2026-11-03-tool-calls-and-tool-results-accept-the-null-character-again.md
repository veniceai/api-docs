---
title: Tool calls and tool results accept the null character again
date: 2026-11-03
type: fixed
areas: [chat, responses]
---

`/chat/completions` and `/responses` accept the null character (U+0000) in tool call arguments and tool results again, instead of returning a 400 validation error.

Tools that return raw file contents work again. On `/chat/completions`, the `content` of `tool` messages may contain U+0000; assistant `tool_calls` arguments were already accepted. On `/responses`, `function_call.arguments`, `custom_tool_call.input`, and a string `output` on `function_call_output` and `custom_tool_call_output` may contain it.

The null-character check added in October still applies to every other string field, including message content, `tool_call_id` and `name` on tool messages, the `call_id`, `name`, `namespace` and `id` of Responses items, and `/audio/speech` input. Those still return 400 with `String must not contain null bytes`.
