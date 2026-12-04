---
title: Detect retired models from response headers
date: 2026-11-30
type: new
areas: [models, chat, images, video]
---

When a request names a retired model and its replacement serves it, the response carries `x-venice-deprecated: true` and the replacement's id in `x-venice-deprecated-replacement`.

This applies to `POST /chat/completions`, `/image/generate`, `/images/generations`, `/image/edit`, `/image/multi-edit` and `/video/queue`. The response also carries `x-venice-model-deprecation-warning`, `The model <retired id> has been retired, so this request was served by <replacement id>. Update your requests to use <replacement id> or another model. See more at https://docs.venice.ai/overview/deprecations`, and `x-venice-model-deprecation-date` with the retirement date when one is recorded. Before, these responses carried no deprecation headers.

Names that reached the replacement without the retired model's own id, such as `-latest` aliases and dated model names, don't get the headers.
