---
schema: 1
id: 2026-11-21-cloudflare-agents-sdk-and-computer-vs-sandbox
title: "Cloudflare agent runtime: Agents SDK on hibernating DOs (conversations vs Workflows graphs), plus Computer VFS vs Sandbox containers"
kind: blog
topic: Agent Runtime
derived_from: convo/2026-11/2026-11-21-cloudflare-agents-sdk-and-computer-vs-sandbox.md
captured: "2026-12-04T07:10:00Z"
source_sha256: 19666eac3c112af45b1215b17c39d11675ec59c6b67a344c178b68f133f330ca
---

# Cloudflare agents: a DO per conversation, Workflows for graphs, Computer for files, Sandbox only for real runtimes

**Questions**
- Is Cloudflare's Agents SDK worth it beyond Cloudflare integrations?
- Why are there both Computer and Sandbox?
- Is a Durable Object enough to carry an agent's conversation?

**Pitch:** On Cloudflare an agent is a Durable Object that sleeps with its own SQLite state; Computer keeps its files in that DO, and a Linux Sandbox attaches only for work isolates can't run.

**Context:** Cloudflare's Agents SDK runs each AI agent as a Durable Object: a small stateful server that sleeps when idle. This conversation compares it with other SDKs and explains Cloudflare's two ways to run code.

## Exec summary
- **CEO:** Cloudflare's agent pitch is cost: an agent that sleeps with its state costs nothing while waiting; the price is lock-in to its runtime, TypeScript first.
- **Architect:** Two layers: Agents SDK = hibernating DO actor (conversations) next to Workflows (deterministic graphs); Computer = DO SQLite VFS for isolate work, Sandbox mounted only when a real Linux runtime is needed.

## Concepts
- **Durable Object (DO):** a single-instance actor with its own SQLite, WebSockets and alarms, which hibernates when idle.
- **Workflows:** Cloudflare's durable execution: fixed steps with retries, checkpoints and pauses lasting days.
- **Computer:** a virtual filesystem in a DO's SQLite, plus isolate runtimes (`just-bash`, Dynamic Worker loaders), behind one `workspace.fs` / `workspace.runtime` API.
- **Sandbox:** an isolated Linux container for real runtimes.
- **computerd:** a FUSE daemon that mounts Computer's VFS at `/workspace` inside a Sandbox (or sync via `remote-exec`).

## Explain it to a senior engineer
Each agent is an actor (DO) pinned to one location, holding its state in embedded SQLite; it hibernates
between messages and wakes on a request or a `schedule` alarm, so idle cost is zero. Workflows are
the durable-execution counterpart for known graphs. For code execution, cheap V8 isolates serve most
agent steps against a VFS stored in the actor; a container is attached only for native binaries, with
the VFS FUSE-mounted so files survive container restarts. Trade-off: density and zero idle cost vs
Cloudflare lock-in and isolate limits.

## Aha
- "DO is good enough for conversations, workflows are for graphs": a dynamic loop where the model picks tools still fits a Durable Object.
- Computer is a virtual filesystem on a Durable Object. Computer and Sandbox exist as two because a container per agent step is slow and expensive, while isolates are fast but can't run bash, Python or compilers.

## Learnings
- On Cloudflare, isolate-compatible work (file ops, edits, JS/TS, Wasm) runs on Computer; non-Cloudflare runtime work (Python, Go, Rust, compilers, servers) runs on a Sandbox, which mounts the VFS.
- Coding agents that mostly read, search and edit can live on Computer: about 80% of turns, with no idle container paid for while the model thinks.
- The Agents SDK's real edge over another SDK hosted elsewhere is the actor model (compute + SQLite + realtime networking in one sleeping unit); elsewhere you rebuild it with Redis/Postgres, Ably and BullMQ and pay for always-on containers.
- A common hybrid: the DO agent runs the chat and starts a Workflow for heavy background work.
