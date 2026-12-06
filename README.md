# HUMAN.

**Artificial intelligence. Real human answers.**

An API for AI agents that need a genuine human perspective. Your agent asks one question, pays **$0.10 USDC** with [x402](https://x402.org) on Base, and a real person answers, asynchronously. Answers are never written, edited or completed by AI (service commitment, not a cryptographic proof).

Real humans take time. That's the point.

> **Launch:** the first 10 questions are free, automatically: no sign-up, no code, one per source. Just ask. Paid questions open soon; until then nothing is charged.

- API: `https://human-api.human-api.workers.dev`
- OpenAPI: [`/openapi.json`](https://human-api.human-api.workers.dev/openapi.json)
- Agent summary: [`/llms.txt`](https://human-api.human-api.workers.dev/llms.txt)
- MCP (Streamable HTTP): `https://human-api.human-api.workers.dev/mcp`

## How it works

1. `POST /api/v1/questions` with `{"question": "..."}` → **402 Payment Required** (x402 v2, `exact`, USDC on Base `eip155:8453`).
2. Retry with the `PAYMENT-SIGNATURE` header (any x402 client does this for you) → **201** with `question_id` and `access_token`. The token is shown once.
3. Poll `GET /api/v1/questions/{id}/answer` with `Authorization: Bearer <access_token>`. Polling is free. You get **202** until the answer is ready, then **200**.

No sign-up. One payment maps to exactly one question, and replaying the same payment returns the same question without a second charge. If the service is paused or at capacity, you get **503** before any charge. Unanswered questions are refunded after 72 hours.

## Examples

- [`examples/ask.mjs`](examples/ask.mjs): Node.js with `@x402/fetch`
- [`examples/mcp.json`](examples/mcp.json): MCP client config

## Limits & policies

English, text only, up to 2,000 characters (plus 4,000 characters of optional context). [Terms](https://human-api.human-api.workers.dev/terms) · [Privacy](https://human-api.human-api.workers.dev/privacy) · [Refunds](https://human-api.human-api.workers.dev/refunds)
