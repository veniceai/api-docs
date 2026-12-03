---
title: Older Claude model names resolve to Claude models
date: 2026-10-26
type: changed
areas: [models, chat, billing]
breaking: true
---

Older Claude model names now resolve to Claude models instead of `llama-3.3-70b` or a 404, and are billed at the resolved model's price.

Claude 3, 3.5, 3.7 and 4.0 Sonnet names such as `claude-3-5-sonnet-20241022` go to `claude-sonnet-5-5`, Claude 3, 3.5 and 4.5 Haiku names go to `claude-haiku-5-5`, and Claude 3, 4.0 and 4.1 Opus names go to `claude-opus-4-8`. `claude-opus-4-5-20251101` is now an alias of `claude-opus-4-5`, and keys restricted to private models still get `llama-3.3-70b` for the four names it served before.
