---
schema: 1
id: 2026-11-20-signals-vs-the-landscape-decision-ledgers-exist
title: "Signals vs the landscape: decision ledgers exist, the promotion test and sweep don't"
kind: distilled
derived_from: convo/2026-11/2026-11-20-signals-vs-the-landscape-decision-ledgers-exist.md
captured: "2026-12-04T07:10:00Z"
model: claude-opus-5-5
labels: [private]
source_sha256: 9004ae290e687292f03d7156b4fe4f0f7fe5b20cacdbbee9500ee0b88d1c4893
---

### 1 · **user:**

is any one building @TODO  like layer ?

[t1]

### 2 · **assistant:**

Several projects overlap with parts of signals; none found combines them. (One round of searches over READMEs, blogs and two papers; no code checked.)

| Project | Overlap | Difference |
|---|---|---|
| **Data Olympus** | Agents propose learnings, humans promote them, only knowledge in force is served | Closest to gate 2; seen only in a curated list |
| **projectmem** | Append-only typed log with promotion into memory | Promotion by rules, not human approval; avoids repeated failures rather than steering |
| **Selvedge** / **Lockstep** | Decision ledgers: decision, rejected approaches, when to revisit | No tiers, no promotion test |
| **Lore** | Stores decisions in git commit messages | Your code ctx problem, solved differently |
| **ADR-as-agent-memory** | Injects relevant ADRs before the agent codes | One flat tier, no build log, no sweep |
| **Spec Kit / Kiro / BMAD / OpenSpec** | Constitution or PRD as standing context | Written up front; decisions don't flow back up |

**Not found anywhere:**
1. One promotion test that sends each decision to a tier (exec ctx, code ctx, or build log).
2. A bottom-up sweep that catches patterns across runs ("3 builds, 3 date formats").
3. Harvesting decisions from the chat session as the plan, with gate 1 only on conflict.
4. Higher ctx wins, with drift tolerated until the next build reconciles.
5. Builds that never read past build logs.

**Takeaway:** decision ledgers, human-approved promotion and ADRs as context are well covered. The pitch: other tools remember decisions, signals decides where each one lives. Check Data Olympus and projectmem first.

[t2]

<!-- golden:questions -->
## Think on it

Signals is the user's tool that decides where each project decision lives: executive context, code context or a build log. This conversation checks who else builds something similar.

- Who else stores decisions for coding agents: ADR tools, decision ledgers, spec kits? [t1–t2]
- Many tools remember decisions: does any decide which level each one belongs to? [t2]
- Why is Data Olympus, where humans approve what agents learn, the closest match? [t2]
- Why does no tool catch patterns across builds, like three builds using three date formats? [t2]
- Is "others remember decisions, signals decides where they live" a strong enough pitch? [t2]
