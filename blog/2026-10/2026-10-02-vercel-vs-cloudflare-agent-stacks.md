---
schema: 1
id: 2026-10-02-vercel-vs-cloudflare-agent-stacks
title: "Vercel vs Cloudflare: core abstractions, agent stacks, and why Cloudflare's edge compute evolved"
kind: blog
topic: Agent Runtime
derived_from: convo/2026-10/2026-10-02-vercel-vs-cloudflare-agent-stacks.md
captured: "2026-12-04T07:09:22Z"
source_sha256: 46b571467dcf80f67e3cf1116f0def82380a848cff1e516b06d39956ed4a8b20
---

# Vercel and Cloudflare reached agents from opposite sides: durability added vs actors already there

**Questions**
- What are Vercel's core services and abstractions, including its full agent stack?
- What are Cloudflare's?
- Why and how did Cloudflare evolve edge compute?
- Which agent workloads fit which platform?

**Pitch:** Vercel compiles your code into infrastructure and added durability to stateless functions for agents; Cloudflare runs isolates and one-home-per-entity actors everywhere, and an agent turned out to be just a Durable Object.

**Context:** A curious engineer explores Vercel and Cloudflare: their core ideas and the AI agent tools each now offers. It ends with how Cloudflare's edge computing grew into an agent platform.

## Exec summary
- **CEO:** Neither pivoted to agents: each reapplied its founding idea ("your code is the infrastructure spec" vs "the network is the computer").
- **PM:** A "fix my failing CI" agent (18-minute runs, ~95% waiting) fits Vercel's stack; a personal assistant for 2M mostly idle users fits one Cloudflare Agent per user.
- **Architect:** Vercel: AI SDK + AI Gateway + Workflow SDK checkpoints + Sandbox microVMs + Fluid compute. Cloudflare: V8 isolates (Workers) + Durable Objects (one single-threaded home per entity) wrapped as the Agents SDK.

## Concepts
- **Build Output API:** Vercel's framework output contract, which includes infrastructure (caching, functions, workflows).
- **`"use workflow"` / `"use step"`:** directives that compile into a durable queue plus state; workflow bodies are replayed.
- **Fluid compute / Active CPU pricing:** many invocations per instance, billing only active CPU, so waiting is nearly free.
- **V8 isolate:** the browser's per-tab sandbox, ~1000x lighter than a container; the unit of Cloudflare Workers.
- **Durable Object:** a named, globally unique, single-threaded home for one entity with its own SQLite, alarms and hibernating WebSocket.
- **Smart Placement / Hyperdrive:** moving Worker code back toward a central database.
- **Code Mode:** the LLM writes TypeScript against tool APIs and runs it in an isolate.

## Explain it to a senior engineer
Vercel infers infra from code: a directive marks a durable workflow, each step is checkpointed, and on crash or
redeploy the body replays to step N, so it must be deterministic. Cloudflare starts from the actor model: each
request for an entity ID routes to its one Durable Object, which serializes access (no races, no Redis, no cron
scanner) and hibernates when idle. Trade-offs: Vercel ties orchestration to its directive semantics and
per-unit metering is hard to forecast; Cloudflare can't scale out one hot entity, cross-entity queries span
millions of SQLite DBs, and the runtime isn't Node.

## Aha
- Vercel added durability to stateless functions; Cloudflare already had stateful actors (Durable Objects) and wrapped them as agents.
- Cloudflare's agent fit is an accident of the CDN: isolates and per-entity actors, built to run a CDN better, are what an agent platform needs (cheap sandboxes, cheap idle stateful homes).
- Cloudflare's product line evolved by pressure: each product (Workers, KV, Durable Objects, Smart Placement, Containers, Agents) removed the main limitation of the one before.
- Cloudflare's "edge" stopped meaning proximity and started meaning placement: one correct home per entity, then code moved back toward data.
- Vercel's agent stack is the 2020 web idea reapplied: an annotation (`"use workflow"`) compiles to infrastructure, now for waiting, durability and isolation instead of caching.

## Learnings
- The agent-workload tell: it waits far more than it computes, outlives a request, and runs code you didn't write; two of three and you need a durable stack.
- A Cloudflare agent is a Durable Object: named, own SQLite, scheduled wakeups, hibernating WebSocket; one Agent per user fits many mostly-idle entities.
- Vercel's agent pieces map to failures: AI SDK (loop), AI Gateway (model failover), Workflow SDK (checkpoints), Sandbox (microVM), Fluid compute (idle is nearly free).
- Replayed workflow bodies must be deterministic; a stray `Date.now()` cost an engineer a day.
- Cloudflare's per-entity model costs cross-entity queries (2M SQLite DBs) and one hot user can't scale out.
- Vercel treats the framework as a compiler whose Build Output API includes infrastructure.
- Cloudflare KV's eventual consistency (~60 s writes, last write wins) suits config, not carts; that gap is why Durable Objects exist.
- Cloudflare's Smart Placement and Hyperdrive conceded data gravity: a Worker in Sydney making ten queries to Postgres in Virginia is slower.
