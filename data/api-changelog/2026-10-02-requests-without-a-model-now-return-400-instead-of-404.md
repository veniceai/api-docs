---
title: Requests without a model return 400 instead of 404
date: 2026-10-02
type: changed
areas: [errors]
---

API inference requests without a `model` field return 400 instead of 404.

The error message is `model is required`.
