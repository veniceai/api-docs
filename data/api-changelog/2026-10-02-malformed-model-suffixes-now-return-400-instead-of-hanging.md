---
title: Malformed model suffixes return 400 instead of hanging
date: 2026-10-02
type: fixed
areas: [chat, responses, errors]
---

Chat and Responses requests whose model feature suffix contains invalid URL encoding now return 400 instead of hanging until the client times out.
