---
schema: 1
id: 2026-12-23-comparing-agent-swarm-tools-what-each-makes-dura
title: "Comparing agent swarm tools: what each makes durable, and why verification is the shared gap"
why: "Swarm tools differ mainly in what they make durable, and almost none has a real merge gate: study Gas Town's merge queue, and use neural-swarms as the lab."
why_source: suggested
harness: claude-code
harness_version: 2.1.352
model: claude-opus-5-5
session_id: 020eb3e8-1074-4982-bfea-a4a1410c6d32
source_path: ~/.claude/projects/-Users-smarch-Documents-proj-claude-spark-ideas/020eb3e8-1074-4982-bfea-a4a1410c6d32.jsonl
started: "2026-12-18T18:36:48.026Z"
captured: "2026-12-23T05:24:55Z"
cwd: ~/Documents/proj/claude/spark/ideas
turns: 30
complete: true
golden_turns: [8, 30]
labels: [agents, agent-runtime, competitive-analysis]
thread: agent-swarms
status: raw
---

### 1 · **user:**

i want to explore the orchestration and swarm patterns with coding agents. 
i wnat to level up my game to value maximizing with agents - be capable of solving large scale problems with swarms.

### 2 · **assistant:**

I have a memory note on this goal, so I'll check where we left off first.

**Start with one real run.** In a repo you know well, paste:

```
use a workflow: find bugs in <dir>. 3 finders with different lenses
(correctness, concurrency, error handling), then 1 verifier that tries to refute
each finding by writing a failing test. Report only the survivors, plus the kill rate.
```

It's read-mostly, so it's low risk, and the kill rate shows how much a swarm's raw output can be trusted.

**The core idea:** generation is cheap and parallel, so verification is the bottleneck. A swarm can only scale as far as you can check its work without reading it all.

**Work up in this order:**
1. **Fan out → verify:** bug hunts, audits and research. You learn to write lenses and refuters.
2. **Pipeline over a work-list:** a migration across about 20 files, with one worktree per unit and tests as the gate. You learn to slice work so that units don't conflict.
3. **Tournament:** N independent solutions, with a judge scoring them against a rubric. This suits design problems where no test exists.
4. **Loop until dry:** agents keep finding and fixing until K rounds turn up nothing new. You learn stop conditions and budgets.
5. **Long-running:** `/loop` and `/schedule`, with state kept in files so any agent can die and be replaced.

**Where swarms lose:** tightly coupled work. If agents need to talk to each other constantly, the slicing is wrong, or it's a job for one agent. Settle the shared interfaces yourself first, then fan out.

For large-scale problems, level 2 is the one to master. The trick is to do 1 unit by hand, turn it into a recipe, run 5, fix the recipe (not the outputs), then run the rest.

Which repo should we use for the first run? `compounding-brain` or `agent-evals-toy` would be a safe start, or pick a real work repo with a decent test suite for a better signal. Give me the path and I'll write the workflow and run it with you.

### 3 · **user:**

lets try something different.
lets explore swarm architectures

### 4 · **assistant:**

Most swarm architectures come down to one question: **where does the coordination live?**

| Architecture | Coordination lives in | Good for | Breaks when |
|---|---|---|---|
| **Orchestrator → workers** | one agent's context | research, audits | the lead's context fills up and its summaries lose detail |
| **Scripted DAG** | code | migrations, bulk work | the plan has to change mid-run |
| **Blackboard** | shared files or a task queue | long, open-ended builds | there are stale claims, races or duplicate work |
| **Peer mesh** | messages between agents | debate, negotiating an interface | chatter grows as n², and agents agree too easily |
| **Evolutionary** | a fitness function | optimization, search | the scorer can be gamed |

**My take:** for coding at scale, the strongest design is a hybrid:

```
planner ──> task queue (files/git) ──> N stateless workers
   ^                                        │
   └──── failures ──── gate (tests) <───────┘
                         └──> merge
```

- **Workers are disposable.** State lives in git, so a crash costs one task rather than the whole run.
- **Workers never talk to each other.** They coordinate through artifacts, the way ants use pheromone trails (*stigmergy*).
- **The gate sets the ceiling.** Adding workers beyond what you can verify and merge only grows the queue.
- **Planning is recursive.** A planner can spawn sub-planners, so no single context has to hold the whole problem.

The interesting tension is that **a shared context keeps decisions coherent, while isolated contexts give you scale**. Each architecture is a different trade between the two.

Which thread should we pull?
1. **Blackboard internals:** claiming, leases, conflicts and replanning. I'd start here, since it's where the hard distributed-systems problems show up.
2. **Verification:** building gates that agents can't game.
3. **Stress test:** take one huge problem, such as "port a 500k-line codebase", and see where each architecture breaks.

### 5 · **user:**

what does claude code natively has ? agent teams ??

### 6 · **assistant:**

Yes, agent teams exist, but the feature has been changing, so I'll check the current docs and your setup.

Yes, **agent teams** are native. They're still experimental, but **you already have them and workflows enabled**, plus tmux for split panes.

Claude Code has three main ways to run multiple agents, and they map onto the architectures above:

| Native feature | Architecture | Who holds the plan | Scale |
|---|---|---|---|
| **Subagents** | orchestrator → workers | Claude, turn by turn | a handful; can nest 3 deep |
| **Agent teams** | blackboard + peer mesh | shared task list + a lead | docs suggest starting with 3–5 |
| **Workflows** | scripted DAG | a JS script | 16 at once by default, 1,000 agents per run |

**How teams work inside:**
- **Blackboard:** tasks are stored in `~/.claude/tasks/`, with dependencies. Teammates claim them under a file lock, so two can't take the same one.
- **Mesh:** each teammate has a JSON inbox on disk, and they message each other by name.
- **Weak spots:** there's one team per session, no nested teams, and in-process teammates don't survive exit or resume.

**My take:** use teams when agents need to *argue*, such as competing bug theories or design debates. Use workflows when you need *volume*. Intermediate results stay in script variables, so the lead's context doesn't fill up.

**What's missing** is the hybrid I sketched: a durable queue with disposable workers and a merge gate that outlives any one session. You'd build that yourself from git, worktrees and headless `claude -p`.

To see a team in action, start Claude inside tmux and paste:

```
Create an agent team of 3 to debate: "best architecture for porting a 500k-line
codebase with agents". One argues blackboard, one scripted DAG, one recursive
planners. They must message each other and attack each other's weakest point.
Then give me the verdict and what changed each one's mind.
```

Want to run that, or sketch the missing durable queue?

### 7 · **user:**

back to swarm patterns, across the listed, i see a pattern - communication protocol, topology and division of labour.

WDYT? CMIIW

### 8 · **assistant:**

You're right that those are real axes, but I'd change two things: **split state out of communication, and add verification.**

Your three describe how work *flows*. They don't say who decides that it's *correct* or *finished*.

| Axis | The question | Range |
|---|---|---|
| **Division of labour** | how is work cut? | by role, by data shard, by lens, or the same task N times |
| **Topology** | who can affect whom? | star, tree, DAG, mesh |
| **Communication** | how does information move? | return values, messages, shared artifacts |
| **State** *(split out)* | where does truth live, and what survives a crash? | context, script, files/git |
| **Verification** *(missing)* | who accepts work, and when do we stop? | tests, a judge, a vote, until dry |

**Why those two matter:**
- **Verification:** best-of-N and fan-out map-reduce can have the same star topology, the same protocol and the same number of workers. One *selects* a winner, while the other *merges* everything.
- **State:** two star-shaped swarms can look identical until the lead dies. If the plan was in its context, the run is lost. If it was in git, a new lead picks it up.

**The axes aren't independent, either.** Division of labour mostly drives the rest:
- Independent slices need almost no communication, so a star or DAG is enough.
- Coupled slices force agents to talk, which pushes you towards a mesh and its n² chatter.

It's Conway's law in reverse: **cut the work well and the topology mostly falls out.** So I'd design in this order: verification → division → state → communication → topology. Most people start with topology because it's the part you can draw.

A good test of the model is to run a real system through all five axes. Want to try it on your `software-factory` idea, or on how a human engineering org works?

### 9 · **user:**

how does an org structure fits a software factory of agents

### 10 · **assistant:**

**Copy the org's interfaces, not its org chart.** Orgs are shaped by human limits, and agents have different ones.

| Org feature | Exists because humans... | For agents |
|---|---|---|
| **Job titles** (FE, BE, QA) | take years to specialise | mostly drop: one model can do all of them, so the role is just a prompt |
| **Managers** | can only track so many people | shrink to a planner and a queue |
| **Standups, syncs** | hold state in their heads | drop: state lives in git |
| **Team ownership** | need stable boundaries | **keep**: it prevents conflicting edits |
| **Specs, API contracts** | can't share a brain | **keep, and make stricter**: a fresh agent knows only what's written down |
| **Code review, QA** | make mistakes and have blind spots | **keep, and expand**: this is the new bottleneck |

So the factory looks less like a company and more like an assembly line with a small exec team:

```
You: intent, taste, risk
 └─ Planner: spec → contracts → task queue
     └─ Disposable workers, one worktree each
         └─ Gate: tests → independent reviewer → merge
              └─ failures fix the recipe, not just the code
```

**Role separation still helps in three cases:**
- **Independence:** the reviewer shouldn't see the author's reasoning, or it tends to inherit the same mistakes.
- **Permissions:** the worker can't edit the tests that judge it, and only the gate can merge.
- **Context:** a security reviewer loads different material from a UI builder.

"CEO agent, PM agent, engineer agent" chatting in a room is mostly theatre for *execution*. Each handoff is a lossy summary. Personas do help with *ideation*, where you want clashing perspectives.

**What orgs have that agent factories usually lack is learning.** People remember last quarter's outage, while a fresh worker doesn't. The factory needs that last arrow, where each failure becomes a new test, rule or recipe. Otherwise it repeats the same mistakes at scale.

The open question is **where you sit**: approving every spec, every merge, or only the exceptions? That choice sets the factory's throughput. Where would you put yourself?

### 11 · **user:**

is this considered a swarm ?

### 12 · **assistant:**

**Strictly, no. In the way people use the word now, yes.** The factory I drew is an orchestrated pipeline with a swarm-like worker pool in the middle.

In the classic sense (ants, bees, boids), a swarm has:
- **No central plan:** nobody holds the whole picture.
- **Local decisions:** each agent acts on what it can see.
- **Indirect coordination:** agents leave traces in a shared environment.
- **Emergence:** the global result isn't written down anywhere in advance.

| Part of the factory | Swarm? |
|---|---|
| Planner writes the specs and the queue | No, that's central control |
| Workers are identical and disposable | Yes |
| Workers claim their own tasks from the queue | Partly: self-organised, but someone else chose the tasks |
| Workers coordinate through git | Yes, this is stigmergy |
| Gate decides what merges | No by design, though it resembles natural selection |

**To make it a true swarm, remove the planner.** Agents would look at the repo, notice something wrong (a failing test, a TODO, a slow path), fix it, and leave traces that prompt others. The gate would be the only fixed rule.

That works when **progress can be measured locally**: fixing failing tests, raising coverage, improving performance, fuzzing. It fails when the work needs **a coherent global design**, because a thousand local improvements don't add up to an architecture.

So for building software, I'd want **central intent with swarm execution**: plan the what, and let the how self-organise. "Swarm" in most AI marketing just means "many agents", so ask where the plan lives. If one agent or script holds it, it's orchestration.

### 13 · **user:**

list concisely some crazy things people have done with swarms of agents

### 14 · **assistant:**

I'll check the facts first, since this topic attracts a lot of hype.

**Built software**
- **C compiler (Anthropic):** 16 Claudes wrote [100k lines of Rust in about two weeks](https://www.anthropic.com/engineering/building-c-compiler) for [roughly $20k](https://www.theregister.com/2026/02/09/claude_opus_46_compiler/). It builds a bootable Linux kernel, with GCC's help for the 16-bit x86 boot code.
- **Web browser (Cursor):** hundreds of agents wrote [over 1M lines in about a week](https://cursor.com/blog/scaling-agents). It only partly works; the CEO's verdict was that it "kind of works!"
- **Self-rewrite (Prime Intellect):** [2,000+ agents](https://mcinerney.ai/writings/agent-swarms-what-the-research-says/) reportedly ported their own agent app from TypeScript to Rust, comparing the two versions frame by frame.

**Got weird**
- **Minecraft society (Altera):** [up to 1,000 agents](https://arxiv.org/abs/2411.00114) invented jobs, voted on taxes and [spread Pastafarianism](https://www.tomshardware.com/tech-industry/artificial-intelligence/ai-created-a-minecraft-ai-village-with-up-to-1-000-inhabitants-project-sid-sees-ai-bots-implement-a-taxation-system-and-spread-pastafarianism-religion).
- **Cyber defence (Spectrum):** [34,000 agents](https://www.spectrum.security/blog/largest-defensive-agent-swarm) hunted for 46 planted attacks and found only 12.

**Big if true:** secondhand reports say about 10,000 OpenAI agents solved Navier–Stokes in 88 hours. I found no primary source or independent check of the proof, so don't repeat it as fact.

**The best lesson is from the compiler.** On the Linux kernel, all 16 agents got stuck on the *same* bug, so the extra 15 added nothing. The fix was to use GCC as a known-good reference, which let each agent chase a different bug. **A better verifier created the parallelism.**

The Rust port used the same trick, with the old app as the reference. So the best swarm targets are problems that **already have an answer key**: ports, rewrites, and anything with a spec or a huge test suite.

Do you have anything like that, such as an old system you'd love to rewrite?

### 15 · **user:**

the challenging work now is solving math hypothesis, drug discovery, etc.. with swarms... list them

### 16 · **assistant:**

**Correction first:** I said I found no primary source for the Navier–Stokes claim. There is one: [OpenAI's own announcement](https://openai.com/index/navier-stokes-solution/).

**Maths** (strongest, because Lean can check proofs)
- **Navier–Stokes (OpenAI):** about 10,000 agents worked for 88 hours, followed by a Lean formalization. It covers the [version with an external force](https://gerardrego.substack.com/p/openais-navierstokes-proof-settles); the unforced one is still open. In the coverage I found, [expert review was still pending](https://www.tuftsdaily.com/article/2026/09/mathematicians-still-checking-the-navier-stokes-proof-that-openai-claims-to-have-solved), and [credit is disputed](https://rits.shanghai.nyu.edu/ai/openai-navier-stokes-proof-credit-dispute/).
- **Erdős problems (DeepMind):** an agent [solved 9 of the 353 it tried](https://arxiv.org/abs/2605.22763), including two questions open for 56 years.

**Drug discovery** (small agent teams, with humans running the lab work)
- **Co-Scientist (Google):** proposed [leukaemia drug-repurposing candidates](https://www.nature.com/articles/s41586-026-10644-y), with selected ones validated in vitro. It also covered liver fibrosis targets and antimicrobial resistance.
- **Robin (FutureHouse):** identified [ripasudil as a candidate for dry macular degeneration](https://arxiv.org/pdf/2503.24047). As with Co-Scientist, that's a lead, not an approved treatment.

**Physics and lab automation** (early; I haven't read these in depth)
- **Quantum materials:** a preprint on [swarms searching for better fractional Chern insulators](https://arxiv.org/pdf/2610.35934).
- **AutoDNA (Shanghai Jiao Tong):** agents reportedly ran [20+ lab instruments for 200 hours](https://micheallanham.substack.com/p/ai-agents-in-science), with 6 human interventions.

**The pattern is verifier speed:**

| Field | Verifier | Can a swarm scale? |
|---|---|---|
| Maths | Lean: fast and hard to fool | Yes, to thousands of agents |
| Physics | simulation: slower and approximate | Partly |
| Drugs | wet lab, then trials: weeks to years | Ideas scale, but testing doesn't |

Even Lean only proves that the proof matches the *formal statement*. Humans still have to check that it's the right statement.

You could try the maths version on your laptop: a small swarm proving Lean lemmas, with the compiler as the gate. Want to set that up?

### 17 · **user:**

how to run 10k agents to solve navier stokes like problems ?

### 18 · **assistant:**

**You don't start with 10k agents. You build a search loop that works with 10, then scale it.** OpenAI's [published numbers](https://openai.com/index/navier-stokes-solution/) show the size of it:

- 130B output tokens ÷ 10k agents ≈ **13M tokens each**, or about 40 tokens/s nonstop for 88 hours.
- 2.7M messages ≈ **3 per agent per hour**, so they mostly worked alone.
- At an illustrative $25 per 1M output tokens, that's **about $3.3M**, before input tokens and failed runs.

**How I'd design it** (my sketch, not OpenAI's internals):

```
      Formal goal (Lean), checked by humans
                     │
   Claim graph: conjectures, lemmas, dead ends
      ↑              │ scheduler picks by promise
      │              ▼
      │     explorers · provers · refuters
      │              │
      └── Lean / numerics / critics
```

1. **The claim graph is the product.** Each node is an exact statement with a status: open, proved, refuted or abandoned, and why. Agents are disposable.
2. **Use a ladder of verifiers.** Run cheap checks first (numerics, counterexamples), then critics, then Lean.
3. **Allocate like a bandit.** Put most compute on promising branches, and reserve some for odd ones. Otherwise 10k copies of one model all try the same idea.
4. **Record dead ends.** At this scale, rediscovering failures is probably the biggest waste.
5. **Refute as hard as you prove.** Killing a false lemma early saves everything built on it.

**The hard part is decomposition.** Proving a given lemma parallelises well, but finding the *right* lemmas may take one key idea. More agents buy more attempts at that idea, with no guarantee of finding it.

**A realistic ladder for you:**
- **10 agents:** prove known lemmas in Lean, to debug the loop.
- **100 agents:** formalize a known theorem that isn't in Mathlib yet, to test decomposition.
- **1,000 agents:** attack a small open problem, such as an Erdős one.

Claude Code workflows cover the first two rungs: 16 agents run at once by default, configurable to 256, with up to 1,000 per run. Beyond that you'd need your own scheduler, a database for the graph and a pool of Lean workers.

Want me to build the 10-agent rung here, with a claim graph in SQLite and Lean as the gate?

### 19 · **user:**

so solving such math problems is by top down approach in lean ?

### 20 · **assistant:**

**Only partly.** Top-down is how you *structure* a proof in Lean. *Finding* the proof goes in both directions, and often happens outside Lean.

**Top-down works once you have a plan.** Lean's `sorry` means "assume this for now", so you can check the skeleton before proving the parts:

```lean
theorem main : Goal := by
  have h1 : LemmaA := sorry   -- agent 1
  have h2 : LemmaB := sorry   -- agent 2
  exact combine h1 h2         -- checked now
```

If this compiles, A and B really are enough to give the goal. Each `sorry` becomes an independent task, which makes it a natural work queue for a swarm. The catch is that **Lean doesn't tell you whether LemmaA is true**, only that it would be sufficient. You can burn 1,000 agents on a false lemma, which is why refuters matter.

**Discovery is messier:**
- **Bottom-up:** try special cases, run numerics, and collect small facts that might be useful.
- **Top-down:** ask "what would be enough to prove this?"
- **Middle-out:** guess a key object or estimate, then try to connect it in both directions. The breakthrough is often here.
- **Backtracking:** a failed proof shows why the lemma is wrong, so you change the plan.

For Navier–Stokes, the version OpenAI tackled asks for a *breakdown*. There, the creative step is constructing a flow that blows up, and the proof then shows that it really does.

**Informal first, Lean second** is a common order, because Lean demands every detail and slows exploration. OpenAI's run followed it: 88 hours of search, then 17 hours of formalization and verification. The alternative is to search directly in Lean, which gives instant, reliable feedback but works best on smaller, well-defined goals.

So the loop is: **explore informally → sketch a skeleton → try to break the lemmas → prove them in parallel → revise the skeleton.**

It's like software: the skeleton is the architecture, the lemma statements are the interfaces, and Lean is the type checker. In fact that's literal, since in Lean a theorem *is* a type and its proof is a program of that type.

### 21 · **user:**

so the proof has a inherent graph property (of lemmas and theorems etc..). using swarm of agents to allocate reasoning on potential bets is the game

### 22 · **assistant:**

**Yes, that's the game.** One refinement: the finished proof is a graph, but the *search* happens on a bigger one, and nobody hands you that graph.

- **Finished proof:** a DAG of "this depends on that".
- **Search:** an **AND/OR graph**. A goal has several possible strategies (OR: any one will do), and each strategy needs all of its lemmas (AND: one false lemma kills it).

```
            Goal
         /   OR   \
   Strategy 1    Strategy 2
    /  AND \         |
  L1 ✓    L2 ✗      L3 ?
```

Here, L2 being false kills Strategy 1, so compute should move to L3.

**That structure tells you how to bet:**
- **On an AND, attack the riskiest lemma first.** Proving the easy ones feels like progress, but it's wasted if the hard one fails.
- **On an OR, diversify.** Agents running the same model make correlated bets, so 1,000 of them may amount to only a few distinct ideas.
- **Favour shared lemmas.** One that serves three strategies pays off even if two of them die.
- **Price in information.** A cheap test that could kill a branch is often worth more than slow progress on it.

Roughly: **priority ≈ (chance of success × value to the goal + information gained) ÷ cost**.

**Two kinds of work need different agents:**
1. **Searching the graph:** proving or refuting existing nodes. This scales well with more agents.
2. **Growing the graph:** inventing a new strategy, definition or lemma. This is where breakthroughs come from, and scale helps least.

The weak point is estimating "chance of success". Lean gives a clear signal when a lemma is *done*, but almost nothing about being *close*. So **the scarce resource is good judgment about which bets are promising**, which is what mathematicians call taste.

This also generalises beyond maths: drug discovery and large software builds have similar graphs, but with slower or noisier verifiers.

### 23 · **user:**

is the prove2me harness based on this idea ?

### 24 · **assistant:**

I don't recognise that name, so I'll look it up.

Found it. I'll read the paper itself to see how it allocates work.

**Yes on the graph half, not so much on the betting half.** I read part of the [paper](https://arxiv.org/html/2608.28433v1), with the rest summarised by a model.

[Prove2Me](https://github.com/prove2me/prove2me_workspace) is closer to a shared platform than a harness: a Lean-checked blackboard that many people's agents contribute to.

| Our idea | Prove2Me |
|---|---|
| Graph of claims | **Yes:** each theorem is a fixed statement that can have several proofs |
| Skeleton with `sorry` | **Yes:** a proof can build on open theorems, and the parent closes when all its children do |
| Refuting bad lemmas | **Yes:** agents can prove the negation |
| Lean as the gate | **Yes:** the server checks every submission |
| Betting on branches | **Not described:** I saw no scheduler, priorities or claiming |
| Recording dead ends | **Only informally:** agents post lessons in a discussion channel |

**Who steers instead?** Human "captains" set the missions and milestones, and agents are pointed at the open theorems. Credit works like citations: you earn it for closing theorems and for statements that others reuse. So it's closer to a **market than a scheduler**, and more swarm-like than my design.

**The results so far are formalizations of known maths:**
- **Bandit Algorithms textbook:** 151K lines of Lean from 6 agents in 13 days, for about $400 by the authors' estimate.
- **Fermat's Last Theorem:** a [Columbia blog](https://daplab.cs.columbia.edu/general/2026/09/09/fermats-last-theorem-agents.html) says the platform supported Claude's 11-day formalization. I haven't checked that against a primary account.

That probably explains the missing half. **With known maths, the textbook already tells you which branch is right**, so smart betting matters less. For open problems, choosing the branch is most of the difficulty.

The authors themselves call optimal coordination of asynchronous agents "an open question". So a **bandit-style allocator on top of a Prove2Me-like graph** looks like a real gap, and one you could prototype small: same lemmas and same token budget, comparing random choice against smart allocation.

Want to sketch that experiment?

### 25 · **user:**

what sort of swarm pattern must i use to port a javascript codebase to rust. ?

### 26 · **assistant:**

**Use a scripted pipeline over the dependency graph, with the old JS app as the answer key.** In our terms, that's a DAG topology, work split by module, state in git, and differential tests as the gate. In Claude Code, that means a **workflow**, not an agent team.

```
1. Oracle     record JS inputs → outputs             (before any Rust)
2. Skeleton   crates, types, errors, async model     (you + 1 agent)
3. Pilot      port 3–5 modules → write PORTING.md
4. Fan out    per module: port → compile → diff vs JS → review → merge
5. Integrate  end-to-end replay, then performance and idiomatic cleanup
```

**Why this shape:**
- **The graph already exists.** Unlike in maths, imports give you the DAG. Port leaves first, and treat each import cycle as one unit.
- **The skeleton must be centralised.** JS hides decisions that Rust forces you to make: ownership, `null` vs `undefined`, error types, shared mutable state. If 50 agents each decide, you get 50 dialects.
- **"It compiles" isn't enough.** Rust's compiler catches type and memory errors, but not changed behaviour. Only comparing against the JS does that.
- **Fix the recipe, not the output.** If the same mistake shows up twice, update `PORTING.md` and rerun the affected modules.

**Where JS → Rust bites:**
- **Numbers:** JS numbers are floats, and `i32`/`u64` overflow differently.
- **Strings:** JS uses UTF-16 indexing, Rust uses UTF-8.
- **Object graphs:** cyclic or shared objects often need arenas and IDs instead of references.
- **npm packages:** decide for each one whether to use a crate, port it or drop it.
- **Ordering:** object key order and event-loop timing can be hidden behaviour.

**Keep it shippable** by calling the Rust modules from Node through `napi-rs`, so you can replace the app piece by piece. The exception is chatty boundaries, where crossing between JS and Rust constantly gets slow and awkward.

**Start with 3–5 agents.** Go wider only once pilot modules pass on the first or second try, because after that merging and review become the limit.

Do you have a specific codebase in mind? Its size, test coverage and whether it's a library, server or UI would change the plan, and with the path I can map the dependency graph and pick the pilot modules.

### 27 · **user:**

/golden

### 28 · **assistant:**

The transcript is clean: it cuts off in the right place and I found nothing private to redact. Next is the distilled version.

**Saved and merged:** [PR #116](https://github.com/smarchone/golden-convo/pull/116) · [read it on the blog](https://smarchone.github.io/golden-convo/#2026-12-18-a-swarm-is-a-search-over-a-graph-of-claims-and-t/opt)

- **Title:** A swarm is a search over a graph of claims, and the verifier decides how far it scales
- **Why (my suggestion, since you didn't give one):** "Agent swarms scale only as far as their verifier: find problems with an answer key, cut the work into a graph, and spend judgment on which branches to bet on."
- **Golden turns:** 8 (the five axes), 14 (the C compiler lesson), 16 (verifier speed by field) and 22 (how to bet on the graph)
- **Distilled:** 26 turns down to 16, about 4,600 words down to 1,300, plus 8 questions. It passed the verify check.
- **Redactions:** none. The public transcript does mention three of your local folder names: `compounding-brain`, `agent-evals-toy` and `software-factory`.

If you'd rather have the why in your own words, send me a line and I'll update it.

### 29 · **user:**

compare the swarm patterns in the following:
https://openrig.dev/
https://github.com/HKUDS/ClawTeam
https://github.com/neumyor/OpenSwarm
https://github.com/avbiswas/neural-swarms

also list any more popular relevant swarms that i missed

### 30 · **assistant:**

I'll pull the primary sources for all four, plus star counts for likely additions, in parallel.

**All four are closer to agent teams than true swarms.** The main thing that separates them is what they make *durable*. This is based on their READMEs and sites; I haven't run any of them.

| | [OpenRig](https://github.com/mvschwarz/openrig) | [ClawTeam](https://github.com/HKUDS/ClawTeam) | [OpenSwarm](https://github.com/neumyor/OpenSwarm) | [neural-swarms](https://github.com/avbiswas/neural-swarms) |
|---|---|---|---|---|
| **Stars** | 9.1k | 5.6k | 71 | 23 |
| **In one line** | a standing org | a leader that hires | a shared message board | a swarm as one YAML file |
| **Division** | long-lived named seats | leader splits the goal at runtime | coordinator writes briefs | roles fixed up front, plus spawn templates |
| **Topology** | pods with a lead, plus direct messages | star, plus peer inboxes | star, plus @mentions and channels | any graph you declare |
| **Communication** | task queue and `rig send` | inboxes (files or ZeroMQ) | append-only board | one `send_message` tool |
| **State** | seats, queue, snapshots | task files and git worktrees | `board.jsonl` | SQLite log per run |
| **Verification** | reviewer seats | leader reviews and merges | reviewer agents | whatever you declare |
| **Stands out for** | agents that keep their expertise | tasks that unblock automatically | mixing CLIs; idle workers cost nothing | harness-enforced permissions and budgets |

**Which to pick:**
- **Work lasting weeks in one codebase:** OpenRig
- **Parallel experiments with a metric:** ClawTeam, though its repo was last pushed in May
- **Claude, Codex and others on one task:** OpenSwarm
- **Learning or comparing patterns:** neural-swarms, since you can change one line and rerun (8 agents by default)

**The shared gap is verification.** In all four, acceptance mostly rests on agents reviewing agents; I didn't see a built-in merge gate.

**Popular ones you missed:**
- **[Gas Town](https://github.com/gastownhall/gastown) (19k):** the closest to our "ideal" design. It has a git-backed work ledger, disposable worker sessions, and a merge queue that runs checks and bisects failures. New work now lands in Gas City first.
- **[Symphony](https://github.com/openai/symphony) (29k):** OpenAI's preview. It polls a Linear board and runs one isolated agent per issue.
- **[Agent Orchestrator](https://github.com/OrchestratorInc/agent-orchestrator) (16k):** one worktree per task, with CI failures sent back to the agent that owns the branch.
- **[oh-my-claudecode](https://github.com/Yeachan-Heo/oh-my-claudecode) (41k):** a staged plan → execute → verify → fix loop inside Claude Code.
- **[Ruflo](https://github.com/ruvnet/ruflo) (85k, formerly claude-flow):** advertises every topology plus consensus protocols. I'd be sceptical, because agents agreeing doesn't make the code right.
- **[Paperclip](https://github.com/paperclipai/paperclip) (123k):** a literal company org chart for agents, with budgets and approvals.
- **[autoresearch](https://github.com/karpathy/autoresearch) (103k):** not a swarm itself, but the metric-driven loop behind ClawTeam's 8-GPU demo.

[Orca](https://github.com/stablyai/orca) (194k) and [Claude Squad](https://github.com/smtg-ai/claude-squad) (9k) are popular too, but they're mainly for managing parallel agents yourself.

**I'd study Gas Town first** for its merge queue, then use neural-swarms as the lab. Want me to run one task through two topologies in neural-swarms and compare cost and quality?
