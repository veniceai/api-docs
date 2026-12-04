---
title: Malformed prompt cache keys return 400
date: 2026-11-12
type: changed
areas: [chat, responses, errors]
breaking: true
---

`/chat/completions` and `/responses` return 400 for a `prompt_cache_key` with malformed Unicode, and `/responses` also returns 400 when it isn't a string or null.

Malformed Unicode means an unpaired UTF-16 surrogate, such as a lone `\ud800` escape in the JSON body, and the error reports `Prompt cache key must contain well-formed Unicode`. `/responses` previously ignored a `prompt_cache_key` of any other type.
