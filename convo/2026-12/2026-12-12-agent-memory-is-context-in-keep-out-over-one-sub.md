---
schema: 1
id: 2026-12-12-agent-memory-is-context-in-keep-out-over-one-sub
title: Agent memory is context in, keep, out over one substrate with derived indexes
why: "Context in, keep, out: wiki is the substrate, graph and vectors are derived indexes, raw is the only truth."
why_source: suggested
harness: claude-code
harness_version: 2.1.341
model: claude-opus-5-5
session_id: fe7adeb0-c529-4abf-bb9e-b824df6689e0
source_path: ~/.claude/projects/-Users-smarch-Documents-proj-claude-spark-ideas/fe7adeb0-c529-4abf-bb9e-b824df6689e0.jsonl
started: "2026-12-10T17:59:55.822Z"
captured: "2026-12-12T20:45:39Z"
cwd: ~/Documents/proj/claude/spark/ideas
turns: 40
complete: true
golden_turns: [6, 14, 16, 24, 28, 32]
labels: [agents, context-infra, knowledge-mgmt, system-design, competitive-analysis]
thread: agent-memory
status: raw
---

### 1 · **user:**

whats the diff between memory layers and brain ??

### 2 · **assistant:**

Assuming you mean AI agents, where "brain" is the model and "memory" is the layers around it:

**Brain = the model.** It reasons and decides. Its knowledge is fixed in its weights at training time and it keeps nothing between calls.

**Memory layers = what gets put into the context window for each call.** The brain doesn't change. Memory decides what it sees each time.

- **Working memory:** the current context window. It's fast but small and gets wiped when the session ends.
- **Episodic memory:** past sessions and events, like transcripts or logs, searched and pulled back in when needed.
- **Semantic memory:** facts and preferences, like the `MEMORY.md` files Claude Code keeps for you.
- **Procedural memory:** how to do things, like skills, prompts and tool definitions.

**In short:**
- The brain does the thinking and the memory supplies what to think about.
- A better brain means better reasoning. Better memory means better context.
- Fine-tuning is the one way memory gets written into the brain itself, and it's slow and expensive.
- In the human version, the brain *is* the memory, since learning changes the synapses. LLMs keep the two apart, which is why they need separate memory layers.

If you meant something else, like a specific framework or neuroscience, tell me and I'll answer that. I can also go deeper on retrieval, deciding what's worth saving, or letting old memories fade.

### 3 · **user:**

with agents, people are developing and utilysing different memory constructs.

knowledge graphs, bases, llmwiki
context layers
memory layers - semantic (vector) db, rag, 
learning layers
Long term memory
auto dreaming
secondary brain

and more...

list if i am missing anything and differentiate their purpose and interactions

### 4 · **assistant:**

A lot of these names overlap because they describe different things. Some are places data is stored, some are ways it gets in or out, and some are just products. It's easier to sort them by the job each one does:

**Store → Retrieve → Assemble → Think → Write back → Consolidate**

### Your list, sorted

| Construct | Job | What it really is |
|---|---|---|
| Semantic / vector DB | Store | Text chunks indexed by meaning. Finds things that are *similar*, but can't follow relationships between them. |
| Knowledge graph | Store | Entities and the relations between them. Can follow links across several steps ("who owns the service that broke?"), and some versions track when each fact held. |
| Knowledge base / LLM wiki | Store | Readable pages, often written by the LLM itself, that people can edit and review. |
| RAG | Retrieve | A *method* for pulling relevant pieces from any store, not a store itself. |
| Context layer | Assemble | Picks what goes into the current prompt: system prompt, retrieved pieces, history and tools. This is the only layer the model actually sees. |
| Long-term memory | Store | An umbrella term for anything that lasts across sessions. On its own it isn't a separate component. |
| Auto dreaming | Consolidate | Offline jobs that merge, summarize, remove duplicates and resolve contradictions in memory. Letta calls it "sleep-time compute." |
| Learning layer | Write back | Turns experience into lasting changes. Either the *prompt* changes (lessons, rules, skills) or the *weights* do (fine-tuning, LoRA). |
| Second brain | Product | A human-facing knowledge base the agent also reads. It's the same store, with a person as a co-author. |

### Missing from your list

- **Working memory / scratchpad:** notes, todo lists and plan files kept during a task. It's short-lived on purpose.
- **Episodic memory:** raw logs of what happened, like transcripts and tool traces. Most other memory is built from this.
- **Procedural memory:** how to do things, stored as skills, tools, playbooks or saved workflows.
- **Profile / preference memory:** who the user is and what they like. Small and always loaded, like `MEMORY.md`.
- **Compaction / summarization:** compressing context as a session runs. It's dreaming that happens live instead of offline.
- **Memory paging (MemGPT-style):** the agent itself decides what moves between context and storage, much like an operating system's virtual memory.
- **Reflection:** after a task, the agent writes down its lessons. This is the main input to the learning layer.
- **Shared / blackboard memory:** one store that several agents read and write, which raises the question of who settles conflicts.
- **Forgetting / decay:** expiry times, importance scores and removing outdated facts. Systems without it gradually fill up with stale or contradictory facts.
- **Cache layers:** prompt caching and the model's KV cache. They save cost and time but hold nothing the model can recall.

### How they work together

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

**The main point:** your stores decide what the agent *can* remember, but the context layer decides what it remembers *right now*. And without consolidation and forgetting, every store degrades over time.

I can also map these to real tools (Mem0, Zep/Graphiti, Letta, Cognee, Claude Code's memory) or make this into a visual page. Which one?

### 5 · **user:**

give me non trivial examples to distinguish knowledge graphs, llm wiki, second brain

### 6 · **assistant:**

I'll use one setting for all three, a mid-size company running a payments platform, so the only thing that changes is which tool does the job.

**Quick rule:** a knowledge graph tracks how things are connected, an LLM wiki explains how things work and why, and a second brain records what *you* think.

### One fact, three forms

The fact: billing-api moved from Kafka to Redpanda.

**Knowledge graph:** a typed edge with dates. It records the fact but not the reason.
```
(billing-api)-[:PUBLISHES_TO {from: 2025-03, to: null}]->(redpanda-c2)
(billing-api)-[:PUBLISHES_TO {from: 2022-01, to: 2025-03}]->(kafka-c1)
```

**LLM wiki:** a page the model compiled from sources, cited, and rewritten whenever a new source arrives.
> **Event streaming.** Migrated Mar 2025 to cut ops load [ADR-9]. p99 got worse under bursty load [PM-112]. ⚠️ ADR-9 claims zero-copy compatibility; PM-112 contradicts it. *Last recompiled: 2026-11-30, from 41 sources.*

**Second brain:** your own note. It's biased on purpose and linked to your other ideas.
> Redpanda move felt rushed. Traded ops pain for vendor risk. Same pattern as the 2023 auth rewrite → [[re-platform tax]] [[Lindy effect]]

### Questions only one of them handles

**1. Knowledge graph: "If we drop OpenSSL 1.1, which enterprise customers' SLAs are at risk?"**
- Answering takes 5 hops: lib → used_by service → transitively_depends_on → serves product → bound by contract → customer.
- **It needs a complete answer.** Missing one path is a real incident.
- The wiki fails because no page lists every transitive dependency. Vector RAG fails because "OpenSSL" and "Acme Corp SLA" are never similar text.

**2. Knowledge graph, with dates: "Who owned billing-api when incident #482 started, and were they still on-call when it was resolved?"**
- This needs facts that were true at one moment, and ownership changed during the incident.
- The wiki only describes what's true *now*, so this history gets overwritten.

**3. LLM wiki: "Why does our retry logic use jittered backoff capped at 30s instead of the library default?"**
- The answer is spread across 3 postmortems, a Slack argument, and a reverted PR.
- **It needs one combined explanation with the reasons.** The wiki already did that work when it compiled the page, and searching raw sources at question time doesn't.
- The graph fails because it has `service-[:USES]->retry-policy-v3` but not the reason.

**4. LLM wiki: "Get a new SRE productive on the payments platform in a day."**
- That needs a curated route through the system: overview → concepts → known traps.
- The graph is too atomic for this and the second brain is too personal.

**5. Second brain: "Should I push back on the platform team's re-architecture proposal?"**
- Your notes hold the useful material: "last 2 re-platforms ran 3× over," "Priya's team is burned out," and a half-formed idea linking it to a book you read.
- **It needs *your* judgment, priorities and unpublished thoughts.**
- The wiki fails because it's company-neutral and avoids opinions. The graph fails because it has no opinions at all.

**6. Second brain: "Draft my promo case."**
- This depends on how you see your own work, wins nobody wrote down, and your own framing.
- The company sources don't contain it.

### Side by side

| | Knowledge graph | LLM wiki | Second brain |
|---|---|---|---|
| Written by | Extraction pipeline | LLM, from sources | You (plus the agent) |
| Unit | Fact as a triple, with dates | Explanatory page | Personal note or idea |
| Best at | Multi-hop, complete, "as of when" | Why, history, overviews | Judgment, taste, early-stage thinking |
| Goes wrong by | Faithfully storing bad extractions; can't hold reasons | Drift: confident pages built on outdated sources | Bias and gaps: only covers what you happened to notice |
| Truth model | Precise, from a single canonical record | Agreed account with sources cited | Personal and subjective |

### How they feed each other
- **Wiki → graph:** entities get pulled out of the pages, and the graph keeps cross-links and dependencies consistent.
- **Graph → wiki:** when an edge changes (new owner, new dependency), the affected pages get flagged for recompiling.
- **Second brain → wiki:** your notes can become public pages once you've thought them through.
- **Wiki → second brain:** the agent quotes the company's view against your own ("your note disagrees with PM-112").

If you want to see the failure modes for yourself, I can build a small demo that runs the same 6 questions against all three on a toy dataset.

### 7 · **user:**

what is recall vs precesion argument'

### 8 · **assistant:**

It's the trade-off at the heart of retrieval: **getting everything that's relevant** versus **getting only what's relevant**.

- **Recall:** of all the relevant items, how many did you fetch? A miss is a false negative.
- **Precision:** of what you fetched, how much is actually relevant? Junk is a false positive.

Pushing one up usually pushes the other down. Fetch more and you catch more but also drag in noise. Fetch less and the results are cleaner but you miss things.

### Why it matters more for agents than for search engines

In web search, a human skims the results and ignores the junk. An agent has no such filter: **everything you retrieve goes into the context window, and the model treats it as true.**

- **Low recall → confidently wrong.** The missing fact doesn't show up as missing, so the model fills the gap with something plausible. Your OpenSSL question is the example: missing one dependency path means a silent wrong answer.
- **Low precision → distracted.** Irrelevant chunks cost tokens, slow the model down and lead its reasoning off track. Models also pay less attention to material buried in the middle of a long context ("lost in the middle"), and a near-miss chunk, like last year's retry policy, can override the right one.

### The argument itself

- **Recall camp:** "Context windows are huge now, so load everything and let the model sort it out." It's cheap to build, but it fails when you mix in plausible distractors.
- **Precision camp:** "Context is a scarce resource. Curate hard." The context is cleaner, but each filter is another way to drop the one fact that mattered.

### How it applies to your list

- **Vector RAG:** tuned for recall on fuzzy matches, with poor precision, because near-misses look similar.
- **Knowledge graph:** high precision, and complete for any question you can phrase as a query. It's useless for questions you can't phrase that way.
- **LLM wiki:** precision comes from already-compiled pages, but recall is limited to what the compiler chose to keep.
- **Second brain:** high precision for your judgment, and poor recall, since it only has what you happened to write down.
- **Writing memory has the same trade-off:** store everything (recall) or only what's important (precision). Dreaming and decay are the precision side of storage.

### What usually works
**Retrieve broadly, then filter hard:** a wide first pass (vector + keyword + graph) for recall, then a reranker or LLM judge to cut it down for precision before anything reaches the context.

Choose by what a miss costs:
- When a miss is costly (compliance, dependencies, safety), favour **recall**.
- When noise is costly (long reasoning chains, small context windows), favour **precision**.

### 9 · **user:**

so recall is completeness of fetch
and preceision is correcteness of fetch ??

### 10 · **assistant:**

Yes, with one change: precision is about **relevance**, not **correctness**.

- **Recall = how complete the fetch is.** Did you get *all* the relevant items?
- **Precision = how clean the fetch is.** Is *everything you fetched* relevant?

**Why not "correctness":** precision doesn't check whether something is true. A chunk can be perfectly accurate and still hurt precision because it's off-topic. A chunk can also be relevant but outdated or false, and still count toward precision.

**Example:** you ask for the retry policy and fetch 10 chunks.
- 4 are about retries and 6 are about logging: **precision is 40%**. The logging chunks are accurate, just irrelevant.
- 5 retry docs exist and you got 4 of them: **recall is 80%**.
- One of those 4 is last year's outdated policy. That's a **separate problem**: stale or false content. Neither metric catches it.

So agent memory really has three axes: **complete** (recall), **clean** (precision) and **true** (freshness/accuracy). Dreaming and decay deal with the third one.

### 11 · **user:**

for preceision, its ok to miss out ?

### 12 · **assistant:**

Yes. **Precision doesn't count misses at all.** It only scores what you returned.

**The degenerate case:** 100 relevant docs exist, and you return just 1, which is relevant. Precision is **100%**, and recall is **1%**.

The opposite case: return the whole database. Recall is **100%**, and precision is close to 0%.

That's why neither number means much alone. Each one can be maxed out by gaming it:

| To game it | Do this | The other metric shows the problem |
|---|---|---|
| Precision | Return almost nothing, only sure bets | Recall drops |
| Recall | Return everything | Precision drops |

You have to look at them **together**. In practice that means:
- **F1:** a single number that blends the two and punishes being lopsided.
- **Precision@k / Recall@k:** measured on the top *k* results, which suits agents because the context only holds *k* chunks anyway.

For agents, a high-precision, low-recall system is the dangerous one. It looks clean and confident, and the misses don't show.

### 13 · **user:**

comming back to memory, we have sessions (the core primitive) and contextfiles (ARDs, business, chat etc..).

i can do session analysis and extract preferences, skills, patterns, decisions, facts etc...
i can consolidate fragmented context space for governed access -- create graph over the context layer for high precision, or create llmwiki for ?? or add vector rags for high recall or graph rags etc..

lets discuss this path

### 14 · **assistant:**

You have the right raw material. Here's how I'd shape it, plus the open questions.

### Filling in your ??: what the LLM wiki is for
**Synthesis and readability.** The wiki is the layer where **people can read, review and correct** what the system "believes." The graph gives precision, vectors give recall, and the wiki gives understanding plus a place for humans to govern it. That makes it the natural place for **governance** to live, since you can't easily review a vector index and few people review a graph.

### Your two inputs are different kinds of material

| | Sessions | Context files |
|---|---|---|
| Nature | Episodic, raw, high-volume, noisy | Written deliberately, fairly canonical |
| How true | Claims made at a moment, and they contradict each other over time | Assumed true until superseded |
| Access | Usually private | Usually shared, with access controls |
| Role | **Evidence** | **Reference** |

Sessions are where knowledge is *found*, and context files are where it's *stated*. Treating a session extract as equal to an ADR is the first trap.

### Each extraction type belongs in a different home

| Extract | Store | Why |
|---|---|---|
| Preferences | Small profile, always loaded | Tiny and important; retrieving it is pointless |
| Skills | Procedural files (skills or playbooks) | Read as instructions, not as facts |
| Decisions | **Graph + wiki together** | Graph: `supersedes`, `affects`, `decided_by`. Wiki: the reasons and rejected alternatives |
| Facts | Graph, with dates | Precise, and they change over time |
| Patterns | Wiki | They're syntheses, not individual facts |
| Everything raw | Vector index over sessions and files | For recall when everything else misses |

**Decisions are the most valuable thing to extract.** Most orgs lose the *why*, and sessions are where it actually gets said.

### My main recommendation: one source of truth, the rest derived
Don't run graph, wiki and vectors as three independently maintained stores, because they *will* drift apart.

```
raw (sessions + files)   ← immutable, the evidence
        │ extract + consolidate (dreaming)
        ▼
   LLM wiki              ← canonical, reviewable, governed
        │ derive
   ┌────┴─────┐
 graph      vectors      ← indexes, rebuildable at any time
```

- Every derived item records **which sources it came from**.
- The graph and vector index can be **thrown away and rebuilt**, while the wiki and raw sources can't.
- A human correction goes into the wiki once and flows down from there.

### The hard part is governance
- **Permissions have to carry through derivation.** A fact pulled from a private session and written to a shared wiki page is a **leak**. Rule: a derived item is visible only to people who could see *all* of its sources.
- **What counts as true.** Session claim < reviewed wiki page < signed-off ADR. Retrieval should rank by this.
- **Superseding.** "Prefers Postgres" (March) vs "moving to Dynamo" (Nov). Without date ranges, both get retrieved and the model picks one at random.

### Route each question to the right store
- "What depends on X?" / "Who owned Y when…?" → **graph**
- "Why did we…?" / "How does Z work?" → **wiki**
- "Did anyone ever mention…?" → **vectors over raw sources**
- Always load → **profile + relevant skills**

### Questions that would change the design
1. **Is it for one user or an org?** For one person, governance mostly goes away and this becomes a second brain. For an org, permissions are most of the work.
2. **Who reads it: agents, humans, or both?** If it's agent-only, maybe you don't need the wiki at all.
3. **What are the 10 questions you're building this to answer?** Write them down first. They're your eval set, and they tell you whether you need the graph at all.

Which of these do you want to settle first?

Your GraphRAG session sent me its transcript. I saved the design conclusions from both sessions as a memory note (`project-agent-memory-architecture.md`), not the transcript itself.

**The two sessions disagreed on one point, and I've settled it:**
- **Here, I said:** raw → **wiki (the source of truth)** → graph and vectors derived from it.
- **The other session said:** raw → **graph** → wiki, where the wiki is just a readable view of the graph.
- **Resolution:** neither the wiki nor the graph should be the source of truth. **Only the raw sources are.** Build the wiki and graph together in one pass (one wiki page per graph node, one `[[link]]` per edge), and have both point back to the raw chunks.
- **What that means for human edits:** a correction someone makes on a wiki page is saved as a **new raw source with high authority**. Every rebuild picks it up, so edits never drift away from the graph.

**Where the two sessions agree:** precision comes from tracing back to raw chunks, not from summaries. GraphRAG's community summaries are essentially an auto-built wiki.

To go further, I need answers to the three questions from before:
1. Is this for one user or an org?
2. Will agents read it, humans, or both?
3. What are the 10 questions it must answer?

### 15 · **user:**

is wiki for human understanding only ?? but i feel as data grows, managing it beocmes a problem... it has a graph nature in itself. i guess to maintain llm hops pages one at at time to do any analysis

### 16 · **assistant:**

No. The wiki serves agents as well, as **pre-compiled context**: the synthesis is done once at write time, so it doesn't have to be redone from raw sources on every question.

You're right about the scaling problem, though. **An LLM that analyses by hopping from page to page breaks down as the wiki grows.** Each hop costs an LLM read, you need roughly one hop per page, and the context fills up while the model still loses track of where it's been.

### Your intuition is right: the wiki is already a graph
Its `[[links]]` are graph edges, just untyped and implicit. So the fix isn't to bolt a graph onto the wiki. **It's to make the wiki's links explicit and typed, and keep them in a store you can query.**

Then split the work between them:
- **Graph: navigation and bookkeeping, with no LLM involved.** Answering "which pages matter for X?" is a cheap, deterministic query, not 30 LLM hops.
- **Wiki: compiled content.** Use the LLM only to *read* the few pages the graph picked and to *write* pages.
- **Raw: the ground truth.**

### Think of it as a build system
You know this pattern already:

| Build system | Memory system |
|---|---|
| Source code | Raw sessions + files |
| Dependency graph | Knowledge graph |
| Compiled artifacts | Wiki pages |
| Incremental build | Recompile only stale pages |
| Linter | Checks for orphans, contradictions, stale pages |

Maintaining it at scale then looks like this:
1. A source changes, and the graph works out **which pages depended on it**: the set that's now stale.
2. The LLM recompiles **only those pages**, never the whole wiki.
3. Lint jobs are **graph queries**: orphan pages, pages built from superseded sources, entities with two conflicting pages.
4. **Hierarchy** (index pages over topic pages over entity pages, like GraphRAG's communities) lets an agent read top-down in about log n pages instead of crawling everything.

### When the wiki is effectively just for humans
If no human ever reads or edits it, you could drop the prose and keep only graph + community summaries. The wiki earns its cost when **humans review, correct or govern** what the system believes.

So the routing becomes: **the graph finds the pages, the wiki explains, and the raw sources prove it.**

### 17 · **user:**

so for better traversals, multi hop queries etc.. can we build a graph index with summaries pointing back to wiki ?

### 18 · **assistant:**

Yes. That's the right shape, with one adjustment: **nodes point to wiki pages, and edges point to raw evidence.**

### Each node and edge in the index
```
node:  id, type, aliases
       summary (~50 tokens)        ← used for routing and ranking
       embedding(summary)
       page → wiki/billing-api.md  ← full explanation
       valid_from / valid_to

edge:  (billing-api)-[PUBLISHES_TO]->(redpanda-c2)
       valid_from: 2025-03
       evidence → raw chunk ids    ← the proof
       asserted_in → wiki page §   ← where people see it
```

**Why edges point to raw, not to the wiki:** wiki prose is lossy. If an edge's only backing is a sentence in a page, your precision is only as good as that paraphrase. Extract edges **from the raw sources**, then *show* them as wiki links, not the other way round.

### Three levels of detail
| Level | Cost | Used for |
|---|---|---|
| Node summary | ~50 tokens | Exploring the graph, pruning, deciding which edge to follow |
| Wiki page | ~2k tokens | Understanding the few nodes that made the cut |
| Raw chunk | varies | Citing and checking specific claims |

The LLM can scan **100 node summaries for the price of 2–3 pages.** That's what makes traversal affordable.

### Two kinds of multi-hop query
1. **Fully structured, no LLM:** "customers whose SLAs depend on OpenSSL 1.1" is a pure graph query: complete and exact. The LLM only formats the result.
2. **Fuzzy:** "what could explain the latency regressions last quarter?" The LLM explores *on summaries*. It expands a node, reads its neighbours' summaries, keeps the promising ones, and repeats. It opens full pages only for the final few nodes, and cites raw sources.

### What to watch for
- **Chained staleness:** raw → page → summary. Regenerate a node's summary **in the same step** that recompiles its page, never separately.
- **Summaries for routing, not for answers.** At 50 tokens they leave out qualifiers. Use them to decide where to look, never as evidence.
- **Supernodes:** an entity like "AWS" ends up with 10k edges. Cap how many neighbours a step can expand, or rank them by edge weight or recency.
- **Edge types are your schema:** too few and every query is fuzzy; too many and extraction gets inconsistent. Start with ~10–15 types driven by your target questions.

That brings it back to the eval set: the 10 questions decide which edge types you need. Want to draft them now?

### 19 · **user:**

are we recreating graph rag?

### 20 · **assistant:**

Mostly, yes. The retrieval core is GraphRAG (Microsoft's version). The rest is not, and that's where your design is different.

### What's the same as GraphRAG
- Entities and relations extracted by an LLM, with links back to source chunks
- Summaries over the graph used for routing and for whole-corpus questions
- Local search (graph walk) vs global search (summaries)

### What GraphRAG doesn't do
| Your design | GraphRAG |
|---|---|
| A **readable page per entity** that people can edit | Machine-generated summaries of *clusters*; nobody edits them |
| **Incremental builds** (recompile only stale pages) | Mostly batch re-indexing, so updates are its weak spot |
| **Dates on edges and supersession** | Only claims have time ranges; entities and edges don't |
| **Sessions as input**: extracting decisions, preferences, skills | Documents only; it doesn't model agent sessions |
| **Typed edge schema** | Free-text relationship descriptions |
| **Governance and permissions carried through derivation** | Not covered |

### Existing tools that are closer
- **Zep / Graphiti:** a temporal knowledge graph built for agent memory. It updates incrementally, tracks both when a fact was true and when it was recorded, and ingests conversations. That covers much of your graph layer.
- **LightRAG:** a cheaper, incremental variant of GraphRAG.
- **Karpathy-style LLM wiki:** your page layer.
- **Letta (MemGPT):** paging memory in and out, plus sleep-time consolidation.

So the honest description is: **Graphiti-style temporal graph + LLM wiki pages + GraphRAG-style retrieval, fed by session extraction.**

### Build vs buy
- **Buy or adopt:** the graph engine, entity merging, hybrid retrieval. That's solved and tedious work.
- **Build:** the parts nobody covers well:
  1. **Session → decisions/preferences/skills extraction**
  2. **Wiki as the place humans review and govern**, with edits fed back in as raw sources
  3. **Permissions that carry through derivation**

Those three are what's original here. The rest is plumbing.

My knowledge of how these projects stand may be out of date, so check their current features before committing. Want me to do a quick search on Graphiti, LightRAG and Letta to see what they support now?

### 21 · **user:**

wiki as a substrate is for humans to read and agents to get context. this wiki can be summarised and connected by llm - autodreaming, compaction etc...

graphs are supportive and typed. but summarises and pointer to wiki or raw data can be added as agumentation.

rags are just for retrieving semantically relevant data which might overlap with the above ??

what are knowledge graph?? eg: graphify

### 22 · **assistant:**

Yes, that model is right. In a sentence: **the wiki is the substrate, the graph is the typed skeleton over it, and RAG is a way of getting in.**

### Your model, slightly sharpened
- **Wiki:** the substrate. Humans read it, agents get context from it, and the LLM maintains it (dreaming, compaction, linking).
- **Graph:** typed structure *over* the substrate. It adds summaries plus pointers to pages and raw data. It's for traversal, exact queries and finding stale pages.
- **RAG:** not a layer of knowledge, but an **access method**. It holds nothing of its own; it's an embedding index *over* the wiki and raw sources.

### Yes, RAG overlaps, and that's fine
It has two jobs nothing else covers:
1. **Fuzzy way in:** "that thing about flaky retries" → nearest node or page → then the graph takes over. The graph needs a name to start from; RAG finds one.
2. **Catch-all for what extraction missed:** facts that never became a node or edge are still in the raw sources. RAG covers them.

So it's **not a competing store.** RAG is how a query lands; the graph is how it moves.

### What a knowledge graph is
**Typed entities connected by typed relations, following a schema (ontology), queryable without an LLM.**
- Facts are triples: `(billing-api) —[DEPENDS_ON]→ (openssl-1.1)`
- The schema limits the types (`Service`, `Library`, `DEPENDS_ON`…), which is what makes queries exact
- The key test: **can you answer "all X related to Y via Z" completely, with no LLM?** If yes, it's a knowledge graph. If you need an LLM to read the result, it's a document store with links.

### Graphify as an example
From what I could find, it's a coding-assistant skill that turns a folder (code, docs, papers) into a knowledge graph:
- An LLM extracts entities and typed relations, then **removes duplicates and reconciles them** under a configurable ontology
- Stored as a NetworkX graph, **clustered with Leiden** (the same approach as GraphRAG's communities)
- Outputs `graph.json` (queryable, and can be served over MCP), `graph.html`, and `GRAPH_REPORT.md`
- Works with Claude Code, Codex, Cursor and Gemini CLI

**How it fits your model:** it fills your **graph layer** for a corpus. `GRAPH_REPORT.md` is a small auto-generated wiki. What it doesn't appear to have is dates on facts, input from sessions, or an editable wiki, which are the parts you'd add.

Several repos and forks use the name, and I didn't confirm which one is canonical, so check the one you're looking at.

Sources:
- [safishamsi/graphify](https://github.com/safishamsi/graphify)
- [Graphify-Labs/graphify](https://github.com/Graphify-Labs/graphify)
- [graphifyy on PyPI](https://pypi.org/project/graphifyy/)
- [Graphify docs (Algolia)](https://docsearch.algolia.com/mcp/docs/repo/graphify-labs/graphify)

### 23 · **user:**

i see a pattern - context in (ingesting, embedding, linking, dreaming etc..) and context out (retrieval) -- for agents and humans.

context can be structured as wiki, or a graph and/or a graph embedings and/or vector embedings (chunks). -- may be combinations

context out - retrieval - grep over files, wiki  and/or rags over embeddings - graphs or just simple vectors 

CMIIW

### 24 · **assistant:**

Mostly correct. Three additions and one correction.

### Your model, extended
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

**1. Add a third phase: KEEP (maintenance).** Dreaming isn't ingestion. It reads what's stored and rewrites it in place: merges duplicates, resolves contradictions, marks facts as superseded, lets stale ones expire, recompiles pages. That's where quality is decided over time.

**2. Out = retrieval + assembly.** Fetching isn't the end. You still have to rank, remove duplicates, filter by permissions and dates, fit the token budget, and order things in the window. Two systems with the same retrieval can perform very differently because of assembly.

**3. Close the loop.** Out → the agent acts → a new session → back in. Sessions are both what you get out of the system and what you feed into it. That loop is what lets the memory compound over time.

### Correction: "graph embeddings"
Two different things go by that name:
- **Embeddings of node and edge *descriptions*:** what GraphRAG and Graphify do. It's text embedding, used to find a starting point in the graph. This is what you want.
- **Structural graph embeddings** (node2vec, GNNs), computed from graph shape: rarely useful for LLM memory.

### Retrieval methods (more than grep and RAG)
| Method | Precise or fuzzy | Works on |
|---|---|---|
| Always loaded | n/a | Profile, rules, skills index |
| grep / BM25 | Exact text | Raw files, wiki |
| Structured filters | Exact | Time, permissions, type, source |
| **Graph query / traversal** | Exact, multi-hop | Graph (not RAG, since no similarity is involved) |
| Vector RAG | Fuzzy | Chunks, pages, node descriptions |
| Summary-based global search | Big-picture | Cluster summaries / index pages |

The other choice in the Out phase is **who drives retrieval**:
- **Pipeline:** the system fetches context before the agent runs.
- **Agentic:** the agent has grep, graph and RAG as tools and decides which to use. Claude Code works this way, using grep instead of embeddings.

The structure as a whole: **one substrate (raw + wiki), several derived indexes, three phases, and a loop.**

### 25 · **user:**

we have startups with context layers as product.
atlan serving data platforms
mem layer for user facing chat applications

databricks with semantic layer + context layer + catalog layer + agent layer on top of data layer.
notion for team context.

list some more ...

### 26 · **assistant:**

Here are more, grouped by **whose context** they serve. Your five examples fit into these groups too.

### Data platforms (like Atlan and Databricks)
- **Snowflake:** Horizon (catalog), semantic views, and Cortex Agents on top of the data.
- **Microsoft Fabric:** OneLake (data), Purview (catalog and governance), and Fabric data agents.
- **Google:** Looker's LookML (semantic layer), Dataplex (catalog), and BigQuery agents.
- **Palantir Foundry:** the Ontology, which acts as semantic layer and action layer in one.
- **Semantic-layer specialists:** dbt Labs (MetricFlow and the dbt MCP server), Cube, AtScale.
- **Catalogs:** Collibra, Alation, DataHub (Acryl), Select Star, data.world (now part of ServiceNow).

### Memory for user-facing chat (like Mem0)
- **Zep:** built on Graphiti, a temporal graph.
- **Letta:** formerly MemGPT, with memory paging and sleep-time compute.
- **Others:** Supermemory, Cognee, LangMem (LangChain).
- **Built into assistants:** ChatGPT memory and Claude memory.

### Team and work context (like Notion)
- **Glean:** a knowledge graph across all company apps. This is the closest match to "context layer as the product."
- **Microsoft 365 Copilot:** runs on Microsoft Graph.
- **Atlassian Rovo:** the Teamwork Graph.
- **Google Agentspace / Gemini Enterprise.**
- **Others:** Slack AI, Dropbox Dash, Guru.

### Code context (missing from your list)
- **Sourcegraph** (Amp), **Augment Code** (its "context engine"), Greptile, Unblocked.
- **DeepWiki** (Cognition): an LLM wiki compiled from a repo, the same idea as the wiki in our design.

### Personal context (the second-brain side)
- **Limitless** (formerly Rewind, now owned by Meta), Granola (meeting context), Mem, Tana, and Obsidian with AI plugins.

### Plumbing underneath all of them
- **Retrieval and parsing:** LlamaIndex (LlamaCloud), Contextual AI, Vectara, Unstructured.
- **Web context:** Firecrawl, Exa.
- **Vector stores:** Pinecone, Turbopuffer, Weaviate.
- **Delivering context and tools to agents:** MCP, Composio, Arcade.

**The pattern:** the big platforms bundle the context layer next to data they already own, so their context mostly covers their own data. Startups win by being a **neutral layer across many sources**: Atlan, Glean and Mem0 each sit across systems they don't own. In your in/keep/out model, almost all of them sell **in and out**. **Keep** (consolidation, supersession, governed wiki) is the least served, which matches the gap we found earlier.

This list comes from my knowledge, which runs to mid-2026, and acquisitions and rebrands in this space move fast. Want me to run `/last30days` on "context layer" to catch newer entrants?

### 27 · **user:**

Code context -- seems to be missing context from where decisions made ??
CMIIW

### 28 · **assistant:**

Yes, mostly. Code-context tools index **what the code is**, not **why it ended up that way**. The code only shows the choice that won: rejected alternatives, constraints and trade-offs never show up in it.

### Where the "why" actually lives
- PR discussions and review threads
- Slack arguments, meetings, design docs, ADRs
- Incidents and postmortems ("we cap retries at 30s because of PM-112")
- **More and more, coding-agent sessions.** This one is new and the biggest.

### Who partly covers it
- **Unblocked:** pulls Slack, Jira, Confluence and PR history alongside the code. It's the closest to answering "why."
- **Greptile and Sourcegraph:** some PR and history awareness, but still centred on the code.
- **The traditional fix:** git blame → PR description → ADR. It works only when people actually wrote those down.

### The gap that's opening
With coding agents, **decisions get made inside the session**: "use Redis, not Postgres, because of the latency budget." Then the session is thrown away and **only the diff survives.** The why is now captured *less* than before, at exactly the moment more code is being written by agents.

That's your own thesis from earlier: **sessions are the core primitive, and decisions are the most valuable thing to extract from them.**

### What it would look like
```
session ──extract──▶ decision node ──[implemented_in]──▶ commit / PR / file
   │                    │ rejected alternatives
   │                    │ constraints
   └──evidence──────────┘ [supersedes] older decision
```
Then a question like "why is this function like this?" goes from blame → commit → decision → session evidence.

**The hard parts:**
- Separating real decisions from passing chatter
- Session privacy, since sessions are personal
- Decisions going stale once the code changes and the decision doesn't

Want to push this further as a product idea, for example with the intuition panel?

### 29 · **user:**

is there any session itelligence based context layer ?

### 30 · **assistant:**

Partly. Pieces exist, but I didn't find anyone selling the full thing: **sessions from many people and agents → extracted decisions → a governed context layer the team shares.** What's out there falls into four tiers:

**1. An agent's memory of its own sessions** (it learns from its own past)
- **Salesforce Agentic Memory:** extraction runs during sessions, and episodic memory records topics, decisions, actions and outcomes.
- **Asana AI Teammates:** a memory layer users can inspect and edit, loaded before each task.
- **Anthropic:** a third-party post describes a research-preview "dreaming" feature in Managed Agents that reviews sessions and curates memories. I couldn't confirm that on Anthropic's own pages.
- **Letta, Zep and Mem0** do the same for chat apps.

**2. Continuity for one developer across coding sessions** (open source)
- **context-historian:** captures session state and keeps a `DECISIONS.md` that records when each decision first appeared and whether it was later superseded. This is the closest match to your idea, but it's built for one developer.
- **agent-session:** per-task plans, decisions, assumptions and checkpoints, with hand-offs between sessions.
- Claude Code's own auto-memory (what this session is using) belongs here too.

**3. Team context layers that ingest sessions alongside other sources**
- **Unblocked** and **ZeroShot (BuildBetter)** advertise memory of decisions and sessions shared across agents. **Augment** also writes about memory shared across agents in an organization. These are vendor claims I haven't verified.

**4. Proposals only**
- **GitLab Duo:** a feature request for agent memory of team standards and past decisions. It hasn't shipped.

**What nobody covers yet:** extracting decisions from sessions **across people and agents**, linking them to commits and PRs, keeping a **governed wiki with permissions carried through**, and handling **supersession**. Tier 1 remembers only its own past, tier 2 covers one developer, and tier 3 treats sessions as just one more source.

**A useful counterpoint:** Unblocked argues that memory built from sessions alone misses decisions made in Slack and tickets. That fits your original framing: **sessions + context files**, not sessions alone.

The search results were mostly vendor blogs, so check any of these before relying on it.

Sources:
- [context-historian](https://github.com/natgalla/context-historian)
- [voku/agent-session](https://github.com/voku/agent-session)
- [Unblocked: The context layer for AI coding agents](https://getunblocked.com/blog/context-layer-ai-agents/)
- [Unblocked: What memory from sessions can't see](https://getunblocked.com/blog/anthropic-agent-memory-what-session-memory-misses/index.md)
- [ZeroShot: system context for AI agents](https://tryzeroshot.com/blog/give-ai-agents-system-context-service-ownership)
- [Augment: cross-agent organizational memory](https://www.augmentcode.com/guides/cross-agent-organizational-memory)
- [Augment: agent memory vs context engineering](https://www.augmentcode.com/guides/agent-memory-vs-context-engineering)
- [Salesforce Agentic Memory](https://developer.salesforce.com/docs/data/agentic-memory-context/guide/agentic-memory-about.html)
- [Salesforce memory extraction](https://developer.salesforce.com/docs/data/agentic-memory-context/guide/agentic-memory-summary-generation.html)
- [Asana AI Teammates memory](https://asana.com/inside-asana/ai-teammates-turn-work-into-reusable-information)
- [GitLab Duo memory work item](https://gitlab.com/groups/gitlab-org/-/work_items/20966)
- [Agent memory architecture (DEV)](https://dev.to/sebastian_chedal/agent-memory-architecture-from-scratch-pad-to-institutional-knowledge-305m)
- [Four memory layers for coding agents (enola)](https://enola.tech/blog/four-memory-layers-coding-agent)

### 31 · **user:**

no one is doing a unified central context layer... either people context + repo context or session context but not both

### 32 · **assistant:**

Mostly right, with one caveat and a reason it hasn't happened yet.

**The caveat:** Unblocked *claims* both sides: Slack, Jira and PRs plus memory of sessions across agents. Glean, Rovo and M365 Copilot are unified for people and work, but have no session intelligence. Before calling it a gap, test Unblocked directly to see how deep its session support really goes.

**Why nobody has done both:**
- **The sessions are scattered.** Claude Code, Cursor, Codex and Devin each keep their own session logs locally or in their own cloud, with no shared format. People-context companies can't reach them.
- **Sessions are private by default.** They're personal scratch space full of half-thoughts. Putting them in a central store raises a trust problem before it raises a technical one.
- **Everyone guards their own data.** Glean's advantage is connectors; the harness vendors' advantage is the sessions. Neither has a reason to feed the other.
- **The harness vendors are moving first,** with memory and dreaming built into their own agents, but only within their own walls.

**What that means for you:**
- **The opportunity:** a neutral layer that works across harnesses. Sessions from any agent plus team context files, with decisions as the unit of knowledge.
- **The threat:** if Anthropic or Cursor ship "team memory," single-harness teams won't need a third party. Your defensible ground is **teams that use several harnesses**, plus **governance**: permissions carried through derivation, and review on the wiki.
- **The obvious starting point:** a session format and exporter that works across harnesses, using hooks and log readers, like the golden script we just used. Own the input, then build the layer on top.

The open question: will developers let their sessions leave their own machine? Want to pressure-test that with the intuition panel?
