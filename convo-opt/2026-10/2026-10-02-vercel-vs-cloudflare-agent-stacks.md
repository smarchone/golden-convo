---
schema: 1
id: 2026-10-02-vercel-vs-cloudflare-agent-stacks
title: "Vercel vs Cloudflare: core abstractions, agent stacks, and why Cloudflare's edge compute evolved"
kind: distilled
derived_from: convo/2026-10/2026-10-02-vercel-vs-cloudflare-agent-stacks.md
captured: "2026-12-04T07:09:22Z"
model: claude-opus-5-5
source_sha256: 46b571467dcf80f67e3cf1116f0def82380a848cff1e516b06d39956ed4a8b20
---

### 1 · **user:**

im a curious software engineer. want to learn about vercel. help me explore the core services and abstractions. also cover the full agentic stack and the underlying compnents

[t1]

### 2 · **assistant:**

**On Vercel, your code is the infrastructure spec.** Other clouds hand you servers and queues to wire up with config. Vercel reads your framework's output and works out what to create.

**The key insight.** A page with no data is static. `revalidate: 60` means "cache at the edge, refresh every minute". An `/api` route is a function. Vercel treats the framework as a compiler whose output, the **Build Output API**, includes infrastructure. Immutable deploys with a preview URL per commit follow from that, and so does the agent stack: `"use workflow"` and `"use step"` are strings in code that compile into a durable queue plus state. You never declare the queue.

**The agent stack**, by the failure each piece fixes. Take a "fix my failing CI" agent: 18-minute runs, ~95% spent waiting, running test suites nobody reviewed. On plain serverless it timed out, was billed while idle, and died on every deploy.
- **AI SDK** runs the agent loop. **AI Gateway** fronts hundreds of models, so switching models is a one-string change and outages fail over.
- **Workflow SDK** checkpoints every step, so a crash or redeploy resumes at step 7.
- **Sandbox** runs the repo's code in a throwaway microVM.
- **Fluid compute** with **Active CPU pricing** serves many invocations per instance and bills only active CPU, so waiting is nearly free.
- Also: **Chat SDK** (Slack, Discord, GitHub surfaces), **Connect** (short-lived scoped credentials), **eve** (an opinionated agent framework), and **Vercel Agent** (watches prod, opens PRs).

The bill: orchestration depends on Vercel's directive semantics; workflow bodies are replayed, so they must be deterministic (a stray `Date.now()` outside a step cost one engineer a day); per-unit metering is hard to forecast.

**The tell:** the workload waits far more than it computes, outlives a request, and runs code you didn't write. Two of three, and you need this stack or a copy.

**What it isn't:** not AWS with a nicer UI (you only get infrastructure your code can express), not just Next.js hosting (the output contract is open to SvelteKit, FastAPI, Express…), not an agent brain, and not your database (Postgres and Redis come via Marketplace partners like Neon and Upstash).

The agent stack isn't a pivot. It's the 2020 web idea, an annotation compiling to infrastructure, applied to a workload that needs waiting, durability and isolation instead of caching.

[t2]

### 3 · **user:**

similarly do for cloudflare

[t3]

### 4 · **assistant:**

**Cloudflare is one planet-sized computer.** There are no regions to pick: every machine in hundreds of cities runs every customer's code. Isolates make code cheap enough to run everywhere, and Durable Objects give each piece of state exactly one home.

**The key insight.** To run customer code on every server, the unit of compute had to be about a thousand times lighter than a container. So Cloudflare used the **V8 isolate**, the browser's per-tab sandbox: thousands per process, starting in milliseconds. That's **Workers**. Code with no home raises the question of where state lives. The answer is **Durable Objects**: each entity (a room, a document, a user, an agent) gets a globally unique, single-threaded home with its own storage, and every request for that ID is routed there.

**The agent stack is those two moves combined.** An agent *is* a Durable Object: addressable by name, with its own SQLite memory, its own scheduled wakeups, and hibernation that keeps a WebSocket open while costing almost nothing. **Dynamic Workers** reuse isolates for AI-written code; **Code Mode** has the LLM write TypeScript against tool APIs and runs it in one. **Sandboxes** give a real OS when needed. Around them: Workflows v2, Workers AI (GPUs in the network), AI Gateway, Vectorize, Artifacts (git-like storage), Think (persistence for long tasks).

In the wild: a personal assistant for 2 million users, ~98% idle at any moment, one Agent per user. No central database on the hot path, no Redis, no cron scanner, and races disappear because each object is single-threaded. The bill: one heavy user is one thread you can't scale out, "how many users asked about leases?" is a query across 2 million SQLite databases, and the runtime isn't Node.

**The tell:** many small, independent, mostly idle entities, each needing its own consistent state and a live connection. That's the actor model, and Cloudflare runs actors at planet scale.

**What it isn't:** not Vercel (you declare primitives as explicit bindings in `wrangler.toml`; nothing is inferred), not Lambda (JS and WASM only, but near-zero cold start), and not built for heavy compute beside a big central database.

| | One line |
|---|---|
| **Vercel** | Your code is the infrastructure spec. |
| **Cloudflare** | The network is the computer. |

Both reached agents from opposite sides: Vercel added durability to stateless functions; Cloudflare already had stateful actors and wrapped them as agents.

[t4]

### 5 · **user:**

explain ehy and how cloudflare evolved the edge compute

[t5]

### 6 · **assistant:**

Cloudflare didn't plan a cloud. It had identical cache servers everywhere, customers kept asking to put logic on them, and **each product removed the main limitation of the one before it.**

```
 2010  Identical servers everywhere, every one runs every service
          │  pressure: customers want logic, not checkboxes
 2017  WORKERS ── isolates (only thing light enough for every box)
          │  pressure: stateless
 2018  KV ─────── replicate everywhere (fast, eventually consistent)
          │  pressure: need coordination / correctness
 2020  DURABLE OBJECTS ── one home per entity  ◄── "edge" now means
          │                                          PLACEMENT, not proximity
 2021+ R2, D1, Queues, Pages ── fill in the cloud
          │  pressure: data lives elsewhere
 2023  SMART PLACEMENT / HYPERDRIVE ── move code back toward data
          │  pressure: AI, real OS needs
 2023+ Workers AI (GPUs in PoPs) · 2025 Containers/Sandboxes (escape hatch)
          │  pressure: agents = stateful, idle, timers, run untrusted code
 2025+ AGENTS SDK = DO wrapped  ·  Dynamic Workers / Code Mode = isolates reused
```

- **Workers (2017).** Customer code had to run on every machine, for every customer, inside a multi-tenant proxy. Containers, VMs and processes were too heavy; a config language was the checkbox problem in new syntax. Isolates fit. The cost: JS/WASM only, and no state.
- **KV (2018)** replicated data everywhere: fast reads, but writes take up to ~60 s and last write wins. Fine for config, wrong for a cart.
- **Durable Objects (2020)** were the turning point. Instead of copying state everywhere, each entity gets one home near its first user. Cloudflare stopped assuming "edge = closest to the user" and started placing things where it's correct.
- **Smart Placement and Hyperdrive (2023)** were a candid admission: a Worker in Sydney making ten queries to Postgres in Virginia is slower. The edge model gave ground to data gravity.
- **Containers (2025)** came back only as the escape hatch beside isolates.
- **Agents (2025–26)** needed almost nothing new: long-lived, stateful, mostly idle, with timers, is a Durable Object.

The irony: two decisions made to run a CDN better, isolates and per-entity actors, turned out to be close to what an agent platform needs: cheap sandboxes for generated code and cheap stateful homes for millions of idle agents.

Dates before 2026 are from memory and may be off by a year.

[t6]

<!-- golden:questions -->
## Think on it

A curious engineer explores Vercel and Cloudflare: their core ideas and the AI agent tools each now offers. It ends with how Cloudflare's edge computing grew into an agent platform.

- How does your code itself tell Vercel which servers and caches to create? [t1–t2]
- An AI agent waits 95% of the time: why does that break normal serverless functions? [t2]
- To run customer code on every server, why did Cloudflare use the browser's lightweight sandboxes? [t3–t4]
- If code runs everywhere, where does each chat room's or user's data live? [t4]
- How did Vercel and Cloudflare reach AI agents from opposite starting points? [t4]
- Why did each new Cloudflare product fix the limit of the one before? [t5–t6]
- When did "edge" stop meaning closest to the user, and start meaning the right place? [t6]
