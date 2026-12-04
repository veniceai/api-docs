---
title: Cache markers on tool results are no longer dropped
date: 2026-11-19
type: fixed
areas: [chat]
---

`cache_control` on a `tool` message's content part or on a `tool_result` content block is kept, so Claude models cache up to that point.

It used to be dropped without an error, and nothing was cached. Both forms become string-content tool messages before validation, and the marker moves onto the message. Markers with a `ttl` other than `5m` or `1h`, and a one-hour marker that would come after a five-minute one, are still dropped, because Claude models reject them.
