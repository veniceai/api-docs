---
title: Error docs say requests without credentials get 402
date: 2026-10-20
type: fixed
areas: [errors, x402]
---

The error reference says requests with no API key or x402 sign-in header get 402 with an x402 payment challenge; only the documentation changed.

The reference also states that only an invalid API key returns 401.
