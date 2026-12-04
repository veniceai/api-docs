---
title: x402 payment challenges follow the x402 spec
date: 2026-11-10
type: fixed
areas: [x402]
---

402 responses from x402-enabled endpoints list the Solana payment option as `solana:5eykt4UsFv8P8NJdTREpY1vzqKqZKvdp` instead of `solana`, and their sign-in-with-x challenge matches the x402 spec.

`accepts[].network` for Solana now uses the CAIP-2 form that `POST /x402/top-up` already used, so clients that match CAIP-2 networks no longer skip it. Base stays `eip155:8453`.

The sign-in-with-x challenge, in `extensions["sign-in-with-x"]` and in `siwxChallenge`, lists one `eip191` entry per EVM chain, which covers both regular and smart contract wallets, instead of separate `eip191` and `eip1271` entries. Its `info.nonce` is 32 hex characters instead of 21 characters, and a new `schema` field gives the JSON Schema of the proof to send in the `SIGN-IN-WITH-X` header. The `PAYMENT-REQUIRED` header carries the same changes.

The `SIGN-IN-WITH-X` documentation now describes the spec proof: a base64 JSON object with `domain`, `address`, `uri`, `version`, `chainId`, `type`, `nonce`, `issuedAt` and `signature`. Proofs that send the signed `message` instead are still accepted.
