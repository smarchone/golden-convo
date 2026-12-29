---
schema: 1
id: 2026-12-13-peer-swarms-vs-verifier-anchored-swarms-where-ne
title: "Peer swarms vs verifier-anchored swarms: where neural-swarms fits"
kind: blog
topic: Verification
derived_from: convo/2026-12/2026-12-13-peer-swarms-vs-verifier-anchored-swarms-where-ne.md
captured: "2026-12-13T19:28:42Z"
source_sha256: b85d6a8645ebcdf8f4ae875311d5a972800fc7e408ed915c7a1ed191ef3bd3da
---

# Loose swarms discover things only when one hard rule remains: a verifier

**Questions**
- Is anyone else doing what neural-swarms does?
- Is it more flexible because it doesn't assume constraints?
- Doesn't Anthropic's math result show loose swarms work?

**Pitch:** What made Claude's ~60-subagent math run work was Lean and numerical checks, not loose control. A free-form swarm needs a verifier as its only hard rule.

**Context:** The conversation compared neural-swarms, where a "god" agent designs a team of coding agents that message each other, with 2026 swarm tools and research. It asked whether low-control, autonomous swarms can do discovery and negotiation.

## Exec summary
- **CEO:** Coding swarms are crowded. Agent-designed swarms for negotiation or discovery exist mostly as papers, because those fields lack a cheap check.
- **PM:** A user brings a problem and a "god" agent designs the team. The user still has to say how a good answer would be recognized.
- **Architect:** Peer agents with a central post office: the harness enforces who can message whom, which folders each can write, and token budgets.

## Concepts
- **Peer swarm:** agents that message each other with nobody in charge.
- **Verifier-anchored swarm:** agents explore freely, and a hard check decides what counts.
- **God agent:** the agent that designs the team for a given problem.

## Aha
- Looseness isn't the enabler; the verifier is. Lean let the swarm wander without drifting into nonsense.
- Peer-to-peer freedom and harness-enforced rules pull in opposite directions, and neural-swarms sits on that tension.

## Learnings
- Claude's zeta-zero run (41.6% to 67.2%) was a tree with a lead agent, so it shows swarms can discover, not that peer swarms can.
- Negotiation has no Lean. A swarm there needs a scoring function, an adversarial judge or a check against the real world.
- Benchmarks such as SwarmBench often find that a swarm doesn't beat one strong agent.
- neural-swarms is flexible because an agent designs the structure, not because there is none.
