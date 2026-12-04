---
title: Image editing accepts images down to 128 by 128 pixels
date: 2026-12-01
type: improved
areas: [images]
---

`/image/edit` and `/image/multi-edit` accept source images with as few as 16,384 pixels, such as 128 by 128, down from 65,536 pixels (256 by 256).

The check counts total pixels, so any image of at least 16,384 pixels passes, and smaller images still get a 400. The maximum stays at 33,177,600 pixels. `POST /image/upscale` keeps its 65,536-pixel minimum.
