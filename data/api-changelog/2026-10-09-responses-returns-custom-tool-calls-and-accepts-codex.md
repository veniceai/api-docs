---
title: Responses returns custom tool calls and takes Codex requests
date: 2026-10-09
type: changed
areas: [responses]
breaking: true
---

`/responses` returns custom tool calls as `custom_tool_call` items instead of function calls, and accepts the fields Codex sends that used to return 400.

Custom tool calls come back this way in compatibility mode, when the `x-venice-responses-lane` response header is `compat`. Each `custom_tool_call` item carries the raw `input`, and streams use custom-tool stream events. Compatibility mode also applies `instructions` as system instructions, keeps the `namespace` of namespaced tools, and accepts a `tool_choice` of type `custom`.

Codex sends the `client_metadata` field and `additional_tools` input items.
