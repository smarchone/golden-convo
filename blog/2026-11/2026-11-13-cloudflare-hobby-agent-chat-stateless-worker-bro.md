---
schema: 1
id: 2026-11-13-cloudflare-hobby-agent-chat-stateless-worker-bro
title: "Cloudflare hobby agent chat: stateless Worker + browser history, neurons are the only real limit"
kind: blog
topic: Agent Runtime
derived_from: convo/2026-11/2026-11-13-cloudflare-hobby-agent-chat-stateless-worker-bro.md
captured: "2026-12-04T07:09:13Z"
source_sha256: 1a6e8c961571d30078ee52f762c064800b3eeb0089f99730888f02ac31cdcedb
---

# A hobby agent chat is a thin proxy: stateless Worker, history in the browser, neurons are the limit

**Questions**
- Can I deploy an agentic chat app on Cloudflare using its free hosting and tokens?
- What's the mental model of Cloudflare's features for agent development, deployment and maintenance?
- If the user's browser stores the chat session, can the Worker be stateless?
- Can Workers do SSE, so I can skip AI Gateway and call Workers AI directly?
- Beyond tokens per turn, are there bandwidth limits?

**Pitch:** A hobby agent chat app on Cloudflare can be one stateless Worker that adds the system prompt and skills, keeps history in the browser and streams Workers AI as SSE; the real free-tier limit is the daily neuron allowance, not bandwidth or storage.

**Context:** A senior engineer wants to host a small AI chat app on Cloudflare's free plan, without saving chats. This conversation maps which Cloudflare pieces it needs and where the free limits bite.

## Exec summary
- **CEO:** Free hosting and free tokens are real for a hobby app, but "free tokens" means Workers AI open models, not Claude or GPT.
- **PM:** Chats live in one browser's `localStorage`; switching devices or clearing data loses them, which is fine for a hobby chat.
- **Architect:** Browser (history) → POST full history → stateless Worker (prepend prompt + skills, trim, rate-limit) → Workers AI SSE stream passed straight back.

## Concepts
- **Worker:** a stateless function in a V8 isolate; free plan gives 10ms CPU per request, and waiting on the LLM doesn't count.
- **Durable Object:** one actor per chat or user; free on the SQLite backend (~5 GB, 100k rows written/day), billed on duration unless it hibernates.
- **KV / R2 / D1 / Workflows:** config, blobs, SQL, durable long jobs.
- **Containers / Sandbox:** a real OS for heavy harnesses, paid plan (~$5/mo).
- **Neurons:** Workers AI's usage unit; ~10k/day free, cost varies by model size.
- **AI Gateway:** optional logs and caching in front of models; `wrangler tail` covers debugging.

## Explain it to a senior engineer
The server is a pure function of the request: the client sends the whole transcript, the Worker prepends the
server-held system prompt and skills, trims to N turns or tokens, and returns `env.AI.run(model, { messages,
stream: true })` as `text/event-stream`. No state, no database, no egress charges. Costs scale with input tokens
per turn (history resends grow each turn) against the neuron budget, so trim server-side and pick small models
(8B gives far more turns than 70B). Failure mode: a public endpoint spends your quota, so add a Rate Limiting binding, Turnstile, or Access.

## Aha
- A chat app with a system prompt and skills is mostly a thin proxy: prompt and skills stay on the server, the client holds only the turns.
- On free Cloudflare the binding limit is Workers AI neurons (turns per day × trimmed window tokens), not bandwidth or storage.
- The hobby chat design kept cutting: no harness for now, browser as the session store, no AI Gateway; each cut removed a Cloudflare product until one stateless Worker was left.

## Learnings
- Cloudflare's free tokens mean Workers AI open models (Llama, Qwen, Mistral), not Claude or GPT.
- Browser-held chat history resends every turn, so trim on the server; a public endpoint spends your quota, so rate-limit or use Turnstile/Access.
- The Claude Agent SDK can't run in a Worker isolate (no filesystem or subprocess); that needs Containers or Sandbox on the paid plan.
- Workers AI returns an SSE stream you can pass straight through; Workers egress isn't charged; waiting on the LLM isn't CPU time.
- Durable Objects on SQLite storage are free within limits, but an idle WebSocket keeps counting unless it hibernates.
- Workers AI neuron cost varies a lot by model, so an 8B model gives far more turns per day than a 70B one.
- Cloudflare Access is free up to 50 users, enough to keep a hobby chat private.
- Skipping AI Gateway costs only its logs and caching.
