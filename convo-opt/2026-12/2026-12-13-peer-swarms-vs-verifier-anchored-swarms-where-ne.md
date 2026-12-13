---
schema: 1
id: 2026-12-13-peer-swarms-vs-verifier-anchored-swarms-where-ne
title: "Peer swarms vs verifier-anchored swarms: where neural-swarms fits"
kind: distilled
derived_from: convo/2026-12/2026-12-13-peer-swarms-vs-verifier-anchored-swarms-where-ne.md
captured: "2026-12-13T19:28:42Z"
model: claude-opus-5-5
source_sha256: b85d6a8645ebcdf8f4ae875311d5a972800fc7e408ed915c7a1ed191ef3bd3da
---

### 1 · **user:**

is anyone doing this : https://github.com/avbiswas/neural-swarms

peer to peer swarms [t1, t3]

### 2 · **assistant:**

Yes, it's a busy space. neural-swarms is a declarative YAML swarm of real CLI coding agents. Its harness enforces who can message whom, which folders each agent can write to, and token budgets.

- **Closest twins:** parruda/claude-swarm (YAML-defined Claude Code instances that talk over MCP), Claude Code's own subagents and agent teams, claude-flow. Gas Town, Claude Squad and Herdr are closer to managing terminals.
- **Peer-to-peer on one machine:** mcp_agent_mail (inboxes plus file reservations, with nobody in charge), Claude Code agent teams, AutoGen's Swarm and GroupChat, blackboard/stigmergy setups.
- **Across machines and organizations:** the protocols A2A, ANP, Agora and Coral, and the networks NANDA, Fetch.ai, Olas and Naptha.

What's different here: the harness *enforces* policy, idle agents cost nothing until mail wakes them, every event is replayable, and a "god" agent designs the swarm. The tension is that peer-to-peer and enforced rules pull in opposite directions. neural-swarms has peer agents but a central post office. [t1–t4]

### 3 · **user:**

the above listed similar project list is a bit outdated. do a research on similaritiy.
the mentioned repo neural-swarms is more flexisble cause it doesnt assume any constriants. it unlocks a more flexisble (low control but autonomous) problems solving framework (applied to solution discovery, negotiation, etc..) [t5]

### 4 · **assistant:**

A correction first: neural-swarms *does* enforce constraints. Its flexibility comes from the **god agent designing the team itself** for each problem. The agent writes the structure, then the agents act on their own.

- **Coding-agent swarms are crowded:** AgentSwarm (a human writes the YAML access list), OpenSwarm, ClawTeam, jlulxy/agent-swarm (roles emerge during the run, the nearest in spirit), Cotal, Friday, Crewly. Native Claude Code and Codex are adding mailboxes and message boards.
- **The research backs the "low control" thesis:** CORAL (agents evolving asynchronously on open-ended discovery), SCARCE (rules and institutions emerge in long-running coding swarms), work on decentralized self-orchestration, and negotiation benchmarks.
- **And pushes back:** SwarmBench and Paradigm 3 find swarms often don't beat one strong agent. "Sampling Is Not Curiosity" argues that humans still set the problem framing.

The opening: swarms whose structure the agent designs, applied to **negotiation or solution discovery** rather than code, exist mostly as research papers with almost no usable tools. [t5–t6]

### 5 · **user:**

but anthropic is solving math problems liek reimann hypothesis etc.. [t7]

### 6 · **assistant:**

Partly. Confirmed: in August 2026 an unreleased Claude model running about 60 subagents in Claude Code raised the bound on zeta zeros known to lie on the critical line from 41.6% to 67.2%. That's progress, not a proof. A November claim of a full proof of the hypothesis appeared only in secondary reporting and was unverified.

What it means for neural-swarms:
- **The shape differs.** The math run was a tree, a lead agent with subagents, not peers. It supports "swarms can discover," not "peer-to-peer swarms can."
- **The enabler is the verifier, not the loose control.** Lean and numerical checks let the swarm explore freely without drifting into nonsense.
- **Negotiation has no Lean.** A loose swarm there needs a substitute: a scoring function, an adversarial judge agent, or a check against the real world. Otherwise it's Moltbook-style activity with nothing real behind it.

Sharper thesis: **a loose peer swarm with a verifier as its only hard rule.** [t7–t8]

<!-- golden:questions -->
## Think on it

The conversation compared neural-swarms, where a "god" agent designs a team of coding agents that message each other, with 2026 swarm tools and research. It asked whether low-control, autonomous swarms can do discovery and negotiation.

- Why do peer-to-peer swarms and harness-enforced budgets and messaging rules pull in opposite directions? [t4]
- Is neural-swarms flexible because it has no constraints, or because the god agent designs each team? [t6]
- Coding swarms are crowded, so why do agent-designed swarms for negotiation exist mostly as research papers? [t6]
- What do SwarmBench and Paradigm 3 say about swarms versus one strong agent? [t6]
- Claude's ~60-subagent run moved a zeta-zero bound from 41.6% to 67.2%: was that swarm a tree or peers? [t8]
- Was Lean verification, not loose control, the real reason the math swarm could explore freely? [t8]
- With no Lean for negotiation, can a judge agent or a scoring function anchor a loose swarm? [t8]
