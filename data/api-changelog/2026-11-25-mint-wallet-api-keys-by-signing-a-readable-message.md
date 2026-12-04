---
title: Mint wallet API keys by signing a readable message
date: 2026-11-25
type: new
areas: [api-keys]
---

Pass `address` to `GET /api_keys/generate_web3_key` to get a readable key request `message`, and sign it with `personal_sign` instead of the token.

`address` is a query parameter, and the response still includes the `token`. The message names the wallet, the key type, `api.venice.ai` as the issuer, chain ID 8453, a nonce, and issue and expiry times 15 minutes apart. `POST /api_keys/generate_web3_key` takes the same `address`, `signature` and `token` fields, with `signature` now covering `message`. A token issued for one wallet is rejected with 400 for any other wallet. The message is not an EIP-4361 (Sign-In with Ethereum) message.
