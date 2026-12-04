---
title: Five Gemini models accept JSON schemas as written
date: 2026-10-17
type: fixed
areas: [chat]
---

On five Gemini models, tool parameter schemas and `json_schema` response formats pass through as written, so schemas using `$ref` or `oneOf` no longer return 400.

This includes schemas that use `$ref`, `$defs`, `oneOf`, `allOf`, `examples` or type arrays such as `["string", "null"]`. The models are `gemini-4-argon`, `gemini-3-8-flash`, `gemini-3-7-flash`, `gemini-3-6-flash` and `gemini-3-5-flash-lite`.
