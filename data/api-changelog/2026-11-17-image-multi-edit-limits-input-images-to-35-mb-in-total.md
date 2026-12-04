---
title: Multi-edit caps input images at 35 MB in total
date: 2026-11-17
type: changed
areas: [images]
breaking: true
---

`/image/multi-edit` returns 400 when images sent as URLs or base64 add up to more than 35 MB.

The error is `INVALID_REQUEST` with `Images exceed the maximum total size of 35MB.` Each image can still be up to 25 MB.

Venice stops downloading image URLs as soon as the total passes 35 MB. Files uploaded as `multipart/form-data` don't count toward the total. Model and option checks now run before any image is downloaded.
