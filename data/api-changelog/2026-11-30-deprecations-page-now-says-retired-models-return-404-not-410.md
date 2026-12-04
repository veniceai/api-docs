---
title: Deprecations page says retired models return 404, not 410
date: 2026-11-30
type: fixed
areas: [models, errors]
---

The deprecations page says a request for a retired model returns 404 when no replacement answers it; it used to say 410 Gone.

When the retired model has a published replacement, the 404 message names it, for example ``The model `old-model` has been deprecated. Please use `new-model` instead.`` Without one, the request gets the usual 404 `Specified model not found` message. The API itself did not change.
