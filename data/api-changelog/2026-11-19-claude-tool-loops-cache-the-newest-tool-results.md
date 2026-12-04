---
title: Claude tool loops cache the newest tool results
date: 2026-11-19
type: fixed
areas: [chat, billing]
---

On Claude models, each round of a `/chat/completions` tool loop is no longer billed as uncached input and then again as a cache write.

When a chat completions request to a Claude model ends with tool results, automatic prompt caching puts its conversation breakpoint on those results. Before, the breakpoint sat on the previous round's tool results, one round behind. Requests that end with a regular user message keep the breakpoint on the second-to-last user message, so a final turn that is never continued doesn't pay the cache-write premium.
