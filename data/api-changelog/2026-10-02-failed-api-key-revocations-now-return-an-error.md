---
title: Failed API key revocations return an error
date: 2026-10-02
type: fixed
areas: [api-keys, errors]
---

`DELETE /api_keys` returns 500 when revocation fails, instead of reporting success while the key stays active.

It used to return `{ "success": true }`.
