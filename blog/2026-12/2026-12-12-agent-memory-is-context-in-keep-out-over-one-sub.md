---
schema: 1
id: 2026-12-12-agent-memory-is-context-in-keep-out-over-one-sub
title: Agent memory is context in, keep, out over one substrate with derived indexes
kind: blog
topic: Context Engineering
derived_from: convo/2026-12/2026-12-12-agent-memory-is-context-in-keep-out-over-one-sub.md
captured: "2026-12-12T20:11:50Z"
source_sha256: 4ac0a7bd69e252e8d605c58fb223deeca310cefbdc44133a9168e2b76a80c183
---

# Agent memory is one substrate with derived indexes, and the unsold part is keeping it true

**Questions**
- What's the difference between memory layers and the brain?
- What is the recall vs precision argument, and why does it matter more for agents?
- When do I need a knowledge graph, an LLM wiki or a second brain?
- If I extract decisions, facts and patterns from sessions, where should each one live?
- Is anyone unifying session context with team context?

**Pitch:** Agent memory is context in, keep and out over one substrate: raw sources are the only truth, the wiki is what people and agents read, and graph and vectors are indexes you can rebuild.

**Context:** A walk from "what is agent memory" to one architecture, then to the market. Recall and precision set the yardstick, sessions and files feed a wiki and graph through three phases, and nobody yet unifies session context with team context.

## Exec summary
- **CEO:** Most context-layer products sell getting context in and out. Keeping it (merging, superseding, governing) is the least served, and so is joining coding sessions with team files. The threat is harness vendors shipping team memory inside their own walls.
- **PM:** A developer asks "why is this function like this?" and today gets the diff, not the reason. The why was said in a session that was thrown away. The hard adoption question is whether developers let sessions leave their machine.
- **Architect:** A build system: raw sources are source code, the graph is the dependency graph, wiki pages are compiled artifacts. A changed source marks its pages stale and only those get recompiled.

## Concepts
- **Brain vs memory:** the model reasons with fixed weights; memory is everything that decides what enters its context on each call.
- **Recall, precision, freshness:** how complete, how clean and how true a fetch is. The third is caught by neither of the first two.
- **LLM wiki:** pages an LLM compiles from sources, cited and rewritten as sources change.
- **Knowledge graph:** typed entities and relations that can be queried completely without an LLM.
- **KEEP phase:** merging duplicates, marking facts superseded, expiring stale ones ("dreaming").
- **Derived permission:** a derived page is visible only to people who could see all its sources.

## Explain it to a senior engineer
Raw sessions and files are immutable input. One pass builds wiki pages and graph nodes together: a page
per node, a typed edge per link. Nodes carry a ~50-token summary for routing and point to pages; edges
point to raw chunks, because wiki prose is lossy. Queries enter by vector or grep, move by graph, read a
few pages and cite raw. Human corrections are saved as new high-authority sources, so rebuilds keep
them. The failure mode is chained staleness: raw changes, but the page or summary above it doesn't.

## Aha
- The wiki already is a graph: its links are untyped edges. Make them typed and queryable instead of bolting a second store on.
- Memory at scale is a build system: the graph finds what went stale and the model recompiles only that.
- Coding agents lose the why. Decisions are made inside the session, the session is discarded, and only the diff survives.
- RAG is how a query lands; the graph is how it moves.
- High precision with low recall is the dangerous mix for an agent: the answer looks clean and the miss is invisible.

## Learnings
- Raw sources are the only truth. Wiki, graph and vectors kept as three separate stores drift apart.
- Sessions are evidence; context files are reference. Treating a session claim as equal to a signed-off decision is the first trap.
- Each extract has its own home: preferences in a small always-loaded profile, skills in files, decisions in graph plus wiki, patterns in the wiki.
- Dating facts is not optional. Without it "prefers Postgres" and "moving to Dynamo" both come back and the model picks one.
- Retrieve broadly, then filter hard. Agents treat everything they fetch as true, so junk misleads them more than it misleads a person.
- Use a graph when the answer must be complete across hops, such as which customers' SLAs depend on one library.
- Sessions stay siloed because each harness keeps its own logs, they are private by default, and no vendor gains by sharing.
