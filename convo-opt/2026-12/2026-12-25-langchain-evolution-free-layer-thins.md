---
schema: 1
id: 2026-12-25-langchain-evolution-free-layer-thins
title: "LangChain's evolution: each fix exposed the next bottleneck, and the paid layer moved down into traces and runtime"
kind: distilled
derived_from: convo/2026-12/2026-12-25-langchain-evolution-free-layer-thins.md
captured: "2026-12-25T09:09:35Z"
model: claude-opus-5-6
source_sha256: f3dbba883acfcd7d7297e1bc428d7ff89ff9b9c02c2fcc74d196eb46f3a18e72
---

### 1 · **user:**

/systems:evolve langchain

[t1]

### 2 · **assistant:**

LangChain gives away agent frameworks (LangChain, LangGraph, Deep Agents) and sells LangSmith, a platform to trace, evaluate and deploy agents. Revenue scales with agent traffic, not framework installs. This history is from memory, without live research, and the 2026 items are the least certain.

Most shifts were forced by a limit the earlier design exposed:

| When | Shift | Forced by |
|---|---|---|
| Oct 2022–mid 2023 | Prompt helpers → all-in-one framework | ChatGPT and GPT-4: everyone wanted RAG and agents |
| Jul 2023 | `print()` → LangSmith tracing | Multi-step LLM calls were opaque, and there was no revenue product |
| Aug 2023–Jan 2024 | One package → core, partner and community packages, plus LCEL | ~700 integrations in one package, breaking changes, CVEs |
| Jan 2024 | `AgentExecutor` → LangGraph | A fixed loop was hard to customize, pause or resume |
| ~2024 | Postgres → ClickHouse + object storage for traces | High-volume inserts, large payloads and analytics in one row store |
| Jun 2024–May 2025 | LangServe → LangGraph Platform | Agents run for minutes or hours and outlive HTTP requests |
| Oct 2025 | Two agent stacks → LangChain 1.0 on LangGraph | "Too many abstractions" criticism, and models needing less scaffolding |
| 2026 *(unverified)* | ClickHouse → SmithDB, an in-house trace database | Very large run trees: load one, search its text, follow it live |

Each fix had a cost. LangGraph brought checkpoints and human approval, but left two ways to build an agent until 1.0. The managed runtime made runs resumable, but deepened lock-in. SmithDB means LangChain now owns a database.

**The pattern:** the free layer keeps getting thinner as models improve, while the paid layer moves deeper into data and runtime.

[t2]

<!-- golden:questions -->
## Think on it

LangChain makes free tools for building AI agents, programs that let a language model take actions. It earns money from LangSmith, a paid service that records, tests and hosts those agents.

- Why did LangChain's quick demos, built in a few lines, make failures so hard to see? [t2]
- Why did LangChain's first paid product record what agents did, rather than help build them? [t2]
- Why did holding ~700 integrations in one package force LangChain to split itself up? [t2]
- Why did agents need LangGraph's saved checkpoints, when LangChain already had a working agent loop? [t2]
- Why couldn't Postgres alone keep up once LangSmith stored production agent runs? [t2]
- Why does an agent that runs for hours need different hosting from a normal web request? [t2]
- If better models need less scaffolding, why does LangChain's paid layer keep moving into data and hosting? [t2]
