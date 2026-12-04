---
title: Run tool search on the client with Responses
date: 2026-10-09
type: new
areas: [responses, chat]
breaking: true
---

`/responses` supports client-run tool discovery with `tool_search` and `defer_loading`, and `/chat/completions` returns 400 for these fields instead of ignoring them.

Discovery uses a `tool_search` tool with `execution: "client"` and `defer_loading` on function tools. `/responses` also supports `tool_search_call` and `tool_search_output` items in streamed output and replayed history.
