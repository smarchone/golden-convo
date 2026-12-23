---
schema: 1
id: 2026-12-23-comparing-agent-swarm-tools-what-each-makes-dura
title: "Comparing agent swarm tools: what each makes durable, and why verification is the shared gap"
kind: distilled
derived_from: convo/2026-12/2026-12-23-comparing-agent-swarm-tools-what-each-makes-dura.md
captured: "2026-12-23T05:24:36Z"
model: claude-opus-5-5
source_sha256: e83408678a275de109523aa1b9c83626f4866b44288541f3e10b23d88d88e539
---

### 1 · **user:**

i see a pattern - communication protocol, topology and division of labour.

WDYT? CMIIW

[t7]

### 2 · **assistant:**

Those are real axes, but split state out of communication, and add verification. The three describe how work *flows*, not who decides that it's *correct* or *finished*. That gives five axes to compare any swarm on:

| Axis | The question |
|---|---|
| **Division of labour** | how is work cut? |
| **Topology** | who can affect whom? |
| **Communication** | how does information move? |
| **State** | where does truth live, and what survives a crash? |
| **Verification** | who accepts work, and when do we stop? |

Design in this order: verification → division → state → communication → topology. [t8]

### 3 · **user:**

compare the swarm patterns in the following:
https://openrig.dev/
https://github.com/HKUDS/ClawTeam
https://github.com/neumyor/OpenSwarm
https://github.com/avbiswas/neural-swarms

also list any more popular relevant swarms that i missed

[t29]

### 4 · **assistant:**

**All four are closer to agent teams than true swarms.** What separates them is what they make *durable*. (From their READMEs and sites, not from running them.)

| | [OpenRig](https://github.com/mvschwarz/openrig) | [ClawTeam](https://github.com/HKUDS/ClawTeam) | [OpenSwarm](https://github.com/neumyor/OpenSwarm) | [neural-swarms](https://github.com/avbiswas/neural-swarms) |
|---|---|---|---|---|
| **In one line** | a standing org | a leader that hires | a shared message board | a swarm as one YAML file |
| **Division** | long-lived named seats | leader splits the goal at runtime | coordinator writes briefs | roles fixed up front, plus spawn templates |
| **Topology** | pods with a lead, plus direct messages | star, plus peer inboxes | star, plus @mentions and channels | any graph you declare |
| **Communication** | task queue and `rig send` | inboxes (files or ZeroMQ) | append-only board | one `send_message` tool |
| **State** | seats, queue, snapshots | task files and git worktrees | `board.jsonl` | SQLite log per run |
| **Verification** | reviewer seats | leader reviews and merges | reviewer agents | whatever you declare |
| **Stands out for** | agents that keep their expertise | tasks that unblock automatically | mixing CLIs; idle workers cost nothing | harness-enforced permissions and budgets |

**The shared gap is verification.** In all four, acceptance mostly rests on agents reviewing agents, with no built-in merge gate.

Popular ones that were missing:

- **[Gas Town](https://github.com/gastownhall/gastown):** the closest to the ideal design. It has a git-backed work ledger, disposable worker sessions, and a merge queue that runs checks and bisects failures.
- **[Symphony](https://github.com/openai/symphony):** OpenAI's preview. It polls a Linear board and runs one isolated agent per issue.
- **[Agent Orchestrator](https://github.com/OrchestratorInc/agent-orchestrator):** one worktree per task, with CI failures sent back to the agent that owns the branch.
- **[oh-my-claudecode](https://github.com/Yeachan-Heo/oh-my-claudecode):** a staged plan → execute → verify → fix loop inside Claude Code.
- **[Ruflo](https://github.com/ruvnet/ruflo):** advertises every topology plus consensus protocols. Be sceptical, because agents agreeing doesn't make the code right.
- **[Paperclip](https://github.com/paperclipai/paperclip):** a literal company org chart for agents, with budgets and approvals.

Study Gas Town first for its merge queue, then use neural-swarms as the lab. [t30]

<!-- golden:questions -->
## Think on it

Four open-source tools for running many AI coding agents together were compared on five axes: how work is split, who talks to whom, how, where state lives, and who checks the work. Several better-known tools were added to the list.

- Why does the order verification, division, state, communication, topology beat starting from the topology diagram? [t8]
- Why are OpenRig, ClawTeam, OpenSwarm and neural-swarms closer to agent teams than true swarms? [t30]
- What does OpenRig gain by keeping agents in long-lived named seats instead of starting fresh? [t30]
- Why does neural-swarms enforce messaging rights and token budgets in the harness, not the prompt? [t30]
- Why is agents reviewing agents a weak gate compared with a merge queue that runs checks? [t30]
- How does Gas Town's merge queue isolate a failing change by bisecting a batch? [t30]
- Why doesn't Ruflo's consensus between agents prove that the merged code is correct? [t30]
