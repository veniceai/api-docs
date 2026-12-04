---
title: Gemini models accept deeply nested JSON in tool results
date: 2026-12-03
type: fixed
areas: [chat, responses]
---

Gemini models accept tool results with deeply nested JSON or truncated JSON-like text, which used to return invalid-argument or recursion-depth errors.

Each tool result now reaches Gemini as text inside a `{"result": "..."}` object, the shape Google expects for function responses. This applies on Chat completions and Responses to `gemini-3-flash-preview`, `gemini-3-1-pro-preview`, `gemini-3-5-flash`, `gemini-3-5-flash-lite`, `gemini-3-6-flash`, `gemini-3-7-flash`, `gemini-3-8-flash`, `gemini-4-argon`, `gemini-4-carbon`, `gemini-4-hydrogen` and `gemini-4-neon`.
