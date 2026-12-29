---
schema: 1
id: 2026-09-27-pi-harness-vs-agent-sdks
title: "pi agent harness: a minimal loop vs agent SDKs and managed agents"
kind: blog
topic: Agent Runtime
derived_from: convo/2026-09/2026-09-27-pi-harness-vs-agent-sdks.md
captured: "2026-12-04T07:10:00Z"
source_sha256: 75ec188f3873346ab86c4411fd3e9f4b33d6b013ba0b7df7a09e6bbe54b6e49e
---

# pi bets on a minimal loop; the gap to managed agents is operations, not intelligence

**Questions**
- What is the pi agent harness today, and how did it evolve?
- How does pi compare with agent SDKs and managed agents?
- What do managed agents add over a minimal harness?
- Why does pi skip MCP?

**Pitch:** pi is a 4-tool, ~1k-token coding-agent harness that sits in the same layer as agent SDKs but bets on minimal and model-agnostic; what managed agents add over it is operations, not intelligence.

**Context:** pi is a deliberately tiny, open-source coding agent with four tools and a short prompt. This conversation traces how it grew and compares it with agent SDKs and hosted agents.

## Exec summary
- **CEO:** Earendil keeps pi's core MIT and plans proprietary cloud add-ons: a hosted pi would sell operations, not model access.
- **PM:** Pick pi for control, many vendors and small context; the Claude Agent SDK if all-in on Claude; Managed Agents if you don't want to run sandboxes or schedulers.
- **Architect:** Two separate choices: who writes the loop (you, a library, a vendor) and who runs it; pi is a library loop now growing a durable client/server layer (`pi-server`, `chord`, `pi-durable`).

## Concepts
- **pi:** Mario Zechner's minimal TypeScript coding-agent harness + SDK (`read`, `write`, `edit`, `bash`), now owned by Earendil.
- **Extensions:** pi's one concept folding hooks, skills and custom tools; MCP, sub-agents and plan mode live here.
- **Session trees:** pi's branching session history, allowing compaction without losing history.
- **pi-server / chord / pi-durable:** the experimental durable layer: session routing, replicated state, JSONL or SQLite persistence.
- **Managed agents:** vendor-run loops plus infra (Claude Managed Agents, Bedrock AgentCore, Vertex Agent Engine).

## Explain it to a senior engineer
pi is a thin agent loop over `pi-ai`, one API across 8+ providers with mid-session model handoff, with
4 tools and no MCP, since MCP tool definitions eat 7-9% of the context window. Everything else is an
extension, often written by the agent itself. The new architecture splits the process: front ends (TUI, web,
remote) talk `pi-protocol` to a `pi-server` that routes sessions to several views, backed by replicated state
and durable storage, so sessions outlive the process. Trade-off: low context cost and vendor independence vs
no permissions by default, do-it-yourself sub-agents and an unstable v0.x API.

## Aha
- Managed agents sell operations (containers, secrets, scheduling, persistence), not model access; a hosted pi would sell the same.
- Agent tooling splits on two questions: who writes the loop (you, a library, a vendor) and who runs it.
- pi's loop and 4 tools barely changed; every expansion (extensions, session trees, packages, server) happened around a fixed core.

## Learnings
- pi ships 4 tools and a ~1k-token prompt, skipping MCP because tool definitions cost 7-9% of context.
- pi grew from local process to durable client/server because sessions must outlive the process.
- pi wins on context cost and vendor independence; loses on safety out of the box and API stability.
- pi folded hooks, skills and custom tools into one "extensions" concept, often written by pi itself.
- pi's shifts were each forced by the one before: Claude Code's hidden context and prompt churn led to a minimal harness, other front ends to an SDK, refusing features one by one to extensions.
