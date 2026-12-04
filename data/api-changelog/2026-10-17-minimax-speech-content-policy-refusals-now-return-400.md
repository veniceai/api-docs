---
title: MiniMax speech content policy refusals return 400
date: 2026-10-17
type: changed
areas: [audio, errors]
---

Speech requests on `tts-minimax-speech-02-hd` that are refused for content policy now return 400 instead of 500, and are still not charged.

The error message is `The request was rejected due to content policy violations.`
