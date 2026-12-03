---
title: Image requests return 402 when the balance can't cover them
date: 2026-10-27
type: changed
areas: [images, billing]
breaking: true
---

Image requests return 402 up front when the balance can't cover the quoted price, instead of running and overdrawing the account.

The quoted price is reserved from the API key's balance before the request runs, and the 402 error code is `INSUFFICIENT_BALANCE`. This applies to `/image/generate`, `/images/generations`, `/image/edit`, `/image/multi-edit`, `/image/upscale` and `/image/background-remove`. The $0.10 minimum balance no longer applies to these endpoints, and x402 wallet requests are unchanged.
