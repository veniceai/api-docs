---
title: Create Admin API keys with a wallet-signed message
date: 2026-11-26
type: new
areas: [api-keys]
---

Request a token with `apiKeyType=ADMIN`, sign the `message` it returns, and POST with `apiKeyType: "ADMIN"` to mint an Admin key.

`GET /api_keys/generate_web3_key` accepts an optional `apiKeyType` query parameter, `INFERENCE` (the default) or `ADMIN`, together with `address`. The returned `message` names the key type; for ADMIN it states that the key can create and delete other API keys and read billing for the wallet's Venice account. `POST /api_keys/generate_web3_key` then creates exactly the type named in the signed message.

A POST whose `apiKeyType` differs from the type in the signed message gets a 400 that names the GET request to use instead. Legacy tokens, requested without `address`, still mint INFERENCE keys only: a GET without `address` that asks for ADMIN gets a 400, and so does a legacy-token POST that asks for ADMIN. An unknown value gets 400 `Invalid "apiKeyType". Use "INFERENCE" or "ADMIN".`
