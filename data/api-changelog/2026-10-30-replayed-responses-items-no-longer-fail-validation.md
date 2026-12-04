---
title: Replayed Responses items no longer fail validation
date: 2026-10-30
type: fixed
areas: [responses]
---

Items from `/responses` carry IDs with the prefix for their item type, so replaying them in a later request no longer fails validation.

This applies when the `x-venice-responses-lane` response header is `compat`.
