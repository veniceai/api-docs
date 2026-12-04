---
title: OpenAI models ignore min-p instead of failing
date: 2026-11-25
type: fixed
areas: [chat]
---

Chat completions requests to OpenAI's GPT models succeed with `min_p` dropped, instead of failing because OpenAI doesn't accept it.

This covers the OpenAI models from GPT-4o and GPT-4o mini through GPT-6.2. Other sampling parameters are sent as before.
