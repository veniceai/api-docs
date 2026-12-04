---
title: x402 sign-in errors name the check that failed
date: 2026-11-10
type: improved
areas: [x402, errors]
---

Sign-in-with-x 401s on every endpoint add `invalidReason` with the x402 spec's code, and the x402 balance and transactions endpoints return specific `X402_SIGN_IN_*` codes.

`GET /x402/balance/{walletAddress}` and `GET /x402/transactions/{walletAddress}` answer a rejected sign-in-with-x proof with its specific `X402_SIGN_IN_*` code and message. Those two endpoints previously returned `X402_INVALID_SIGN_IN` with `Invalid Sign-in-with-x signature` for every rejected proof, and that code is no longer used. A request without the header still gets 402.

`invalidReason` carries the spec's `invalid_siwx_*` code and is present only when the spec names the failed check, for example `invalid_siwx_nonce` for a reused or missing nonce, `invalid_siwx_issued_at_too_old` or `invalid_siwx_expired` for an expired proof, and `invalid_siwx_signature` for a bad signature.

When the signature can't be checked, for example because the network call that verifies a smart contract wallet failed, the 401 now carries `X402_SIGN_IN_VERIFIER_ERROR` with `Signature verification is temporarily unavailable` and `invalidReason: invalid_siwx_verifier_error`, instead of `X402_SIGN_IN_PARSE_ERROR`.
