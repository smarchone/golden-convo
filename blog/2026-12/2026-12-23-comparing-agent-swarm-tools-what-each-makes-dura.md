---
schema: 1
id: 2026-12-23-comparing-agent-swarm-tools-what-each-makes-dura
title: "Comparing agent swarm tools: what each makes durable, and why verification is the shared gap"
kind: blog
topic: Agent Orchestration
derived_from: convo/2026-12/2026-12-23-comparing-agent-swarm-tools-what-each-makes-dura.md
captured: "2026-12-23T05:24:36Z"
source_sha256: e83408678a275de109523aa1b9c83626f4866b44288541f3e10b23d88d88e539
---

# Swarm tools differ in what they make durable, and almost none has a real merge gate

**Questions**
- Are communication, topology and division of labour the right axes for swarms?
- How do OpenRig, ClawTeam, OpenSwarm and neural-swarms compare?
- Which popular swarm tools did I miss?

**Pitch:** Compare swarm tools by what survives a crash and who accepts the work. Most keep something durable, and most leave acceptance to agents reviewing agents.

**Context:** Four open-source tools for running many AI coding agents together were compared on five axes: how work is split, who talks to whom, how, where state lives, and who checks the work. Several better-known tools were added to the list.

**Caveat:** The comparison came from READMEs and sites, not from running the tools.

## Exec summary
- **CEO:** The category is crowded and the shared gap is verification. A tool with a real merge gate would stand out.
- **PM:** Pick by what you need to last: a standing team (OpenRig), a leader that hires (ClawTeam), a message board that mixes CLIs (OpenSwarm), or a swarm in one file (neural-swarms).
- **Architect:** State lives in seats and snapshots, task files and worktrees, an append-only board, or a SQLite log per run.

## Concepts
- **Agent team vs swarm:** a planned group with roles vs agents that coordinate with no central plan.
- **Merge queue:** changes wait in line, checks run on the result, and a failing batch is bisected to find the culprit.
- **Durable state:** what a new agent can pick up after a crash.

## Aha
- What separates swarm tools is what they make durable, not how their agents are wired.
- All four are agent teams more than swarms.

## Learnings
- Acceptance in all four rests mostly on agents reviewing agents, with no built-in merge gate.
- Gas Town comes closest to the ideal: a git-backed ledger, disposable workers, and a merge queue that runs checks and bisects failures.
- Consensus between agents doesn't make code right.
- neural-swarms enforces messaging rights and budgets in the harness, not in the prompt.
