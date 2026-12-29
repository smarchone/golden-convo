---
schema: 1
id: 2026-10-04-atlan-context-layer-origin
title: "Atlan's context layer: from data catalog to context for AI agents"
kind: blog
topic: Context Engineering
derived_from: convo/2026-10/2026-10-04-atlan-context-layer-origin.md
captured: "2026-12-04T07:09:12Z"
source_sha256: 1210b4a0d3eb95d3b7d55ee992a263d134dd573d0003810a14aec313b70be492
---

# Models are the same everywhere; governed context is the durable asset

**Questions**
- Where did Atlan's context layer come from?
- What did v0.1 change, and what stayed the same?
- Why an independent context layer instead of context inside each agent or warehouse?

**Pitch:** Every company has the same models; what differs is its context, so Atlan made its data-catalog graph machine-readable over MCP and Iceberg and sold it as the "context layer" agents import.

**Context:** Atlan, a data catalog company, now sells a "context layer": a company's knowledge about its data, served to AI agents. This conversation traces where the idea came from.

## Exec summary
- **CEO:** Atlan's bet is that agents and frameworks are disposable while governed, versioned context is not; it sells vendor neutrality across warehouses and agent frameworks.
- **PM:** A CIO whose GenAI pilots stalled ("the models turned out to be easy") gets one certified store of definitions every agent reads, instead of each agent's own copy.
- **Architect:** Existing catalog metadata rewritten into Iceberg tables (a Metadata Lakehouse) plus an MCP server; agents draft definitions, humans certify.

## Concepts
- **Context layer:** a company's knowledge about its data (meaning, lineage, metrics, access rules) served to AI agents.
- **Metadata Lakehouse:** Atlan's catalog metadata stored as Iceberg tables Snowflake and Databricks can query.
- **Context sprawl:** business definitions copied into each agent's prompt or RAG index, drifting apart.
- **Agents draft, humans certify:** LLM-written descriptions signed off by people (1M+ drafted vs 25k by hand).

## Explain it to a senior engineer
Atlan's v0.1 didn't build new content; it changed storage and access. The catalog graph (glossary terms,
lineage, owners, certifications) moved into open Iceberg tables, so warehouses can join against it, and an MCP
server exposes it to any agent framework at runtime. Think of it as a package registry plus a type system for
business meaning. It doesn't run agents, store the data or certify correctness. Trade-off: one integration for
every agent and no vendor lock-in, at the cost of one more layer to integrate and keep fed.

## Aha
- Atlan's bet: agents and frameworks are disposable, governed versioned context is not ("The framework was becoming disposable. The context on the other hand, was not.").
- Atlan's context layer is a package registry plus a type system for business meaning: agents come and go, context is the reviewed library they import.
- Context sprawl mirrors agent sprawl: definitions copied into each agent's prompt drift apart; one certified store fixes it.
- Atlan already had the graph agents needed; it was locked behind a human UI, so the fix was making it machine-readable and renaming it.

## Learnings
- Atlan's v0.1 changed the storage format (Iceberg) and access protocol (MCP), not the content: the existing catalog graph.
- Data catalogs became documentation graveyards because context must be generated and consumed, not just stored.
- Atlan's split: agents draft definitions, humans certify (claimed 40x volume).
- MCP, cheap LLM drafting and agents visibly failing in production made 2025 the moment for context layers.
- BI semantic layers failed as context because they were tied to one tool; context must sit independent of any tool.
- Atlan chose an independent layer over context in the warehouse or the agents because the main problem is sprawl across vendors.
