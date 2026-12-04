---
title: Responses accepts web search calls sent back in input
date: 2026-11-04
type: fixed
areas: [responses]
---

`/responses` accepts `web_search_call` items in `input`, so sending back the output of a turn that searched the web no longer fails validation with 400.

Each item needs `id` and `status` (`in_progress`, `searching`, `completed`, `failed` or `incomplete`) and may include an `action` of type `search`, `open_page` or `find_in_page`. A replayed search call does not run a new search; a `web_search` tool in the request still does. In compatibility mode these items are left out of what the model sees, and in native mode they are forwarded with the rest of the input. Malformed `web_search_call` items return 400.
