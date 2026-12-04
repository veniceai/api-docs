---
title: The Responses created event carries the full response
date: 2026-10-27
type: fixed
areas: [responses]
---

The streamed `response.created` event carries the full response under `response`, as the OpenAI SDKs expect.

This applies when the `x-venice-responses-lane` response header is `compat`. The event keeps its previous top-level fields, which are now deprecated.
