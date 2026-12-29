---
schema: 1
id: 2026-10-11-docker-agent-runtime-for-simple-agents
title: Docker Agent (cagent) is an agent runtime + harness for simple, tool-heavy agents, not a workflow engine
kind: blog
topic: Agent Runtime
derived_from: convo/2026-10/2026-10-11-docker-agent-runtime-for-simple-agents.md
captured: "2026-12-04T07:09:22Z"
source_sha256: d0d64a25e5ac643eaf37c88ea3dcdbfeeca967046cb89c27594f2510749636b3
---

# Docker Agent solves the harness once; "simple" describes the control flow, not the capability

**Questions**
- What is Docker Agent: an agent SDK packaged in the Docker ecosystem?
- What does cagent contain: an agent loop, a graph, a harness?
- Do its sub-agents talk to each other over A2A?
- What can I build with it, and is it only for simple agents?

**Pitch:** Docker Agent (cagent) makes an agent a YAML file run by one binary and shipped through Docker registries: stop stitching an agent from scratch every time; great for tool-heavy interactive agents, wrong for workflows that must run the same way every time.

**Context:** Docker Agent (cagent) lets you define AI agents in a YAML file and share them through Docker registries. This conversation works out what it is and where it fits.

## Exec summary
- **CEO:** Docker's answer to "what does Docker do for agents?" is distribution: registries, containerized MCP tools and local models, not a new loop.
- **PM:** Fits internal dev productivity, ops runbooks with a human approving, knowledge assistants and a data analyst agent; doesn't fit order processing, ETL, scheduled jobs or high-volume customer serving.
- **Architect:** A runtime plus harness (loop, TUI, MCP wiring, skills, RAG, approvals) with a hierarchy of in-process sub-agents; no graph, no durable execution.

## Concepts
- **cagent / Docker Agent:** an open-source Go runtime where agents and agent teams are declared in YAML and shipped as OCI artifacts.
- **Agent runtime + harness:** a binary you configure (like Claude Code), as opposed to an SDK you write control flow around.
- **Sub-agent hierarchy:** a root agent delegates to specialists in the same process; results come back as tool results.
- **SKILL.md:** the open skill format; name and description always in the prompt, body loaded on match.
- **Model Runner / MCP Catalog:** Docker's local LLMs and containerized tool servers that cagent builds on.

## Explain it to a senior engineer
One Go binary interprets a YAML spec (model, instruction, toolsets, sub-agents) and runs the standard loop:
call model, run tools, repeat. Delegation is a tree of tool calls the model decides, not a state graph with
checkpoints; sub-agents don't talk peer-to-peer or over A2A. Docker's additions are packaging (`cagent push` /
`pull` through OCI registries), tools as containers and local models. Failure mode: anything needing guaranteed
order, durable state or scheduling; hosting, auth, secrets, logs, cost tracking and evals stay yours.

## Aha
- Stop stitching an agent from scratch every time: Docker Agent solves the harness once, as Docker solved running a process once.
- Docker Agent fits simple agents and complex workflows belong elsewhere, but "simple" describes control flow, not capability; Claude Code is the same loop-with-tools and does hard work.
- An agent should be a worker, not the orchestrator: keep the process in Temporal/Airflow/LangGraph and call the agent for steps needing judgment.
- Docker Agent lowers the cost of shipping an agent, not of operating one at scale: hosting, auth, state, evals stay yours.
- Docker Agent's premise is that an agent is config, not code: the same binary runs every agent, so the YAML is the agent.

## Learnings
- Rule of thumb: use an agent runtime when value is a good prompt, the right tools and easy sharing; not when value is guaranteed process, state or scale.
- Agent runtimes work when you describe the goal and let the model find the route; anything that must happen identically every time becomes code the agent calls as a tool.
- Docker Agent is a runtime plus harness (closer to Claude Code than to an SDK); no graph, no durable execution, no deterministic workflows.
- Docker Agent sub-agents are a hierarchy in one process returning tool results, not A2A peers.
- Docker Agent (cagent) declares agents in YAML and ships them as OCI artifacts: `docker-compose.yml` for agents, Hub as app store.
- A data analyst agent fits: read-only DB MCP, sandboxed Python, a skill holding metric definitions (where most quality comes from).
- A Docker Agent data analyst breaks on plausible-but-wrong joins and double counts, large data, scheduled reports and access control; show the SQL and enforce access in the database.
- Docker Agent's tagline must claim the harness is solved once, not the agent's reliability or operations, or engineers will be disappointed.
