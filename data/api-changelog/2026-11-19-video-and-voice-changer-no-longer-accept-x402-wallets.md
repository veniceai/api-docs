---
title: Video and voice changer no longer accept x402 wallets
date: 2026-11-19
type: removed
areas: [x402, video, audio]
breaking: true
---

The video and voice changer queue, retrieve and complete endpoints accept only an API key, and x402 wallet requests (`SIGN-IN-WITH-X`) get 401.

The video endpoints are `/video/queue`, `/video/retrieve` and `/video/complete`, and the voice changer endpoints are `/audio/voice-changer/queue`, `/audio/voice-changer/retrieve` and `/audio/voice-changer/complete`. `POST /video/quote` and `POST /audio/voice-changer/quote` still need no authentication.

x402 wallets still work on chat completions, Responses, embeddings, decisions, the image endpoints, speech, transcription, voice cloning (`/audio/voices`), the audio queue, retrieve and complete endpoints, web search, scrape, the text parser and crypto RPC. The API reference no longer lists wallet authentication or the x402 `402` responses for the six endpoints.
