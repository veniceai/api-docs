---
title: Send images to DeepSeek V4.1 Flash 1017 Ultrafast
date: 2026-11-07
type: new
areas: [chat, models]
---

`deepseek-v4-1-flash-1017-ultrafast` accepts up to 10 images per request, and `GET /models` reports `supportsVision` and `supportsMultipleImages` for it.

The model launched on November 6 without image input, and requests to it with image content returned 400 until this change.
