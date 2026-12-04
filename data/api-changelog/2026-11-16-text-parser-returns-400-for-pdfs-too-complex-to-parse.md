---
title: Text parser returns 400 for PDFs too complex to parse
date: 2026-11-16
type: changed
areas: [errors]
---

`/augment/text-parser` returns 400 instead of 500 when a PDF needs more memory than the parser allows.

The error is `INVALID_REQUEST` with `This document is too complex to parse. Try a smaller or simpler file.` It used to be 500 with `Failed to parse document`.
