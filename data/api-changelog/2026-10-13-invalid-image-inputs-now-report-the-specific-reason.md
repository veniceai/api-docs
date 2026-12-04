---
title: Invalid image inputs report the specific reason
date: 2026-10-13
type: improved
areas: [chat, responses, errors]
---

When an image input on `/chat/completions` or `/responses` fails validation, the 400 `INVALID_IMAGE_FORMAT` message now ends with the specific reason.

Reasons include an image smaller than 64x64 pixels, an SVG, a missing `data:image/...;base64,` prefix or undecodable data.
