---
title: See when an error lockout ends
date: 2026-10-24
type: new
areas: [rate-limits, errors]
---

429 responses for keys locked out by too many failed or unsupported-feature requests include a `Retry-After` header with the seconds until the window resets.

The value is in whole seconds, at least 1.
