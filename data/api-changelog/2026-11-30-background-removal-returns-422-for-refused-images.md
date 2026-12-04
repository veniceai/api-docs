---
title: Background removal returns 422 for refused images
date: 2026-11-30
type: changed
areas: [images, errors]
---

`/image/background-remove` screens input images and returns 422 with no charge when one is refused, instead of 500.

The 422 body carries `Your prompt violates the content policy of Venice.ai or the model provider`, and the request isn't charged. A refused image used to return 500 `Background removal failed`.
