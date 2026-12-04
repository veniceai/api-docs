---
title: Kimi K3.1 Pro becomes a private model
date: 2026-11-04
type: changed
areas: [models, api-keys]
---

API keys restricted to private models can call `kimi-k3-1-pro`, which `GET /models` lists with `model_spec.privacy: "private"`.

Keys with `modelPrivacy` set to `PRIVATE_TEXT` or `PRIVATE_ONLY` used to get 403 for this model. `kimi-k3-1-pro-highspeed` is unchanged and still anonymized.
