---
title: FireRed and Qwen edits keep the input image's shape
date: 2026-11-06
type: fixed
areas: [images]
---

Edits on `firered-image-edit` and `qwen-edit-uncensored` without `aspect_ratio` keep the input image's proportions instead of snapping to the nearest of eight fixed sizes.

This applies to `/image/edit` and `/image/multi-edit` requests without `aspect_ratio` or with `aspect_ratio: "auto"`, including `qwen-edit-uncensored` called as `qwen-edit`.

These edits used to be snapped to the closest supported ratio, so a 4:3 photo came back as 3:2 at 1248×832, inputs between 0.9 and 1.25 width-to-height came back square, and a 9:19.5 screenshot came back as 9:16. The first input image now sets the output shape. Requests that set `aspect_ratio` are unchanged, and so is pricing.
