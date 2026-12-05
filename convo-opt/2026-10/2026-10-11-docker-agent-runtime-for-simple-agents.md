---
schema: 1
id: 2026-10-11-docker-agent-runtime-for-simple-agents
title: Docker Agent (cagent) is an agent runtime + harness for simple, tool-heavy agents, not a workflow engine
kind: distilled
derived_from: convo/2026-10/2026-10-11-docker-agent-runtime-for-simple-agents.md
captured: "2026-12-04T07:09:22Z"
model: claude-opus-5-5
source_sha256: d0d64a25e5ac643eaf37c88ea3dcdbfeeca967046cb89c27594f2510749636b3
---

### 1 · **user:**

docker agents

[t1]

### 2 · **assistant:**

I read this as **cagent**, now also called "Docker Agent": an open-source Go runtime where agents and agent teams are declared in YAML and shipped as OCI artifacts. Public around September 2025, later bundled with Docker Desktop 4.49+. Sources were search snippets, so the founding story and rename are unknown.

- **Aha:** an agent is config, not code. Model, instruction, sub-agents and tools (MCP servers) live in one YAML file, and the same binary runs every agent.
- **Before → after:** a bespoke Python/TS repo per agent on LangChain or CrewAI becomes one YAML file; sharing a repo plus env setup becomes `cagent push` / `pull` through Docker Hub; hand-written orchestration becomes a root agent with declared sub-agents.
- **Why Docker:** its core product was commoditized, and the AI-era question was "what does Docker do for agents?" cagent sits on top of Model Runner (local LLMs), the MCP Catalog (containerized tools) and Compose.
- **Non-guarantees:** no deterministic workflows (an LLM loop, not a DAG engine), no durable execution, no custom control flow.

Think of it as `docker-compose.yml` for LLM agents, with Hub as the app store.

[t2]

### 3 · **user:**

what kind of agents are these ?

what about skills

so docker agent is an agent sdk packaged in docker eco system

what does cagent contain ? agent loop, graph, harness ??

[t3, t5, t7, t9]

### 4 · **assistant:**

**LLM-driven tool-calling agents:** a model in a loop that picks a tool, observes the result, and repeats. Not workflow agents, not long-running services. Multi-agent is a **hierarchy, not a swarm**: a root agent delegates to specialists, each with its own model, prompt and tools.

**Skills:** it supports the open `SKILL.md` format, the same one Claude Code uses. Only each skill's name and description sit in the prompt; the body loads on match. Enable with `skills: true` plus a filesystem toolset.

| Piece | Adds | Loads |
|---|---|---|
| `instruction` | Role and standing rules | Always |
| Toolset / MCP | Capabilities (actions) | Schemas always present |
| **Skill** | Procedure: runbooks, conventions | On demand |
| Sub-agent | A separate context and tool scope | On delegation |

**SDK?** Closer to an **agent runtime plus harness**. An SDK is a library you write control flow around; Docker Agent is a binary you configure, closer to Claude Code than to the Claude Agent SDK. The Docker part is distribution (OCI registries), tools (MCP servers as containers), models (local via Model Runner) and packaging (Desktop). The loop isn't novel; the registry, isolation and catalog are what Docker adds.

**What's inside:**
- **Agent loop: yes**, the standard call-model, run-tools, repeat cycle.
- **Harness: yes, and that's most of the product:** TUI, MCP wiring, skills, memory, RAG (BM25, embeddings, rerank), approval prompts, multi-provider models, an MCP server mode.
- **Graph: no evidence.** Delegation is a tree of tool calls decided by the model, not a LangGraph-style state graph with checkpoints and routing.

[t4, t6, t8, t10]

### 5 · **user:**

what kind of agents can i build ? what are the business usecases it can fit ? where does it not fit ?

[t11]

### 6 · **assistant:**

My judgment from the architecture, not tested.

**You can build:** coding/repo agents, research summarizers, ops assistants (MCP for GitHub, Kubernetes, clouds), knowledge Q&A over internal docs, triage routers, role teams (lead, reviewer, tester), and agents exposed as tools via MCP mode.

**Fits:** internal developer productivity, support and ops runbooks with a human approving, internal knowledge assistants, analyst-style research, prototyping an idea in an afternoon, and above all **distributing vetted agents inside an org** through a private registry. The common thread: human-in-the-loop, interactive, tolerant of imperfect output, tool-heavy, little custom logic.

**Doesn't fit:** deterministic business workflows (order processing, ETL), durable or scheduled jobs, high-volume customer-facing serving, custom control flow or tight embedding, strict compliance, cost- or latency-critical paths, and anything needing built-in evals.

**Rule of thumb:** use it when the value is a good prompt, the right tools and easy sharing. Not when the value is guaranteed process, state or scale.

[t12]

### 7 · **user:**

so each agent supports a single session. subagents talk to each other via a2a

but it seems way easier to deploy

[t13, t15]

### 8 · **assistant:**

I can't confirm either claim, and the A2A one probably doesn't match. Sub-agents run in the same process: the parent calls a delegation tool and gets the child's result back as a tool result. A2A is for separate agents talking over HTTP. Sub-agents don't talk peer-to-peer either; everything goes through the parent. The session model isn't documented anywhere I looked.

Easier to deploy, yes, for getting an agent onto other machines: a YAML file pushed through a registry, a single Go binary with no Python environment, containerized MCP tools, your existing registry and CI. Minutes to a first agent.

Not for running it as a production service: hosting, auth, state that survives restarts, secrets, sandboxing, logs, cost tracking, evals and rollback are still yours. It lowers the cost of *shipping and running* an agent, not of *operating* one at scale.

[t14, t16]

### 9 · **user:**

the tag line should be like : lets not figure out stitching an agent from scratch every time

[t17]

### 10 · **assistant:**

That works. It names the real pain, rebuilding the loop, tool wiring and packaging for every agent, and echoes Docker's precedent: nobody rewrites how to run a process each time. Tighter options:
- "Stop re-stitching agents from scratch."
- "Agents as config, not glue code."
- "Write the agent, not the plumbing."
- "`docker run`, but for agents." (overclaims on isolation and determinism)

The caution: the claim is that the harness is solved once, not the agent's reliability or operations. Imply the latter and engineers will be disappointed.

[t18]

### 11 · **user:**

can i make a data analyst agent ?

creating a complex workflow might not be suitable here

so just simple agents

[t19, t21, t23]

### 12 · **assistant:**

Yes, a data analyst fits the interactive, human-reviews-output profile:
- **Data via MCP:** a database MCP server with a **read-only** credential.
- **Computation:** SQL covers most of it. For pandas or charts, run Python in a containerized MCP server or a sandbox, not the host shell.
- **A skill for metric definitions**, table meanings and join rules. Most of the quality comes from here.
- **It breaks on** plausible-but-wrong joins and double counts (show the SQL, add a reviewer), large data (aggregate in SQL), scheduled reports (no scheduler), and access control (enforce it in the database).

You're right about complex workflows: fixed pipelines, conditional loops on state, fan-out/reduce and durable runs with approval gates belong to a workflow engine. Complex *reasoning* in one open-ended task is fine. The hybrid: keep the process in Temporal, Airflow or LangGraph and call the agent for the steps that need judgment. The agent is a worker, not the orchestrator.

So "simple" describes the control flow, not the capability. Claude Code is structurally the same kind of thing, a loop with tools, and does very hard work. The limit is how much you need to control the path: describe the goal and let the model find the route, and it works; dictate and guarantee the route, and it doesn't. Start with one agent, put process knowledge in skills, and anything that must happen identically every time becomes code the agent calls as a tool.

[t20, t22, t24]

<!-- golden:questions -->
## Think on it

Docker Agent (cagent) lets you define AI agents in a YAML file and share them through Docker registries. This conversation works out what it is and where it fits.

- If an agent is just a YAML file, what does the Docker Agent program provide? [t1–t2]
- Is Docker Agent an SDK you code against, or a ready harness like Claude Code? [t3–t10]
- Why does Docker Agent suit research and ops helpers, but not order processing? [t11–t12]
- Do Docker Agent's sub-agents talk to each other, or only report to a parent? [t13–t16]
- Shipping an agent got easy: who still handles hosting, logins, logs and testing? [t14, t16]
- Can a "simple" agent, like a data analyst, still do hard work? [t19–t24]
