---
title: See whether blocked image and video requests were refunded
date: 2026-12-02
type: new
areas: [images, video, billing, errors]
---

Image content-policy errors and video jobs that fail during submission include `credits_refunded`, which is `true` when the request ended without a charge.

`POST /image/generate`, `POST /images/generations`, `POST /image/edit` and `POST /image/multi-edit` add `credits_refunded` to their 422 content-policy response. It is `true` when nothing was charged and `false` when the image was generated and then rejected by moderation, which is charged. Other 422 errors, such as an input image over the pixel limit, don't include it.

When a video fails while it is being submitted, after `POST /video/queue` has returned its `queue_id`, every `POST /video/retrieve` poll returns that error with `credits_refunded`, including a content-policy block. Before, only generation failures carried the field. Errors that `/video/queue` returns directly are unchanged.
