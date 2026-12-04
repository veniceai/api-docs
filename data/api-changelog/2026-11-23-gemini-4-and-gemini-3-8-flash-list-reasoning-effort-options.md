---
title: Gemini 4 and 3.8 Flash list their reasoning effort options
date: 2026-11-23
type: improved
areas: [models, chat]
---

`GET /models` reports `supportsReasoningEffort: true` for Gemini 4 and Gemini 3.8 Flash, with each model's accepted `reasoning_effort` values and default.

`model_spec.capabilities.reasoningEffortOptions` is `low`, `medium`, `high` and `xhigh` for `gemini-4-hydrogen` and `gemini-4-neon`, and `low`, `medium` and `high` for `gemini-4-argon`, `gemini-4-carbon` and `gemini-3-8-flash`. `defaultReasoningEffort` is `medium` for Argon and Carbon and `high` for the other three. Before, these models reported `supportsReasoningEffort: false` and listed no options.

`reasoning_effort: "medium"` on Gemini 3.8 Flash is now applied as medium; it used to be lowered to low.
