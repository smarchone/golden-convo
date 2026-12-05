---
schema: 1
id: 2026-10-11-meko-learned-vs-atlan-governed-context
title: Meko turns mem0 into generic context infra; Atlan is governed data context
kind: distilled
derived_from: convo/2026-10/2026-10-11-meko-learned-vs-atlan-governed-context.md
captured: "2026-12-04T07:09:22Z"
model: claude-opus-5-5
source_sha256: 38b99fd706f64a0f480af287ab2f15c8369a19fed052ab8fb2d41ad1441adde0
---

### 1 · **user:**

yugabyte's meko

[t1]

### 2 · **assistant:**

Meko is Yugabyte's agent-native data layer: memory, knowledge, conversations and traces behind a single MCP endpoint, launched 2026-05-07. It is five months old, and nearly all sources are Yugabyte's own or friendly trade press.

- **Pitch:** agents share a database built for what agents know, instead of tables, vectors and graphs you wire together yourself.
- **Aha:** multi-agent systems fail on shared state, not reasoning. Yugabyte cites the MAST study: 36.9% of multi-agent failures come from inter-agent misalignment.
- **Replaces:** a hand-built stack of Postgres + pgvector + graph DB + object store + glue, with one "datapack" and one endpoint.
- **Borrowed from:** mem0 as the default memory provider, Postgres-style hybrid queries, tiered storage (YugabyteDB, then S3, then summaries), MCP as the interface.
- **v0.1:** managed service, by request. Open source, multi-region and auto-sharing of memories are all "planned" or "coming soon".
- **Guarantees:** private-by-default memory, provenance on every write, retention policies. **Non-guarantees:** "Meko isn't a fact-checker" (co-CEO Karthik Ranganathan). The goal is to "make bad learning recoverable instead of permanent".

Licensing is unclear: Yugabyte says open source is planned, one trade article says it already is.

[t2]

### 3 · **user:**

what was yugabyte strategy for meko

so instead of selling databases, they are selling api

easier memory management drove more agents , increasing the business

[t3, t5, t7]

### 4 · **assistant:**

Yugabyte hasn't published a strategy, but the stated pieces are clear: position Meko as an "agent-native data layer" rather than a new database, win on governance and auditability rather than recall quality, and distribute through MCP so it doesn't have to win an agent framework.

Selling an API is only partly right. The customer never touches SQL or vector indexes, but what they pay for is durable, isolated, audited state. Think Supabase over Postgres, or Stripe over bank rails. My inferences:
- It reaches a different buyer: an agent builder who would never evaluate distributed SQL will try an MCP endpoint.
- Every datapack is a tenant database, so Meko is also a new way to sell YugabyteDB consumption.
- The moat moves to the governance layer, which is weaker: memory defaults to mem0, and MCP makes switching easy.

Your flywheel (easier memory → more agents → more databases) is plausible but unproven. The only figure is a snippet saying agent-created daily databases are up 10x since launch. It doesn't say whether those are Meko datapacks, the baseline, or revenue. Agent workloads grew industry-wide in that period, and 10x more tiny databases could add little revenue.

[t4, t6, t8]

### 5 · **user:**

how does meko differ from mem0

narrate an elevator pitch on how yugabyte turned the primitive mem0 into meko with added advantages of handling KB, traces and convo by utilizing the corresponding storage surfaces in yugabyte

[t9, t11]

### 6 · **assistant:**

They aren't alternatives: Meko wraps mem0, which is its default memory implementation. mem0 is memory only, on a store you choose. Meko adds knowledge, conversations and traces on a fixed YugabyteDB + S3 backend, plus scoping, promotion, provenance and retention. A team wanting fact memory for one agent gets little from Meko over plain mem0. The case starts with multiple agents, audit needs, or knowledge and memory in one store.

The pitch (the per-surface mapping is my inference):

"Multi-agent teams hit the same wall: agents can reason but can't share what they know. Today's fix is mem0, pgvector, a graph DB, S3 and glue. Yugabyte already runs one engine for SQL, vector, graph and time-series, so Meko takes mem0 and puts the rest of an agent's state on the same database.
- **Memory:** mem0 extracts. Meko makes memories private by default, promoted to a shared layer by a human.
- **Knowledge:** documents are embedded and indexed in the same database, so one SQL statement mixes vector search, joins and filters.
- **Conversations:** hot in YugabyteDB, older in S3, then summaries.
- **Traces:** every decision recorded from prompt to plan to tool calls to what was learned, next to the memories, so you can ask why an agent believes something.

The customer sees one MCP endpoint. Meko won't stop a bad memory, but it makes bad learning traceable and removable. And every agent that signs up is another tenant on YugabyteDB."

[t10, t12]

### 7 · **user:**

so meko is context infra ?

if i have to sticth available solutions what would that be

[t13, t15]

### 8 · **assistant:**

Mostly yes. Its four primitives are the inputs to an agent's context window. But it is also state and audit infra, and nothing shows it *assembles* context (ranking, compression, token budgets). A tighter label: shared, governed memory and context storage for agents.

To stitch it yourself (from background knowledge):

| Meko piece | Stitch with |
|---|---|
| Storage | Postgres + pgvector |
| Memory | mem0, Letta, or Zep/Graphiti |
| Knowledge | LlamaIndex or Unstructured + pgvector |
| Conversations | Postgres table + S3 + a summarize/tier worker |
| Traces | OpenTelemetry with Langfuse, Phoenix or LangSmith |
| Interface | a small MCP server over all of it |

What you'd still build: the private-to-shared promotion flow with provenance, linking memories to the reasoning that produced them, retention policies, revocation of bad memories, and ops. A Postgres + pgvector + mem0 setup is a weekend for one agent. Those extras are where teams spend months.

[t14, t16]

### 9 · **user:**

sketch the mcp for meko

i think the playbook on how to use meko infra is in its skill

[t17, t19]

### 10 · **assistant:**

The MCP server is documented: `https://mcp.mekodata.ai/mcp`, bearer-token auth, 24 tools, each taking a `datapack_id`.

```
├─ datapack_*      create · describe · list · update · delete
├─ conversation_*  create · add_message · get · list · update · delete · track_token_usage
├─ memory_*        add · search · get_all · get_by_id · update · delete_by_id · delete_all · promote
├─ knowledgebase_* search · delete_document
└─ artifact_*      put · get   (content-addressed)
```

There's no knowledge ingest tool and no trace tool. `memory_promote` is a one-way move, allowed only for owners and maintainers. API keys are account-wide, with no finer permissions.

You're right about the playbook: the `meko-mcp-tools` skill in yugabyte/meko-skills says more than the launch posts.
- **Capture is automatic** on Claude Code via session hooks, and the server extracts memories. The agent's job is recall. It calls `memory_add` only for "remember this", facts that appear only in its own output, or corrections.
- **Two read surfaces:** `memory_search` (personal) and `knowledgebase_search` (team-shared). For "what do you know about X", call both and name the source.
- **An error is not emptiness:** only a successful empty result means "nothing found".
- **Free-tier quotas are lifetime**, e.g. 1,000 `memory_search` calls.

This corrects my earlier guesses: `agent_id` is attribution, not isolation; memory is per-user; conversations and traces live in **Langfuse**, not a YugabyteDB time-series surface; knowledge ingestion is UI-only.

[t18, t20]

### 11 · **user:**

how does conversation help as context

oh the convo are distilled for insights ?

context mining

[t21, t23, t25]

### 12 · **assistant:**

Mostly indirectly. Conversations are kept verbatim (input, output, reasoning, plan), and the server extracts durable memories from them. Later `memory_search` returns the facts, not the dialog. An agent can browse past conversations, but there's no semantic search over them, and only the creating agent can read one.

What gets distilled is narrower than insights: mem0-style facts and preferences ("Alice works at Acme"), read from user turns only.

"Context mining" fits, though Yugabyte doesn't use the term:

```
raw ore        conversations (verbatim turns, reasoning, plan)   ← hooks capture automatically
   │ server-side extraction (mem0)
refined        private memories (facts, preferences, entities)
   │ memory_promote (owner/maintainer, user-confirmed UUIDs)
curated        shared knowledge, searchable by the whole datapack
```

The context window, normally thrown away, is captured, mined off the agent's critical path, and the good bits promoted. The weak spots: extraction is shallow (no cross-session lessons), its ceiling is mem0's, insights the agent produced itself are missed, and nothing scores the quality. The part worth copying is the three stages: capture cheaply, extract automatically, promote through a gate.

[t22, t24, t26]

### 13 · **user:**

how is meko different from atlan

meko seems to be generic context infra; atlan seems to be data context indra

learned context vs governed context

[t27, t29, t31]

### 14 · **assistant:**

Both pitch "a context layer for agents over MCP", but Meko holds what agents learned, and Atlan holds what the enterprise's data means: definitions, lineage, ownership, access policy. They're complementary: an analytics agent could ask Atlan what "active customer" means and Meko what a teammate's agent concluded last time.

Your split holds, with a refinement: Meko is generic in domain but specific in kind (experiential context). Atlan is narrow in domain, and that buys it a trust model Meko lacks.

Learned vs governed sharpens it:

| | **Learned** (Meko) | **Governed** (Atlan) |
|---|---|---|
| Truth | What agents observed | What the org certified |
| Trust arrives | After, through promotion | Before, through certification |
| Fails as | Plausible but wrong or stale | Correct but incomplete, curation lags |
| Errors | Recover: trace, then delete | Prevent: auth checks, certified definitions |
| Strength | Tacit knowledge nobody wrote down | One authoritative answer |

Each needs the other. Governed context can't cover tacit facts like "this table is stale on Mondays". Learned context without a gate turns one agent's mistake into everyone's belief. Both are building the same promotion path from opposite ends:

```
learned (cheap, broad, unreliable)  ──promotion/certification──▶  governed (costly, narrow, reliable)
```

A reasonable rule: governed wins on definitions and policy, learned wins on "what did we try last time". Neither vendor documents how they'd resolve a conflict.

[t28, t30, t32]

<!-- golden:questions -->
## Think on it

Meko is Yugabyte's new data service for AI agents: memory, knowledge, chats and traces behind one endpoint. This conversation unpacks its strategy and compares it with Atlan.

- If teams of agents fail on shared state, what should a database company sell them? [t1–t2]
- Is Meko really selling an API, or a new way to sell database usage? [t3–t8]
- Meko wraps the open-source memory library mem0: what does it add? [t9–t12]
- Stitching it yourself takes a weekend: why do the extras take months? [t13–t16]
- How do raw agent chats become facts the whole team can search? [t21–t26]
- How is what agents learned different from what a company certified as true? [t27–t32]
