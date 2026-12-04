---
title: Failed requests count once toward the lockout limit
date: 2026-10-02
type: fixed
areas: [rate-limits, errors]
---

Each failed response counts once, so keys are locked out after 50 failures in 30 seconds.

JSON error responses previously counted twice, which locked keys out after 25 failures in 30 seconds instead of 50.
