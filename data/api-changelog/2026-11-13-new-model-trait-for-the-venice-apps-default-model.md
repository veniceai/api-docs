---
title: Use the Venice app's default model with a trait
date: 2026-11-13
type: new
areas: [models]
---

The new `app_default` trait points to the model the Venice app presents as its default, `deepseek-v4-1-flash-1017-uncensored` at launch.

The trait appears in that model's `model_spec.traits` on `GET /models` and in `GET /models/traits`, and `model: "app_default"` resolves to it like any other trait. It is set separately from `default`, the API's default model, and both point to the same model today.
