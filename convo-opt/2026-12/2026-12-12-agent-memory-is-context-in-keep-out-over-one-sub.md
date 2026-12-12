---
schema: 1
id: 2026-12-12-agent-memory-is-context-in-keep-out-over-one-sub
title: Agent memory is context in, keep, out over one substrate with derived indexes
kind: distilled
derived_from: convo/2026-12/2026-12-12-agent-memory-is-context-in-keep-out-over-one-sub.md
captured: "2026-12-12T20:11:50Z"
model: claude-opus-5-5
source_sha256: 4ac0a7bd69e252e8d605c58fb223deeca310cefbdc44133a9168e2b76a80c183
---

### 1 · **user:**

whats the diff between memory layers and brain ??

with agents, people are developing and utilysing different memory constructs.

knowledge graphs, bases, llmwiki
context layers
memory layers - semantic (vector) db, rag, 
learning layers
Long term memory
auto dreaming
secondary brain

and more...

list if i am missing anything and differentiate their purpose and interactions [t1, t3]

### 2 · **assistant:**

Start with the split everything else hangs on. The **brain is the model**: it reasons and decides, its knowledge is fixed in its weights at training time, and it keeps nothing between calls. **Memory is everything that decides what goes into the context window on each call.** The brain doesn't change; memory decides what it sees.

The classic memory types:

- **Working memory:** the current context window. Fast, small, wiped when the session ends.
- **Episodic memory:** past sessions and events (transcripts, logs, tool traces), searched and pulled back in. Most other memory is built from this.
- **Semantic memory:** facts and preferences, like Claude Code's `MEMORY.md` files.
- **Procedural memory:** how to do things: skills, prompts, tool definitions, playbooks.

Better brain means better reasoning; better memory means better context. Fine-tuning is the one way memory gets written *into* the brain, and it's slow and expensive. In humans the brain *is* the memory, since learning changes synapses; LLMs keep the two apart, which is why they need separate layers.

Your list mixes three kinds of thing: **places data is stored, ways it gets in or out, and products.** Sort them by the job each does in one pipeline: **Store → Retrieve → Assemble → Think → Write back → Consolidate.**

| Construct | Job | What it really is |
|---|---|---|
| Semantic / vector DB | Store | Text chunks indexed by meaning. Finds things that are *similar*, but can't follow relationships between them. |
| Knowledge graph | Store | Entities and the relations between them. Follows links across several steps ("who owns the service that broke?"); some versions track when each fact held. |
| Knowledge base / LLM wiki | Store | Readable pages, often written by the LLM itself, that people can edit and review. |
| RAG | Retrieve | A *method* for pulling relevant pieces from any store, not a store itself. |
| Context layer | Assemble | Picks what goes into the prompt: system prompt, retrieved pieces, history, tools. The only layer the model actually sees. |
| Long-term memory | Store | An umbrella term for anything that lasts across sessions, not a separate component. |
| Auto dreaming | Consolidate | Offline jobs that merge, summarize, remove duplicates and resolve contradictions. Letta calls it "sleep-time compute." |
| Learning layer | Write back | Turns experience into lasting change: the *prompt* changes (lessons, rules, skills) or the *weights* do (fine-tuning, LoRA). |
| Second brain | Product | A human-facing knowledge base the agent also reads: the same store, with a person as co-author. |

Missing from your list:

- **Working memory / scratchpad:** notes, todo lists and plan files kept during a task, short-lived on purpose.
- **Episodic memory:** the raw logs most other memory is built from.
- **Procedural memory:** skills, tools, playbooks, saved workflows.
- **Profile / preference memory:** who the user is. Small and always loaded.
- **Compaction / summarization:** compressing context as a session runs; dreaming that happens live.
- **Memory paging (MemGPT-style):** the agent decides what moves between context and storage, like an OS's virtual memory.
- **Reflection:** after a task the agent writes down lessons; the main input to the learning layer.
- **Shared / blackboard memory:** one store several agents read and write, which raises who settles conflicts.
- **Forgetting / decay:** expiry, importance scores, removing outdated facts. Without it a system fills with stale and contradictory facts.
- **Cache layers:** prompt caching and the KV cache. They save cost and time but hold nothing the model can recall.

How they interact:

```
 events ─▶ episodic log ─▶ reflection ─▶ lessons/skills (procedural)
              │                              │
              ▼            dreaming          ▼
        [vector] [graph] [wiki] ◀─ consolidate / decay
              │
           RAG / paging
              ▼
        context layer ◀── profile + working memory + skills
              ▼
           model (brain) ──▶ actions ──▶ events (loop)
              ▲
        fine-tune (rare, slow)
```

The idea to carry through the rest of this conversation: **stores decide what the agent *can* remember; the context layer decides what it remembers *right now*.** And without consolidation and forgetting, every store degrades over time. [t2, t4]

### 3 · **user:**

what is recall vs precesion argument'

so recall is completeness of fetch
and preceision is correcteness of fetch ??

for preceision, its ok to miss out ? [t7, t9, t11]

### 4 · **assistant:**

Before comparing stores, you need the yardstick every memory choice gets judged by.

- **Recall = how complete the fetch is.** Of all the relevant items, how many did you get? A miss is a false negative.
- **Precision = how clean the fetch is.** Of what you fetched, how much is relevant? Junk is a false positive.

One fix to your phrasing: precision is about **relevance, not correctness**. A chunk can be accurate and still hurt precision because it's off-topic; a chunk can be relevant but outdated or false and still count toward precision. Example: you ask for the retry policy and fetch 10 chunks. 4 are about retries and 6 about logging: precision is 40%, even though the logging chunks are accurate. 5 retry docs exist and you got 4: recall is 80%. If one of those 4 is last year's outdated policy, that's a **third axis**, truth or freshness, which neither metric catches. So agent memory has three axes: **complete** (recall), **clean** (precision), **true** (freshness), and dreaming and decay handle the third.

And yes, **precision ignores misses entirely.** 100 relevant docs exist; return just 1 relevant one and precision is 100% while recall is 1%. Return the whole database and recall is 100% while precision is near 0%. Each can be maxed by gaming it, so read them together: **F1** blends them and punishes lopsidedness; **precision@k / recall@k** measure the top *k*, which suits agents because the context only holds *k* chunks anyway.

Why this matters more for agents than for search: a human skims results and ignores junk. An agent puts everything retrieved into its context and treats it as true.

- **Low recall → confidently wrong.** A missing fact doesn't look missing, so the model fills the gap with something plausible.
- **Low precision → distracted.** Junk costs tokens, slows the model and leads reasoning off track. Models also attend less to the middle of long contexts ("lost in the middle"), and a near-miss chunk like last year's retry policy can override the right one.

The argument itself: the **recall camp** says context windows are huge, load everything and let the model sort it out (cheap, but fails on plausible distractors). The **precision camp** says context is scarce, curate hard (clean, but every filter can drop the one fact that mattered). What usually works is **retrieve broadly, then filter hard**: a wide first pass (vector + keyword + graph), then a reranker or LLM judge before anything reaches the context. Favour recall when a miss is costly (compliance, dependencies, safety); favour precision when noise is costly (long reasoning chains, small windows).

The same trade-off applies to *writing* memory: store everything (recall) or only what matters (precision). Dreaming and decay are the precision side of storage.

Keep one warning for later: **a high-precision, low-recall system is the dangerous one.** It looks clean and confident, and its misses don't show. [t8, t10, t12]

### 5 · **user:**

give me non trivial examples to distinguish knowledge graphs, llm wiki, second brain

what are knowledge graph?? eg: graphify [t5, t21]

### 6 · **assistant:**

With that yardstick, here are the three stores people confuse most, in one setting throughout: a mid-size company running a payments platform. **A knowledge graph tracks how things are connected, an LLM wiki explains how things work and why, a second brain records what *you* think.**

First, what makes something a knowledge graph: **typed entities connected by typed relations, following a schema (ontology), queryable without an LLM.** Facts are triples, `(billing-api) —[DEPENDS_ON]→ (openssl-1.1)`, and the schema limits the types (`Service`, `Library`, `DEPENDS_ON`…), which is what makes queries exact. The test: **can you answer "all X related to Y via Z" completely, with no LLM?** If yes, it's a knowledge graph; if you need an LLM to read the result, it's a document store with links. Graphify is an example: a coding-assistant skill that turns a folder into a graph by extracting entities and typed relations, deduplicating and reconciling them under a configurable ontology, storing them as a NetworkX graph clustered with Leiden, and outputting `graph.json` (queryable, servable over MCP), `graph.html` and `GRAPH_REPORT.md` (a small auto-generated wiki).

**One fact, three forms.** The fact: billing-api moved from Kafka to Redpanda.

- **Graph:** dated, typed edges. Records the fact, not the reason.
  ```
  (billing-api)-[:PUBLISHES_TO {from: 2025-03, to: null}]->(redpanda-c2)
  (billing-api)-[:PUBLISHES_TO {from: 2022-01, to: 2025-03}]->(kafka-c1)
  ```
- **LLM wiki:** a page compiled from sources, cited, rewritten when new sources arrive: migrated Mar 2025 to cut ops load [ADR-9]; p99 got worse under bursty load [PM-112]; ADR-9's zero-copy claim is contradicted by PM-112; last recompiled from 41 sources.
- **Second brain:** your own note, biased on purpose: the move felt rushed, traded ops pain for vendor risk, same pattern as the 2023 auth rewrite, linked to [[re-platform tax]] and [[Lindy effect]].

**Questions only one of them handles:**

1. **Graph: "If we drop OpenSSL 1.1, which enterprise customers' SLAs are at risk?"** Five hops: lib → used by service → transitively depends on → serves product → bound by contract → customer. It needs a *complete* answer, since missing one path is a real incident. The wiki has no page listing every transitive dependency; vector RAG fails because "OpenSSL" and "Acme Corp SLA" are never similar text.
2. **Graph, with dates: "Who owned billing-api when incident #482 started, and were they still on-call when it was resolved?"** Ownership changed mid-incident. The wiki describes what's true *now*, so this history gets overwritten.
3. **Wiki: "Why does our retry logic use jittered backoff capped at 30s instead of the library default?"** The answer is spread across 3 postmortems, a Slack argument and a reverted PR. The wiki already combined it when it compiled the page; searching raw sources at question time doesn't. The graph has `service-[:USES]->retry-policy-v3` but not why.
4. **Wiki: "Get a new SRE productive on the payments platform in a day."** That needs a curated route: overview → concepts → known traps. The graph is too atomic, the second brain too personal.
5. **Second brain: "Should I push back on the platform team's re-architecture proposal?"** Your notes hold what matters: last 2 re-platforms ran 3× over, Priya's team is burned out, a half-formed idea linking it to a book you read. The wiki is company-neutral; the graph has no opinions.
6. **Second brain: "Draft my promo case."** It depends on how you see your own work and wins nobody wrote down.

| | Knowledge graph | LLM wiki | Second brain |
|---|---|---|---|
| Written by | Extraction pipeline | LLM, from sources | You (plus the agent) |
| Unit | Fact as a triple, with dates | Explanatory page | Personal note or idea |
| Best at | Multi-hop, complete, "as of when" | Why, history, overviews | Judgment, taste, early thinking |
| Goes wrong by | Faithfully storing bad extractions; can't hold reasons | Drift: confident pages on outdated sources | Bias and gaps: only what you noticed |
| Truth model | Precise, single canonical record | Agreed account, sources cited | Personal, subjective |

In recall/precision terms: the graph is high precision and complete for questions you can phrase as a query, useless for the rest; the wiki gets precision from compiled pages but recall only as good as what the compiler kept; the second brain is precise about your judgment with poor recall; vector RAG is tuned for recall on fuzzy matches, with poor precision because near-misses look similar.

They also feed each other: **wiki → graph** (entities pulled from pages; the graph keeps links consistent), **graph → wiki** (a changed edge flags pages to recompile), **second brain → wiki** (notes become public pages once thought through), **wiki → second brain** (the agent quotes the company's view against yours). [t6, t8, t22]

### 7 · **user:**

comming back to memory, we have sessions (the core primitive) and contextfiles (ARDs, business, chat etc..).

i can do session analysis and extract preferences, skills, patterns, decisions, facts etc...
i can consolidate fragmented context space for governed access -- create graph over the context layer for high precision, or create llmwiki for ?? or add vector rags for high recall or graph rags etc..

lets discuss this path [t13]

### 8 · **assistant:**

Now apply all that to your own raw material.

**Filling in your ??:** the LLM wiki is for **synthesis and readability**. Graph gives precision, vectors give recall, and the wiki is where **people read, review and correct** what the system believes. You can't easily review a vector index and few people review a graph, so the wiki is the natural home of **governance**.

**Your two inputs are different kinds of material:**

| | Sessions | Context files |
|---|---|---|
| Nature | Episodic, raw, high-volume, noisy | Written deliberately, fairly canonical |
| How true | Claims made at a moment; contradict each other over time | Assumed true until superseded |
| Access | Usually private | Usually shared, with access controls |
| Role | **Evidence** | **Reference** |

Sessions are where knowledge is *found*; context files are where it's *stated*. Treating a session extract as equal to an ADR is the first trap.

**Each extract belongs in a different home:**

| Extract | Store | Why |
|---|---|---|
| Preferences | Small profile, always loaded | Tiny and important; retrieving it is pointless |
| Skills | Procedural files | Read as instructions, not facts |
| Decisions | **Graph + wiki together** | Graph: `supersedes`, `affects`, `decided_by`. Wiki: reasons and rejected alternatives |
| Facts | Graph, with dates | Precise, and they change over time |
| Patterns | Wiki | Syntheses, not individual facts |
| Everything raw | Vector index | Recall when everything else misses |

**Decisions are the most valuable extract.** Most orgs lose the *why*, and sessions are where it gets said.

**One source of truth, the rest derived.** Don't run graph, wiki and vectors as three independently maintained stores; they will drift apart. The only ground truth is the **raw sources** (immutable evidence). Build the wiki and graph **together in one pass** from them, one wiki page per graph node and one `[[link]]` per edge, both pointing back to raw chunks; vectors can be rebuilt any time. Every derived item records which sources it came from. A **human correction on a wiki page is saved as a new raw source with high authority**, so every rebuild picks it up and edits never drift from the graph. Precision comes from tracing back to raw chunks, not from summaries; GraphRAG's community summaries are essentially an auto-built wiki.

**The hard part is governance:**

- **Permissions must carry through derivation.** A fact from a private session written to a shared page is a leak. Rule: a derived item is visible only to people who could see *all* its sources.
- **What counts as true:** session claim < reviewed wiki page < signed-off ADR. Retrieval should rank by this.
- **Superseding:** "prefers Postgres" (March) vs "moving to Dynamo" (Nov). Without date ranges both get retrieved and the model picks one at random.

**Route each question to its store:** "What depends on X?" / "Who owned Y when…?" → graph. "Why did we…?" / "How does Z work?" → wiki. "Did anyone ever mention…?" → vectors over raw. Always loaded → profile and relevant skills.

**Questions that would change the design:** one user or an org (for one person governance mostly goes away and this is a second brain; for an org permissions are most of the work)? Agents, humans or both reading it (agent-only may not need the wiki)? And what are the 10 questions it must answer? They're the eval set, and they decide whether you need the graph at all. [t14]

### 9 · **user:**

is wiki for human understanding only ?? but i feel as data grows, managing it beocmes a problem... it has a graph nature in itself. i guess to maintain llm hops pages one at at time to do any analysis [t15]

### 10 · **assistant:**

No. The wiki also serves agents as **pre-compiled context**: synthesis done once at write time instead of redone from raw on every question.

But you're right about scale: **an LLM analysing by hopping page to page breaks down as the wiki grows.** Each hop costs an LLM read, roughly one per page, and the context fills while the model loses track.

Your intuition is the fix: **the wiki already is a graph.** Its `[[links]]` are edges, just untyped and implicit. Don't bolt a graph on; **make the wiki's links explicit and typed, in a store you can query.** Then split the work:

- **Graph: navigation and bookkeeping, no LLM.** "Which pages matter for X?" is a cheap deterministic query, not 30 LLM hops.
- **Wiki: compiled content.** The LLM only *reads* the few pages the graph picked and *writes* pages.
- **Raw: ground truth.**

It's a **build system**:

| Build system | Memory system |
|---|---|
| Source code | Raw sessions + files |
| Dependency graph | Knowledge graph |
| Compiled artifacts | Wiki pages |
| Incremental build | Recompile only stale pages |
| Linter | Checks for orphans, contradictions, stale pages |

So maintenance at scale: a source changes → the graph finds the pages that depended on it (the stale set) → the LLM recompiles **only those** → lint jobs run as **graph queries** (orphans, pages built from superseded sources, entities with two conflicting pages) → **hierarchy** (index pages over topic pages over entity pages, like GraphRAG's communities) lets an agent read top-down in about log n pages.

The wiki is only "for humans" in one case: if no human ever reads or edits it, drop the prose and keep graph + community summaries. It earns its cost when humans review, correct or govern. Routing: **the graph finds the pages, the wiki explains, the raw sources prove it.** [t16]

### 11 · **user:**

so for better traversals, multi hop queries etc.. can we build a graph index with summaries pointing back to wiki ? [t17]

### 12 · **assistant:**

Yes, with one adjustment: **nodes point to wiki pages, edges point to raw evidence.**

```
node:  id, type, aliases
       summary (~50 tokens)        ← routing and ranking
       embedding(summary)
       page → wiki/billing-api.md  ← full explanation
       valid_from / valid_to

edge:  (billing-api)-[PUBLISHES_TO]->(redpanda-c2)
       valid_from: 2025-03
       evidence → raw chunk ids    ← the proof
       asserted_in → wiki page §   ← where people see it
```

Edges point to raw because wiki prose is lossy: if an edge's only backing is a paraphrase, precision is only as good as that paraphrase. **Extract edges from raw, then show them as wiki links**, not the other way round.

**Three levels of detail:**

| Level | Cost | Used for |
|---|---|---|
| Node summary | ~50 tokens | Exploring, pruning, choosing which edge to follow |
| Wiki page | ~2k tokens | Understanding the nodes that made the cut |
| Raw chunk | varies | Citing and checking claims |

The LLM can scan **100 node summaries for the price of 2–3 pages**, which is what makes traversal affordable.

**Two kinds of multi-hop query:** fully structured ones ("customers whose SLAs depend on OpenSSL 1.1") are pure graph queries, complete and exact, with the LLM only formatting. Fuzzy ones ("what could explain last quarter's latency regressions?") have the LLM explore *on summaries*: expand a node, read neighbours' summaries, keep promising ones, repeat, open full pages only for the final few, cite raw.

**Watch for:**

- **Chained staleness** (raw → page → summary): regenerate a node's summary in the same step that recompiles its page.
- **Summaries route, they don't answer.** At 50 tokens they drop qualifiers; never use them as evidence.
- **Supernodes:** "AWS" gets 10k edges. Cap neighbours per step, or rank by weight or recency.
- **Edge types are your schema:** too few and every query is fuzzy, too many and extraction is inconsistent. Start with ~10–15 types driven by your target questions. [t18]

### 13 · **user:**

are we recreating graph rag? [t19]

### 14 · **assistant:**

Mostly yes for the **retrieval core**: LLM-extracted entities and relations with links to source chunks, summaries over the graph for routing and whole-corpus questions, local search (graph walk) vs global search (summaries). The rest is not GraphRAG:

| Your design | GraphRAG |
|---|---|
| A readable **page per entity** that people edit | Machine-generated summaries of *clusters*; nobody edits them |
| **Incremental builds** | Mostly batch re-indexing; updates are its weak spot |
| **Dates on edges, supersession** | Only claims have time ranges |
| **Sessions as input** (decisions, preferences, skills) | Documents only |
| **Typed edge schema** | Free-text relationship descriptions |
| **Permissions carried through derivation** | Not covered |

Closer prior art: **Zep / Graphiti**, a temporal graph for agent memory that updates incrementally, tracks when a fact was true and when it was recorded, and ingests conversations; **LightRAG**, a cheaper incremental GraphRAG; a **Karpathy-style LLM wiki** for the page layer; **Letta (MemGPT)** for paging and sleep-time consolidation. Honest description: **Graphiti-style temporal graph + LLM wiki pages + GraphRAG-style retrieval, fed by session extraction.**

**Build vs buy:** adopt the graph engine, entity merging and hybrid retrieval, which are solved and tedious. Build what nobody covers well: **session → decisions/preferences/skills extraction**, the **wiki as the place humans review and govern** (edits fed back as raw), and **permissions that carry through derivation**. Those three are what's original; the rest is plumbing. [t20]

### 15 · **user:**

wiki as a substrate is for humans to read and agents to get context. this wiki can be summarised and connected by llm - autodreaming, compaction etc...

graphs are supportive and typed. but summarises and pointer to wiki or raw data can be added as agumentation.

rags are just for retrieving semantically relevant data which might overlap with the above ?? [t21]

### 16 · **assistant:**

Yes, that's the model: **the wiki is the substrate, the graph is the typed skeleton over it, and RAG is a way of getting in.**

- **Wiki:** humans read it, agents get context from it, the LLM maintains it (dreaming, compaction, linking).
- **Graph:** typed structure *over* the substrate, augmented with summaries and pointers to pages and raw. For traversal, exact queries, finding stale pages.
- **RAG:** not a layer of knowledge but an **access method**, an embedding index over wiki and raw that holds nothing of its own.

RAG does overlap, and that's fine, because it has two jobs nothing else covers:

1. **Fuzzy way in:** "that thing about flaky retries" → nearest node or page → the graph takes over. The graph needs a name to start from; RAG finds one.
2. **Catch-all for what extraction missed:** facts that never became a node or edge are still in raw, and RAG covers them.

**RAG is how a query lands; the graph is how it moves.** [t22]

### 17 · **user:**

i see a pattern - context in (ingesting, embedding, linking, dreaming etc..) and context out (retrieval) -- for agents and humans.

context can be structured as wiki, or a graph and/or a graph embedings and/or vector embedings (chunks). -- may be combinations

context out - retrieval - grep over files, wiki  and/or rags over embeddings - graphs or just simple vectors 

CMIIW [t23]

### 18 · **assistant:**

Mostly correct. That pattern ties the whole conversation together, with three additions and one correction.

```
        IN                    KEEP                      OUT
 ingest → extract → link   dream / compact /    retrieve → rank → assemble
 → embed                   decay / supersede    (into the context window)
        │                         ▲ │                      │
        ▼                         │ ▼                      ▼
   [ raw ] → [ wiki ] ⇄ [ graph ] ⇄ [ vectors ]        agent / human
        ▲                                                  │
        └──────────── sessions (write-back) ◀──────────────┘
```

1. **Add a third phase, KEEP.** Dreaming isn't ingestion: it reads what's stored and rewrites it in place (merge duplicates, resolve contradictions, mark facts superseded, expire stale ones, recompile pages). That's where quality is decided over time.
2. **Out = retrieval + assembly.** After fetching you still rank, deduplicate, filter by permissions and dates, fit the token budget, and order things in the window. Two systems with the same retrieval can perform very differently because of assembly.
3. **Close the loop.** Out → agent acts → new session → back in. Sessions are both output and input, which is what lets memory compound.

**Correction: "graph embeddings" means two things.** Embeddings of node and edge *descriptions* (what GraphRAG and Graphify do) are text embeddings used to find a starting point; that's what you want. **Structural** graph embeddings (node2vec, GNNs) computed from graph shape are rarely useful for LLM memory.

**Retrieval is more than grep and RAG:**

| Method | Precise or fuzzy | Works on |
|---|---|---|
| Always loaded | n/a | Profile, rules, skills index |
| grep / BM25 | Exact text | Raw files, wiki |
| Structured filters | Exact | Time, permissions, type, source |
| Graph query / traversal | Exact, multi-hop | Graph (not RAG: no similarity involved) |
| Vector RAG | Fuzzy | Chunks, pages, node descriptions |
| Summary-based global search | Big-picture | Cluster summaries, index pages |

The other choice is **who drives retrieval**: a **pipeline** fetches context before the agent runs; an **agentic** setup gives the agent grep, graph and RAG as tools and lets it choose, which is how Claude Code works (grep instead of embeddings).

The whole structure: **one substrate (raw + wiki), several derived indexes, three phases (in, keep, out), and a loop.** [t24]

### 19 · **user:**

we have startups with context layers as product.
atlan serving data platforms
mem layer for user facing chat applications

databricks with semantic layer + context layer + catalog layer + agent layer on top of data layer.
notion for team context.

list some more ... [t25]

### 20 · **assistant:**

With the architecture settled, look at who already sells pieces of it. Group them by **whose context** they serve:

- **Data platforms** (like Atlan and Databricks): Snowflake (Horizon catalog, semantic views, Cortex Agents), Microsoft Fabric (OneLake, Purview, Fabric data agents), Google (LookML, Dataplex, BigQuery agents), Palantir Foundry (the Ontology: semantic and action layer in one). Semantic-layer specialists: dbt Labs (MetricFlow, dbt MCP server), Cube, AtScale. Catalogs: Collibra, Alation, DataHub (Acryl), Select Star, data.world (now part of ServiceNow).
- **Memory for user-facing chat** (like Mem0): Zep (on Graphiti, a temporal graph), Letta (formerly MemGPT: paging, sleep-time compute), Supermemory, Cognee, LangMem; built in: ChatGPT memory, Claude memory.
- **Team and work context** (like Notion): Glean (a knowledge graph across company apps, the closest to "context layer as the product"), Microsoft 365 Copilot (Microsoft Graph), Atlassian Rovo (Teamwork Graph), Google Agentspace / Gemini Enterprise, Slack AI, Dropbox Dash, Guru.
- **Code context:** Sourcegraph (Amp), Augment Code (its "context engine"), Greptile, Unblocked; DeepWiki (Cognition), an LLM wiki compiled from a repo, the same idea as the wiki in this design.
- **Personal context:** Limitless (formerly Rewind, now owned by Meta), Granola (meeting context), Mem, Tana, Obsidian with AI plugins.
- **Plumbing:** LlamaIndex (LlamaCloud), Contextual AI, Vectara, Unstructured; Firecrawl and Exa for web context; Pinecone, Turbopuffer, Weaviate; MCP, Composio and Arcade for delivering context and tools to agents.

The pattern: big platforms bundle the context layer next to data they already own; startups win by being a **neutral layer across many sources** (Atlan, Glean, Mem0). In the in/keep/out model almost all of them sell **in and out**. **Keep** (consolidation, supersession, governed wiki) is the least served. [t26]

### 21 · **user:**

Code context -- seems to be missing context from where decisions made ??
CMIIW [t27]

### 22 · **assistant:**

Yes, mostly. Code-context tools index **what the code is**, not **why it ended up that way**. Code only shows the choice that won; rejected alternatives, constraints and trade-offs never appear in it.

The why lives in PR discussions and review threads; Slack arguments, meetings, design docs and ADRs; incidents and postmortems ("we cap retries at 30s because of PM-112"); and, more and more, **coding-agent sessions**. Unblocked comes closest by pulling Slack, Jira, Confluence and PR history next to code; Greptile and Sourcegraph have some PR awareness; the traditional fix, git blame → PR description → ADR, works only when people wrote those down.

The gap that's opening: with coding agents, **decisions are made inside the session** ("use Redis, not Postgres, because of the latency budget"), then the session is thrown away and **only the diff survives.** The why is captured *less* than before, exactly as agents write more of the code. That's the earlier thesis: sessions are the core primitive, and decisions are the most valuable extract.

```
session ──extract──▶ decision node ──[implemented_in]──▶ commit / PR / file
   │                    │ rejected alternatives
   │                    │ constraints
   └──evidence──────────┘ [supersedes] older decision
```

"Why is this function like this?" then goes blame → commit → decision → session evidence. Hard parts: telling real decisions from passing chatter, session privacy, and decisions going stale when the code changes and the decision doesn't. [t28]

### 23 · **user:**

is there any session itelligence based context layer ?

no one is doing a unified central context layer... either people context + repo context or session context but not both [t29, t31]

### 24 · **assistant:**

Pieces exist, but nobody sells the full thing: **sessions from many people and agents → extracted decisions → a governed, shared context layer.** What's out there falls into four tiers:

1. **An agent's memory of its own sessions:** Salesforce Agentic Memory (episodic memory of topics, decisions, actions, outcomes), Asana AI Teammates (editable memory loaded before each task), a reported research-preview "dreaming" feature in Anthropic's Managed Agents (not confirmed on Anthropic's own pages), and Letta, Zep and Mem0 for chat.
2. **Continuity for one developer across coding sessions:** context-historian (keeps a `DECISIONS.md` with when each decision appeared and whether it was superseded, the closest match but single-developer), agent-session (per-task plans, decisions, checkpoints, hand-offs), and Claude Code's own auto-memory.
3. **Team context layers that ingest sessions alongside other sources:** Unblocked and ZeroShot (BuildBetter) advertise cross-agent decision and session memory; Augment writes about organizational memory across agents. Vendor claims, unverified.
4. **Proposals only:** a GitLab Duo feature request for agent memory of team standards and past decisions.

Unblocked argues that memory from sessions alone misses decisions made in Slack and tickets, which supports the original framing: **sessions + context files**, not sessions alone.

So the claim mostly holds, with one caveat: Unblocked *claims* both sides, so test how deep its session support goes. Glean, Rovo and M365 Copilot unify people and work context but have no session intelligence. Why nobody has done both:

- **Sessions are scattered.** Claude Code, Cursor, Codex and Devin keep their own logs locally or in their own cloud, with no shared format. People-context companies can't reach them.
- **Sessions are private by default.** Personal scratch space full of half-thoughts; centralizing them is a trust problem before it's a technical one.
- **Everyone guards their own data.** Glean's advantage is connectors; the harness vendors' advantage is sessions. Neither has a reason to feed the other.
- **Harness vendors are moving first,** with memory and dreaming inside their own walls.

The opportunity is a **neutral layer across harnesses**: sessions from any agent plus team context files, with decisions as the unit of knowledge. The threat: if Anthropic or Cursor ship "team memory," single-harness teams won't need a third party, so the defensible ground is **teams using several harnesses** plus **governance** (permissions carried through derivation, review on the wiki). The obvious starting point: a cross-harness session format and exporter (hooks and log readers) — own the input, then build the layer on top. The open question: will developers let their sessions leave their own machine? [t30, t32]

<!-- golden:questions -->
## Think on it

A walk from "what is agent memory" to one architecture, then to the market. Recall and precision set the yardstick, sessions and files feed a wiki and graph through three phases, and nobody yet unifies session context with team context.

- Why does an agent, unlike a human searcher, get hurt most by high precision with low recall? [t4]
- Why does "which SLAs break if we drop OpenSSL 1.1" need a graph, not vector RAG? [t6]
- Why treat session extracts as evidence and ADRs as reference, with raw sources the only ground truth? [t8]
- How does a build system's dependency graph keep an LLM wiki fresh without hopping page by page? [t10]
- Why should graph nodes point to wiki pages but graph edges point to raw evidence? [t12]
- Why is dreaming its own KEEP phase, and why do most context-layer products skip it? [t18, t20]
- Why do coding agents lose the "why": decisions made in the session, but only the diff survives? [t22]
- Why does no product unify sessions with team context, when sessions sit scattered across harnesses? [t24]
