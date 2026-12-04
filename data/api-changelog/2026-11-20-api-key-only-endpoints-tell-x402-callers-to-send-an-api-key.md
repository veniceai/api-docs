---
title: API-key-only endpoints tell x402 callers to send an API key
date: 2026-11-20
type: improved
areas: [x402, errors]
---

Sending x402 credentials without an API key to an API-key-only endpoint returns 401 `X402_NOT_ACCEPTED` with instructions instead of the generic `Authentication failed`.

This covers video, voice changer, characters, API key management, billing, and the OpenAI-compatible `/v1/chat/completions`, `/v1/responses` and `/v1/models` routes. It applies when the request has a `SIGN-IN-WITH-X` header or an x402 payment header (`PAYMENT-SIGNATURE`, `X-402-Payment` or `X-PAYMENT`) and no `Authorization` header.

The `error` field reads `This endpoint does not accept x402. Send an API key instead (Authorization: Bearer <key>). Create a key at https://venice.ai/settings/api and see https://docs.venice.ai/guides/integrations/x402-venice-api#supported-routes for the endpoints that accept x402.`

A request with an invalid API key still gets the generic 401, and a request with no credentials still gets the x402 `402` challenge.
