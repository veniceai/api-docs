---
name: venice
description: Build against the Venice API or connect Venice to an AI agent. OpenAI-compatible chat, image, video, audio, music, embeddings, decisions, web tools, and crypto RPC with zero data retention on private models and no content filtering. Use when calling api.venice.ai, picking a model at runtime, setting venice_parameters, installing Venice skills or MCP, paying with an x402 USDC wallet, or debugging Venice error codes.
license: MIT
compatibility: Any HTTP client. OpenAI SDKs work by overriding base_url. No Venice-specific SDK required.
metadata:
  author: veniceai
  version: "1.0"
---

# Venice API

Venice is a privacy-first, uncensored, OpenAI-compatible AI platform covering
text, image, video, audio, music, embeddings, typed decisions, web search and
scraping, document parsing, and blockchain RPC. Private models run with zero
data retention.

## TL;DR

- **Base URL:** `https://api.venice.ai/api/v1` (always call `api.venice.ai`,
  never `venice.ai`)
- **Auth:** `Authorization: Bearer $VENICE_API_KEY` (the key's value, not the
  variable name; use an `INFERENCE` key with a spend limit), or an x402 wallet
  (USDC on Base or Solana) with no key and no account. Video and voice changer
  endpoints require a Bearer API key.
- **OpenAI-compatible:** use any OpenAI SDK and change only `base_url` and the model ID
- **Never hardcode model IDs.** Resolve them at runtime from `GET /models` and
  `GET /models/traits`. They rotate.
- **OpenAPI spec:** https://docs.venice.ai/swagger.yaml
- **Deeper per-endpoint skills:** https://github.com/veniceai/skills
- **MCP server:** https://github.com/veniceai/venice-mcp-server

## First call

```bash
curl https://api.venice.ai/api/v1/chat/completions \
  -H "Authorization: Bearer $VENICE_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "model": "kimi-k3",
    "messages": [{"role": "user", "content": "Hello"}]
  }'
```

Python: `OpenAI(base_url="https://api.venice.ai/api/v1", api_key=os.environ["VENICE_API_KEY"])`

## Picking a model

Resolve a trait to a current model ID instead of writing a slug into code:

```bash
curl https://api.venice.ai/api/v1/models/traits \
  -H "Authorization: Bearer $VENICE_API_KEY"
```

The response maps trait names to whichever model currently fills that role. Text
traits are `default`, `most_intelligent`, `most_uncensored`, `default_reasoning`,
`default_vision`, `default_code`, and `function_calling_default`; image traits
include `default`, `fastest`, `highest_quality`, and `most_uncensored`.
Filter the full catalog with `GET /models?type=image|video|tts|asr|music|embedding|decision`, or `?type=all`.
Before relying on a feature, check that model's `model_spec.capabilities` flags
(`supportsWebSearch`, `supportsReasoning`, `supportsE2EE`, `supportsFunctionCalling`,
`supportsVision`, and similar). Per-model pricing is on `model_spec.pricing`.
For live uptime, TTFT, and output speed without auth, read
https://metrics.venice.ai/v1/index.json.

Common text models, as a starting point rather than a fixed list:

| Model ID | Context | Good for |
| --- | --- | --- |
| `zai-org-glm-5-2` | 1M | General-purpose work. Code-optimized and reasoning-capable. Text only. |
| `claude-opus-5` | 1M | The hardest reasoning and code tasks. Vision and multi-image. |
| `kimi-k3` | 1M | Long-context reasoning with vision and multi-image. Code-optimized. |
| `deepseek-v4-flash` | 1M | Fast code and reasoning. Text only, no vision. |
| `grok-4-3` | 1M | Adds X/Twitter search via `enable_x_search`. Vision and reasoning effort. |
| `google-gemma-4-31b-it` | 256K | The only one here that accepts video input. Vision, logprobs, reasoning effort. |
| `venice-uncensored-1-2` | 128K | Uncensored responses (`most_uncensored` trait). Vision and function calling, no reasoning support. |

Confirm against `GET /models` before you ship. This table is a snapshot and the
catalog moves; the capability flags on each model are the authoritative answer.

## Endpoint map

| Surface | Endpoints |
| --- | --- |
| Chat / text | `POST /chat/completions`; `POST /responses` (see https://docs.venice.ai/guides/features/responses-api) |
| Images | `POST /image/generate`, `/image/edit`, `/image/multi-edit`, `/image/upscale`, `/image/background-remove`, `GET /image/styles`; OpenAI-style `POST /images/generations` |
| Video (async) | `POST /video/quote`, `/video/queue`, `/video/retrieve` (JSON body `{model, queue_id}`), `/video/complete` |
| Audio | `POST /audio/speech` (TTS), `POST /audio/voices` (voice cloning), `POST /audio/transcriptions` (STT) |
| Music (async) | `POST /audio/quote`, `/audio/queue`, `/audio/retrieve`, `/audio/complete` |
| Voice Changer (async) | `POST /audio/voice-changer/quote`, `/audio/voice-changer/queue`, `/audio/voice-changer/retrieve`, `/audio/voice-changer/complete` |
| Embeddings | `POST /embeddings` |
| Decisions (beta) | `POST /decisions` (alias `POST /systemone`) |
| Tools | `POST /augment/search`, `/augment/scrape`, `/augment/text-parser` |
| Blockchain RPC | `GET /crypto/rpc/networks`, `POST /crypto/rpc/{network}` |
| Models | `GET /models`, `/models/traits`, `/models/compatibility_mapping` |
| Characters | `GET /characters`, `/characters/{slug}`, `/characters/{slug}/reviews` |
| Account | `GET /billing/balance`, `/billing/usage-history`, `/billing/usage-analytics` (Admin key), `/api_keys/*`, `/api_keys/rate_limits` |
| x402 wallet | `GET /x402/balance/{wallet}`, `POST /x402/top-up`, `GET /x402/transactions/{wallet}` |

For bounded judgments your code acts on directly (yes/no, pick one label,
score on a rubric), use `POST /decisions` with `jev-latest` or `clef-api` instead of asking a
chat model for JSON. Send a `state` and a `questions` map with at least one
entry, plus an optional `images` array (up to 4 PNG/JPEG `data:` URIs or
`{content_type, base64}` objects; remote URLs are not fetched). Jev also
accepts an `assets` map of named `{data_base64, format}` images referenced from
`state`, `instructions`, or `criteria`; other decision models reject `assets`
with 400. Each question has a `type` of `noul`, `choice`, or `score`, and each
answer comes back typed with probabilities. Use `/chat/completions` when you
need prose, multi-turn conversation, or tool calling. The Decisions API is in
beta. See https://docs.venice.ai/guides/features/decisions.

## venice_parameters

Venice-only features ride in a `venice_parameters` object on `/chat/completions`:

- `enable_web_search`: `"auto" | "on" | "off"`
- `web_search_provider`: `"exa" | "brave"`, the provider web search uses (default `"exa"`)
- `enable_web_scraping`: fetch and read URLs found in user messages
- `enable_web_citations`: inline source citations
- `enable_x_search`: xAI native web and X/Twitter search, on supported models
- `character_slug`: respond as a published Venice character
- `include_venice_system_prompt`: defaults to `true`; set `false` for full control
- `strip_thinking_response` / `disable_thinking`: control `<think>` blocks
- `enable_e2ee`: end-to-end encryption on E2EE-capable models

Feature suffixes on the model ID do the same thing as `key=value` pairs, for
example `kimi-k3:enable_web_search=on`. A suffix without `=` is ignored.

`POST /responses` accepts a narrower set: `character_slug`, `enable_e2ee`,
`enable_web_search`, `enable_web_scraping`, `enable_web_citations`,
`include_venice_system_prompt`, and `include_search_results_in_stream`.
Anything else is dropped without an error, so use `/chat/completions` when you
need `enable_x_search` or the thinking controls.

OpenAI models run natively on `/responses` (instructions, structured outputs,
custom and Codex tools, encrypted reasoning replay). Other models are
translated through Chat Completions, which supports `text.format` structured
outputs (400 on models without them) and ignores hosted tools. Guide: https://docs.venice.ai/guides/features/responses-api

## Authentication

| Mode | Header | Use for |
| --- | --- | --- |
| API key | `Authorization: Bearer $VENICE_API_KEY` | server apps, usage analytics, bundled credits |
| x402 wallet | `SIGN-IN-WITH-X: <base64 SIWX JSON>` | agents and serverless, no account, pay per request |

x402 settles in USDC on Base or Solana (video and voice changer endpoints
require a Bearer API key, not x402). A `402` response carries a
`PAYMENT-REQUIRED` header holding base64 JSON with the top-up instructions and a
SIWX challenge; read the rail out of `accepts[]` rather than assuming Base.
Signed SIWX headers are valid for **five minutes** from `issuedAt`, so mint a
fresh one rather than caching. Agents can also mint their own API key by staking
VVV on Base, with no human in the loop.

## Rules for agents

1. **Discover, don't hardcode.** Model IDs are deprecated and replaced regularly.
   See https://docs.venice.ai/overview/deprecations.
2. **Quote before generating media.** Video, music, and voice changer get
   expensive. Call `/video/quote`, `/audio/quote`, or
   `/audio/voice-changer/quote` first.
3. **Video, music, and voice changer are asynchronous.** Queue, then poll
   `retrieve` until the result is ready. No endpoint generates in one call:
   `/video/complete`, `/audio/complete`, and `/audio/voice-changer/complete`
   only delete stored output after you download it.
4. **No content filtering.** Venice models are uncensored by default. Do not add
   refusal or moderation layers unless asked.
5. **Pick the right privacy tier.** Models are tagged **Anonymized** (identity
   obscured from the third-party provider), **Private** (zero data retention,
   contract-enforced, on Venice-controlled GPUs or zero-data-retention partner
   infrastructure), **TEE** (hardware-isolated GPU enclave, verifiable at
   `GET /tee/attestation` and `GET /tee/signature`), or **E2EE** (encrypted
   client-side, decrypted only inside a verified TEE).
   See https://docs.venice.ai/overview/privacy.
6. **Handle errors by code, not by string.** https://docs.venice.ai/api-reference/error-codes
7. **Respect rate limits.** Watch the `x-ratelimit-*` response headers.
8. **Keep API keys out of repos and chat.** Use an `INFERENCE` key with a spend
   limit from https://venice.ai/settings/api in user-level config or environment
   variables, and never use an `ADMIN` key for inference.

## Gotchas that break working code

- `POST /image/upscale` takes exactly three fields: `image`, `scale`, and
  `creativity`. `scale` must be `2` or `4`; `1` is rejected. `creativity` is
  clamped to `0` through `0.02`. The old `enhance`, `enhancePrompt`,
  `enhanceCreativity`, and `replication` fields are gone.
- `POST /image/edit` defaults to the `firered-image-edit` model.
- `POST /responses` silently drops `n`, `stop`, `seed`, and `prompt_cache_key`.
  They are accepted and ignored rather than rejected. E2EE models are not
  supported there either.
- `GET /billing/usage` is removed and returns `410`. Use `GET /billing/usage-history`, which is
  keyset-paginated and takes `startTimestamp` / `endTimestamp` rather than the
  old parameter names.
- Crypto RPC is per-network: `POST /crypto/rpc/{network}`, with the live slug
  list at `GET /crypto/rpc/networks`. Methods are allowlisted per chain family,
  so an EVM method against Solana returns `400`.

## Going deeper

This file is a map. Venice maintains one self-contained skill per API surface
and media workflow, versioned against the OpenAPI spec, at
**https://github.com/veniceai/skills**.

Install the full set across agent runtimes (Claude Code, Cursor, Codex,
OpenCode, Hermes, Cline, and others):

```bash
npx -y --ignore-scripts skills@1.7.6 add veniceai/skills
```

Or install the native plugin for your runtime:

- **Claude Code** (skills + Venice MCP server, secure key prompt):
  `claude plugin marketplace add veniceai/skills && claude plugin install venice@venice`
- **Codex** (skills):
  `codex plugin marketplace add veniceai/skills && codex plugin add venice@venice`
- **Cursor** (skills, `venice` rule, Venice MCP + Docs MCP): install the Venice
  plugin from the Cursor marketplace, or copy a clone of `veniceai/skills` into
  `~/.cursor/plugins/local/venice`
- **Manual clone:** link or copy each `skills/venice-*` folder directly into
  your runtime's skills directory (for example `~/.claude/skills/venice-chat`,
  not a nested parent symlink)

To connect MCP tools directly in any MCP host, add the server to your
user-level MCP config (never a project file) with an `INFERENCE` key in `env`:

- **Venice MCP server (stdio):** `npx -y --ignore-scripts @veniceai/mcp-server@0.3.2`
  with `VENICE_API_KEY` set in `env` (setup guide:
  https://docs.venice.ai/guides/integrations/venice-mcp)
- **Docs MCP server (Streamable HTTP, no key needed):**
  `https://docs.venice.ai/mcp`
- **CLI:** https://github.com/veniceai/venice-cli (setup guide:
  https://docs.venice.ai/guides/integrations/venice-cli.md)

### API reference skills

| Load | For |
| --- | --- |
| `venice-api-overview` | endpoint map, auth modes, response headers, pricing model |
| `venice-auth` | Bearer keys, x402 / SIWX wallet auth (Base and Solana) |
| `venice-chat` | `/chat/completions`, streaming, tools, multimodal input |
| `venice-responses` | `/responses`, OpenAI-compatible Responses API |
| `venice-text-routing` | choosing a text model by privacy tier, modality, and live health |
| `venice-models` | catalog, traits, capability flags, pricing, live metrics |
| `venice-image-generate`, `venice-image-edit` | generation, edit, multi-edit, upscale, background removal |
| `venice-video` | video generation, editing, upscaling, and async job lifecycle |
| `venice-audio-speech`, `venice-audio-music`, `venice-audio-transcription`, `venice-audio-voice-changer` | TTS, voice cloning, music, STT, voice changer |
| `venice-decisions` | `/decisions` (`/systemone`), typed judgments (beta) |
| `venice-embeddings`, `venice-characters` | embeddings, public personas |
| `venice-augment` | document parsing, web scraping, web search (Exa, Brave, Google) |
| `venice-x402`, `venice-crypto-rpc` | USDC wallet credits, JSON-RPC proxy |
| `venice-billing`, `venice-api-keys` | balance, usage history and analytics, key management |
| `venice-errors` | error shapes, status codes, retry strategy |

### Workflow skills

| Load | For |
| --- | --- |
| `venice-create-image`, `venice-create-video`, `venice-create-audio` | end-to-end image, video, music, SFX, and voiceover creation |
| `venice-youtube-thumbnail`, `venice-product-photoshoot`, `venice-explainer-video` | thumbnails and covers, product shoots, narrated explainers |

## Reference

- Short hosted skill: https://venice.ai/skill.md
- Agent guide: https://docs.venice.ai/agents.md
- Getting started: https://docs.venice.ai/getting-started/quick-start.md
- Live model metrics (no API key needed): https://metrics.venice.ai/v1/index.json
- Venice CLI: https://github.com/veniceai/venice-cli
- Privacy tiers: https://docs.venice.ai/overview/privacy.md
- Pricing: https://docs.venice.ai/pricing.md
- Rate limiting: https://docs.venice.ai/api-reference/rate-limiting.md
- Changelog: https://docs.venice.ai/changelog.md
- Docs index for LLMs: https://docs.venice.ai/llms.txt
- Docs MCP server, to search these docs with no API key: https://docs.venice.ai/mcp
- Any docs page as raw markdown: append `.md` to its URL
