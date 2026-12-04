---
title: Background removal returns 422 for oversized images
date: 2026-10-21
type: changed
areas: [images, errors]
---

`/image/background-remove` now returns 422 instead of 500 for images that exceed the model's pixel limit.
