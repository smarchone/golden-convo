---
schema: 1
id: 2026-12-25-langchain-evolution-free-layer-thins
title: "LangChain's evolution: each fix exposed the next bottleneck, and the paid layer moved down into traces and runtime"
why: "A framework's free layer thins as models improve, so the durable business is the data and runtime underneath: traces, state and hosting."
why_source: suggested
harness: claude-code
harness_version: 2.1.358
model: claude-opus-5-6
session_id: 7560c45e-cbb1-4c70-b85d-8108fe745d0f
source_path: ~/.claude/projects/-Users-smarch-Documents-proj-claude-spark-2brain-reports/7560c45e-cbb1-4c70-b85d-8108fe745d0f.jsonl
started: "2026-12-25T08:52:11.997Z"
captured: "2026-12-25T09:09:50Z"
cwd: ~/Documents/proj/claude/spark/2brain/reports
mode: "skill:systems:evolve"
turns: 2
complete: true
golden_turns: [2]
labels: [agents, agent-runtime, platforms, system-design]
status: raw
---

### 1 · **user:**

/systems:evolve langchain

### 2 · **assistant:**

# LangChain: evolution
Open-source agent frameworks (LangChain, LangGraph, Deep Agents) plus LangSmith, a paid platform to trace, evaluate and deploy agents · ~90M monthly downloads (2025), $1.25B valuation (Oct 2025) · open-sourced Oct 2022, company formed early 2023

*From memory, without live research. 2026 items are the least certain.*

## Business ↔ Tech
- **End solution:** The frameworks are free (MIT). Customers pay for LangSmith: traces, evals, and hosting for long-running agents.
- **Revenue model:** Per seat (~$39/month on Plus, 2025), plus metered traces and deployment usage; enterprise contracts cover hybrid and self-hosted. Revenue scales with agent traffic, not framework installs. ARR was reported at ~$12-16M (mid-2025).
- **Funding:** $10M seed (Benchmark, Apr 2023) → $25M Series A (Sequoia, announced Feb 2024) → $125M Series B (IVP, Oct 2025).

| Business need | Tech answer |
|---|---|
| Win developers before the API settles | Broad integrations behind common interfaces |
| Charge for something without closing the OSS | LangSmith as a separate SaaS, enabled by env vars |
| Sell to teams not using LangChain | Framework-agnostic SDK, later OpenTelemetry ingest |
| Get agents past the demo stage | LangGraph: checkpoints, resume, human approval |
| Earn from runtime, not only debugging | Managed agent server on top of LangGraph |

## Architecture Evolution
Prompt helpers → all-in-one framework → hosted tracing → split packages + LCEL → stateful graphs → columnar trace store → managed agent runtime → agent harness on LangGraph → purpose-built trace DB

### Oct 2022-mid 2023 · Land grab (prompt helpers → all-in-one framework)
**Forced by:** ChatGPT (Nov 2022) and the GPT-4 API (Mar 2023). Everyone wanted RAG and agents, and every vendor wanted an integration.
```
BEFORE
  app → [langchain: prompts + LLM wrapper + simple chains] → LLM API
        debugging: print()     serving: your own web server

AFTER
  app → [langchain: *prebuilt chains · AgentExecutor · memory*]
              ├→ *many LLM APIs*
              ├→ *many vector DBs*
              └→ *loaders, tools*
        debugging: print()     serving: your own web server
```
| | Before | After |
|---|---|---|
| Integrations | A handful | Hundreds, ~700 by the end of 2023 |
| Time to RAG demo | Hand-written glue | A few lines |

**Trade-off:** Hidden prompts and deep class hierarchies made failures hard to see. → Forces tracing.

### Jul 2023 · A product appears (print() → LangSmith)
**Forced by:** Multi-step LLM calls were opaque, and the company had no revenue product.
```
BEFORE
  app → [langchain] → LLM
            └→ print() / local logs

AFTER
  app → [langchain] → LLM
            └─*callbacks, async*→ *[LangSmith API] → [Postgres]*
                                         └→ *trace UI · datasets · evals*
```
| | Before | After |
|---|---|---|
| Debug unit | Log line | Nested run tree with inputs, outputs, tokens, latency |
| Adoption | None | 80K+ signups by GA (Feb 2024) |

**Trade-off:** The company now runs a write-heavy data service holding large, sensitive payloads. → Storage pressure returns below.

### Aug 2023-Jan 2024 · Breaking up the monolith (one package → layers + LCEL)
**Forced by:** ~700 integrations in one package, constant breaking changes, and CVEs in code-executing chains such as PALChain.
```
BEFORE
  [langchain: interfaces + chains + agents + all integrations]

AFTER
  [langchain: chains, agents]
        ↓
  *[langchain-core: Runnable interface, LCEL]*
        ↑                      ↑
  *[langchain-openai, …]*   *[langchain-community: long tail]*
  *[langchain-experimental: risky code]*
```
| | Before | After |
|---|---|---|
| Composition | Subclass a Chain | `prompt \| model \| parser` |
| Streaming, batch, async | Varied by class | Shared by every Runnable |
| Stability | Frequent breaks in 0.0.x | 0.1.0 (Jan 2024), breaks tied to minor versions |

**Trade-off:** LCEL suits acyclic pipelines. Agents need loops, branches and state. → Forces LangGraph.

### Jan 2024 · Agents become graphs (AgentExecutor → LangGraph)
**Forced by:** `AgentExecutor` was a fixed loop: hard to customize, pause or resume after a failure.
```
BEFORE
  input → [AgentExecutor: LLM ⇄ tools] → output
              state: in process memory

AFTER
  input → *[LangGraph]*
            *(agent node) ⇄ (tool node)*
                  └→ *(human approval)* → output
            *state* → *[checkpointer: memory / SQLite / Postgres]*
```
| | Before | After |
|---|---|---|
| Execution model | Black-box while loop | Pregel-style supersteps over shared state |
| Failure recovery | Start over | Resume from last checkpoint |
| Human in the loop | Bolted on | Pause, edit state, continue |

**Trade-off:** Lower-level and more to learn. It also overlapped with LangChain's own agents, leaving two ways to build one.

### ~2024 · Trace storage rebuilt (Postgres → ClickHouse + object storage)
**Forced by:** Production traces mix high-volume inserts, large JSON payloads and analytical filters, which a row store handles poorly together.
```
BEFORE
  SDK → [LangSmith API] → [Postgres: metadata + runs + payloads]
                                 └→ UI

AFTER
  SDK → [LangSmith API] → *[Redis queue → ingest workers]*
                               ├→ *[ClickHouse: runs, stats]*
                               └→ *[Object storage: large payloads]*
        [Postgres: *users, projects, config only*]
        UI ← ClickHouse + object storage + Postgres
```
| | Before | After |
|---|---|---|
| Aggregations | Row scans compete with writes | Columnar scans, isolated from app data |
| Retention | One policy | Short (14-day) and long (400-day) tiers, priced separately |

**Trade-off:** More systems to operate, which is heaviest for self-hosted customers. ClickHouse updates and point lookups also need careful modelling.

### Jun 2024-May 2025 · Serving becomes a product (LangServe → LangGraph Platform)
**Forced by:** Agents run for minutes or hours, wait on people, and outlive HTTP requests. LangServe (Oct 2023) only wrapped chains in FastAPI.
```
BEFORE
  client → [LangServe / FastAPI + chain] → LLM
              request-bound, stateless

AFTER
  client → *[Agent Server API: threads, runs, cron]*
                 ├→ *[Redis: signalling, streaming]*
                 ├→ *[queue workers: run the graph]* → LLM, tools
                 └→ *[Postgres: checkpoints, memory, run queue]*
```
| | Before | After |
|---|---|---|
| Run lifetime | One request | Background, resumable |
| Hosting | Yours | Cloud, hybrid or self-hosted |
| Status | Library | Beta Jun 2024, GA May 2025 |

**Trade-off:** Stronger lock-in at the runtime layer, and competition with general durable-execution tools such as Temporal.

### Oct 2025 · Consolidation at 1.0 (two agent stacks → one)
**Forced by:** Years of "too many abstractions" criticism, two overlapping agent APIs, and models good enough at tool calling to need less scaffolding.
```
BEFORE
  [langchain: chains, AgentExecutor]    [LangGraph: create_react_agent]
          └──────────── user picks one ────────────┘

AFTER
  *[Deep Agents: planning, subagents, file system]*
                 ↓
  *[langchain 1.0: create_agent + middleware]*
                 ↓
  [LangGraph 1.0: durable runtime]
  *[langchain-classic: old chains]*
```
| | Before | After |
|---|---|---|
| Customization | Subclass, or write a graph | Middleware hooks around model and tool calls |
| Stability promise | Breaks between 0.x minors | No breaking changes until 2.0 |
| Paid naming | LangGraph Platform | LangSmith Deployment |

**Trade-off:** Old tutorials went stale, and migration fell to users. Longer agent runs also produce much larger traces. → Forces the next storage change.

### 2026 · Trace storage, again (ClickHouse → SmithDB) *(unverified)*
**Forced by:** Agent traces grew to very large run trees with big payloads, read in ways general analytics stores don't favour: load one tree, search text, follow a live run.
```
BEFORE
  SDK → [queue → ingest] → [ClickHouse] + [Object storage: payloads]
                                 └→ UI, evals

AFTER
  SDK → *[SmithDB ingest]* → *[Object storage: primary data]*
                                     ↑
            UI, evals → *[SmithDB query nodes + cache]*
        *[Postgres: metadata]*
```
| | Before | After |
|---|---|---|
| Engine | General-purpose OLAP | In-house, built on Rust and DataFusion *(unverified)* |
| Scaling | Storage tied to DB cluster | Storage and compute scale separately |

**Trade-off:** LangChain now owns a database, with the correctness, migration and self-hosting burden that brings.

---
**The pattern:** the free layer keeps getting thinner as models improve, while the paid layer moves deeper into data and runtime.

LangChain moves fast, so I can run a grounded pass (~8-12 searches) to check the 2026 storage shift, current pricing and latest scale numbers if you want it.
