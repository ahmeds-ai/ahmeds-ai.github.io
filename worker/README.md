# Chat worker for Ahmed's Ai

The Worker that answers questions on the site. It is limited to the four
curriculum chapters on the site, locks the browser origin to
https://ahmeds-ai.github.io, and caps questions per visitor and per day so the
free Cloudflare allowance cannot be used up.

Bindings (already created on the Cloudflare account):
- `AI`  Workers AI
- `CHAT_KV` KV namespace `ahmeds-ai-chat-kv` (daily counters)

Deploy with `npx wrangler deploy` from the repository root, or connect this
repository to Cloudflare Workers Builds so a push deploys automatically.
