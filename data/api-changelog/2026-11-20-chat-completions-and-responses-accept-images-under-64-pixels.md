---
title: Chat accepts images under 64 pixels
date: 2026-11-20
type: improved
areas: [chat, responses]
---

Image inputs to `/chat/completions` and `/responses` no longer have to be at least 64×64 pixels.

Smaller or thin images, such as a 1200×60 screenshot of a notification, used to fail with 400 `INVALID_IMAGE_FORMAT`. The minimum applied to `image_url` parts in `/chat/completions` messages, `input_image` items on `/responses`, and screenshots returned in Responses tool output. Every image in the conversation history is checked on each request, so one small image made every later request in that conversation fail. Small images sent as `file` content parts are now passed to the model as images too.

Image generation, editing, multi-edit and upscaling keep their own minimum sizes. Some models still reject very small or very thin images with their own error.
