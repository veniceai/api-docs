---
title: Rate limit reset headers are documented as Unix timestamps
date: 2026-10-20
type: fixed
areas: [rate-limits]
---

The rate limit reference documents `x-ratelimit-reset-requests` and `x-ratelimit-reset-tokens` as Unix timestamps in milliseconds; only the documentation changed.

`x-ratelimit-reset-tokens` was previously described as seconds until reset.
