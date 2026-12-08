# Venice API — Claude Guide

> Context for Claude and Claude Code when building against the Venice API. The full agent guide lives at https://docs.venice.ai/agents.md — read that first; this file adds Claude-specific notes.

## Essentials

- **Base URL:** `https://api.venice.ai/api/v1` (always call `api.venice.ai`, never `venice.ai`)
- **Auth:** `Authorization: Bearer $VENICE_API_KEY`, using the key's value, not the variable name (use an `INFERENCE` key with a spend limit) — or x402 USDC wallet auth with no key (video and voice changer endpoints require a Bearer API key)
- **OpenAI-compatible:** Anthropic-style SDKs are not used here; use the OpenAI SDK with a custom `base_url`, or plain HTTP
- **Docs index:** https://docs.venice.ai/llms.txt · **Everything in one file:** https://docs.venice.ai/llms-full.txt
- **Any docs page as Markdown:** append `.md` to its URL
- **OpenAPI spec:** https://docs.venice.ai/swagger.yaml

## Claude Code specifics

- **Use Venice models inside Claude Code:** follow https://docs.venice.ai/guides/integrations/claude-code.md
- **Install the official Claude Code plugin** (adds all Venice skills plus the Venice MCP server, and prompts securely for your API key):
  ```bash
  claude plugin marketplace add veniceai/skills
  claude plugin install venice@venice
  ```
  Or install only the skills with:
  ```bash
  npx -y --ignore-scripts skills@1.7.6 add veniceai/skills
  ```
- **Venice MCP server** (45 tools: chat, image, video, audio, music, embeddings, web augment, characters, crypto RPC, TEE attestation, billing, API keys):
  https://github.com/veniceai/venice-mcp-server — works with Claude Desktop and Claude Code as an MCP host
- **Search these docs from Claude Code** with the docs MCP server, no API key needed:
  ```bash
  claude mcp add --transport http venice-docs https://docs.venice.ai/mcp
  ```

## Working rules

1. Discover models at runtime via `GET /models` and `GET /models/traits` — never hardcode model IDs in generated code; they rotate (see https://docs.venice.ai/overview/deprecations.md).
2. Venice is uncensored by default and retains no prompt or output data on Private, TEE, or E2EE models. Do not wrap responses in extra refusal or moderation layers unless the user asks.
3. For media generation, get a price first: `POST /video/quote`, `POST /audio/quote`, or `POST /audio/voice-changer/quote`. All three surfaces are queued and polled; `/complete` only deletes stored output after you download it.
4. Use `venice_parameters` for Venice-only features (web search, `web_search_provider`, characters, thinking control, E2EE). See https://docs.venice.ai/agents.md for the full list.
5. E2EE models are not supported on `POST /responses` — use `/chat/completions` for those.

## Key links

- Quick start: https://docs.venice.ai/getting-started/quick-start.md
- Venice Skills guide: https://docs.venice.ai/guides/integrations/venice-skills.md
- Live model metrics: https://metrics.venice.ai/v1/index.json
- Privacy tiers (Anonymized / Private / TEE / E2EE): https://docs.venice.ai/overview/privacy.md
- Pricing: https://docs.venice.ai/pricing.md
- Error codes: https://docs.venice.ai/api-reference/error-codes.md
- Rate limiting: https://docs.venice.ai/api-reference/rate-limiting.md
- Changelog: https://docs.venice.ai/changelog.md
