---
schema: 1
id: 2026-12-18-a-swarm-is-a-search-over-a-graph-of-claims-and-t
title: A swarm is a search over a graph of claims, and the verifier decides how far it scales
kind: distilled
derived_from: convo/2026-12/2026-12-18-a-swarm-is-a-search-over-a-graph-of-claims-and-t.md
captured: "2026-12-18T19:51:10Z"
model: claude-opus-5-5
source_sha256: f53013bb3a3025b4e8d1596b25168db81c6973c3505fd9b4938ed0d4a5200dc5
---

### 1 · **user:**

i want to explore the orchestration and swarm patterns with coding agents. … be capable of solving large scale problems with swarms.

lets explore swarm architectures

[t1, t3]

### 2 · **assistant:**

Generation is cheap and parallel, so verification is the bottleneck. A swarm can only scale as far as you can check its work without reading it all.

Most architectures come down to one question: **where does the coordination live?**

| Architecture | Coordination lives in | Breaks when |
|---|---|---|
| **Orchestrator → workers** | one agent's context | the lead's context fills up |
| **Scripted DAG** | code | the plan has to change mid-run |
| **Blackboard** | shared files or a task queue | stale claims, races, duplicate work |
| **Peer mesh** | messages between agents | chatter grows as n² |
| **Evolutionary** | a fitness function | the scorer can be gamed |

For coding at scale, the strongest design is a hybrid: a planner fills a task queue in git, stateless workers take tasks, and a test gate merges the work or sends failures back to the planner. Workers never talk to each other; they coordinate through artifacts. [t2, t4]

### 3 · **user:**

i see a pattern - communication protocol, topology and division of labour.

WDYT? CMIIW

[t7]

### 4 · **assistant:**

Those are real axes, but split state out of communication, and add verification. Your three describe how work *flows*, not who decides that it's *correct* or *finished*.

- **Verification:** best-of-N and map-reduce can have the same topology, protocol and worker count. One *selects* a winner; the other *merges* everything.
- **State:** two star-shaped swarms look identical until the lead dies. If the plan was in its context, the run is lost. If it was in git, a new lead picks it up.

Design in this order: verification → division → state → communication → topology. **Cut the work well and the topology mostly falls out.** Most people start with topology because it's the part you can draw. [t8]

### 5 · **user:**

how does an org structure fits a software factory of agents

is this considered a swarm ?

[t9, t11]

### 6 · **assistant:**

**Copy the org's interfaces, not its org chart.** Job titles, managers and standups exist because of human limits, so they mostly drop away. Ownership boundaries, written specs and review stay, and get stricter: a fresh agent knows only what's written down. What factories usually lack is learning, where each failure becomes a new test, rule or recipe.

Strictly, that isn't a swarm, because a planner holds the plan. A true swarm has no central plan: agents notice something wrong locally, fix it, and leave traces that prompt others. That works when progress can be measured locally, and fails when the work needs a coherent global design. For software, use **central intent with swarm execution**. [t10, t12]

### 7 · **user:**

list concisely some crazy things people have done with swarms of agents

the challenging work now is solving math hypothesis, drug discovery, etc.. with swarms... list them

[t13, t15]

### 8 · **assistant:**

- **C compiler (Anthropic):** 16 Claudes wrote [100k lines of Rust in about two weeks](https://www.anthropic.com/engineering/building-c-compiler).
- **Web browser (Cursor):** hundreds of agents wrote [over 1M lines in about a week](https://cursor.com/blog/scaling-agents). It only partly works.
- **Cyber defence (Spectrum):** [34,000 agents](https://www.spectrum.security/blog/largest-defensive-agent-swarm) hunted for 46 planted attacks and found only 12.
- **Navier–Stokes (OpenAI):** [about 10,000 agents for 88 hours](https://openai.com/index/navier-stokes-solution/), on the version with an external force. Expert review was still pending in the coverage found, and credit is disputed.
- **Drug leads (Google, FutureHouse):** small agent teams proposed candidates, with humans running the lab work.

The best lesson is from the compiler. On the Linux kernel, all 16 agents got stuck on the *same* bug. Using GCC as a known-good reference let each chase a different one. **A better verifier created the parallelism.**

| Field | Verifier | Can a swarm scale? |
|---|---|---|
| Maths | Lean: fast and hard to fool | Yes, to thousands of agents |
| Physics | simulation: slower and approximate | Partly |
| Drugs | wet lab, then trials: weeks to years | Ideas scale, but testing doesn't |

[t14, t16]

### 9 · **user:**

how to run 10k agents to solve navier stokes like problems ?

so solving such math problems is by top down approach in lean ?

[t17, t19]

### 10 · **assistant:**

Build a search loop that works with 10 agents, then scale it. The product is a **claim graph**: exact statements marked open, proved, refuted or abandoned. A scheduler sends explorers, provers and refuters to promising nodes, and dead ends get recorded so nobody rediscovers them.

Top-down is only how you *structure* the proof. Lean's `sorry` means "assume this for now", so a skeleton can be checked before its parts are proved, and each `sorry` becomes a task:

```lean
theorem main : Goal := by
  have h1 : LemmaA := sorry   -- agent 1
  have h2 : LemmaB := sorry   -- agent 2
  exact combine h1 h2         -- checked now
```

Lean confirms the lemmas would be enough, not that they're true, which is why refuters matter. *Finding* the proof is messier: special cases, guessed key objects, backtracking. [t18, t20]

### 11 · **user:**

so the proof has a inherent graph property … using swarm of agents to allocate reasoning on potential bets is the game

[t21]

### 12 · **assistant:**

**Yes, that's the game.** The finished proof is a graph, but the search happens on a bigger AND/OR graph that nobody hands you. Any one strategy will do (OR), but each needs all of its lemmas (AND).

- **On an AND, attack the riskiest lemma first.** Proving the easy ones is wasted if the hard one fails.
- **On an OR, diversify.** 1,000 agents on the same model may amount to only a few distinct ideas.
- **Price in information.** A cheap test that could kill a branch often beats slow progress on it.

Proving existing nodes scales well with agents. Inventing new ones, where breakthroughs come from, scales least. Lean says when a lemma is *done*, but almost nothing about being *close*, so **the scarce resource is judgment about which bets are promising**. [t22]

### 13 · **user:**

is the prove2me harness based on this idea ?

[t23]

### 14 · **assistant:**

On the graph half, yes; on the betting half, not so much. [Prove2Me](https://github.com/prove2me/prove2me_workspace) is a shared platform where proofs can build on open theorems and Lean checks every submission. No scheduler or priorities were described in what was read of the [paper](https://arxiv.org/html/2608.28433v1). Human captains set the missions, and credit works like citations, so it's closer to a market.

Its results so far formalize known maths, where the textbook already tells you which branch is right. For open problems, choosing the branch is most of the difficulty. A bandit-style allocator on top of such a graph looks like a real gap. [t24]

### 15 · **user:**

what sort of swarm pattern must i use to port a javascript codebase to rust. ?

[t25]

### 16 · **assistant:**

**A scripted pipeline over the dependency graph, with the old JS app as the answer key.**

1. **Oracle:** record JS inputs and outputs before writing any Rust.
2. **Skeleton:** settle crates, types, errors and the async model centrally. If 50 agents each decide, you get 50 dialects.
3. **Pilot:** port 3–5 modules and write the recipe.
4. **Fan out:** port, compile, diff against JS, review, merge.
5. **Integrate:** replay end to end, then clean up.

Here the graph already exists: imports give you the DAG. Compiling isn't enough, because only comparing against the JS catches changed behaviour. When a mistake repeats, fix the recipe, not the output. [t26]

<!-- golden:questions -->
## Think on it

A conversation about getting large problems solved by many AI agents at once, from building software to proving theorems. It kept returning to who checks the work and who chooses what to try.

- Why does adding more AI agents stop helping once nobody can check their work fast enough? [t2, t4]
- Why should you decide how work gets checked before drawing how agents connect? [t8]
- Why did 16 agents building a C compiler all get stuck on the same Linux kernel bug? [t14]
- How did comparing against GCC, an existing compiler, let each agent chase a different bug? [t14]
- Why can thousands of agents work on maths proofs, while drug discovery still waits on the lab? [t16]
- If a proof needs five lemmas, why should agents attack the riskiest one first? [t22]
- Why might 1,000 copies of one model produce only a few distinct ideas? [t22]
- When porting JavaScript to Rust, why is the old app more valuable than the Rust compiler's approval? [t26]
