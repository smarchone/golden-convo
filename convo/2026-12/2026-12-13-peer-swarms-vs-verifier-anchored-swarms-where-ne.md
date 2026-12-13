---
schema: 1
id: 2026-12-13-peer-swarms-vs-verifier-anchored-swarms-where-ne
title: "Peer swarms vs verifier-anchored swarms: where neural-swarms fits"
why: "Open-ended swarms only discover when something hard checks the output: a verifier, not looser control, is what made Claude's ~60-subagent math run work."
why_source: suggested
harness: claude-code
harness_version: 2.1.346
model: claude-opus-5-5
session_id: 6bc1e804-a856-4850-b8ce-cf07839c0a8d
source_path: ~/.claude/projects/-Users-smarch-Documents-proj-claude-spark-ideas/6bc1e804-a856-4850-b8ce-cf07839c0a8d.jsonl
started: "2026-12-13T18:59:17.287Z"
captured: "2026-12-13T19:29:12Z"
cwd: ~/Documents/proj/claude/spark/ideas
turns: 8
complete: true
golden_turns: [6, 8]
labels: [agents, competitive-analysis, agent-runtime]
status: raw
---

### 1 · **user:**

is anyone doing this : https://github.com/avbiswas/neural-swarms

### 2 · **assistant:**

Yes, a lot of people are. It's a busy space. Here's what's closest to the specific idea: a declarative YAML swarm of real CLI coding agents, with limits on messaging, files and budget that the harness enforces.

**Closest matches**
- **parruda/claude-swarm** (from a Shopify engineer): the nearest twin. One YAML file defines Claude Code "instances", which agents connect to which, and which directories each can use. Agents talk to each other over MCP.
- **Claude Code itself**: subagents, the experimental agent teams, and the Workflow tool we have in this session. It's the same pattern, written as a script instead of YAML.
- **ruvnet/claude-flow**: swarm orchestration on top of Claude Code. More maximalist: hive-mind, memory, lots of modes.
- **Steve Yegge's Gas Town**, **Claude Squad**, **ccmanager**, and **Herdr**: they run many CLI agents in parallel. They're closer to managing terminals than to agents with declared roles.

**Same shape, but not CLI agents**
- **CrewAI**: YAML agents and tasks. **AutoGen / Magentic-One**, **LangGraph**, and the **OpenAI Agents SDK** (which replaced Swarm): handoffs and graphs, but with the model called in-process rather than real coding-agent CLIs.

**What's actually different about neural-swarms**
- The harness *enforces* policy (who can message whom, write access, token budgets) instead of just asking for it in prompts. Most tools only ask.
- Sleeping agents cost nothing and are woken by mail. The run ends when every agent is idle and no mail is left, so there's no orchestrator loop.
- Every event goes into SQLite, with a web view that replays the run.
- The "god" skill lets any agent design the swarm itself.

All of this is from memory, not a fresh search. Want me to do a quick sweep of the last 30 days for newer projects? <redacted>

### 3 · **user:**

peer to peer swarms

### 4 · **assistant:**

Peer-to-peer usually means one of two things: agents messaging each other directly with no orchestrator, or agents spread across machines. Here's who works on each, from memory with no fresh search:

**On one machine, with agents talking directly**
- **mcp_agent_mail** (Jeffrey Emanuel): the strongest example. Coding agents get inboxes and can reserve files so they don't edit the same ones. Nobody's in charge, and they coordinate by mail. It's very close to neural-swarms, but nothing enforces the rules.
- **Claude Code agent teams**: teammates message each other directly and share a task list. A lead starts them off but doesn't relay every message.
- **AutoGen's Swarm and GroupChat patterns** and **kyegomez/swarms**: they have mesh topologies, where any agent can hand work to any other.
- **Shared-state "stigmergy"** setups: agents coordinate only through a shared board (the old AI blackboard pattern). Gas Town's beads work this way.

**Across machines and organizations**
- **Protocols**: Google's **A2A** (now under the Linux Foundation, and IBM's ACP merged into it), **ANP** (decentralized identities), **Agora** from Oxford (agents negotiate their own protocols), and **Coral Protocol** (agents talk in threads).
- **Networks**: MIT's **Project NANDA** ("internet of agents"), **Fetch.ai uAgents**, **Olas**, **Naptha**. Many of them are crypto-flavored.

**The open gap**
Peer-to-peer and *enforced* rules pull in opposite directions. Without a center, nothing can enforce budgets or who's allowed to talk to whom. neural-swarms sits in between: the agents act as peers, but the harness acts as a central post office. If you build here, the interesting problem is policy without a center, for example capability tokens that agents pass along with their messages.

Want me to dig into one of these, or run /last30days on "peer-to-peer agent swarms" to find newer work?

### 5 · **user:**

the above listed similar project list is a bit outdated. do a research on similaritiy.
the mentioned repo neural-swarms is more flexisble cause it doesnt assume any constriants. it unlocks a more flexisble (low control but autonomous) problems solving framework (applied to solution discovery, negotiation, etc..)

### 6 · **assistant:**

I ran four broad searches. I only read the search snippets, not the repos or papers, so treat stars, activity and the claims below as unverified. Some arXiv IDs in the results also look odd.

**First, a correction:** neural-swarms does have constraints. Its harness enforces who can message whom, folder access and token budgets. What makes it flexible is that the **god agent designs the team itself** for each problem: nothing about the team is fixed in advance, and the agents organize themselves through the mail. That puts it at "the agent writes the structure, then the agents act on their own."

**Closest projects (coding-agent swarms)**
- [AgentSwarm](https://github.com/mehmetcanfarsak/AgentSwarm): Claude Code, Codex, Gemini and Hermes in tmux, with a YAML list of who can message whom. A person writes the YAML, though; no agent designs the team.
- [OpenSwarm](https://github.com/neumyor/OpenSwarm): a swarm mode for any MCP client using shared rules and 4 tools. Lighter than neural-swarms, with no enforced limits.
- [ClawTeam (HKUDS)](https://github.com/HKUDS/ClawTeam): automation from one command. Read: one command starts the whole team.
- [jlulxy/agent-swarm](https://github.com/jlulxy/agent-swarm): roles emerge during the run, positioned for open-ended collaboration. It's the nearest match in spirit to "loose control, autonomous."
- Cotal (NATS pub/sub between agents), Friday and Crewly (shared boards plus a dashboard): these lean on coordination infrastructure rather than autonomy.

**Native tools are catching up**
- Claude Code agent teams now have mailboxes that let agents message each other directly. Codex has a message board (per [this comparison](https://codex.danielvaughan.com/2026/04/09/codex-vs-claude-code-multi-agent/)). Expect the core harness idea to become a standard feature.

**The "low control" thesis in research**
- [CORAL](https://arxiv.org/pdf/2604.01658): a population of agents evolving asynchronously on open-ended discovery problems, with code released. This is the strongest example of solution discovery.
- [SCARCE](https://arxiv.org/pdf/2610.21029): rules and institutions *emerge* in long-running multi-agent coding systems. This directly backs your idea.
- [Decentralized coordination in shared codebases](https://arxiv.org/pdf/2611.00314) and [Learning self-orchestration in decentralized swarms](https://arxiv.org/pdf/2610.22322): no orchestrator at all.
- Negotiation: [goal assignment without negotiation](https://arxiv.org/pdf/2611.36814) (over 90% agreement in the first round), [supply-chain bargaining](https://arxiv.org/pdf/2608.07538), and [TradeWar](https://arxiv.org/pdf/2610.42004).
- Pushback on the idea: [SwarmBench](https://arxiv.org/pdf/2608.30661) and [Paradigm 3's "Swarms do not yet raise the roof"](https://www.paradigm3.org/research/swarms) find that swarms often don't beat a single strong agent. [Sampling Is Not Curiosity](https://arxiv.org/pdf/2611.10501) argues that humans still set the problem framing.

**Where the opening is:** coding swarms are crowded. Using a swarm whose structure the agent designs for **negotiation or solution discovery** (not code) is still mostly research papers with almost no usable tools. neural-swarms already has the pieces: the god agent, mail and replay logs.

Want me to open the top 3 or 4 (CORAL, SCARCE, jlulxy/agent-swarm, AgentSwarm) and check how they actually compare? I could also write this up as a page.

Sources:
- [awesome-agent-swarm](https://github.com/EvoMap/awesome-agent-swarm)
- [OpenCollab](https://arxiv.org/pdf/2609.38345)
- [Agent swarms lit review (HF)](https://huggingface.co/ML-Intern-lab/agent-swarms-lit-review)
- [Orchestration survey](https://www.preprints.org/manuscript/202604.2147)
- [Claude multi-agent ecosystem](https://codex.danielvaughan.com/2026/04/09/claude-multi-agent-ecosystem/)
- [swarmagents](https://github.com/SaiSamardh7/swarmagents)
- [Agent teams vs swarms](https://www.aiagentslab.com/blog/claude-code-agent-teams-vs-swarms)
- [Agent Village 2026](https://edgeesmeralda2026.substack.com/p/the-agent-village-experiment-at-edge)
- [Toward a Science of AI Agent Societies](https://bytez.com/docs/arxiv/2611.25404/paper)
- [neural-swarms](https://github.com/avbiswas/neural-swarms)

### 7 · **user:**

but anthropic is solving math problems liek reimann hypothesis etc..

### 8 · **assistant:**

Partly true, and it's a strong example for your idea, with one important difference.

**What's confirmed:** In August 2026, an unreleased Claude model running about 60 subagents inside Claude Code raised a bound on how many zeta zeros are known to lie on the critical line, from about 41.6% to 67.2%. That's progress around the Riemann hypothesis, not a proof of it. It used about 31M output tokens over a day and a half. The bound came as a side effect of asking it to try the full hypothesis ([alphasignal](https://alphasignal.ai/news/anthropic-s-claude-pushes-a-160-year-old-math-boundary-from-41-6-to-67-2), [tech-insider](https://tech-insider.org/anthropic-claude-riemann-hypothesis-breakthrough-2026/)).

**Not confirmed:** On November 20, Anthropic mathematician Levent Alpöge reportedly said he "may have" proved the hypothesis with Claude, with a very large Lean proof. I only found this on small blogs ([substack](https://threesonorans.substack.com/p/has-the-most-famous-open-problem)) and found no independent check. There's also a claimed counterexample to the invariant subspace problem, published with a Lean proof ([blog](https://everydayaihubhq.blogspot.com/2026/12/claude-says-it-solved-math-problem-open.html)). Lean checks the proof itself, but nothing checks that the Lean statement matches the paper's claim.

**What this means for neural-swarms:**
- **The swarm shape is different.** The math work used a lead agent with subagents, a tree. Your thesis is about peers organizing themselves. So it supports "swarms can make discoveries," not "peer-to-peer swarms can."
- **The real enabler is the verifier, not the lack of control.** Lean and numerical checks let the swarm explore loosely without drifting into nonsense. Open-ended swarms work when something hard checks the output ([ZenML write-up](https://www.zenml.io/llmops-database/multi-agent-ai-system-for-advanced-mathematical-research-and-proof-generation)).
- **That's the gap for negotiation.** Negotiation and other soft problems have no Lean. A loose neural-swarm needs some substitute: a scoring function, an adversarial judge agent, or a check against the real world. Otherwise you get [Moltbook](https://arxiv.org/pdf/2609.31060)-style activity with nothing real behind it.

So a sharper version of your idea: **loose peer swarm + a verifier as the only hard rule**. Want me to sketch that as a neural-swarms YAML, for example a negotiation swarm with a judge agent?

Sources: [ZenML](https://www.zenml.io/llmops-database/multi-agent-ai-system-for-advanced-mathematical-research-and-proof-generation) · [tomrochette notes](https://tomrochette.com/agents/automated-research/anthropic-claude-math/) · [alphasignal](https://alphasignal.ai/news/anthropic-s-claude-pushes-a-160-year-old-math-boundary-from-41-6-to-67-2) · [tech-insider](https://tech-insider.org/anthropic-claude-riemann-hypothesis-breakthrough-2026/) · [substack](https://threesonorans.substack.com/p/has-the-most-famous-open-problem) · [Everyday AI Hub](https://everydayaihubhq.blogspot.com/2026/12/claude-says-it-solved-math-problem-open.html)
