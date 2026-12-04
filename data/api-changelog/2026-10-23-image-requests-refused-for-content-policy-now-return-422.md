---
title: Image requests refused for content policy return 422
date: 2026-10-23
type: changed
areas: [images, errors]
breaking: true
---

`/image/generate` and `/images/generations` return 422 when a prompt is refused for content policy, instead of sometimes returning 200 with a black image.

The 422 response includes `retryable` and, when available, `suggested_prompt` and `recommended_model`. Multi-variant `/image/generate` requests return the variants that succeeded and report the refused ones in `content_policy_violation_count` and the `x-venice-content-violation-count` header. Content refusals on `/image/edit` and `/image/multi-edit` now return the same 422 fields.
