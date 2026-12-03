---
title: Image detail reaches the model instead of being dropped
date: 2026-10-09
type: fixed
areas: [chat, responses]
---

Image inputs on `/chat/completions` and `/responses` now pass `detail` (`auto`, `low` or `high`) to the model instead of dropping it.

They also accept `detail: "original"`, which is treated as `high` on models that do not support it. An explicit `high` can increase image-token usage and cost.
