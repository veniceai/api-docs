---
title: Legacy wallet key tokens stop minting keys on December 26
date: 2026-11-25
type: deprecated
areas: [api-keys]
---

Signing the token from `GET /api_keys/generate_web3_key` without `address` to mint a key is deprecated and stops working at 00:00 UTC on December 26, 2026.

Until then, `GET` without `address` still returns a legacy token and `POST` still accepts a signature over it, and both responses carry `Deprecation: true`, a `Sunset` header with that date and a `Link` header to the API reference. After that date, `POST` rejects these tokens with 400 and a message that points to the readable message flow.
