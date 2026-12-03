---
title: Send up to four images with decisions
date: 2026-10-20
type: new
areas: [decisions]
---

`POST /decisions` and `POST /systemone` accept an optional `images` array of 1 to 4 PNG or JPEG images.

Each image is a `data:` URI or a `{ content_type, base64 }` object of up to 13,631,488 characters. Remote image URLs are not fetched.
