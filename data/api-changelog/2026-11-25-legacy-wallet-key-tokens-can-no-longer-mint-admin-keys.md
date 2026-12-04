---
title: Legacy wallet key tokens can no longer mint Admin keys
date: 2026-11-25
type: changed
areas: [api-keys]
breaking: true
---

`POST /api_keys/generate_web3_key` returns 400 for `apiKeyType: "ADMIN"` when the signed token was requested without `address`.

Legacy tokens, those requested without `address`, mint Inference keys only. Since November 26, Admin keys can also be minted by signing the readable key request message. They can still be created in the API settings on venice.ai, or with `POST /api_keys` and an existing Admin key.
