---
title: Responses returns 400 for features it can't serve
date: 2026-10-24
type: changed
areas: [responses]
breaking: true
---

`/responses` returns 400 when a request to an OpenAI model uses a feature it can't serve, instead of silently dropping it.

This applies to requests sent without an `x-venice-responses-mode` header. Such requests used to get 200.

The rejected features include `previous_response_id`, `conversation`, stored prompts, `background`, the `flex` and `priority` service tiers, hosted tools such as `code_interpreter`, `file_search`, `image_generation` and `mcp`, and `file_id`, `file_url` or `item_reference` inputs.
