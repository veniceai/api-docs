---
title: Responses skips web search when web access is turned off
date: 2026-11-02
type: fixed
areas: [responses, search]
---

A `web_search` tool with `external_web_access: false` no longer runs a web search or adds a search charge on `/responses`.

Before, the flag was dropped. In compatibility mode the tool turned on live web search, and on OpenAI models a top-level declaration moved the request to compatibility mode, or returned 400 when `x-venice-responses-mode: native` was sent. Now a top-level `web_search` tool with `external_web_access: false` is left out of native requests and does not enable search in compatibility mode. It no longer forces OpenAI models out of native mode. In native mode, a `tool_choice` that forces web search becomes `"none"` when other tools remain and is dropped when none do.

Search tools without the flag, and search tools loaded through `additional_tools` or `tool_search_output` items, work as before.
