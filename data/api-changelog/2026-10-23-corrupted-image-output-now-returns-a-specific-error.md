---
title: Corrupted image output returns a specific error
date: 2026-10-23
type: improved
areas: [images, errors]
---

When a model returns a corrupted image, image generation and edit endpoints return a 500 saying so, instead of an unknown error.

The message is `The provider returned a corrupted image` instead of `An unknown error occurred`.
