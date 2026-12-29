---
schema: 1
id: 2026-12-21-swarm-orchestration-rediscovered-deep
title: "Swarm orchestration rediscovered: every coordination concern moves out of the agent into the harness"
kind: blog
topic: Agent Orchestration
derived_from: convo/2026-12/2026-12-21-swarm-orchestration-rediscovered-deep.md
captured: "2026-12-21T04:49:22Z"
source_sha256: e80924be1ff1c548d2915ee580bf8338d356b8178a5e2229bebbb15747de12c5
---

# Agents ask and the harness decides: every swarm problem gets fixed outside the agent

**Questions**
- What does a swarm need beyond many agents running at once?
- How does an agent know when its teammates are done?
- Who decides which agents may talk to each other?
- How can agents create other agents safely?
- What makes a sandbox leak?

**Pitch:** Each agent sees only its own context, and every coordination problem needs a view of all of them. So the agents stay ordinary loops, and the harness, the program running them, owns the workspace, the wake-ups, the permissions and the isolation.

**Context:** Two fictional engineers design a system that runs many AI coding agents together. Each phase starts with a wrong answer, and the way it breaks shows what the system around the agents has to own.

**Caveat:** This is a teaching dialogue. The run figures are quoted inside it without sources.

## Exec summary
- **CEO:** The value in a swarm sits in the layer above the agents. The agents themselves stay unchanged and swappable.
- **PM:** Describe a swarm in a sentence, such as "four agents co-write a night-train mystery". An agent writes the config, and a separate engine checks it and runs it.
- **Architect:** A YAML file declares agents, budgets, workspaces and policies. A supervisor outside every sandbox launches the agents, one MCP server carries their messages, and one append-only log records everything.

## Concepts
- **Harness:** the program that runs the agents and is the only party that sees all of them.
- **ACP vs MCP:** the control channel into an agent vs the agent's channel out to its tools.
- **Policy:** a named permission set, such as who an agent may message, attached to many agents at once.
- **Template:** a declared blueprint for agents that may be spawned later, with model, budget and prompt fixed.
- **Side channel:** any shared state the harness didn't declare, which agents can use to communicate.

## Explain it to a senior engineer
Each agent runs as an open ACP session driven by the harness. All agents connect to one MCP server whose `send_message`
tool checks a policy graph, then the harness wakes the recipient with a new prompt in its existing session, so waiting
costs no tokens. Spawned children come from templates and can only have equal or less authority. Isolation is an OS sandbox
over the whole runtime. The failure mode is undeclared shared state, such as transcripts in a common home folder.

## Aha
- A shared folder tells agents where the work is. Only a message tells them when it is ready.
- The waiting agent is the worst-placed party to know that a dependency is done. The producer and the harness know first.
- Peer-to-peer or orchestrator isn't an architecture you code. It's the shape of the permission graph, so switching is a config change.
- The boundary between an agent and its world is the same kind as the one between agents: put the environment behind its own MCP server.

## Learnings
- A prompt can't create a place. Once the harness made a shared folder, 7 of 11 outline names survived into the final story, up from 0.
- Polling is expensive because every check re-reads the whole context. Backing off only trades tokens for idle time.
- A prompt is a request, and requests leak. Enforce who may talk to whom at the tool.
- Restricting messages to and from the editor took 6 messages and 340k tokens, about a third of the version where everyone could message everyone.
- A child agent never gets more authority than its parent, and spawn depth is capped, so spawning can't get around the policy.
- Blocking files isn't isolation. The same bidding test leaked every secret when the Claude CLI saved transcripts in a shared home folder.
- Give each agent its own home folder and auth token, or run agents through the API where the harness controls everything they write.
- The agent that writes a swarm's config should not run it, because whatever it launches inherits its sandbox and permissions.
