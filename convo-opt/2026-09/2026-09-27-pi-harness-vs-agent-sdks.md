---
schema: 1
id: 2026-09-27-pi-harness-vs-agent-sdks
title: "pi agent harness: a minimal loop vs agent SDKs and managed agents"
kind: distilled
derived_from: convo/2026-09/2026-09-27-pi-harness-vs-agent-sdks.md
captured: "2026-12-04T07:10:00Z"
model: claude-opus-5-5
source_sha256: 75ec188f3873346ab86c4411fd3e9f4b33d6b013ba0b7df7a09e6bbe54b6e49e
---

### 1 · **user:**

pi agent harness

do some research and update

[t1, t3]

### 2 · **assistant:**

**pi is a deliberately minimal coding-agent harness plus TypeScript SDK** (`earendil-works/pi`, MIT), by Mario Zechner. ~110k GitHub stars and ~13.6M npm downloads/month by Sep 2026, much of it through OpenClaw, which embeds it as its agent runtime.

**What it is.** A CLI with 4 tools (`read`, `write`, `edit`, `bash`) and a ~1k-token prompt, shipped without MCP, sub-agents, plan mode or permission prompts. Underneath: `pi-ai` (one API over 8+ providers, with mid-session handoff), `pi-agent-core` and `pi-tui`. It skips MCP because its tool definitions cost 7–9% of the context window.

**Business.** Solo open source until 8 Apr 2026, then owned by Earendil, a public-benefit corporation founded by Armin Ronacher. RFC 0015 keeps the core MIT, with planned Fair Source and proprietary cloud add-ons. Users bring their own keys or subscription logins, which Anthropic restricted in stages (Jan–Apr 2026).

**How it evolved, each step forced by the one before:**

| When | Shift | Forced by |
|---|---|---|
| Aug–Nov 2025 | Claude Code → own minimal harness | Claude Code was "a spaceship with 80% of functionality I have no use for"; its prompt changes broke workflows and it injected hidden context |
| Nov–Dec 2025 | TUI only → TUI, RPC and SDK | A Slack bot, web UI and third parties needed the same loop |
| Dec 2025–Jan 2026 | Hooks, skills, custom tools → one **extensions** concept | Refusing features one by one didn't scale; MCP, sub-agents and plan mode became extensions, often written by pi itself |
| Jan 2026 | Flat files → session trees | Branching and compaction without losing history |
| Jan 2026 | Tool → platform: `pi install` packages; OpenClaw goes viral | Extensions were shared by copying files |
| Apr–May 2026 | Solo repo → Earendil | Maintenance load and the need for a business |
| Jul–Sep 2026 | Local process → durable client/server (experimental) | Sessions must outlive the process and attach to several front ends |

```
  TUI / web / remote ─► pi-client ═ pi-protocol ═► pi-server
                                       │ routes sessions, multiple views
                          chord (replicated state) · pi-durable (JSONL | SQLite)
```

On Terminal-Bench 2.0 it's competitive with heavier agents. The pattern: the loop and the 4 tools have barely changed; every expansion happened around them. The open question is whether the CLI stays minimal while the server layer grows underneath it.

[t2, t4]

### 3 · **user:**

how does pi compare now with agent sdks and managed agents.

[t5]

### 4 · **assistant:**

pi sits in the same layer as the Claude Agent SDK: it gives you the loop and you run it. But it bets the opposite way: a minimal, model-agnostic core instead of a batteries-included agent tied to one vendor. It doesn't compete with managed agents yet.

Two separate questions: **who writes the loop**, and **who runs it**.

| You write the loop | A library gives you the loop | Vendor runs loop + infra |
|---|---|---|
| Raw model APIs, Vercel AI SDK | **pi**, Claude Agent SDK, OpenAI Agents SDK, Google ADK, LangGraph, Mastra | Claude Managed Agents, Bedrock AgentCore, Vertex Agent Engine |

**vs agent SDKs**
| | pi | Claude Agent SDK | OpenAI Agents SDK / ADK / LangGraph |
|---|---|---|---|
| Core idea | Tiny core you and the agent extend | Claude Code as a library | Framework for composing agents |
| Tools | 4 | Many, plus MCP and subagents | You define them |
| Base prompt | ~1k tokens | Large | Up to you |
| Models | 8+, switch mid-session | Claude only | Mostly one vendor |
| Permissions | None by default | Built in | Guardrails built in |

pi wins on token-level control, context cost, vendor independence, "the agent writes its own tools," and proof as an embedded runtime. It loses on safety out of the box, do-it-yourself MCP and sub-agents, TypeScript only, and an unstable v0.x API.

**vs managed agents.** Claude Managed Agents runs the loop on Anthropic's servers with per-session containers, versioned agent configs, vault-held secrets, scheduling, graders and memory stores; it's Claude only and adds a runtime fee. **The gap is operations, not intelligence.** pi's experimental `pi-server`, `chord` and `pi-durable` target exactly the persistence part, and Earendil's plan for proprietary cloud features suggests a hosted pi that sells operations, not model access.

**Which to pick**
- Control, many vendors, small context: pi.
- All-in on Claude, self-hosted: Claude Agent SDK.
- Multi-agent orchestration: OpenAI Agents SDK, ADK or LangGraph.
- No sandboxes or schedulers to run: Claude Managed Agents.
- pi's philosophy with managed operations: not yet; watch `pi-server`.

(OpenAI, Google and AWS details are from memory and unchecked.)

[t6]

<!-- golden:questions -->
## Think on it

pi is a deliberately tiny, open-source coding agent with four tools and a short prompt. This conversation traces how it grew and compares it with agent SDKs and hosted agents.

- Why build a coding agent with only four tools: read, write, edit and bash? [t1–t4]
- Why do sub-agents and plan mode live as add-on extensions, not in pi's core? [t2, t4]
- Why did pi grow from a personal command-line tool into a platform with a server? [t2, t4]
- Why are "who writes the agent loop" and "who runs it" separate choices? [t5–t6]
- What do you give up with pi: built-in safety, ready-made sub-agents, a stable API? [t6]
- If hosted agents win on operations, not intelligence, what would a hosted pi sell? [t6]
