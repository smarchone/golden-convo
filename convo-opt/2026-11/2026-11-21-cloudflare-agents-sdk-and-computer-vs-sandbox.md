---
schema: 1
id: 2026-11-21-cloudflare-agents-sdk-and-computer-vs-sandbox
title: "Cloudflare agent runtime: Agents SDK on hibernating DOs (conversations vs Workflows graphs), plus Computer VFS vs Sandbox containers"
kind: distilled
derived_from: convo/2026-11/2026-11-21-cloudflare-agents-sdk-and-computer-vs-sandbox.md
captured: "2026-12-04T07:10:00Z"
model: claude-opus-5-5
source_sha256: 19666eac3c112af45b1215b17c39d11675ec59c6b67a344c178b68f133f330ca
---

### 1 · **user:**

any other advantage of cloudflare agent sdk other than rich cloudflare integration ?

what if i host any other sdk agent?

[t1, t3]

### 2 · **assistant:**

The main one is the **actor model**: compute, a SQLite database and real-time networking in one unit that sleeps when idle. Each agent is a Durable Object that costs nothing while it waits, keeps its own SQLite state, serves multiple users over resumable WebSockets, and wakes itself with `schedule` alarms. It can use MCP servers or be one. The trade-off is lock-in to Cloudflare's runtime, TypeScript first.

With another SDK hosted elsewhere you build that yourself (Redis or Postgres, Ably or Pusher, EventBridge or BullMQ) and pay for always-on containers or live with cold starts. Or run the other SDK inside Cloudflare.

[t2, t4]

### 3 · **user:**

so cloudflare agent sdk is build on durable workflow?

DO is good enough for conversations, workflows are for graphs

[t7, t11]

### 4 · **assistant:**

It's built on **SQLite-backed Durable Objects**, not Workflows. (Plain Workers are stateless; to get sleep-with-state for another SDK you need Durable Objects or Workflows.)

And yes: Durable Objects for live, stateful sessions (a shared-doc assistant, a habit coach); Workflows for fixed graphs that need retries, checkpoints and long pauses (a crash-safe research agent, a human approval that waits days). A dynamic agent loop where the model picks tools usually fits a Durable Object. A common hybrid: the DO agent runs the chat and starts a Workflow for heavy background work.

[t6, t8, t10, t12]

### 5 · **user:**

cloudflare computer vs sandbox

why 2 diffrernt ?

computer is just DO based vfs on worker

[t13, t15, t17]

### 6 · **assistant:**

Basically yes. **Computer** is a virtual filesystem kept in SQLite inside a Durable Object, with isolate runtimes (`just-bash`, Dynamic Worker loaders), one `workspace.fs` / `workspace.runtime` API, and `computerd`, a FUSE daemon that mounts it inside a Sandbox. **Sandbox** is an isolated Linux container.

There are two because starting a container for every agent step is slow and expensive, while isolates are fast but can't run bash, Python or compilers. Computer keeps the files; Sandbox attaches for heavy work, then shuts down.

[t14, t16, t18]

### 7 · **user:**

non cloudflare runtime workloads on sandbox isolate compatible workloads on computer

coding agents with editing can use computer

the vfs can be added to sandbox ?

[t21, t23, t25]

### 8 · **assistant:**

Yes, that's the rule. Computer handles file operations, simple shell scripting, JS, TS and Wasm. Sandbox handles Python, Go, Rust, C++ and background servers.

Coding agents are the main use case: about 80% of turns (reading, searching, editing) can run in Computer, instantly and without paying for an idle container while the model thinks.

The VFS joins a Sandbox either as a live FUSE mount at `/workspace` or by on-demand sync (`remote-exec`). Either way, files survive container restarts and sleep.

[t20, t22, t24, t26]

<!-- golden:questions -->
## Think on it

Cloudflare's Agents SDK runs each AI agent as a Durable Object: a small stateful server that sleeps when idle. This conversation compares it with other SDKs and explains Cloudflare's two ways to run code.

- Why does an agent that sleeps with its own database cost nothing while waiting? [t1–t4]
- Hosting another SDK elsewhere, why must you rebuild storage, messaging and timers yourself? [t2, t4]
- Why use a Durable Object for live chats, but Workflows for multi-day jobs? [t7–t12]
- Why does Cloudflare offer two places to run code: Computer and Sandbox? [t13–t18]
- Why can a coding agent do 80% of its work without starting a container? [t20–t26]
- How do an agent's files survive when the Sandbox container sleeps? [t20–t26]
