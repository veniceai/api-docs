---
title: Guide Luma Uni-1 edits with up to eight reference images
date: 2026-11-30
type: new
areas: [images]
---

`luma-uni-1-edit` and `luma-uni-1-max-edit` take up to 9 images on `/image/multi-edit`: the first is the image to edit, and up to 8 more guide it.

Both models used to accept one image and returned 400 `Model '<id>' only supports a single input image` for more. `GET /models` now reports `combineImages: true` and `maxInputImages: 9` for them, and lists `pricing.inputImages` with one included image and $0.00345 for each additional one. A one-image edit costs the same as before: $0.06 on Uni-1 and $0.13 on Uni-1 Max.
