---
title: Image edits that use a model alias are billed
date: 2026-10-25
type: fixed
areas: [images, billing]
---

`/image/edit` and `/image/multi-edit` requests that name a model by an alias, such as `qwen-edit`, are now charged at the resolved model's price.

These edits were previously not billed.
