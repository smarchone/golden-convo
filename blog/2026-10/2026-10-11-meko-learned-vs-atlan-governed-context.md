---
schema: 1
id: 2026-10-11-meko-learned-vs-atlan-governed-context
title: Meko turns mem0 into generic context infra; Atlan is governed data context
kind: blog
topic: Context Engineering
derived_from: convo/2026-10/2026-10-11-meko-learned-vs-atlan-governed-context.md
captured: "2026-12-04T07:09:22Z"
source_sha256: 38b99fd706f64a0f480af287ab2f15c8369a19fed052ab8fb2d41ad1441adde0
---

# Learned context and governed context build the same promotion path from opposite ends

**Questions**
- What is Yugabyte's Meko, and what's its strategy?
- How does it differ from mem0 and from Atlan?
- Is learned context the same thing as governed context?

**Pitch:** Yugabyte's Meko wraps mem0 into shared memory, knowledge, conversations and traces behind one MCP endpoint, mining agent conversations for context; Atlan is the other half: learned context trusted after promotion vs governed context trusted before use.

**Context:** Meko is Yugabyte's new data service for AI agents: memory, knowledge, chats and traces behind one endpoint. This conversation unpacks its strategy and compares it with Atlan.

## Exec summary
- **CEO:** Meko sells durable, audited agent state through an API, and every datapack is another YugabyteDB tenant; the moat sits in a governance layer that MCP makes easy to switch.
- **PM:** An analytics agent asks Atlan what "active customer" means and Meko what a teammate's agent concluded last time.
- **Architect:** Capture cheaply (session hooks), extract automatically (mem0 server-side), promote through a gate (`memory_promote` by owners); a stitched version is Postgres + pgvector + mem0 + Langfuse + an MCP server.

## Concepts
- **Meko:** Yugabyte's agent-native data layer (launched 2026-05-07): memory, knowledge, conversations, traces behind one MCP endpoint.
- **Datapack:** Meko's unit of tenancy; every MCP tool takes a `datapack_id`.
- **`memory_promote`:** one-way move of a private memory into shared knowledge, allowed only for owners and maintainers.
- **Context mining:** conversations are raw ore, extracted memories are refined, promoted knowledge is curated.
- **Learned context:** what agents observed; fails as plausible but wrong or stale; errors are recovered (trace, then delete).
- **Governed context:** what the org certified; fails as correct but incomplete; errors are prevented (certification, auth).

## Explain it to a senior engineer
Meko's MCP server exposes 24 tools over datapacks (datapack, conversation, memory, knowledgebase, artifact),
with bearer-token, account-wide API keys. Hooks capture Claude Code sessions verbatim; the server runs
mem0-style extraction on user turns off the critical path, producing private memories; promotion copies them
into a team-searchable knowledge base. Conversations and traces actually live in Langfuse; knowledge ingest is
UI-only. Failure modes: shallow extraction (no cross-session lessons, agent-produced insights missed, no
quality scoring), and no documented rule for a conflict between learned and governed context.

## Aha
- Learned context vs governed context: Meko holds what agents observed, trusted after promotion; Atlan holds what the org certified, trusted before use.
- Learned and governed context both build one promotion path from opposite ends: learned (cheap, broad, unreliable) → certification → governed (costly, narrow, reliable).
- Context mining: conversations are raw ore, extracted memories are refined, promoted knowledge is curated.
- The playbook for using Meko is in its skill, which said more than the launch posts.
- Meko sells durable, audited state through an API (Supabase over Postgres), and every datapack is another YugabyteDB tenant.
- Meko is generic in domain but specific in kind (experiential context); Atlan's narrow domain buys it a trust model Meko lacks.

## Learnings
- Learned context without a gate turns one agent's mistake into everyone's belief; governed context can't hold tacit facts like "this table is stale on Mondays".
- A rule for learned vs governed context: governed wins on definitions and policy, learned wins on "what did we try last time".
- Stitching Meko yourself (Postgres + pgvector + mem0 + Langfuse + MCP) takes a weekend; promotion with provenance, revocation and retention take months.
- Meko's aim is to "make bad learning recoverable instead of permanent", not to fact-check.
- Multi-agent systems fail on shared state, not reasoning (MAST: 36.9% inter-agent misalignment).
- Meko's extraction is shallow: mem0-style facts from user turns, no cross-session lessons, agent-produced insights missed.
- Meko over plain mem0 pays off only with multiple agents, audit needs, or knowledge and memory in one store.
- Meko's MCP distribution reaches a different buyer: an agent builder who would never evaluate distributed SQL will try an MCP endpoint.
