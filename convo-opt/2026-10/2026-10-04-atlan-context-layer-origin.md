---
schema: 1
id: 2026-10-04-atlan-context-layer-origin
title: "Atlan's context layer: from data catalog to context for AI agents"
kind: distilled
derived_from: convo/2026-10/2026-10-04-atlan-context-layer-origin.md
captured: "2026-12-04T07:09:12Z"
model: claude-opus-5-5
source_sha256: 1210b4a0d3eb95d3b7d55ee992a263d134dd573d0003810a14aec313b70be492
---

### 1 · **user:**

atlan context layer

[t1]

### 2 · **assistant:**

**Atlan's context layer** gathers a company's knowledge about its data (meaning, lineage, metrics, access rules) and serves it to AI agents. It launched as metadata infrastructure in Aug 2025 and was renamed the "context layer" by 2026.

**The aha.** Every company has the same models; what differs is its own context. So the durable asset isn't the agent but the governed, versioned context behind it. Sankar: *"The framework was becoming disposable. The context on the other hand, was not."*

**Two walls.**
- **SocialCops (around 2014–2019):** Sankar and Banka's earlier company did data work for the Government of India, UNICEF and the UN, and kept losing time to messy data. *"We failed three times over implementing a data catalog … and like the fourth time around we built Atlan."*
- **GenAI pilots stalling (2024–25):** a CIO at Activate 2025: *"The models turned out to be easy. The data and context are what's breaking us."* Atlan already had the needed graph of glossary terms, lineage, owners and certifications, but only humans could use it, through a UI. The fix was to make it machine-readable and rename it.

**Before → after.**

| Before | After |
|---|---|
| Business definitions copied into each agent's prompt or RAG index | One certified store every agent reads at runtime over MCP, an API or SQL |
| Hand-written docs took 9–12 months per estate | Agents draft, humans certify; Atlan claims about 30 days |
| Metadata locked in the catalog UI | Metadata in Iceberg tables that Snowflake and Databricks can query |
| Every agent its own context: *"I have agent sprawl. I have context sprawl."* | "Any team, any tool, same answer" |

**v0.1 (Activate, 21 Aug 2025):** a Metadata Lakehouse (existing metadata rewritten into Iceberg), an MCP server so ChatGPT and Claude can read Atlan, and grounded AI search. What was really new was the storage format and access protocol; the content was mostly the existing catalog graph.

**Why then:** MCP (late 2024) gave agents a standard way to pull context, LLMs made drafting documentation cheap, and agents in production made missing context visible as wrong answers. Earlier attempts taught the lessons: 2010s catalogs became documentation graveyards (context must be generated and consumed, not just stored), and BI semantic layers were tied to one tool (context must sit independent of any tool).

**Key choices.**

| Chose | Over | Because |
|---|---|---|
| Iceberg storage others can query | A proprietary store | No vendor lock-in; warehouses can join against it |
| MCP as the main delivery path | Vendor-specific plugins | One integration works with every agent framework |
| An independent layer | Context in the warehouse or the agents | The main problem is sprawl across vendors |
| Agents draft, humans certify | Fully automatic or fully manual | A reported 40× volume gain (1M+ drafted descriptions vs 25k by hand) with human sign-off |

**What it isn't.** It doesn't run agents, store or compute on the data, or certify correctness; humans do that. The trade-off: vendor neutrality, at the cost of one more layer to integrate and keep fed. Think of it as a package registry plus a type system for business meaning: agents come and go, context is the versioned, reviewed library they import.

**Caveat:** usage numbers (8B context reads in 90 days, "5× accuracy", 400+ enterprises) come from Atlan's own material and haven't been independently checked.

[t2]

<!-- golden:questions -->
## Think on it

Atlan, a data catalog company, now sells a "context layer": a company's knowledge about its data, served to AI agents. This conversation traces where the idea came from.

- If every company uses the same AI models, what makes one company's agents better? [t2]
- Why did company AI pilots stall when the models turned out to be easy? [t2]
- Atlan already held definitions and data lineage: why couldn't agents use them? [t2]
- What goes wrong when each agent keeps its own copy of business definitions? [t2]
- Why did old data catalogs turn into documentation graveyards? [t2]
- Why let agents draft the definitions, but have humans sign them off? [t2]
