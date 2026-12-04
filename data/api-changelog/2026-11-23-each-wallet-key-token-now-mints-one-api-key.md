---
title: Each wallet key token mints only one API key
date: 2026-11-23
type: changed
areas: [api-keys]
breaking: true
---

A signed token from `GET /api_keys/generate_web3_key` mints one API key; sending it to `POST /api_keys/generate_web3_key` again returns 401.

Before, one token and signature could mint any number of keys until the token expired 15 minutes after it was issued. A reused token now gets `AUTHENTICATION_FAILED` with `This token has already been used to mint an API key. Request a new token from GET /api/v1/api_keys/generate_web3_key and sign it.` Request a new token for each key. If creating the key fails, the same token can be sent again.
