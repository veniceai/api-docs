---
title: Responses runs X Search for tools loaded mid-conversation
date: 2026-11-06
type: fixed
areas: [responses, search]
---

An `x_search` tool loaded through an `additional_tools` input item on `/responses` turns on X Search with its filters, as a top-level `x_search` tool does.

This applies on models that support X Search. These requests used to run without X Search. When both are present, the top-level tool's filters apply. An `x_search` tool with invalid filters, such as more than 10 `allowed_x_handles`, now returns 400 before any charge, whether it is declared in `tools`, `additional_tools` or `tool_search_output`; it used to be accepted.
