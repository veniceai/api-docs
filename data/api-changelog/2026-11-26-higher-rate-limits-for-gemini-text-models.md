---
title: Gemini text models get higher rate limits
date: 2026-11-26
type: improved
areas: [rate-limits]
---

Eight Gemini text models allow 1,000 requests per minute on the Paid and Partner tiers, with no tokens-per-minute limit.

The models are `gemini-4-carbon`, `gemini-4-argon`, `gemini-4-neon`, `gemini-4-hydrogen`, `gemini-3-8-flash`, `gemini-3-7-flash`, `gemini-3-6-flash` and `gemini-3-5-flash-lite`. They were limited to 100 requests and 2,000,000 tokens per minute on the Paid tier, and 200 requests and 4,000,000 tokens per minute on the Partner tier. `GET /api_keys/rate_limits` returns the new values.
