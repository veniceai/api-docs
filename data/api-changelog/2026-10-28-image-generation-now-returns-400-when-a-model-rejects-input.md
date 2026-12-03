---
title: Image generation returns 400 when a model rejects input
date: 2026-10-28
type: changed
areas: [images, errors]
---

`/image/generate` and `/images/generations` return 400 when the model rejects a request's input, instead of a 500 or the model's raw error text.

The 400 carries the API's own error message. `/image/edit` and `/image/multi-edit` keep their status codes but also return Venice's message.
