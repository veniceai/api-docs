---
title: Requests with null bytes in string fields return 400
date: 2026-10-23
type: changed
areas: [chat, audio, errors]
breaking: true
---

String fields in API requests, including chat message content and `/audio/speech` input, now reject the null character (U+0000) with a 400 validation error.

The error reports `String must not contain null bytes`.
