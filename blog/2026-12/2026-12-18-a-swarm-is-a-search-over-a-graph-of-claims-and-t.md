---
schema: 1
id: 2026-12-18-a-swarm-is-a-search-over-a-graph-of-claims-and-t
title: A swarm is a search over a graph of claims, and the verifier decides how far it scales
kind: blog
topic: Agent Orchestration
derived_from: convo/2026-12/2026-12-18-a-swarm-is-a-search-over-a-graph-of-claims-and-t.md
captured: "2026-12-18T19:51:10Z"
source_sha256: f53013bb3a3025b4e8d1596b25168db81c6973c3505fd9b4938ed0d4a5200dc5
---

# A swarm scales as far as its verifier; the scarce skill is choosing which branch to try

**Questions**
- Which swarm architectures exist, and how do they differ?
- Are communication, topology and division of labour the right axes?
- Does an org structure fit a software factory of agents?
- How would you run 10k agents on a Navier–Stokes-like problem?
- Which pattern should I use to port a JavaScript codebase to Rust?

**Pitch:** A swarm is a search over a graph of claims. Checking decides how far it scales, and judgment about which bets look promising is what stays scarce.

**Context:** A conversation about getting large problems solved by many AI agents at once, from building software to proving theorems. It kept returning to who checks the work and who chooses what to try.

## Exec summary
- **CEO:** Pick problems with an answer key. Math scales to thousands of agents because Lean is fast and hard to fool; drug discovery scales ideas but still waits on the lab.
- **PM:** For a port, the old app is the spec. Record its behavior before writing any Rust.
- **Architect:** Planner, task queue in git, stateless workers, test gate. Workers coordinate through artifacts and never talk to each other.

## Concepts
- **Five axes:** verification, division, state, communication, topology, designed in that order.
- **Claim graph:** exact statements marked open, proved, refuted or abandoned.
- **AND/OR graph:** any one strategy will do (OR), but each needs all its lemmas (AND).
- **`sorry`:** Lean's "assume this for now", which turns a proof skeleton into tasks.
- **Oracle:** a known-good reference to compare against, such as GCC or the old app.

## Explain it to a senior engineer
Keep the plan outside any agent, in git or a claim graph, so a dead lead loses nothing. A scheduler sends
explorers, provers and refuters to open nodes; the checker decides what's done and dead ends are
recorded. On an AND node, attack the riskiest lemma first; on an OR node, diversify. Proving nodes
scales with agents; inventing nodes barely does. The checker says when something is done, not when it's
close, so allocation stays a judgment call.

## Aha
- A better verifier creates parallelism. 16 agents on a C compiler were stuck on one kernel bug until comparing with GCC let each chase a different one.
- Allocating reasoning to potential bets is the game: the finished proof is a graph, but the search runs on a bigger one nobody hands you.
- Topology mostly falls out of a good cut. Most people start there because it's the part you can draw.
- 1,000 agents on the same model may amount to only a few distinct ideas.

## Learnings
- Design a swarm in order: verification, division, state, communication, topology.
- Copy an org's interfaces (ownership, written specs, review), not its org chart; titles and standups exist because of human limits.
- Use central intent with swarm execution for software. A true swarm fails when work needs one coherent design.
- On an AND, prove the riskiest lemma first; the easy ones are wasted if it fails.
- For a port, compiling isn't enough: only a diff against the old app catches changed behavior. When a mistake repeats, fix the recipe, not the output.
- Settle crates, types and the error model centrally, or 50 agents produce 50 dialects.
- Open gap: platforms like Prove2Me share the graph but no allocator deciding where effort goes was described.
