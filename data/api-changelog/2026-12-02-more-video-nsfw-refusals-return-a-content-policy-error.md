---
title: More video NSFW refusals return a content-policy error
date: 2026-12-02
type: fixed
areas: [video, errors]
---

When a video model's own filter refuses NSFW content, Video returns the same 422 content-policy error as other refusals instead of a 400.

A refusal while the job is being submitted is returned on every `POST /video/retrieve` poll as 422 `Your prompt violates the content policy of Venice.ai or the model provider`. A refusal found while polling returns 422 with an `error` object of type `provider_content_policy`, which can include `recommended_model` and `credits_refunded`. Before, these refusals returned a 400 invalid-request error.
