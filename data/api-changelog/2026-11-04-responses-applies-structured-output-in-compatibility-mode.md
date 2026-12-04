---
title: Responses applies structured output instead of ignoring it
date: 2026-11-04
type: changed
areas: [responses]
breaking: true
---

On non-OpenAI models, `/responses` applies `text.format` instead of ignoring it, and returns 400 if the model doesn't support structured output.

This applies in compatibility mode, which serves non-OpenAI models, and OpenAI models when a request uses Venice features or sends `x-venice-responses-mode: compat`. A `text.format` of type `json_object` or `json_schema` (with `name`, `schema`, and optional `strict` and `description`) is now passed to the model as its response format, and `strict: true` schemas are adjusted the same way as on `/chat/completions`. These requests used to return 200 with free text.

Models without `model_spec.capabilities.supportsResponseSchema` now return 400 `text.format is not supported by this model. Use a model that supports structured output, or remove text.format.`, which counts toward the key's unsupported-feature error budget. A malformed `text.format` also returns 400, and a `text.format` of type `text` keeps plain text output.
