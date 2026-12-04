---
title: Send images to Jev decisions
date: 2026-11-13
type: new
areas: [decisions]
---

`/decisions` and `/systemone` accept an `assets` map of images for `jev-latest`, keyed by the names that `state`, `instructions` or question criteria use for them.

Each asset has `data_base64`, the image bytes in base64 without a `data:` prefix, `format` (`png`, `jpg` or `jpeg`) and an optional `type`, which must be `image`. The map needs at least one entry, and multipart `part` names are rejected.

Sending `assets` to any other decision model returns 400 `assets is only supported on Jev`; Clef models keep using `images`. Before this change, Jev did not receive images.
