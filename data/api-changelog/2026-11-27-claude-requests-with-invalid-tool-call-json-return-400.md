---
title: Claude requests with invalid tool call JSON return 400
date: 2026-11-27
type: fixed
areas: [chat, errors]
---

Chat completions requests to Claude models return 400 at once when an assistant message's `tool_calls[].function.arguments` isn't valid JSON, instead of 500 after retries.

The response is 400 with `error: "Invalid request parameters"` and `details: "Invalid JSON in tool call arguments"`. Before, the request was retried three times and then returned 500 `Inference processing failed`.
