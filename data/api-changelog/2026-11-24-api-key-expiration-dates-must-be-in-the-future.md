---
title: API key expiration dates must be in the future
date: 2026-11-24
type: changed
areas: [api-keys]
breaking: true
---

`POST /api_keys` and `POST /api_keys/generate_web3_key` return 400 when `expiresAt` is in the past, instead of creating a key that has already expired.

The validation message for `expiresAt` is `Must be in the future`. A date without a time means midnight UTC, so today's date is rejected. Leaving `expiresAt` out, or sending an empty string, still creates a key that does not expire. `PATCH /api_keys` does not change.
