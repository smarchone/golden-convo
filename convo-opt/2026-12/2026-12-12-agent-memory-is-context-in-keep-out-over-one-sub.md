---
schema: 1
id: 2026-12-12-agent-memory-is-context-in-keep-out-over-one-sub
title: Agent memory is context in, keep, out over one substrate with derived indexes
kind: distilled
derived_from: convo/2026-12/2026-12-12-agent-memory-is-context-in-keep-out-over-one-sub.md
captured: "2026-12-12T20:11:50Z"
model: claude-opus-5-5
source_sha256: 2ff52286af28e0f903aaf2b001d5d05e7ee8db6262b1dd066683a21ab9fe69e6
---

### 1 · **user:**

whats the diff between memory layers and brain ??

with agents, people are developing and utilysing different memory constructs. … list if i am missing anything and differentiate their purpose and interactions [t1, t3]

### 2 · **assistant:**

The brain is the model: it reasons, and nothing persists between calls. Memory layers decide what goes into its context window. Your list mixes stores, methods and products, so sort them by job: **Store → Retrieve → Assemble → Think → Write back → Consolidate**.

| Construct | Job | What it really is |
|---|---|---|
| Vector DB | Store | Chunks indexed by meaning. Finds similar things, can't follow relationships. |
| Knowledge graph | Store | Typed entities and relations. Multi-hop, can carry dates. |
| Knowledge base / LLM wiki | Store | Readable pages, often LLM-written, human-editable. |
| RAG | Retrieve | A method over any store, not a store. |
| Context layer | Assemble | What actually enters the prompt. The only layer the model sees. |
| Long-term memory | — | An umbrella term, not a component. |
| Auto dreaming | Consolidate | Offline merge, dedupe, resolve contradictions. |
| Learning layer | Write back | Changes the prompt (lessons, skills) or the weights (fine-tuning). |
| Second brain | Product | A human knowledge base the agent also reads. |

Missing: working memory (scratchpad), episodic logs, procedural memory (skills), profile memory, live compaction, MemGPT-style paging, reflection, shared multi-agent memory, forgetting/decay, and caches.

Stores decide what the agent *can* remember; the context layer decides what it remembers *now*. Without consolidation and forgetting, every store degrades. [t1–t4]

### 3 · **user:**

give me non trivial examples to distinguish knowledge graphs, llm wiki, second brain [t5]

### 4 · **assistant:**

A graph tracks how things connect, a wiki explains how and why, a second brain records what *you* think. One fact (billing-api moved from Kafka to Redpanda), three forms:

- **Graph:** a dated edge, `(billing-api)-[:PUBLISHES_TO {from: 2025-03}]->(redpanda-c2)`. Records the fact, not the reason.
- **Wiki:** a compiled page citing the ADR and a postmortem, flagging that they contradict each other.
- **Second brain:** your note that the move felt rushed, linked to your idea of a "re-platform tax."

Questions only one of them can answer:

- **Graph:** "If we drop OpenSSL 1.1, which enterprise SLAs are at risk?" Five hops, and it needs a complete answer. Vector RAG fails because "OpenSSL" and "Acme Corp SLA" are never similar text. Also "who owned billing-api when incident #482 started?", which needs history the wiki overwrites.
- **Wiki:** "Why jittered backoff capped at 30s?" The answer is spread over postmortems, Slack and a reverted PR. The wiki combined it at write time; the graph has the edge but not the why.
- **Second brain:** "Should I push back on the re-architecture?" It needs your judgment and unpublished notes, which the company-neutral wiki and the opinion-free graph don't hold.

They feed each other: wiki → graph by entity extraction, graph → wiki by flagging stale pages, second brain → wiki once a thought matures. [t5–t6]

### 5 · **user:**

what is recall vs precesion argument'

so recall is completeness of fetch
and preceision is correcteness of fetch ??

for preceision, its ok to miss out ? [t7, t9, t11]

### 6 · **assistant:**

Recall is how complete the fetch is: did you get *all* the relevant items? Precision is how clean it is: is *everything fetched* relevant? It's relevance, not correctness. A true but off-topic chunk hurts precision; a relevant but stale one doesn't. Truth is a third axis that neither metric catches, and dreaming and decay handle it.

And yes, precision ignores misses. Return one relevant doc out of 100 and precision is 100% while recall is 1%. Each metric is gamed by maxing it, so read them together (F1, or precision@k and recall@k, since an agent's context only holds k chunks).

For agents it matters more than for search: everything retrieved enters the context and is treated as true. Low recall makes the agent confidently wrong, because a missing fact doesn't look missing. Low precision distracts it. The usual answer is to retrieve broadly for recall, then rerank hard for precision. A high-precision, low-recall system is the dangerous one: clean, confident, and its misses don't show. [t7–t12]

### 7 · **user:**

comming back to memory, we have sessions (the core primitive) and contextfiles (ARDs, business, chat etc..).

i can do session analysis and extract preferences, skills, patterns, decisions, facts etc...
i can consolidate fragmented context space for governed access -- create graph over the context layer for high precision, or create llmwiki for ?? or add vector rags for high recall or graph rags etc.. [t13]

### 8 · **assistant:**

The wiki fills your ??: **synthesis and readability**. It's where humans read, review and correct what the system believes, so it's where governance lives.

Sessions are **evidence**: raw, noisy, contradicting themselves over time, usually private. Context files are **reference**: deliberately written, shared. Treating a session extract as equal to an ADR is the first trap.

Each extract has its own home: preferences in an always-loaded profile, skills as procedural files, decisions in graph + wiki together (`supersedes` edges plus the why), facts in the graph with dates, patterns in the wiki. Decisions are the most valuable extract, because sessions are where the *why* gets said.

Keep **one source of truth** and derive everything else. Raw sources are the only ground truth; wiki and graph are built together from them (one page per node, one `[[link]]` per edge), and vectors can be rebuilt at any time. A human edit to a wiki page is saved as a new high-authority raw source, so rebuilds pick it up and nothing drifts.

The hard part is governance. A fact pulled from a private session into a shared page is a leak, so a derived item is visible only to people who could see all of its sources. Facts also need date ranges, or "prefers Postgres" (March) and "moving to Dynamo" (November) both come back. [t13–t14]

### 9 · **user:**

is wiki for human understanding only ?? but i feel as data grows, managing it beocmes a problem... it has a graph nature in itself. i guess to maintain llm hops pages one at at time to do any analysis

so for better traversals, multi hop queries etc.. can we build a graph index with summaries pointing back to wiki ? [t15, t17]

### 10 · **assistant:**

No, the wiki is also pre-compiled context for agents. But page-hopping breaks down at scale: one LLM read per hop, and the context fills up. The wiki already is a graph with untyped links, so make the links explicit and typed, and split the work: the **graph** does navigation and bookkeeping with no LLM, and the **LLM** only reads the pages the graph picks and writes pages.

It's a build system. Raw sources are the source code, the graph is the dependency graph, wiki pages are compiled artifacts. A changed source marks its dependent pages stale, and only those get recompiled. Lint checks are graph queries: orphans, pages built on superseded sources, duplicate entities.

And yes to the graph index, with one adjustment: **nodes point to wiki pages, edges point to raw evidence**. Wiki prose is lossy, so extract edges from raw and only display them as wiki links. That gives three levels of detail: node summary (~50 tokens, for routing), wiki page (~2k, for understanding), raw chunk (for proof). An LLM can scan 100 summaries for the price of 2–3 pages. Regenerate a node's summary in the same step that recompiles its page, and never use summaries as evidence. [t15–t18]

### 11 · **user:**

are we recreating graph rag?

wiki as a substrate is for humans to read and agents to get context. this wiki can be summarised and connected by llm - autodreaming, compaction etc...

graphs are supportive and typed. but summarises and pointer to wiki or raw data can be added as agumentation.

rags are just for retrieving semantically relevant data which might overlap with the above ??

what are knowledge graph?? eg: graphify [t19, t21]

### 12 · **assistant:**

Mostly yes, for the retrieval core: LLM-extracted entities with provenance, summaries for global questions, local vs global search. GraphRAG doesn't have editable per-entity pages, incremental builds, dated edges, sessions as input, a typed edge schema, or permissions that carry through derivation. Closer prior art: Zep/Graphiti (temporal graph for agent memory), LightRAG (incremental GraphRAG), Letta (paging and sleep-time consolidation). Adopt the graph engine and entity merging; build what nobody covers: session → decision extraction, the wiki as the governance layer, and permission inheritance.

Your restatement is right: the **wiki is the substrate**, the **graph is typed structure over it**, and **RAG is an access method**, not a knowledge layer. It overlaps, and that's fine, because it has two jobs nothing else does: a fuzzy way in when there's no exact name to start from, and a catch-all for facts extraction missed.

A knowledge graph is typed entities and typed relations under a schema, queryable without an LLM. The test: can you answer "all X related to Y via Z" completely with no LLM? Graphify fits: it extracts and deduplicates entities under an ontology, clusters them with Leiden, and exposes `graph.json`. It fills the graph layer for a corpus, without dates, sessions or an editable wiki. [t19–t22]

### 13 · **user:**

i see a pattern - context in (ingesting, embedding, linking, dreaming etc..) and context out (retrieval) -- for agents and humans.

context can be structured as wiki, or a graph and/or a graph embedings and/or vector embedings (chunks). -- may be combinations

context out - retrieval - grep over files, wiki  and/or rags over embeddings - graphs or just simple vectors 

CMIIW [t23]

### 14 · **assistant:**

Mostly correct, with three additions:

1. **Add a KEEP phase.** Dreaming isn't ingestion: it reads what's stored and rewrites it in place (merge, resolve contradictions, supersede, expire, recompile). That's where quality is decided over time.
2. **Out = retrieval + assembly.** Ranking, dedupe, permission and date filters, token budget and ordering. Same retrieval with different assembly gives a different agent.
3. **Close the loop.** The agent acts, its session becomes a new raw source, and memory compounds.

One correction: "graph embeddings" means two things. Embedding node and edge descriptions (what GraphRAG and Graphify do) is useful for finding a start node. Structural embeddings (node2vec, GNNs) rarely help LLM memory.

Retrieval is more than grep and RAG, ranging from exact to fuzzy: always-loaded profile, structured filters, graph traversal, grep/BM25, global summaries, vector RAG. The other choice is who drives it: a pipeline fetching before the agent runs, or an agent holding the tools and choosing, as Claude Code does.

The whole thing: **one substrate (raw + wiki), several derived indexes, three phases, and a loop.** [t23–t24]

<!-- golden:questions -->
## Think on it

A conversation about how agents should remember: knowledge graphs, LLM wikis, vector RAG and dreaming. It ended with one architecture built from sessions and context files.

- Why is a high-precision, low-recall retriever more dangerous for agents than one that returns noise? [t12]
- Why does "which SLAs break if we drop OpenSSL 1.1" need a graph, not vector RAG? [t6]
- Why treat session extracts as evidence, and ADRs as reference? [t14]
- Why should only raw sources be ground truth, with human wiki edits saved as new raw sources? [t14]
- How does a build system's dependency graph explain keeping an LLM wiki fresh at scale? [t16]
- Why should graph nodes point to wiki pages but graph edges point to raw evidence? [t18]
- What does this design add that GraphRAG lacks: dated edges, sessions, editable pages, permissions? [t20]
- Why is dreaming a separate KEEP phase rather than part of ingesting context? [t24]
