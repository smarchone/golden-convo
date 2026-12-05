---
schema: 1
id: 2026-11-13-cloudflare-hobby-agent-chat-stateless-worker-bro
title: "Cloudflare hobby agent chat: stateless Worker + browser history, neurons are the only real limit"
kind: distilled
derived_from: convo/2026-11/2026-11-13-cloudflare-hobby-agent-chat-stateless-worker-bro.md
captured: "2026-12-04T07:09:13Z"
model: claude-opus-5-5
source_sha256: 1a6e8c961571d30078ee52f762c064800b3eeb0089f99730888f02ac31cdcedb
---

### 1 · **user:**

i want to deploy an agentic app on cloudflare. it seems to support free hosting and token usage for hobby projects.
  this a chat app with customizations on agent. the chats need not be stored.
  the app servers a UI and proxies a agent harness with system prompt and skill.

  is this possible and help me build mental model of cloudflare features for agent dev and deployment and maintanance and ecosystem. im a senior software engineer

[t1]

### 2 · **assistant:**

**CEO:** Yes. What you describe is mostly a thin proxy: UI at the edge, system prompt and skills held at the edge, a model behind them, no database.

**Architect:** The hard limit is that **"free tokens" means Workers AI's open models (Llama, Qwen, Mistral), not Claude or GPT.** And a heavyweight harness like the Claude Agent SDK can't run in a Worker isolate (no filesystem or subprocess); that needs Containers or the Sandbox SDK on the paid plan, about $5/mo.

```
 Worker = stateless fn  │ Durable Object = 1 actor per chat/user
 KV/R2/D1 = config/blob/sql │ Workflows = durable long jobs
 Containers/Sandbox = real OS, for heavy harnesses (paid)
 Maintenance:  wrangler deploy · wrangler tail · AI Gateway dashboard
```

**PM:** If chats can be lost on a tab refresh, you don't even need a Durable Object. A stateless Worker that streams the response is enough.

**Architect:** Free-plan Workers get 10ms of CPU per request, but waiting on the LLM doesn't count. What runs out first is Workers AI's daily neuron allowance. (Numbers as of training; check current limits.)

[t2]

### 3 · **user:**

i dont think i need a harness for now.
for storing chat sessions in DO, does it have free credits ?

if i use user browser as chat session store, and make the worker stateless ?

[t3, t5]

### 4 · **assistant:**

**CEO:** Durable Objects are free if they use the **SQLite storage backend** (roughly 5 GB storage, 100k rows written/day). The catch is duration: an idle WebSocket keeps counting unless you use the Hibernation API. But a stateless Worker with history in `localStorage` is the simplest version. The system prompt and skills stay on the server; the client only holds the turns.

**PM:** History then lives on one device. Switching devices or clearing browser data loses it, which is usually fine for a hobby chat app.

**Architect:** The client resends the full history every request, so input tokens grow each turn; trim history on the server. And your endpoint is public and spends your quota, so add a Rate Limiting binding or Turnstile, or Cloudflare Access (free up to 50 users) if it's private.

```
 browser (localStorage: [msgs])
    │  POST /chat { messages }        ← full history every turn
    ▼
 Worker (stateless)
    • prepend system prompt + skills  ← never sent to client
    • trim history to N turns/tokens
    • rate-limit per IP / Turnstile   ← public endpoint = your quota
    ▼
 AI Gateway → model ──SSE stream──▶ browser appends reply, saves
```

[t4, t6]

### 5 · **user:**

can workers do SSE ? i dont think i need AI gateway, i can simply use workerAI.
i dont think i can avoid chat turns in terms of tokens (but can limit turns), but are ther bandwidth limits ?

[t7]

### 6 · **assistant:**

**CEO:** Yes to both. Skipping AI Gateway only costs its logs and caching; `wrangler tail` is enough for debugging.

**Architect:** The Workers AI binding already returns an SSE stream you can pass straight through:

```ts
const stream = await env.AI.run(model, { messages, stream: true });
return new Response(stream, { headers: { "content-type": "text/event-stream" } });
```

**Architect:** There's no bandwidth meter; Cloudflare doesn't charge Workers for egress. What binds you is ~10k Workers AI neurons/day, then ~100k requests/day. Stream wait isn't CPU, and the ~100 MB request body is far beyond any history.

**CEO:** The real limit is neurons, not bandwidth: roughly turns per day times tokens in your trimmed window. Neuron cost varies a lot by model, so an 8B model gives far more turns than a 70B one.

[t8]

<!-- golden:questions -->
## Think on it

A senior engineer wants to host a small AI chat app on Cloudflare's free plan, without saving chats. This conversation maps which Cloudflare pieces it needs and where the free limits bite.

- Is a chat app with a system prompt just a thin proxy in front of a model? [t1–t2]
- Why do Cloudflare's free AI tokens mean open models like Llama, not Claude or GPT? [t2]
- If chats can vanish on refresh, why keep history in the browser instead of a database? [t3–t6]
- Why do input tokens grow every turn when the browser resends the whole chat? [t4, t6]
- Why does a public chat endpoint need rate limits when it spends your quota? [t4, t6]
- Why do you hit the daily AI allowance long before any bandwidth limit? [t7–t8]
