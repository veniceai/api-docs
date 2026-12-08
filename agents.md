# Venice API — Agent Guide

> Instructions for AI agents using the Venice API: a privacy-first, uncensored, OpenAI-compatible AI platform for text, image, video, audio, music, embeddings, typed decisions, web search/scraping, document parsing, and blockchain RPC. Private models run with zero data retention.

## TL;DR

- **Base URL:** `https://api.venice.ai/api/v1` (always call `api.venice.ai`, never `venice.ai`)
- **Auth:** `Authorization: Bearer $VENICE_API_KEY`, using the key's value, not the variable name (use an `INFERENCE` key with a spend limit) — or **x402 wallet auth** (USDC on Base or Solana, no API key or account needed; video and voice changer endpoints require a Bearer API key)
- **OpenAI-compatible:** Use any OpenAI SDK; only change `base_url` and the model ID
- **Discover models at runtime:** `GET /models` (text), `GET /models?type=image|video|tts|asr|music|embedding|decision` (or `?type=all`) — never hardcode model lists; they change frequently
- **Model traits:** `GET /models/traits?type=text` maps trait names such as `default`, `default_code`, and `most_uncensored` to current model IDs; `?type=image` returns traits such as `default`, `fastest`, and `highest_quality`
- **Prices:** every model's price per token or per unit, plus web search and tool fees, at https://docs.venice.ai/pricing.md
- **OpenAPI spec:** https://docs.venice.ai/swagger.yaml
- **Full docs index:** https://docs.venice.ai/llms.txt (one-line-per-page) and https://docs.venice.ai/llms-full.txt (entire docs in one file)
- **Changelog:** https://docs.venice.ai/changelog.md lists each month's API changes and every model added, deprecated, removed or repriced; RSS at https://docs.venice.ai/changelog/rss.xml
- **Markdown pages:** append `.md` to any docs URL for the raw Markdown version, e.g. `https://docs.venice.ai/getting-started/quick-start.md`
- **Agent skills & plugins:** https://github.com/veniceai/skills — install the full set with `npx -y --ignore-scripts skills@1.7.6 add veniceai/skills` (or via the Claude Code, Cursor, or Codex plugins); hosted summaries at https://venice.ai/skill.md and https://docs.venice.ai/skill.md
- **Venice CLI:** https://github.com/veniceai/venice-cli (guide: https://docs.venice.ai/guides/integrations/venice-cli.md)
- **MCP server:** https://github.com/veniceai/venice-mcp-server (45 tools incl. billing, API keys, and TEE attestation, any MCP host)
- **Docs MCP server:** `https://docs.venice.ai/mcp` searches and reads these docs from any MCP client, with no API key

## Quick example

```bash
curl https://api.venice.ai/api/v1/chat/completions \
  -H "Authorization: Bearer $VENICE_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "model": "venice-uncensored-1-2",
    "messages": [{"role": "user", "content": "Hello"}]
  }'
```

Python (OpenAI SDK): `OpenAI(base_url="https://api.venice.ai/api/v1", api_key=os.environ["VENICE_API_KEY"])`

## Endpoints overview

| Surface | Endpoints |
| --- | --- |
| Chat / text | `POST /chat/completions` (streaming, vision, audio/video input, tool calling), `POST /responses` |
| Images | `POST /image/generate`, `/image/edit`, `/image/multi-edit`, `/image/upscale`, `/image/background-remove`, `GET /image/styles`, OpenAI-style `POST /images/generations` |
| Video | `POST /video/queue` → poll `POST /video/retrieve` with `{model, queue_id}` → optionally `POST /video/complete` to delete stored output; `POST /video/quote` for pricing |
| Audio | `POST /audio/speech` (TTS), `POST /audio/voices` (voice cloning), `POST /audio/transcriptions` (STT); music via `/audio/queue`, `/audio/retrieve`, `/audio/quote`, `/audio/complete`; voice changer via `/audio/voice-changer/quote`, `/audio/voice-changer/queue`, `/audio/voice-changer/retrieve`, `/audio/voice-changer/complete` |
| Embeddings | `POST /embeddings` |
| Decisions (beta) | `POST /decisions` (alias `POST /systemone`) |
| Tools | `POST /augment/search` (web search), `/augment/scrape` (URL → markdown), `/augment/text-parser` (PDF/DOCX/XLSX → text) |
| Blockchain RPC | `POST /crypto/rpc/{network}` — JSON-RPC to Ethereum, Base, Arbitrum, Optimism, Polygon, Solana, Starknet, and more (one key, batch up to 100); `GET /crypto/rpc/networks` for the live slug list |
| Models | `GET /models`, `/models/traits`, `/models/compatibility_mapping` |
| TEE verification | `GET /tee/attestation`, `GET /tee/signature` |
| Account | `GET /billing/balance`, `/billing/usage-history`, `/billing/usage-analytics` (Admin key; `/billing/usage` is removed and returns `410`), `/api_keys/*`, `/api_keys/rate_limits` |
| Characters | `GET /characters`, `/characters/{slug}`, `/characters/{slug}/reviews` |
| x402 wallet | `GET /x402/balance/{wallet}`, `POST /x402/top-up`, `GET /x402/transactions/{wallet}` |

## Venice-specific parameters

Pass `venice_parameters` (object) in `/chat/completions`:

- `enable_web_search`: `"auto" | "on" | "off"` — real-time web search
- `web_search_provider`: `"exa" | "brave"`, the provider web search uses (default `exa`)
- `enable_web_scraping`: scrape URLs found in user messages
- `enable_web_citations`: inline citations in responses
- `enable_x_search`: xAI native web + X/Twitter search (supported models)
- `character_slug`: respond as a Venice character persona
- `include_venice_system_prompt`: include/exclude Venice's default system prompt
- `strip_thinking_response` / `disable_thinking`: control `<think>` blocks on reasoning models
- `enable_e2ee`: toggle end-to-end encryption on E2EE-capable models

Feature suffixes also work on model IDs as `key=value` pairs, e.g. `venice-uncensored-1-2:enable_web_search=on` enables web search.

## Rules for agents

1. **Discover, don't hardcode.** Query `GET /models` and `GET /models/traits` at runtime to pick models. Model IDs are deprecated and replaced regularly (see https://docs.venice.ai/overview/deprecations).
2. **Quote before generating media.** Video, music, and voice changer can be expensive — use `/video/quote`, `/audio/quote`, and `/audio/voice-changer/quote` first.
3. **Respect rate limits.** Check `x-ratelimit-*` response headers; details at https://docs.venice.ai/api-reference/rate-limiting.
4. **Handle errors by code.** Error reference: https://docs.venice.ai/api-reference/error-codes.
5. **No content filtering.** Venice models are uncensored by default; do not add unnecessary refusal layers on top.
6. **Privacy tiers.** Models are tagged **Anonymized** (identity obscured from the third-party provider), **Private** (zero data retention, contract-enforced, on Venice-controlled GPUs or zero-data-retention partner infrastructure), **TEE** (hardware-isolated GPU enclave), or **E2EE** (client-side encryption, decrypted only inside a verified TEE). Pick per your privacy requirements: https://docs.venice.ai/overview/privacy.
7. **Autonomous key creation.** Agents can mint their own API key by staking VVV on Base — no human required: https://docs.venice.ai/guides/integrations/generating-api-key-agent. Or skip keys entirely with x402: https://docs.venice.ai/guides/integrations/x402-venice-api.

## Key guides

- Getting started: https://docs.venice.ai/getting-started/quick-start.md
- VVV & DIEM (stake for daily Venice credit): https://docs.venice.ai/overview/vvv-diem.md
- AI agents (apps, coding tools, agent tooling, SDKs, and frameworks): https://docs.venice.ai/guides/integrations/ai-agents.md
- Crypto RPC for agents: https://docs.venice.ai/guides/integrations/crypto-rpc-agents.md
- Venice CLI: https://docs.venice.ai/guides/integrations/venice-cli.md
- Venice MCP server: https://docs.venice.ai/guides/integrations/venice-mcp.md
- Venice Agent Skills: https://docs.venice.ai/guides/integrations/venice-skills.md
- Responses API (native for OpenAI models): https://docs.venice.ai/guides/features/responses-api.md
- Structured responses (JSON schema): https://docs.venice.ai/guides/features/structured-responses.md
- Reasoning models: https://docs.venice.ai/guides/features/reasoning-models.md
- File inputs (PDF/Office/code in chat): https://docs.venice.ai/guides/features/file-inputs.md
- Prompt caching: https://docs.venice.ai/guides/features/prompt-caching.md
- Model catalog methodology (families, normalized prices, privacy tiers): https://docs.venice.ai/models/methodology.md
- Machine-readable model catalog: https://docs.venice.ai/data/model-catalog.json, a JSON object with `families` (array of model families), `models` (keyed by model ID), `providers`, `counts` and `generatedAt`, rebuilt hourly from `GET /models`. Still call `GET /models` at runtime to pick a model.
- Model performance: https://docs.venice.ai/data/model-performance.json, each text model's 24-hour uptime and its time to first token and output speed over the last hour, 4 hours and 24 hours, with the periods each chart draws, keyed by model ID and refreshed hourly. How they're measured: https://docs.venice.ai/models/methodology.md
- Model benchmarks: https://docs.venice.ai/data/model-benchmarks.json, Venice's own GPQA Diamond scores for text models, run through the Venice API, one run per reasoning setting with its accuracy, 95% confidence interval, token use and date, keyed by model ID. How they're run: https://docs.venice.ai/models/methodology.md
- Live model metrics: https://metrics.venice.ai/v1/index.json, each text model's 24-hour uptime and its time to first token (p50 to p99) and output speed over the last hour, 4 hours and 24 hours, straight from Venice, refreshed every 5 minutes and readable without auth. Read it at call time to pick a model by speed and health, or to fall back when one is slow or down. https://metrics.venice.ai/v1/models/{model_id}.json adds each quarter hour's uptime status; treat `insufficient_data` and `no_data` as no data, not as healthy.

## Documentation repo (this project)

When editing English `.mdx` pages that have locale copies under `ar/`, `de/`, `es/`, `fr/`, `it/`, `ko/`, `pt-BR/`, or `zh/`:

- Edit the English source only unless you are deliberately updating every locale by hand.
- Do not add new localized nav entries in `docs.json` for pages you have not translated — add the English path only; Mintlify regenerates locale files and nav after merge to `main`.
- Do not commit plan or design scratch files (`docs/plans/`, `docs/superpowers/`).
- Never link to or leak information from internal documents, such as work tickets or product design documents. This applies to docs pages, code comments, commit messages, and pull request descriptions. Do not include URLs to internal documents, and do not quote, paraphrase, or summarize their contents. Only publish information that is already public or has been explicitly approved for publication.
