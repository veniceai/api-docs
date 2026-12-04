---
title: Image upscaling returns 422 for images that fail screening
date: 2026-11-06
type: changed
areas: [images, errors]
---

`POST /image/upscale` screens the input image before upscaling and returns 422 when moderation refuses it, without charging the request.

The error uses the standard content policy message, `Your prompt violates the content policy of Venice.ai or the model provider`. Before, the image went straight to the upscaler. Adult images are not refused by this check, and images that the upscaler's own moderation flags still return 200 with a placeholder image, as before.
